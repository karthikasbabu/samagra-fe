"use client";

import Image from "next/image";
import { useState } from "react";

const JOB_FUNCTIONS = [
  "Sales",
  "Operations",
  "HR",
  "Finance",
  "Technology",
  "Digital Marketing",
  "Others (Specify)",
];

export default function PsychometricTest() {
  const [selectedJob, setSelectedJob] = useState("");
  const [jobInput, setJobInput] = useState("");
  const [jdFile, setJdFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [showPopup, setShowPopup] = useState(false);

  const handleJobSelect = (job: string) => {
    setSelectedJob(job);
    setJobInput(job === "Others (Specify)" ? "" : job);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setFileError("File size should be less than 5MB");
      return;
    }

    setFileError("");
    setJdFile(file);
  };

  const handleSubmit = () => {
    const newErrors: string[] = [];

    if (!jobInput) newErrors.push("Job function is required");
    if (!jdFile) newErrors.push("Job description file is required");

    const phoneInput = document.getElementById(
  "contactNumber"
) as HTMLInputElement;

if (!phoneInput.value) {
  newErrors.push("Contact number is required");
} else if (!/^[6-9]\d{9}$/.test(phoneInput.value)) {
  newErrors.push("Enter a valid 10-digit contact number");
}


    const emailInput = document.getElementById(
      "candidateEmail"
    ) as HTMLInputElement;

    if (!emailInput.value) {
      newErrors.push("Candidate email is required");
    } else if (!/\S+@\S+\.\S+/.test(emailInput.value)) {
      newErrors.push("Enter a valid email address");
    }

    setErrors(newErrors);

   if (newErrors.length === 0) {
  submitPsychometricForm();
}
  };


const submitPsychometricForm = async () => {
  const emailInput = document.getElementById(
    "candidateEmail"
  ) as HTMLInputElement | null;

  if (!emailInput || !jdFile) {
    alert("Missing required fields");
    return;
  }

  const getValue = (name: string) =>
    document.querySelector<HTMLInputElement>(`input[name="${name}"]`)
      ?.value || "";

  const formData = new FormData();

  formData.append("candidate_mode", "single");
  formData.append("job_function", jobInput);

  formData.append("client_name", getValue("client_name"));
  formData.append("company_name", getValue("company_name"));
  formData.append("designation", getValue("designation"));
  formData.append("location", getValue("location"));
  formData.append("contact_number", getValue("contact_number"));
  formData.append("email", getValue("email"));
  formData.append(
    "number_of_employees",
    getValue("number_of_employees")
  );

  // MUST be JSON array
  formData.append(
    "candidate_emails",
    JSON.stringify(
      emailInput.value.split(",").map((e) => e.trim())
    )
  );

  formData.append("jd_file", jdFile);

  const res = await fetch("/api/send-email", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const err = await res.text();
    console.error(err);
    alert("Submission failed");
    return;
  }

  setShowPopup(true);
};


  const resetForm = () => {
    setSelectedJob("");
    setJobInput("");
    setJdFile(null);
    setFileError("");
    setErrors([]);

    const inputs = document.querySelectorAll("input");
    inputs.forEach((input) => (input.value = ""));
  };

  return (
    <section className="w-full bg-white px-4 py-10 md:py-16 mb-25">
      <div className="mx-auto max-w-5xl">
        {/* Logo */}
        <div className="mb-6 flex justify-center">
          <Image
            src="/images/PT Logo.png"
            alt="Psychometric Test"
            width={160}
            height={60}
            priority
          />
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:p-10">
          {/* Centered Heading */}
          <div className="mb-8 text-center">
            <div className="flex justify-center items-center gap-3">
              <Image
                src="/images/cv 3.png"
                alt="Psychometric Icon"
                width={36}
                height={36}
              />
              <h1 className="text-3xl font-bold text-[#0A1B6F]">
                SmartHire Psychometric Assessment
              </h1>
            </div>
            <p className="mt-1 text-sm text-[#3B4BA3]">
              Please fill out the form below to initiate psychometric assessment
              test
            </p>
          </div>

          {/* Job Function */}
          <div className="mb-8">
            <label className="text-sm font-medium text-[#111827] ">
              Select Job Function <span className="text-red-500">*</span>
            </label>
            <p className="mb-3 text-xs italic text-gray-500">
              Select the role for which the assessment is required
            </p>

            <div className="flex flex-wrap gap-3">
              {JOB_FUNCTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleJobSelect(item)}
                  className="rounded-full bg-[#0A1B6F] px-4 py-2 text-xs font-medium text-white hover:bg-[#122b9c]"
                >
                  {item}
                </button>
              ))}
            </div>

            <input
              className="input-field mt-4 w-full"
              value={jobInput}
              onChange={(e) => setJobInput(e.target.value)}
              placeholder="Selected job function"
            />
          </div>

          {/* Client Details */}
          <div className="mb-10">
            <h3 className="mb-4 text-sm font-medium text-[#111827]">
              Client Details <span className="text-red-500">*</span>
            </h3>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="flex flex-col gap-4">
                <input className="input-field" name="client_name" placeholder="Client name" />
                <input className="input-field" name="company_name" placeholder="Company Name" />
                <input className="input-field" name="designation" placeholder="Designation" />
                <input className="input-field" name="location" placeholder="Location" />
                <input className="input-field" name="number_of_employees" placeholder="Number of Employees" />
              </div>

              <div className="flex flex-col gap-4">
                <input className="input-field" name="contact_number" placeholder="Contact Number" />
                <input className="input-field" name="email" placeholder="Email ID" />

                {/* Upload Job Description */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-[#111827]">
                        Upload Job Description (JD) <span className="text-red-500">*</span>
                        </label>
                        <label
                        htmlFor="jdUpload"
                        className="flex items-center gap-10 cursor-pointer rounded-lg border border-blue-800 px-6 py-6 min-h-[140px]"
                        >
                {/* Icon */}
                    <img
                        src="/images/cloud-upload.svg"
                        alt="Upload"
                        className="h-10 w-10"
                        />
                {/* Text */}
                <div className="text-left">
                    <p className="text-sm text-gray-600">
                        Supported formats: PDF / DOC
                    </p>
                    <p className="text-sm text-gray-600">
                        Max 5MB
                    </p>
                {jdFile && (
                 <p className="mt-1 text-sm text-green-600">
                 Selected: {jdFile.name}
                 </p>
                )}
                </div>
                
                <input
                id="jdUpload"
                type="file"
                className="hidden"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                />
                </label>
                <p className="mt-1 text-xs italic text-gray-400">
                    *Mandatory for test customization
                    </p>
                    {fileError && (
                         <p className="mt-1 text-xs text-red-500">{fileError}</p>
                         )}
                   </div>
                 </div>
                </div>
          </div>

          {/* Candidate Email */}
          <div className="mb-6">
            <label className="text-sm font-medium text-[#111827]">
              Candidate Email Submission <span className="text-red-500">*</span>
            </label>
            <p className="mt-1 text-xs text-gray-500">
              Enter the Email ID to which the psychometric test link will be sent
            </p>
            <p className="mb-3 text-xs italic text-gray-400">
              *For multiple candidates, separate email IDs with commas
            </p>

            <input
              id="candidateEmail"
              className="input-field w-full"
              placeholder="Enter Candidate email"
            />
          </div>

          {/* Errors */}
          {errors.length > 0 && (
            <ul className="mb-4 list-disc pl-5 text-sm text-red-500">
              {errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            className="rounded-full bg-[#0A1B6F] px-10 py-3 text-sm font-semibold text-white hover:bg-[#122b9c]"
          >
            SUBMIT
          </button>
        </div>
      </div>

      {/* Success Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="rounded-lg bg-white p-6 text-center shadow-lg">
            <h3 className="mb-2 text-lg font-semibold text-[#0A1B6F]">
              Submission Successful
            </h3>
            <p className="mb-4 text-sm text-gray-600">
              Team Samagra will be in touch with you shortly.
            </p>
            <button
              onClick={() => {
                setShowPopup(false);
                resetForm();
              }}
              className="rounded-full bg-[#0A1B6F] px-6 py-2 text-sm text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Shared input style */}
      <style jsx global>{`
        .input-field {
          border-radius: 0.5rem;
          border: 1px solid #132db4;
          padding: 0.5rem 1rem;
          font-size: 0.875rem;
          outline: none;
        }
        .input-field:focus {
          box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.5);
        }
      `}</style>
    </section>
  );
}
