interface Props {
  open: boolean;
}

export default function ReturnScreen({ open }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-neutral-950 text-white flex items-center justify-center z-50">

      <div className="w-[90%] max-w-md text-center">

        <h1 className="text-4xl font-bold">
          🧬 ChoiceDNA
        </h1>

        <p className="mt-6 text-xl">
          Come back tomorrow.
        </p>

        <div className="mt-10 bg-neutral-900 rounded-3xl p-6">

          <h2 className="text-2xl font-bold">
            Day 2 Unlocks In
          </h2>

          <p className="mt-4 text-4xl font-bold text-orange-500">
            23:59:59
          </p>

        </div>

        <div className="mt-10">

          <p className="text-neutral-300">
            Complete all 10 days to reveal
          </p>

          <h2 className="text-3xl font-bold mt-3 text-orange-400">
            YOUR CHOICE DNA
          </h2>

        </div>

      </div>

    </div>
  );
}