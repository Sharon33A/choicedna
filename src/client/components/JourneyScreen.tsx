interface Props {
  open: boolean;
  onContinue: () => void;
}

export default function JourneyScreen({
  open,
  onContinue,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#111827] text-white">

      <div className="max-w-md mx-auto px-6 py-10">

        <h1 className="text-3xl font-bold text-center">
          🌟 Your Journey Continues
        </h1>

        <div className="mt-8 rounded-2xl border border-amber-500 bg-amber-500/10 p-5">

          <h3 className="text-xl font-bold text-amber-300">
            💌 Future Letter
          </h3>

          <p className="mt-4 text-neutral-300 leading-7">
            Your Future Letter is being written...
            <br /><br />
            Every decision adds another page to your story.
          </p>

          <div className="mt-5 rounded-xl bg-neutral-800 p-4 border border-amber-500/40">

            <h4 className="font-semibold text-amber-300">
              🔒 Final Unlock
            </h4>

            <p className="mt-2 text-sm text-neutral-300">
              Complete all <b>10 Days</b> to unlock your personalized
              Future Letter and complete ChoiceDNA Report.
            </p>

          </div>

        </div>

        <div className="mt-6 rounded-2xl border border-emerald-500 bg-emerald-500/10 p-5">

          <h3 className="font-bold text-xl text-emerald-300">
            🏅 Special Badge Earned
          </h3>

          <p className="mt-4 text-neutral-300">
            <b>Future Builder</b> Badge unlocked.
          </p>

          <p className="mt-2 text-sm text-neutral-400">
            Every badge becomes part of your permanent ChoiceDNA journey.
          </p>

        </div>

        <div className="mt-6 rounded-2xl border border-violet-500 bg-violet-500/10 p-5">

          <h3 className="text-xl font-bold text-violet-300">
            🏆 Hall of Growth
            <span className="text-sm text-neutral-400">
              {" "}
              (Preview)
            </span>
          </h3>

          <p className="mt-2 text-sm text-neutral-300">
            Complete your 10-Day journey to appear among the community's
            top decision makers.
          </p>

          <div className="mt-5 space-y-3">

            <div className="flex justify-between rounded-xl bg-neutral-800 p-3">
              <div>
                <p>🥇 Ava</p>
                <p className="text-xs text-neutral-400">
                  10 Day Streak • Legend
                </p>
              </div>

              <p className="text-yellow-400 font-bold">
                98%
              </p>
            </div>

            <div className="flex justify-between rounded-xl bg-neutral-800 p-3">
              <div>
                <p>🥈 Leo</p>
                <p className="text-xs text-neutral-400">
                  Guardian
                </p>
              </div>

              <p className="font-bold">
                96%
              </p>
            </div>

            <div className="flex justify-between rounded-xl bg-neutral-800 p-3">
              <div>
                <p>🥉 Maya</p>
                <p className="text-xs text-neutral-400">
                  Visionary
                </p>
              </div>

              <p className="font-bold">
                95%
              </p>
            </div>

          </div>

          <div className="mt-5 rounded-xl border border-dashed border-emerald-500 p-4">

            <p className="font-semibold">
              👤 You
            </p>

            <p className="mt-2">
              🏅 Future Builder Badge
            </p>

            <p>
              🔥 Current Streak:
              <b> 1 / 10 Days</b>
            </p>

            <p className="mt-3 text-sm text-emerald-300">
              Complete your 10-Day journey to earn your place here.
            </p>

          </div>

        </div>

        <button
          onClick={onContinue}
          className="w-full mt-8 rounded-xl bg-orange-500 py-4 font-bold hover:bg-orange-600"
        >
          Continue →
        </button>

      </div>

    </div>
  );
}