import { useState } from "react";

interface Props {
  open: boolean;
  character: string;
  onSubmit: (reason: string) => void;
}

export default function ReasonModal({
  open,
  character,
  onSubmit,
}: Props) {
  const [reason, setReason] = useState("");

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-[90%] max-w-md">
        <h2 className="text-2xl font-bold mb-2">
          Why did you choose the {character}?
        </h2>

        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          maxLength={120}
          className="w-full h-32 border rounded-xl p-3"
          placeholder="Explain your decision..."
        />

        <p className="text-sm text-gray-500 mt-2">
          {120 - reason.length} characters left
        </p>

        <button
          onClick={() => onSubmit(reason)}
          className="mt-4 w-full bg-orange-600 text-white py-3 rounded-xl font-bold"
        >
          Submit
        </button>
      </div>
    </div>
  );
}