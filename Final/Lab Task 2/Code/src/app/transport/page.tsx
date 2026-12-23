
"use client";

const TRANSIT_KEY = "AWT-26";

import { useState, type FormEvent } from "react";

import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";

import {
  initialValues,
  validate,
  type FormValues,
  type FormFaults,
} from "./validate";

type TouchedFields = Record<keyof FormValues, boolean>;

const initialTouched: TouchedFields = {
  fullName: false,
  studentId: false,
  email: false,
  mobile: false,
  route: false,
  pickupSlot: false,
  months: false,
  password: false,
  confirmPassword: false,
  terms: false,
};

const routes = [
  "Uttara",
  "Mirpur",
  "Dhanmondi",
  "Banasree",
  "Mohammadpur",
];

const pickupSlots = [
  "7:00 AM",
  "8:30 AM",
  "10:00 AM",
];

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>({
    ...initialValues,
  });

  const [formFaults, setFormFaults] = useState<FormFaults>(
    () => validate(initialValues)
  );

  const [touched, setTouched] = useState<TouchedFields>({
    ...initialTouched,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) => {
    const updatedValues: FormValues = {
      ...values,
      [field]: value,
    };

    setValues(updatedValues);
    setFormFaults(validate(updatedValues));
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((previous) => ({
      ...previous,
      [field]: true,
    }));

    setFormFaults(validate(values));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setTouched({
      fullName: true,
      studentId: true,
      email: true,
      mobile: true,
      route: true,
      pickupSlot: true,
      months: true,
      password: true,
      confirmPassword: true,
      terms: true,
    });

    const currentFaults = validate(values);

    setFormFaults(currentFaults);

    if (Object.keys(currentFaults).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setValues({ ...initialValues });
    setFormFaults(validate(initialValues));
    setTouched({ ...initialTouched });
    setSubmitted(false);
  };

  const errorCount = Object.keys(formFaults).length;

  const isValid = errorCount === 0;

  const hasInteracted = Object.values(touched).some(Boolean);

  return (
    <main
      data-transit-key={TRANSIT_KEY}
      className="flex min-h-screen flex-col bg-gray-100"
    >
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <a href="/" className="text-lg font-bold text-gray-800">
            AIUB Transport
          </a>

          <nav className="flex items-center gap-5 text-sm">
            <a href="/" className="text-gray-600 hover:text-blue-600">
              Home
            </a>

            <a
              href="/transport"
              className="font-semibold text-blue-600"
            >
              Transport Pass
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <section className="flex flex-1 items-center justify-center px-4 py-8">
        <div className="w-full max-w-4xl">

          {!submitted ? (
            <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-md sm:p-8">

              <div className="mb-7 border-b border-gray-200 pb-5">
                <h1 className="text-2xl font-bold text-gray-800">
                  AIUB Transport Pass Application
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                  Fill in the form below to apply for your monthly bus pass.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                  {/* Full Name */}
                  <FormField
                    label="Full Name"
                    name="fullName"
                    value={values.fullName}
                    placeholder="Enter your full name"
                    error={
                      touched.fullName ? formFaults.fullName : undefined
                    }
                    valid={
                      touched.fullName && !formFaults.fullName
                    }
                    onChange={(v) => handleChange("fullName", v)}
                    onBlur={() => handleBlur("fullName")}
                  />

                  {/* Student ID */}
                  <FormField
                    label="Student ID"
                    name="studentId"
                    value={values.studentId}
                    placeholder="23-51234-1"
                    error={
                      touched.studentId ? formFaults.studentId : undefined
                    }
                    valid={
                      touched.studentId && !formFaults.studentId
                    }
                    onChange={(v) => handleChange("studentId", v)}
                    onBlur={() => handleBlur("studentId")}
                  />

                  {/* Email */}
                  <FormField
                    label="AIUB Email"
                    name="email"
                    type="email"
                    value={values.email}
                    placeholder="yourname@student.aiub.edu"
                    error={
                      touched.email ? formFaults.email : undefined
                    }
                    valid={
                      touched.email && !formFaults.email
                    }
                    onChange={(v) => handleChange("email", v)}
                    onBlur={() => handleBlur("email")}
                  />

                  {/* Mobile */}
                  <FormField
                    label="Mobile"
                    name="mobile"
                    type="tel"
                    value={values.mobile}
                    placeholder="01XXXXXXXXX"
                    error={
                      touched.mobile ? formFaults.mobile : undefined
                    }
                    valid={
                      touched.mobile && !formFaults.mobile
                    }
                    onChange={(v) => handleChange("mobile", v)}
                    onBlur={() => handleBlur("mobile")}
                  />

                  {/* Route */}
                  <div>
                    <label
                      htmlFor="route"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Route <span className="text-red-500">*</span>
                    </label>

                    <select
                      id="route"
                      value={values.route}
                      onChange={(e) =>
                        handleChange("route", e.target.value)
                      }
                      onBlur={() => handleBlur("route")}
                      className={`w-full rounded-md border px-3 py-2.5 text-sm outline-none focus:ring-2 ${
                        touched.route && formFaults.route
                          ? "border-red-500 focus:ring-red-200"
                          : touched.route
                          ? "border-green-500 focus:ring-green-200"
                          : "border-gray-300 focus:border-blue-500 focus:ring-blue-200"
                      }`}
                    >
                      <option value="">Select a route</option>

                      {routes.map((route) => (
                        <option key={route} value={route}>
                          {route}
                        </option>
                      ))}
                    </select>

                    {touched.route && formFaults.route && (
                      <p className="mt-1 text-xs text-red-600">
                        {formFaults.route}
                      </p>
                    )}
                  </div>

                  {/* Months */}
                  <FormField
                    label="Months"
                    name="months"
                    type="number"
                    value={values.months}
                    placeholder="Enter 1 to 6"
                    error={
                      touched.months ? formFaults.months : undefined
                    }
                    valid={
                      touched.months && !formFaults.months
                    }
                    onChange={(v) => handleChange("months", v)}
                    onBlur={() => handleBlur("months")}
                  />

                  {/* Pickup Slot */}
                  <div className="md:col-span-2">
                    <label className="mb-3 block text-sm font-medium text-gray-700">
                      Pickup Slot <span className="text-red-500">*</span>
                    </label>

                    <div className="flex flex-wrap gap-5">
                      {pickupSlots.map((slot) => (
                        <label
                          key={slot}
                          className="flex cursor-pointer items-center gap-2 text-sm text-gray-700"
                        >
                          <input
                            type="radio"
                            name="pickupSlot"
                            value={slot}
                            checked={values.pickupSlot === slot}
                            onChange={(e) =>
                              handleChange("pickupSlot", e.target.value)
                            }
                            onBlur={() => handleBlur("pickupSlot")}
                            className="h-4 w-4 accent-blue-600"
                          />

                          {slot}
                        </label>
                      ))}
                    </div>

                    {touched.pickupSlot && formFaults.pickupSlot && (
                      <p className="mt-2 text-xs text-red-600">
                        {formFaults.pickupSlot}
                      </p>
                    )}
                  </div>

                  {/* Password */}
                  <div>
                    <FormField
                      label="Password"
                      name="password"
                      type="password"
                      value={values.password}
                      placeholder="Enter password"
                      error={
                        touched.password ? formFaults.password : undefined
                      }
                      valid={
                        touched.password && !formFaults.password
                      }
                      onChange={(v) => handleChange("password", v)}
                      onBlur={() => handleBlur("password")}
                    />

                    <StrengthMeter password={values.password} />
                  </div>

                  {/* Confirm Password */}
                  <FormField
                    label="Confirm Password"
                    name="confirmPassword"
                    type="password"
                    value={values.confirmPassword}
                    placeholder="Confirm your password"
                    error={
                      touched.confirmPassword
                        ? formFaults.confirmPassword
                        : undefined
                    }
                    valid={
                      touched.confirmPassword &&
                      !formFaults.confirmPassword
                    }
                    onChange={(v) =>
                      handleChange("confirmPassword", v)
                    }
                    onBlur={() => handleBlur("confirmPassword")}
                  />

                  {/* Terms */}
                  <div className="md:col-span-2">
                    <label className="flex cursor-pointer items-start gap-2 text-sm text-gray-700">
                      <input
                        type="checkbox"
                        checked={values.terms}
                        onChange={(e) =>
                          handleChange("terms", e.target.checked)
                        }
                        onBlur={() => handleBlur("terms")}
                        className="mt-1 h-4 w-4 accent-blue-600"
                      />

                      <span>
                        I accept the AIUB transport rules and regulations.
                        <span className="ml-1 text-red-500">*</span>
                      </span>
                    </label>

                    {touched.terms && formFaults.terms && (
                      <p className="mt-1 text-xs text-red-600">
                        {formFaults.terms}
                      </p>
                    )}
                  </div>
                </div>

                {/* Error Count */}
                {hasInteracted && errorCount > 0 && (
                  <p className="mt-6 text-sm font-medium text-red-600">
                    {errorCount} fields need attention
                  </p>
                )}

                {/* Apply Button */}
                <div className="mt-6">
                  <button
                    type="submit"
                    disabled={!isValid}
                    className="w-full rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500"
                  >
                    Apply for Transport Pass
                  </button>
                </div>

              </form>

              <p className="mt-5 text-center text-sm text-gray-500">
                Monthly Transport Fee: <strong>1,500 Tk</strong>
              </p>
            </div>
          ) : (
            <PassCard
              details={values}
              onApplyAgain={handleReset}
            />
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-4">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-gray-500">
          AIUB Transport Services | © 2026
        </div>
      </footer>
    </main>
  );
}
