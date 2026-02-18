"use client";

import Image from "next/image";
import { useState } from "react";
import { useEffect } from "react";

import { useRouter } from "next/navigation";


const JOB_FUNCTIONS = [
  "Sales",
  "Operations",
  "HR",
  "Finance",
  "Technology",
  "Digital Marketing",
  "Others",
];

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const alphaRegex = /^[A-Za-z\s\-'.]+$/; // Allow hyphens, apostrophes, periods
const numberRegex = /^[0-9]+$/;

export default function PsychometricTest() {
  const [selectedJob, setSelectedJob] = useState("");
  const [jobInput, setJobInput] = useState("");
  const [jdFile, setJdFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [showPopup, setShowPopup] = useState(false);
  const [candidateEmail, setCandidateEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const router = useRouter();

  

  // BUG FIX: Controlled components for all client details
  const [clientDetails, setClientDetails] = useState({
    client_name: "",
    company_name: "",
    designation: "",
    location: "",
    contact_number: "",
    email: "",
    number_of_employees: "",
  });

  useEffect(() => {
  const cameFromCashfree = sessionStorage.getItem("cashfree_redirect");

  if (!cameFromCashfree) {
    setIsLoaded(true);
    return;
  }

  const saved = sessionStorage.getItem("psychometricForm");

  if (saved) {
    const parsed = JSON.parse(saved);

    setSelectedJob(parsed.selectedJob || "");
    setJobInput(parsed.jobInput || "");
    setCandidateEmail(parsed.candidateEmail || "");
    setClientDetails(parsed.clientDetails || {
      client_name: "",
      company_name: "",
      designation: "",
      location: "",
      contact_number: "",
      email: "",
      number_of_employees: "",
    });
  }

  // ✅ IMPORTANT: clear the flag
  sessionStorage.removeItem("cashfree_redirect");

  setIsLoaded(true);

}, []);



useEffect(() => {
  if (!isLoaded) return;

  const formState = {
    selectedJob,
    jobInput,
    candidateEmail,
    clientDetails,
  };

  sessionStorage.setItem(
    "psychometricForm",
    JSON.stringify(formState)
  );
}, [selectedJob, jobInput, candidateEmail, clientDetails, isLoaded]);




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

  // BUG FIX: Handle client details changes
  const handleClientDetailsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setClientDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
const [candidateCount, setCandidateCount] = useState(0);
const [pricePerUnit, setPricePerUnit] = useState(0);
const [totalAmount, setTotalAmount] = useState(0);

  const handleSubmit = async () => {
    const newErrors: string[] = [];

    // BUG FIX: Individual field validation with specific error messages
    if (!jobInput) {
      newErrors.push("Job function is required");
    }

    if (selectedJob === "Others" && !jobInput.trim()) {
  newErrors.push("Please specify the job function");
    }

    if (!clientDetails.client_name) {
      newErrors.push("Client name is required");
    } else if (!alphaRegex.test(clientDetails.client_name)) {
      newErrors.push("Client name must contain only alphabets");
    }

    if (!clientDetails.company_name) {
      newErrors.push("Company name is required");
    }

    if (!clientDetails.designation) {
      newErrors.push("Designation is required");
    } else if (!alphaRegex.test(clientDetails.designation)) {
      newErrors.push("Designation must contain only alphabets");
    }

    if (!clientDetails.location) {
      newErrors.push("Location is required");
    } else if (!alphaRegex.test(clientDetails.location)) {
      newErrors.push("Location must contain only alphabets");
    }

    if (!clientDetails.contact_number) {
      newErrors.push("Contact number is required");
    } else if (
      !numberRegex.test(clientDetails.contact_number) ||
      clientDetails.contact_number.length !== 10
    ) {
      newErrors.push("Contact number must be exactly 10 digits");
    }

    if (!clientDetails.email) {
      newErrors.push("Client email is required");
    } else if (!emailRegex.test(clientDetails.email)) {
      newErrors.push("Enter a valid client email address");
    }

    if (!clientDetails.number_of_employees) {
      newErrors.push("Number of employees is required");
    } else if (!numberRegex.test(clientDetails.number_of_employees)) {
      newErrors.push("Number of employees must be numeric");
    }

    if (!candidateEmail) {
  newErrors.push("Candidate email is required");
} else {
  const candidateEmails = candidateEmail
    .split(",")
    .map((e) => e.trim())
    .filter((e) => e.length > 0);

  // 1️⃣ Check invalid format
  const invalidEmails = candidateEmails.filter((e) => !emailRegex.test(e));
  if (invalidEmails.length > 0) {
    newErrors.push("Enter valid candidate email address(es)");
  }

  // 2️⃣ Check duplicates
  const normalizedEmails = candidateEmails.map(e => e.toLowerCase());
  const uniqueEmails = new Set(normalizedEmails);

  if (uniqueEmails.size !== candidateEmails.length) {
    newErrors.push("Duplicate candidate email IDs are not allowed");
  }
}


    if (!jdFile) {
      newErrors.push("Job description file is required");
    }

    setErrors(newErrors);
return newErrors.length === 0;
  };


  const handlePayment = async () => {
  setIsSubmitting(true);

  const isValid = await handleSubmit();
  if (!isValid) {
    setIsSubmitting(false);
    return;
  }

  try {
    const emails = candidateEmail
      .split(",")
      .map((e) => e.trim())
      .filter((e) => e.length > 0);

    // ✅ CREATE FORM DATA
    const formData = new FormData();

    formData.append("jd_file", jdFile as File);

    formData.append(
      "candidateEmails",
      JSON.stringify(emails)
    );

    formData.append(
      "clientDetails",
      JSON.stringify(clientDetails)
    );

    formData.append(
  "job_function",
  selectedJob === "Others" ? "Others" : selectedJob
);

formData.append(
  "other_job_function",
  selectedJob === "Others" ? jobInput : ""
);


    // ❗ DO NOT set Content-Type header
    const res = await fetch("/api/create-order", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (!res.ok) {
      alert("Payment initialization failed");
      setIsSubmitting(false);
      return;
    }

    // 🔥 ADD THIS
    sessionStorage.setItem("cashfree_redirect", "true");

    const cashfree = new (window as any).Cashfree({
      mode: process.env.NEXT_PUBLIC_CASHFREE_ENV === "production"
        ? "production"
        : "sandbox",
    });

    cashfree.checkout({
      paymentSessionId: data.payment_session_id,
      redirectTarget: "_self",
    });

  } catch (err) {
    console.error(err);
    alert("Something went wrong");
  } finally {
    setIsSubmitting(false);
  }
};

 

  const resetForm = () => {
    // BUG FIX: Reset all state variables
    setSelectedJob("");
    setJobInput("");
    setCandidateEmail("");
    setJdFile(null);
    setErrors([]);
    setFileError("");
    
    // BUG FIX: Reset client details state
    setClientDetails({
      client_name: "",
      company_name: "",
      designation: "",
      location: "",
      contact_number: "",
      email: "",
      number_of_employees: "",
    });
  };

  return (
    <section className="w-full bg-white px-4 py-10 md:py-16 mb-25">
      <div className="mx-auto max-w-5xl">
        {/* Logo */}
        <div className="mb-6 flex justify-center items-center gap-3">
  {/* Favicon */}
  <Image
    src="/images/favicon.png"
    alt="Samagra Favicon"
    width={32}
    height={32}
    priority
  />

  {/* PT Logo */}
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
          {/* Job Function */}
<div className="mb-8">
  <label className="text-sm font-medium text-[#111827]">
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
        onClick={() => {
          setSelectedJob(item);
          if (item !== "Others") {
            setJobInput(item); // auto-set for normal options
          } else {
            setJobInput(""); // clear for Others
          }
        }}
        className={`rounded-full px-4 py-2 text-xs font-medium text-white
          ${
            selectedJob === item
              ? "bg-[#00BFFF]"
              : "bg-[#0A1B6F] hover:bg-[#00A9FF]"
          }`}
      >
        {item}
      </button>
    ))}
  </div>

  {/* Show only when Others is selected */}
  {selectedJob === "Others" && (
    <input
      className="input-field mt-4 w-full"
      placeholder="Specify job function"
      value={jobInput}
      onChange={(e) => setJobInput(e.target.value)}
    />
  )}
</div>


          {/* Client Details */}
          <div className="mb-10">
            <h3 className="mb-4 text-sm font-medium text-[#111827]">
              Client Details <span className="text-red-500">*</span>
            </h3>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="flex flex-col gap-4">
                <input
                  className="input-field"
                  name="client_name"
                  placeholder="Client name"
                  value={clientDetails.client_name}
                  onChange={handleClientDetailsChange}
                />
                <input
                  className="input-field"
                  name="company_name"
                  placeholder="Company Name"
                  value={clientDetails.company_name}
                  onChange={handleClientDetailsChange}
                />
                <input
                  className="input-field"
                  name="designation"
                  placeholder="Designation"
                  value={clientDetails.designation}
                  onChange={handleClientDetailsChange}
                />
                <input
                  className="input-field"
                  name="location"
                  placeholder="Location"
                  value={clientDetails.location}
                  onChange={handleClientDetailsChange}
                />
                <input
                  className="input-field"
                  name="number_of_employees"
                  placeholder="Number of Employees"
                  value={clientDetails.number_of_employees}
                  onChange={handleClientDetailsChange}
                />
              </div>

              <div className="flex flex-col gap-4">
                <input
                  className="input-field"
                  name="contact_number"
                  placeholder="Contact Number"
                  value={clientDetails.contact_number}
                  onChange={handleClientDetailsChange}
                />
                <input
                  className="input-field"
                  name="email"
                  placeholder="Email ID"
                  value={clientDetails.email}
                  onChange={handleClientDetailsChange}
                />

                {/* Upload Job Description */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#111827]">
                    Upload Job Description (JD){" "}
                    <span className="text-red-500">*</span>
                  </label>
                 <p className="mt-1 text-xs italic text-gray-400">
                   Upload one consolidated document containing the job descriptions for all roles.
                  </p>
                  <label
                    htmlFor="jdUpload"
                    className="flex items-center flex-col sm:flex-row  break-words gap-10  cursor-pointer rounded-lg border border-blue-800 px-6  py-6 min-h-[140px]"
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
                      <p className="text-sm text-gray-600">Max 5MB</p>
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
              Enter the Email ID to which the psychometric test link will be
              sent
            </p>
            <p className="mb-3 text-xs italic text-gray-400">
             If there is more than one employee, enter all email IDs separated by commas.
            </p>

            <input
              id="candidateEmail"
              className="input-field w-full"
              placeholder="Enter Candidate email"
              value={candidateEmail}
              onChange={(e) => {
  const value = e.target.value;
  setCandidateEmail(value);

  const emails = value
    .split(",")
    .map((email) => email.trim())
    .filter((email) => email.length > 0);

  const validEmails = emails.filter((email) => emailRegex.test(email));

  const count = validEmails.length;
  setCandidateCount(count);

  if (count > 0) {
    const price = count >= 5 ? 650 : 850;
    setPricePerUnit(price);
    setTotalAmount(count * price);
  } else {
    setPricePerUnit(0);
    setTotalAmount(0);
  }
}}

            />

            {candidateCount > 0 && (
  <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4">
    <h3 className="text-sm font-semibold text-[#0A1B6F] mb-2">
      Pricing Summary
    </h3>

    <p className="text-sm text-gray-700">
      Number of Assessments: <strong>{candidateCount}</strong>
    </p>

    <p className="text-sm text-gray-700">
      Price per Assessment: <strong>₹{pricePerUnit}</strong>
    </p>

    <p className="mt-2 text-base font-bold text-[#0A1B6F]">
      Total Payable Amount: ₹{totalAmount}
    </p>

    {candidateCount >= 5 && (
      <p className="mt-1 text-xs text-green-600">
        🎉 Bulk discount applied (₹650 per assessment)
      </p>
    )}
  </div>
)}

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
            onClick={handlePayment}
            disabled={isSubmitting}
            className="rounded-full bg-[#0A1B6F] px-10 py-3 text-sm font-semibold text-white hover:bg-[#122b9c] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "PROCESSING..." : "PROCEED TO PAYMENT"}
          </button>

          <p className="mb-3 text-xs italic text-gray-400 mt-3">
           * After successful payment submission, our expert will contact you within 24 hours.
            </p> 

<h2 className="mb-3 italic text-gray-400 mt-3">Pricing Details:</h2>
<p className="mb-3 text-xs italic text-gray-400 mt-3">
            * ₹850 per assessment (Single Test) <br/>
* ₹650 per assessment (Bulk – 5 tests & above)
            </p> 
            <p className="mb-3 text-xs italic text-gray-400 mt-3">
             To ensure a fair and reliable assessment process, the psychometric test includes monitoring mechanisms. Facial expressions are tracked during the test, and any attempt to close the browser or access the test from another browser or device will generate an alert. This helps reduce unfair practices and ensures genuine test outcomes.
             <br/>
             *The test is applicable only through laptop
            </p>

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
