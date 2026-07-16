interface Props {
  open: boolean;
}

export default function LetterScreen({ open }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-gradient-to-br from-[#18181b] via-[#262626] to-[#44403c] text-white">

      <div className="max-w-md mx-auto px-6 py-10">

        <div className="rounded-3xl bg-neutral-900 border border-neutral-700 shadow-2xl p-7">

          <div className="text-center text-6xl">
            🚀
          </div>

          <h1 className="text-3xl font-bold text-center mt-5">
            Journey Unlocked
          </h1>

          <p className="text-center text-neutral-400 mt-2">
            Every choice shapes your ChoiceDNA.
          </p>

          {/* Future Letter */}

          <div className="mt-8 rounded-2xl border border-amber-500 bg-amber-500/10 p-5">

            <h2 className="text-xl font-bold text-amber-300">
              💌 Future Letter
            </h2>

            <p className="mt-4 leading-7 text-neutral-300">
              Your Future Letter is still being written...
              <br /><br />
              Every day you play adds another page to your story.
            </p>

            <div className="mt-5 rounded-xl bg-neutral-800 p-4">

              <p className="font-semibold text-amber-300">
                🔒 Unlock after Day 10
              </p>

              <p className="mt-2 text-sm text-neutral-300">
                Receive your personalized Future Letter together with your complete ChoiceDNA Report.
              </p>

            </div>

          </div>

          {/* Badge */}

          <div className="mt-6 rounded-2xl border border-emerald-500 bg-emerald-500/10 p-5">

            <h2 className="text-xl font-bold text-emerald-300">
              🏅 Special Badge Earned
            </h2>

            <p className="mt-4">
              <span className="font-bold text-white">
                Future Builder
              </span>{" "}
              unlocked.
            </p>

            <p className="mt-2 text-neutral-300">
              Continue your journey to unlock more exclusive badges.
            </p>

          </div>

          {/* Leaderboard */}

          <div className="mt-6 rounded-2xl border border-violet-500 bg-violet-500/10 p-5">

            <h2 className="text-xl font-bold text-violet-300">
              🏆 Hall of Growth
            </h2>

            <p className="mt-2 text-sm text-neutral-300">
              Top players who completed all 10 days.
            </p>

            <div className="mt-5 space-y-3">

              <div className="flex justify-between bg-neutral-800 rounded-xl p-3">
                <span>🥇 Ava</span>
                <span>100%</span>
              </div>

              <div className="flex justify-between bg-neutral-800 rounded-xl p-3">
                <span>🥈 Leo</span>
                <span>98%</span>
              </div>

              <div className="flex justify-between bg-neutral-800 rounded-xl p-3">
                <span>🥉 Maya</span>
                <span>96%</span>
              </div>

              <div className="flex justify-between bg-neutral-800 rounded-xl border border-dashed border-emerald-500 p-3">

                <span>
                  👤 You
                </span>

                <span className="text-emerald-300">
                  Day 1 / 10
                </span>

              </div>

            </div>

          </div>

          {/* Daily Hook */}

          <div className="mt-6 rounded-2xl border border-cyan-500 bg-cyan-500/10 p-5">

            <h2 className="text-xl font-bold text-cyan-300">
              🔥 Come Back Tomorrow
            </h2>

            <p className="mt-3 leading-7 text-neutral-300">
              A brand new moral dilemma unlocks every day.
              <br /><br />
              Build your streak.
              Unlock your report.
              Earn legendary badges.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}