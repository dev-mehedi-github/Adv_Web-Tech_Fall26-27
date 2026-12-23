
import { getPasswordStrength } from "../validate";

interface StrengthMeterProps {
  password: string;
}

export default function StrengthMeter({
  password,
}: StrengthMeterProps) {
  if (!password) return null;

  const strength = getPasswordStrength(password);

  const styles = {
    weak: {
      width: "w-1/3",
      color: "bg-red-500",
      text: "Weak",
      textColor: "text-red-600",
    },
    medium: {
      width: "w-2/3",
      color: "bg-yellow-400",
      text: "Medium",
      textColor: "text-yellow-600",
    },
    strong: {
      width: "w-full",
      color: "bg-green-500",
      text: "Strong",
      textColor: "text-green-600",
    },
  };

  const current = styles[strength];

  return (
    <div className="mt-2">
      <div className="h-1.5 w-full rounded-full bg-gray-200">
        <div
          className={`h-1.5 rounded-full transition-all ${current.width} ${current.color}`}
        />
      </div>

      <p className={`mt-1 text-xs ${current.textColor}`}>
        Password strength: {current.text}
      </p>
    </div>
  );
}
