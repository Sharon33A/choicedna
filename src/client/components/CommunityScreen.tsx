interface Props {
  open: boolean;
  onContinue: () => void;
}

export default function CommunityScreen({
  open,
  onContinue,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-neutral-950 text-white flex items-center justify-center">
      <div className="w-[90%] max-w-md bg-neutral-900 rounded-3xl p-8">

        <h1 className="text-3xl font-bold text-center">
          🌍 Community Results
        </h1>

        <div className="mt-8 space-y-4">

          <div className="flex justify-between">
            <span>🧔 Beggar</span>
            <span>42%</span>
          </div>

          <div className="flex justify-between">
            <span>👧 Child</span>
            <span>36%</span>
          </div>

          <div className="flex justify-between">
            <span>🤰 Pregnant</span>
            <span>22%</span>
          </div>

        </div>

        <div className="mt-8 bg-neutral-800 rounded-xl p-4">

          <h2 className="font-bold mb-2">
            ❤️ Top Community Reason
          </h2>

          <p className="text-neutral-300">
            Hunger cannot wait.
            Life comes before comfort.
          </p>

        </div>

        <div className="mt-6 flex justify-between text-orange-400">

          <span>❤️ 2.4K</span>

          <span>💬 318</span>

          <span>🔥 Trending</span>

        </div>

        <button
          onClick={onContinue}
          className="mt-8 w-full bg-orange-600 rounded-xl py-3 font-bold"
        >
          Continue
        </button>

      </div>
    </div>
  );
}