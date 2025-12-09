import { useState } from "react";
import Select from "react-select";
import {
  GOOGLE_FORM_ACTION,
  FIELD_FULL_NAME,
  FIELD_WORK_EMAIL,
  FIELD_COMPANY,
  FIELD_INDUSTRY,
  FIELD_JOB_ROLE,
  FIELD_COUNTRY,
  // FIELD_INTEREST_TYPE,
} from "./googleFormConfig";

/* ---------- Success Modal ---------- */
const Modal = ({ message, onClose }) => (
  <div className="fixed inset-0 z-[9999] grid place-items-center bg-black/50">
    <div className="max-w-sm w-[92%] rounded-xl bg-white p-6 text-center shadow-2xl">
      <h3 className="text-green-500 text-lg font-semibold mb-2">Submitted!</h3>
      <p className="text-sm text-gray-700 mb-4">{message}</p>
      <button
        onClick={onClose}
        className="inline-flex items-center justify-center rounded-md bg-[#F3F0EB] px-4 py-2 text-[#444444] text-sm font-medium"
      >
        Close
      </button>
    </div>
  </div>
);

/* ---------- Static options (from Google Sheet / Form) ---------- */
const INDUSTRY_OPTIONS = [
  { value: "Energy & Utilities", label: "Energy & Utilities" },
  { value: "Renewable Energy", label: "Renewable Energy" },
  { value: "Oil & Gas", label: "Oil & Gas" },
  { value: "Mining & Metals", label: "Mining & Metals" },
  { value: "Manufacturing & Industrial", label: "Manufacturing & Industrial" },
  { value: "Agriculture & Agri-Tech", label: "Agriculture & Agri-Tech" },
  { value: "Construction & Real Estate", label: "Construction & Real Estate" },
  { value: "Transportation & Logistics", label: "Transportation & Logistics" },
  { value: "Waste Management & Recycling", label: "Waste Management & Recycling" },
  { value: "Water & Sanitation", label: "Water & Sanitation" },
  { value: "Chemicals & Materials", label: "Chemicals & Materials" },
  { value: "Corporate & Service Sectors", label: "Corporate & Service Sectors" },
  { value: "Finance & Banking", label: "Finance & Banking" },
  { value: "Insurance", label: "Insurance" },
  { value: "Consulting & Advisory", label: "Consulting & Advisory" },
  { value: "Information Technology & Software", label: "Information Technology & Software" },
  { value: "Telecommunications", label: "Telecommunications" },
  { value: "Media & Communications", label: "Media & Communications" },
  { value: "Education & Research", label: "Education & Research" },
  { value: "Healthcare & Pharmaceuticals", label: "Healthcare & Pharmaceuticals" },
  { value: "Retail & Consumer Goods", label: "Retail & Consumer Goods" },
  { value: "Hospitality & Tourism", label: "Hospitality & Tourism" },
  { value: "Impact-Focused & Public Sectors", label: "Impact-Focused & Public Sectors" },
  { value: "Non-Profit & NGO", label: "Non-Profit & NGO" },
  { value: "Government & Public Sector", label: "Government & Public Sector" },
  { value: "Policy & Advocacy", label: "Policy & Advocacy" },
  { value: "Climate & Environment", label: "Climate & Environment" },
  { value: "Sustainability Consulting", label: "Sustainability Consulting" },
  { value: "Social Enterprise", label: "Social Enterprise" },
  { value: "Startups & Innovation", label: "Startups & Innovation" },
  { value: "Others", label: "Others" },
];

export default function ContactUsSection() {
  const [form, setForm] = useState({
    fullName: "",
    workEmail: "",
    company: "",
    industry: [], // Changed to array for multi-select
    jobRole: "",
    country: "",
    // interestType: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // Special handler for react-select multi-select
  const onIndustryChange = (selected) => {
    setForm(f => ({ ...f, industry: selected.map(opt => opt.value) }));
  };

  const clearForm = () =>
    setForm({
      fullName: "",
      workEmail: "",
      company: "",
      industry: "",
      jobRole: "",
      country: "",
      // interestType removed
    });

  const isValidEmail = (e) => /^\S+@\S+\.\S+$/.test(String(e).trim());

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !form.fullName ||
      !form.workEmail ||
      !form.company ||
      !form.industry ||
      !form.jobRole ||
      !form.country
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!isValidEmail(form.workEmail)) {
      setError("Please enter a valid work email.");
      return;
    }

    if (!GOOGLE_FORM_ACTION) {
      setError("Submission endpoint is not configured.");
      return;
    }

    try {
      setSubmitting(true);

      const fd = new FormData();
      fd.append(FIELD_FULL_NAME, form.fullName);
      fd.append(FIELD_WORK_EMAIL, form.workEmail);
      fd.append(FIELD_COMPANY, form.company);
      fd.append(FIELD_INDUSTRY, form.industry);
      fd.append(FIELD_JOB_ROLE, form.jobRole);
      fd.append(FIELD_COUNTRY, form.country);
      // fd.append(FIELD_INTEREST_TYPE, form.interestType);

      await fetch(GOOGLE_FORM_ACTION, {
        method: "POST",
        mode: "no-cors",
        body: fd,
      });

      setShowModal(true);
      setTimeout(() => setShowModal(false), 2000);
      clearForm();
    } catch (err) {
      setError("There was an error submitting the form. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="w-full rounded-[18px] bg-white">
      <div className="mx-auto w-full px-5 sm:px-7 md:px-10 pt-8 pb-8 md:pt-10 md:pb-10">
        {/* Heading: “Fill this details” like Figma */}
        <h2 className="text-[20px] sm:text-[22px] md:text-[24px] font-semibold text-[#1B1B1B]">
          Fill this details
        </h2>

        <form onSubmit={onSubmit} className="mt-6 md:mt-8">
          {error && (
            <div className="mb-4 rounded-md bg-rose-50 text-rose-700 text-sm px-3 py-2">
              ⚠️ {error}
            </div>
          )}

          {/* 2-column grid on desktop, 1-column on tablet/mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <FormField
              label="Full Name"
              name="fullName"
              value={form.fullName}
              placeholder="Shivam grover"
              onChange={onChange}
            />
            <FormField
              label="Work Email"
              type="email"
              name="workEmail"
              value={form.workEmail}
              placeholder="name@company.com"
              onChange={onChange}
            />
            <FormField
              label="Company / Organization"
              name="company"
              value={form.company}
              placeholder="company pvt ltd"
              onChange={onChange}
            />
            <FormField
              label="Industry"
              name="industry"
              value={INDUSTRY_OPTIONS.filter(opt => form.industry.includes(opt.value))}
              onChange={onIndustryChange}
              placeholder="Select Industries"
              options={INDUSTRY_OPTIONS}
              isMulti={true}
            />
            <FormField
              label="Job Role"
              name="jobRole"
              value={form.jobRole}
              placeholder="Product Manager"
              onChange={onChange}
            />
            <FormField
              label="Country"
              name="country"
              value={form.country}
              placeholder="India"
              onChange={onChange}
            />
          </div>

          {/* Interest type + CTA row:
              - stacked on mobile
              - horizontal (Interest Type + button) on md+ like your desktop mock */}
          <div className="mt-4 md:mt-6 md:flex md:items-end md:gap-4">
            {/* <div className="md:flex-1">
              <FormField
                label="Interest Type"
                name="interestType"
                value={form.interestType}
                onChange={onChange}
                placeholder="Select"
                options={INTEREST_OPTIONS}
              /> */}
            {/* </div> */}

            <div className="mt-4 md:mt-0 md:w-auto w-full mx-auto flex justify-center items-center">
              <button
                type="submit"
                disabled={submitting}
                className={`h-11 md:h-10 px-8 md:px-9 rounded-[6px] text-[13px] md:text-[14px] font-medium tracking-wide bg-[#FF5A1C] text-white shadow-[0_6px_16px_rgba(0,0,0,0.25)] transition ${
                  submitting ? "opacity-60 cursor-not-allowed" : "hover:bg-[#ff4a00]"
                } mx-auto w-full md:w-auto`}
              >
                {submitting ? "Submitting..." : "Join The Waitlist"}
              </button>
            </div>
          </div>
        </form>
      </div>

      {showModal && (
        <Modal
          message="Thank you! Your response has been recorded."
          onClose={() => setShowModal(false)}
        />
      )}
    </section>
  );
}

/* ---------- Shared field component (input OR select) ---------- */
function FormField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  options,
  isMulti = false,
}) {
  return (
    <label className="block text-start">
      <div className="mb-1.5 text-[13px] md:text-[14px] font-medium text-[#4A4A4A]">
        {label}
      </div>

      {options ? (
        <Select
          name={name}
          value={value}
          onChange={onChange}
          options={options}
          placeholder={placeholder || "Select"}
          isMulti={isMulti}
          classNamePrefix="react-select"
          className="react-select-container"
          styles={{
            control: (base) => ({
              ...base,
              minHeight: '2.75rem',
              '@media (min-width: 768px)': {
                minHeight: '3rem',
              },
              background: '#F5F5F5',
              borderRadius: '6px',
              borderColor: 'transparent',
              boxShadow: 'none',
              '&:hover': {
                borderColor: '#E0E0E0',
              },
              '&:focus-within': {
                borderColor: '#E0E0E0',
                boxShadow: 'none',
              },
            }),
            placeholder: (base) => ({
              ...base,
              color: '#B5B5B5',
              fontSize: '0.813rem',
              '@media (min-width: 768px)': {
                fontSize: '0.875rem',
              },
            }),
            option: (base, state) => ({
              ...base,
              backgroundColor: state.isSelected ? '#FF5A1C' : state.isFocused ? '#FFF3EC' : 'white',
              color: state.isSelected ? 'white' : '#1F1F1F',
              fontSize: '0.813rem',
              '@media (min-width: 768px)': {
                fontSize: '0.875rem',
              },
              '&:active': {
                backgroundColor: '#FF5A1C',
              },
            }),
            multiValue: (base) => ({
              ...base,
              backgroundColor: '#FFF3EC',
            }),
            multiValueLabel: (base) => ({
              ...base,
              color: '#FF5A1C',
              fontSize: '0.813rem',
              '@media (min-width: 768px)': {
                fontSize: '0.875rem',
              },
            }),
            multiValueRemove: (base) => ({
              ...base,
              color: '#FF5A1C',
              '&:hover': {
                backgroundColor: '#FF5A1C',
                color: 'white',
              },
            }),
          }}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full h-11 md:h-12 rounded-[6px] bg-[#F5F5F5] text-[13px] md:text-[14px] text-[#1F1F1F] placeholder:text-[#B5B5B5] px-3 md:px-4 outline-none ring-1 ring-transparent focus:ring-[#E0E0E0]"
        />
      )}
    </label>
  );
}
