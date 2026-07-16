interface Props {
  open: boolean;
}

export default function AnalysisScreen({ open }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950 text-white">
      <div className="w-[90%] max-w-md text-center">

        <h1 className="text-3xl font-bold mb-6">
          🧠 Analyzing Your Choice...
        </h1>

        <div className="w-full h-4 rounded-full bg-neutral-800 overflow-hidden">
          <div className="h-full bg-orange-500 animate-pulse w-full"></div>
        </div>

        <div className="mt-6 space-y-2 text-neutral-300">

          <p>✔ Evaluating empathy...</p>

          <p>✔ Evaluating fairness...</p>

          <p>✔ Evaluating reasoning...</p>

        </div>

      </div>
    </div>
  );
}