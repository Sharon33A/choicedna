interface Props {
  open: boolean;
}

export default function LetterScreen({ open }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-gradient-to-br from-[#18181b] via-[#262626] to-[#44403c] text-white">

      <div className="max-w-md mx-auto min-h-screen flex items-center px-6 py-10">

        <div className="w-full rounded-3xl border border-amber-400 bg-neutral-900 shadow-2xl p-8">

          <div className="text-center text-6xl animate-bounce">
            💌
          </div>

          <h1 className="text-3xl font-bold text-center mt-5 text-amber-300">
            A Letter From Your Future Self
          </h1>

          <p className="text-center text-neutral-400 mt-2">
            This is just the beginning...
          </p>

          <div className="mt-8 rounded-2xl bg-neutral-800 p-6 leading-8 text-neutral-200">

            <p>Dear Future Me,</p>

            <br />

            <p>
              Today I was asked to make a decision with limited information.
            </p>

            <br />

            <p>
              I couldn't save everyone.
              I simply chose the person I believed needed help the most.
            </p>

            <br />

            <p>
              Later I discovered that reality was more complicated than I first imagined.
            </p>

            <br />

            <p>
              That reminded me that real life is rarely black and white.
              Every decision carries uncertainty, responsibility, and compassion.
            </p>

            <br />

            <p>
              If I continue choosing with empathy, fairness, and thoughtful reasoning,
              I won't just improve my score...
            </p>

            <br />

            <p className="text-amber-300 font-semibold text-lg text-center">
              "The choices I make today quietly become the person I am tomorrow."
            </p>

            <br />

            <p>
              Tomorrow another difficult choice awaits.
            </p>

            <br />

            <p className="italic text-neutral-400">
              — Your Future Self
            </p>

          </div>

          <div className="mt-8 rounded-2xl border border-purple-500 bg-purple-500/10 p-5">

            <h2 className="text-xl font-bold text-purple-300 text-center">
              🔒 Final Unlock
            </h2>

            <p className="mt-4 text-center text-neutral-300 leading-7">
              Complete all <span className="text-amber-300 font-bold">10 Days</span>
              <br />
              to receive your personalized
              <br />
              <span className="text-amber-300 font-semibold">
                ChoiceDNA Personality Report
              </span>
              <br />
              and your complete
              <br />
              <span className="text-emerald-300 font-semibold">
                Future Letter.
              </span>
            </p>

          </div>

          <div className="mt-8 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 p-[2px]">

            <div className="rounded-2xl bg-neutral-900 py-4">

              <p className="text-center font-bold text-lg">
                🌅 See You Tomorrow
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}