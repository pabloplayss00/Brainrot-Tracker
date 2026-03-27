"use client";

import { useEffect, useMemo, useState } from "react";

type Tier =
  | "Common"
  | "Rare"
  | "Epic"
  | "Legendary"
  | "Mythic"
  | "Brainrot God"
  | "Secret";

type TraitName =
  | "Glitch"
  | "Lightning"
  | "Frozen"
  | "Skibidi"
  | "Firework"
  | "Pumpkin"
  | "Wave"
  | "Cupid";

type MutationName =
  | "Default"
  | "Gold"
  | "Diamond"
  | "Rainbow"
  | "Heaven"
  | "Galaxy"
  | "Zombie"
  | "Dreamy"
  | "Halloween"
  | "Carnival"
  | "Aqua"
  | "Neon"
  | "Chocolate"
  | "Lovely"
  | "Toxic"
  | "Darkness"
  | "Christmas"
  | "Void";

type Brainrot = {
  id: number;
  name: string;
  tier: Tier;
};

type MutationCollection = {
  ownedIds: number[];
};

type TrackerData = Record<MutationName, MutationCollection>;

const STORAGE_KEY = "fortnite-brainrot-mutation-tracker-v2";

const TOTAL_BRAINROTS = 219;

const mutationAvailability: Record<MutationName, number> = {
  Default: 219,
  Gold: 177,
  Diamond: 177,
  Rainbow: 196,
  Heaven: 197,
  Galaxy: 194,
  Zombie: 194,
  Dreamy: 194,
  Halloween: 100,
  Carnival: 194,
  Aqua: 194,
  Neon: 194,
  Chocolate: 197,
  Lovely: 203,
  Toxic: 197,
  Darkness: 194,
  Christmas: 165,
  Void: 197,
};

const traitMultipliers: Record<TraitName, number> = {
  Glitch: 1.5,
  Lightning: 1.75,
  Frozen: 2,
  Skibidi: 2.25,
  Firework: 2.5,
  Pumpkin: 2.75,
  Wave: 3,
  Cupid: 3.25,
};

const mutationThemes: Record<
  MutationName,
  {
    pageBg: string;
    panelBg: string;
    cardBg: string;
    accent: string;
    text: string;
    button: string;
  }
> = {
  Default: { pageBg: "bg-zinc-950", panelBg: "bg-zinc-900", cardBg: "bg-white", accent: "from-zinc-700 to-zinc-500", text: "text-white", button: "bg-zinc-900 text-white" },
  Gold: { pageBg: "bg-amber-950", panelBg: "bg-amber-900/40", cardBg: "bg-white", accent: "from-yellow-500 to-amber-600", text: "text-white", button: "bg-amber-600 text-white" },
  Diamond: { pageBg: "bg-cyan-950", panelBg: "bg-cyan-900/40", cardBg: "bg-white", accent: "from-cyan-400 to-sky-600", text: "text-white", button: "bg-cyan-600 text-white" },
  Rainbow: { pageBg: "bg-slate-950", panelBg: "bg-slate-900/40", cardBg: "bg-white", accent: "from-pink-500 via-violet-500 to-cyan-500", text: "text-white", button: "bg-violet-600 text-white" },
  Heaven: { pageBg: "bg-sky-950", panelBg: "bg-sky-900/40", cardBg: "bg-white", accent: "from-sky-300 to-white", text: "text-white", button: "bg-sky-500 text-white" },
  Galaxy: { pageBg: "bg-indigo-950", panelBg: "bg-indigo-900/40", cardBg: "bg-white", accent: "from-fuchsia-500 to-indigo-600", text: "text-white", button: "bg-indigo-600 text-white" },
  Zombie: { pageBg: "bg-lime-950", panelBg: "bg-lime-900/40", cardBg: "bg-white", accent: "from-lime-500 to-green-700", text: "text-white", button: "bg-lime-600 text-white" },
  Dreamy: { pageBg: "bg-purple-950", panelBg: "bg-purple-900/40", cardBg: "bg-white", accent: "from-purple-400 to-pink-400", text: "text-white", button: "bg-purple-600 text-white" },
  Halloween: { pageBg: "bg-orange-950", panelBg: "bg-orange-900/40", cardBg: "bg-white", accent: "from-orange-500 to-black", text: "text-white", button: "bg-orange-600 text-white" },
  Carnival: { pageBg: "bg-rose-950", panelBg: "bg-rose-900/40", cardBg: "bg-white", accent: "from-rose-500 to-yellow-500", text: "text-white", button: "bg-rose-600 text-white" },
  Aqua: { pageBg: "bg-teal-950", panelBg: "bg-teal-900/40", cardBg: "bg-white", accent: "from-teal-400 to-cyan-500", text: "text-white", button: "bg-teal-600 text-white" },
  Neon: { pageBg: "bg-fuchsia-950", panelBg: "bg-fuchsia-900/40", cardBg: "bg-white", accent: "from-fuchsia-500 to-emerald-400", text: "text-white", button: "bg-fuchsia-600 text-white" },
  Chocolate: { pageBg: "bg-amber-950", panelBg: "bg-stone-900/40", cardBg: "bg-white", accent: "from-amber-800 to-stone-700", text: "text-white", button: "bg-stone-700 text-white" },
  Lovely: { pageBg: "bg-pink-950", panelBg: "bg-pink-900/40", cardBg: "bg-white", accent: "from-pink-400 to-rose-500", text: "text-white", button: "bg-pink-500 text-white" },
  Toxic: { pageBg: "bg-green-950", panelBg: "bg-green-900/40", cardBg: "bg-white", accent: "from-green-400 to-lime-500", text: "text-white", button: "bg-green-600 text-white" },
  Darkness: { pageBg: "bg-black", panelBg: "bg-zinc-900/60", cardBg: "bg-white", accent: "from-zinc-900 to-purple-900", text: "text-white", button: "bg-zinc-800 text-white" },
  Christmas: { pageBg: "bg-emerald-950", panelBg: "bg-emerald-900/40", cardBg: "bg-white", accent: "from-red-500 to-emerald-500", text: "text-white", button: "bg-emerald-600 text-white" },
  Void: { pageBg: "bg-violet-950", panelBg: "bg-violet-900/40", cardBg: "bg-white", accent: "from-violet-700 to-black", text: "text-white", button: "bg-violet-700 text-white" },
};

const mutations = Object.keys(mutationAvailability) as MutationName[];
const traits = Object.keys(traitMultipliers) as TraitName[];

const starterBrainrots: Brainrot[] = Array.from({ length: TOTAL_BRAINROTS }, (_, i) => ({
  id: i + 1,
  name: `Brainrot ${i + 1}`,
  tier:
    i % 7 === 0
      ? "Secret"
      : i % 6 === 0
      ? "Brainrot God"
      : i % 5 === 0
      ? "Mythic"
      : i % 4 === 0
      ? "Legendary"
      : i % 3 === 0
      ? "Epic"
      : i % 2 === 0
      ? "Rare"
      : "Common",
}));

function createInitialTracker(): TrackerData {
  return mutations.reduce((acc, mutation) => {
    acc[mutation] = { ownedIds: [] };
    return acc;
  }, {} as TrackerData);
}

export default function Page() {
  const [tracker, setTracker] = useState<TrackerData>(createInitialTracker());
  const [search, setSearch] = useState("");
  const [selectedMutation, setSelectedMutation] = useState<MutationName>("Default");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setTracker(JSON.parse(saved) as TrackerData);
      } catch {}
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tracker));
    }
  }, [tracker, loaded]);

  const theme = mutationThemes[selectedMutation];
  const availableCount = mutationAvailability[selectedMutation];
  const basePaintTarget = availableCount - 5;
  const ownedForSelected = tracker[selectedMutation]?.ownedIds ?? [];
  const ownedCount = ownedForSelected.length;
  const percent = Math.round((ownedCount / availableCount) * 100);

  const mutationBrainrots = useMemo(() => {
    return starterBrainrots
      .filter((b) => b.id <= availableCount)
      .filter((b) => b.name.toLowerCase().includes(search.toLowerCase()));
  }, [availableCount, search]);

  const toggleOwned = (id: number) => {
    setTracker((prev) => {
      const current = prev[selectedMutation].ownedIds;
      const exists = current.includes(id);
      return {
        ...prev,
        [selectedMutation]: {
          ownedIds: exists ? current.filter((x) => x !== id) : [...current, id].sort((a, b) => a - b),
        },
      };
    });
  };

  return (
    <main className={`min-h-screen ${theme.pageBg} ${theme.text} p-6`}>
      <div className="mx-auto max-w-7xl">
        <div className={`rounded-3xl bg-gradient-to-r ${theme.accent} p-6 shadow-xl`}>
          <h1 className="text-3xl font-bold">Fortnite Steal a Brain Rot Tracker</h1>
          <p className="mt-2 text-white/90">
            Separate mutation tracking, paint targets, and trait multipliers.
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          <div className={`${theme.panelBg} rounded-2xl p-4`}>
            <p className="text-sm text-zinc-300">Selected mutation</p>
            <p className="mt-2 text-3xl font-semibold">{selectedMutation}</p>
          </div>
          <div className={`${theme.panelBg} rounded-2xl p-4`}>
            <p className="text-sm text-zinc-300">Collected</p>
            <p className="mt-2 text-3xl font-semibold">{ownedCount}/{availableCount}</p>
          </div>
          <div className={`${theme.panelBg} rounded-2xl p-4`}>
            <p className="text-sm text-zinc-300">Paint target</p>
            <p className="mt-2 text-3xl font-semibold">{basePaintTarget}</p>
          </div>
          <div className={`${theme.panelBg} rounded-2xl p-4`}>
            <p className="text-sm text-zinc-300">Progress</p>
            <p className="mt-2 text-3xl font-semibold">{percent}%</p>
          </div>
        </div>

        <div className="mt-6 rounded-3xl bg-white text-zinc-900 p-5 shadow-sm">
          <div className="flex flex-wrap gap-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search brainrots"
              className="min-w-[260px] flex-1 rounded-2xl border border-zinc-300 px-4 py-3 outline-none"
            />
            <select
              value={selectedMutation}
              onChange={(e) => setSelectedMutation(e.target.value as MutationName)}
              className="rounded-2xl border border-zinc-300 px-4 py-3 outline-none"
            >
              {mutations.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3 xl:grid-cols-4">
            {mutations.map((m) => (
              <button
                key={m}
                onClick={() => setSelectedMutation(m)}
                className={`rounded-2xl border p-4 text-left ${selectedMutation === m ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-200 bg-zinc-50"}`}
              >
                <p className="font-semibold">{m}</p>
                <p className="mt-1 text-sm opacity-80">
                  {(tracker[m]?.ownedIds ?? []).length}/{mutationAvailability[m]}
                </p>
                <p className="mt-1 text-xs opacity-70">Paint target: {mutationAvailability[m] - 5}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl bg-white text-zinc-900 p-5 shadow-sm">
            <h2 className="mb-4 text-2xl font-bold">{selectedMutation} Collection</h2>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {mutationBrainrots.map((brainrot) => {
                const isOwned = ownedForSelected.includes(brainrot.id);
                return (
                  <div key={`${selectedMutation}-${brainrot.id}`} className="rounded-3xl border border-zinc-200 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold">{brainrot.name}</h3>
                        <p className="mt-1 text-sm text-zinc-500">{brainrot.tier}</p>
                      </div>
                      <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium">#{brainrot.id}</span>
                    </div>
                    <div className="mt-5 flex items-center justify-between rounded-2xl bg-zinc-50 p-3">
                      <div>
                        <p className="text-xs text-zinc-500">Collected</p>
                        <p className="text-xl font-semibold">{isOwned ? "Yes" : "No"}</p>
                      </div>
                      <button onClick={() => toggleOwned(brainrot.id)} className={`rounded-xl px-4 py-2 ${theme.button}`}>
                        {isOwned ? "Remove" : "Add"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            <div className={`${theme.panelBg} rounded-3xl p-5`}>
              <h2 className="text-2xl font-bold">Traits</h2>
              <div className="mt-4 space-y-3">
                {traits.map((trait) => (
                  <div key={trait} className="flex items-center justify-between rounded-2xl bg-white/10 p-3">
                    <span className="font-medium">{trait}</span>
                    <span className="rounded-full bg-white/20 px-3 py-1 text-sm">x{traitMultipliers[trait]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white text-zinc-900 p-5 shadow-sm">
              <h2 className="text-2xl font-bold">Mutation Rules</h2>
              <div className="mt-4 space-y-3 text-sm text-zinc-600">
                <div className="rounded-2xl bg-zinc-50 p-3">Available in {selectedMutation}: {availableCount}</div>
                <div className="rounded-2xl bg-zinc-50 p-3">Need 5 less than total to paint your base</div>
                <div className="rounded-2xl bg-zinc-50 p-3">Target for this mutation: {basePaintTarget}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}