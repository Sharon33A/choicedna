import { scenarios } from "../data/scenarios";

type Props = {
  onPlay: () => void;
};

export default function Home({ onPlay }: Props) {
  const scenario = scenarios[0]!;

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center px-6">

      <h1 className="text-5xl font-black tracking-tight">
        THE CHOICE
      </h1>

      <p className="mt-4 text-neutral-400 text-center max-w-md">
        Every decision shapes who you become.
      </p>

      <div className="mt-10 rounded-3xl bg-neutral-900 border border-neutral-800 p-8 w-full max-w-md">

        <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
          Today's Dilemma
        </p>

        <h2 className="text-3xl font-bold mt-2">
          {scenario.title}
        </h2>

        <p className="mt-3 text-neutral-300">
          {scenario.description}
        </p>

        <div className="flex justify-center gap-8 text-5xl mt-8">

          {scenario.characters.map((c) => (
            <div
              key={c.id}
              className="flex flex-col items-center"
            >
              <span>{c.emoji}</span>

              <span className="text-xs mt-2 text-neutral-400">
                {c.name}
              </span>
            </div>
          ))}

        </div>

        <button
          onClick={onPlay}
          className="mt-10 w-full rounded-2xl bg-orange-500 hover:bg-orange-400 transition py-4 font-bold text-lg"
        >
          Play
        </button>

      </div>

    </div>
  );
}