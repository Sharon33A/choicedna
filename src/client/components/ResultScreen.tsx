interface Props {
  open: boolean;
  onContinue: () => void;
}

function Bar({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span>{label}</span>
        <span>{value}%</span>
      </div>

      <div className="bg-neutral-700 rounded-full h-3 overflow-hidden">
        <div
          className="bg-gradient-to-r from-orange-400 to-amber-500 h-3 rounded-full transition-all duration-700"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export default function ResultScreen({
  open,
  onContinue,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-gradient-to-br from-[#18181b] via-[#262626] to-[#44403c] text-white">

      <div className="max-w-md mx-auto px-6 py-10">

        <div className="rounded-3xl bg-neutral-900/90 border border-neutral-700 shadow-2xl p-7">

          <h1 className="text-3xl font-bold text-center">
            🎉 Day 1 Complete
          </h1>

          <div className="text-center mt-5 text-6xl animate-bounce">
            🏅
          </div>

          <h2 className="text-2xl font-bold text-center mt-4 text-amber-400">
            Compassionate Thinker
          </h2>

          <p className="text-center text-neutral-400 mt-2">
            Your ChoiceDNA Snapshot
          </p>

          <div className="mt-8 space-y-5">

            <Bar label="❤️ Empathy" value={82} />
            <Bar label="⚖ Fairness" value={68} />
            <Bar label="🧠 Logic" value={74} />
            <Bar label="🌱 Emotional Maturity" value={79} />

          </div>

          <div className="mt-8 rounded-2xl border border-amber-500 bg-amber-500/10 p-5">

            <h3 className="font-bold text-amber-300 text-lg">
              ⚠ Hidden Truth
            </h3>

            <p className="mt-4 leading-7 text-neutral-300">
              The child had already eaten earlier today.
              <br /><br />
              The beggar had not eaten for three days.
              <br /><br />
              There isn't always a perfect answer.
              Every decision reveals something about you.
            </p>

          </div>

          <div className="mt-6 rounded-2xl border border-emerald-500 bg-emerald-500/10 p-5">

            <h3 className="font-bold text-emerald-300 text-lg">
              🎁 Daily Reward
            </h3>

            <div className="mt-4 space-y-2">

              <p>⭐ +75 Reputation</p>

              <p>🏅 Humanity Guardian Badge Unlocked</p>

              <p>🔥 1 Day Streak Started</p>

            </div>

          </div>

          <div className="mt-6 rounded-2xl border border-pink-500 bg-pink-500/10 p-5">

            <h3 className="font-bold text-pink-300 text-lg">
              🌍 Community
            </h3>

            <div className="mt-4 space-y-2">

              <p>❤️ 42% chose Beggar</p>

              <p>👧 36% chose Child</p>

              <p>🤰 22% chose Pregnant Woman</p>

            </div>

            <p className="italic text-neutral-300 mt-5">
              "Hunger cannot wait."
            </p>

          </div>

          <div className="mt-8">

            <div className="flex justify-between text-sm mb-2">

              <span>Journey Progress</span>

              <span>10%</span>

            </div>

            <div className="bg-neutral-700 rounded-full h-4 overflow-hidden">

              <div className="bg-gradient-to-r from-emerald-400 to-green-500 h-4 rounded-full w-[10%]" />

            </div>

            <p className="text-center text-neutral-400 mt-2">
              Day 1 / 10
            </p>

          </div>

          <div className="mt-10 rounded-2xl border border-orange-500/40 bg-orange-500/10 p-5">

            <h3 className="text-lg font-bold text-orange-300">
              🚀 Next Unlock
            </h3>

            <p className="mt-3 leading-7 text-neutral-300">
              Your journey has only begun.
              <br />
              Continue to discover exclusive rewards, your Future Letter,
              special badges, and the Hall of Growth.
            </p>

          </div>

          <button
            onClick={onContinue}
            className="mt-8 w-full rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 py-4 text-lg font-bold transition hover:scale-[1.02] active:scale-95"
          >
            Continue Your Journey →
          </button>

        </div>

      </div>

    </div>
  );
}