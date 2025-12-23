#!/usr/bin/env python3

import sys
import csv
import requests
import urllib3
import xml.dom.minidom
from xml.etree.ElementTree import Element, SubElement, tostring
from urllib.parse import urljoin
from datetime import datetime
from typing import List, Dict, Any, Optional
import os
import re

# === Configuration ===
CSV_FILE: str = "url.csv"
XML_FILE: str = "results.xml"
TIMEOUT: int = 6
VERIFY_SSL: bool = os.getenv("VERIFY_SSL", "false").lower() == "true"

if not VERIFY_SSL:
    urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)


def read_csv_file(path: str) -> List[Dict[str, Any]]:
    """Read and normalize test cases from a CSV file."""
    try:
        with open(path, newline='', encoding='utf-8') as csvfile:
            reader = csv.DictReader(csvfile)
            return [normalize_row(row) for row in reader]
    except FileNotFoundError:
        sys.exit(f"[ERROR] File not found: {path}")
    except Exception as error:
        sys.exit(f"[ERROR] Failed to read CSV file: {error}")


def normalize_row(row: Dict[str, str]) -> Dict[str, str]:
    """Normalize a CSV row into a structured test case."""
    base = (row.get("Base") or "").strip()
    path = (row.get("Path") or "").strip()
    url = urljoin(base, path)

    return {"url": url}


def extract_text(html: str) -> str:
    """Extract only meaningful visible text from HTML."""
    cleaned = re.sub(
        r"<(script|style|meta)[\s\S]*?>[\s\S]*?</(script|style|meta)>",
        "",
        html,
        flags=re.I
    )
    cleaned = re.sub(r"<[^>]+>", " ", cleaned)  # Remove HTML tags
    cleaned = re.sub(r"\s+", " ", cleaned)      # Normalize whitespace
    return cleaned.strip().lower()


def looks_like_not_found(html_text: str, title: str) -> bool:
    """Determine if page is a custom 404 page using intelligent checks."""
    NOT_FOUND_STRONG = [
        "page not found",
        "this page does not exist",
        "oops!",
        "we can't find",
        "sorry, we can't",
        "404 not found",
        "404 error"
    ]

    # Check <title>
    if any(x in title for x in NOT_FOUND_STRONG):
        return True

    # Very small content
    if len(html_text) < 30:
        return True

    # Strong visible text indicators
    if any(x in html_text for x in NOT_FOUND_STRONG):
        return True

    return False


def check_url(test: Dict[str, Any]) -> Dict[str, Any]:
    """Validate URL existence using advanced page analysis."""
    url = test.get("url")

    if not isinstance(url, str) or not url.strip():
        print("[ERROR] Invalid or missing URL in test case.")
        return {**test, "status": None, "final_url": None, "success": False}

    try:
        response = requests.get(
            url,
            allow_redirects=True,
            timeout=TIMEOUT,
            verify=VERIFY_SSL
        )

        final_status = response.status_code
        final_url = response.url
        html = response.text

        # Extract visible text
        visible_text = extract_text(html)

        # Extract <title>
        title_match = re.search(r"<title>(.*?)</title>", html, re.I | re.S)
        title = title_match.group(1).strip().lower() if title_match else ""

        # Determine if page is missing
        page_missing = looks_like_not_found(visible_text, title)

        success = final_status == 200 and not page_missing

        if success:
            print(f"[PASS] {url} → 200 ({final_url}) [Page Exists]")
        else:
            print(f"[FAIL] {url} → {final_status} ({final_url}) [Missing Page]")
            print(f"       Title: \"{title}\"")
            print(f"       Content length: {len(visible_text)}")

        return {
            **test,
            "status": final_status,
            "final_url": final_url,
            "success": success
        }

    except requests.exceptions.RequestException as error:
        print(f"[ERROR] {url} → {error}")
        return {
            **test,
            "status": None,
            "final_url": None,
            "success": False,
            "error": str(error)
        }


def write_junit_xml(results: List[Dict[str, Any]], file_path: str) -> None:
    suite = Element("testsuite", name="URL Existence Check")
    suite.set("tests", str(len(results)))
    suite.set("failures", str(sum(1 for r in results if not r["success"])))
    suite.set("timestamp", datetime.now().astimezone().isoformat())

    for idx, result in enumerate(results, 1):
        case = SubElement(
            suite,
            "testcase",
            classname="URLTest",
            name=f"[{idx}] {result['url']}"
        )
        if not result["success"]:
            msg = f"Status: {result.get('status')}, Final URL: {result.get('final_url')}"
            if "error" in result:
                msg += f"\nError: {result['error']}"
            SubElement(case, "failure", message=msg)

    xml_data = xml.dom.minidom.parseString(tostring(suite, encoding="utf-8"))
    pretty_xml = xml_data.toprettyxml(indent="  ")

    with open(file_path, "w", encoding="utf-8") as f:
        f.write(pretty_xml)

    print(f"[INFO] JUnit report written to {file_path}")


def main() -> None:
    print(f"[INFO] Reading test cases from {CSV_FILE}")
    tests = read_csv_file(CSV_FILE)

    print(f"[INFO] Running {len(tests)} tests...")
    results = [check_url(test) for test in tests]

    write_junit_xml(results, XML_FILE)

    failed = sum(1 for r in results if not r["success"])
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
