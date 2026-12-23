
import type { FormValues } from "../validate";

interface PassCardProps {
  details: FormValues;
  onApplyAgain: () => void;
}

export default function PassCard({
  details,
  onApplyAgain,
}: PassCardProps) {
  const totalFee = Number(details.months) * 1500;

  return (
    <div className="mx-auto max-w-2xl rounded-lg border border-gray-200 border-t-4 border-t-green-500 bg-white p-6 shadow-md sm:p-8">
      <div className="mb-6 text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl text-green-600">
          ✓
        </div>

        <h2 className="text-2xl font-bold text-gray-800">
          Application Successful!
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Your transport pass application has been submitted successfully.
        </p>
      </div>

      <div className="space-y-4 rounded-md bg-gray-50 p-5">
        <h3 className="border-b border-gray-200 pb-3 font-semibold text-gray-800">
          Transport Pass Details
        </h3>

        <div className="flex justify-between gap-3 text-sm">
          <span className="text-gray-500">Full Name</span>
          <span className="text-right font-medium">{details.fullName}</span>
        </div>

        <div className="flex justify-between gap-3 text-sm">
          <span className="text-gray-500">Student ID</span>
          <span className="text-right font-medium">{details.studentId}</span>
        </div>

        <div className="flex justify-between gap-3 text-sm">
          <span className="text-gray-500">Route</span>
          <span className="text-right font-medium">{details.route}</span>
        </div>

        <div className="flex justify-between gap-3 text-sm">
          <span className="text-gray-500">Pickup Slot</span>
          <span className="text-right font-medium">{details.pickupSlot}</span>
        </div>

        <div className="flex justify-between gap-3 text-sm">
          <span className="text-gray-500">Months</span>
          <span className="text-right font-medium">
            {details.months} Month(s)
          </span>
        </div>

        <div className="flex justify-between gap-3 border-t border-gray-200 pt-4 text-sm">
          <span className="text-gray-500">Monthly Fare</span>
          <span className="font-medium">1,500 Tk</span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="font-bold text-gray-800">
            Total fare payable
          </span>

          <span className="text-xl font-bold text-green-600">
            {totalFee.toLocaleString("en-BD")} Tk
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onApplyAgain}
        className="mt-6 w-full rounded-md bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Apply Again
      </button>
    </div>
  );
}
