
export interface FormValues {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  pickupSlot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

export type FormFaults = Partial<
  Record<keyof FormValues, string>
>;

export const initialValues: FormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  pickupSlot: "",
  months: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

// route-verified
export function validate(values: FormValues): FormFaults {
  const faults: FormFaults = {};

  if (!/^[A-Za-z ]{3,}$/.test(values.fullName.trim())) {
    faults.fullName = "Enter your full name (letters only)";
  }

  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId)) {
    faults.studentId = "ID must look like 23-51234-1";
  }

  if (!/^[^\s@]+@student\.aiub\.edu$/.test(values.email)) {
    faults.email = "Use your AIUB student email";
  }

  if (!/^01[3-9]\d{8}$/.test(values.mobile)) {
    faults.mobile = "Enter a valid BD mobile number";
  }

  if (!values.route) {
    faults.route = "Select a route";
  }

  if (!values.pickupSlot) {
    faults.pickupSlot = "Choose a pickup slot";
  }

  const months = Number(values.months);

  if (
    values.months === "" ||
    !Number.isInteger(months) ||
    months < 1 ||
    months > 6
  ) {
    faults.months = "Months must be 1 to 6";
  }

  if (
    values.password.length < 8 ||
    !/[A-Z]/.test(values.password) ||
    !/\d/.test(values.password)
  ) {
    faults.password = "Weak password";
  }

  if (
    !values.confirmPassword ||
    values.confirmPassword !== values.password
  ) {
    faults.confirmPassword = "Passwords do not match";
  }

  if (!values.terms) {
    faults.terms = "You must accept the transport rules";
  }

  return faults;
}

export function getPasswordStrength(password: string) {
  const hasLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);

  if (!hasLength) return "weak";

  if (hasUppercase && hasNumber) return "strong";

  return "medium";
}
