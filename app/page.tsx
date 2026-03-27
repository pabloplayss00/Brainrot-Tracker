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
    accentSoft: string;
    text: string;
    inputBg: string;
    border: string;
    button: string;
  }
> = {
  Default: {
    pageBg: "bg-zinc-950",
    panelBg: "bg-zinc-900",
    cardBg: "bg-white",
    accent: "from-zinc-700 to-zinc-500",
    accentSoft: "bg-zinc-100",
    text: "text-white",
    inputBg: "bg-zinc-900",
    border: "border-zinc-700",
    button: "bg-zinc-900 text-white",
  },
  Gold: {
    pageBg: "bg-amber-950",
    panelBg: "bg-amber-900/40",
    cardBg: "bg-white",
    accent: "from-yellow-500 to-amber-600",
    accentSoft: "bg-amber-100",
    text: "text-white",
    inputBg: "bg-amber-950",
    border: "border-amber-700",
    button: "bg-amber-600 text-white",
  },
  Diamond: {
    pageBg: "bg-cyan-950",
    panelBg: "bg-cyan-900/40",
    cardBg: "bg-white",
    accent: "from-cyan-400 to-sky-600",
    accentSoft: "bg-cyan-100",
    text: "text-white",
    inputBg: "bg-cyan-950",
    border: "border-cyan-700",
    button: "bg-cyan-600 text-white",
  },
  Rainbow: {
    pageBg: "bg-slate-950",
    panelBg: "bg-slate-900/40",
    cardBg: "bg-white",
    accent: "from-pink-500 via-violet-500 to-cyan-500",
    accentSoft: "bg-pink-100",
    text: "text-white",
    inputBg: "bg-slate-950",
    border: "border-slate-700",
    button: "bg-violet-600 text-white",
  },
  Heaven: {
    pageBg: "bg-sky-950",
    panelBg: "bg-sky-900/40",
    cardBg: "bg-white",
    accent: "from-sky-300 to-white",
    accentSoft: "bg-sky-100",
    text: "text-white",
    inputBg: "bg-sky-950",
    border: "border-sky-700",
    button: "bg-sky-500 text-white",
  },
  Galaxy: {
    pageBg: "bg-indigo-950",
    panelBg: "bg-indigo-900/40",
    cardBg: "bg-white",
    accent: "from-fuchsia-500 to-indigo-600",
    accentSoft: "bg-indigo-100",
    text: "text-white",
    inputBg: "bg-indigo-950",
    border: "border-indigo-700",
    button: "bg-indigo-600 text-white",
  },
  Zombie: {
    pageBg: "bg-lime-950",
    panelBg: "bg-lime-900/40",
    cardBg: "bg-white",
    accent: "from-lime-500 to-green-700",
    accentSoft: "bg-lime-100",
    text: "text-white",
    inputBg: "bg-lime-950",
    border: "border-lime-700",
    button: "bg-lime-600 text-white",
  },
  Dreamy: {
    pageBg: "bg-purple-950",
    panelBg: "bg-purple-900/40",
    cardBg: "bg-white",
    accent: "from-purple-400 to-pink-400",
    accentSoft: "bg-purple-100",
    text: "text-white",
    inputBg: "bg-purple-950",
    border: "border-purple-700",
    button: "bg-purple-600 text-white",
  },
  Halloween: {
    pageBg: "bg-orange-950",
    panelBg: "bg-orange-900/40",
    cardBg: "bg-white",
    accent: "from-orange-500 to-black",
    accentSoft: "bg-orange-100",
    text: "text-white",
    inputBg: "bg-orange-950",
    border: "border-orange-700",
    button: "bg-orange-600 text-white",
  },
  Carnival: {
    pageBg: "bg-rose-950",
    panelBg: "bg-rose-900/40",
    cardBg: "bg-white",
    accent: "from-rose-500 to-yellow-500",
    accentSoft: "bg-rose-100",
    text: "text-white",
    inputBg: "bg-rose-950",
    border: "border-rose-700",
    button: "bg-rose-600 text-white",
  },
  Aqua: {
    pageBg: "bg-teal-950",
    panelBg: "bg-teal-900/40",
    cardBg: "bg-white",
    accent: "from-teal-400 to-cyan-500",
    accentSoft: "bg-teal-100",
    text: "text-white",
    inputBg: "bg-teal-950",
    border: "border-teal-700",
    button: "bg-teal-600 text-white",
  },
  Neon: {
    pageBg: "bg-fuchsia-950",
    panelBg: "bg-fuchsia-900/40",
    cardBg: "bg-white",
    accent: "from-fuchsia-500 to-emerald-400",
    accentSoft: "bg-fuchsia-100",
    text: "text-white",
    inputBg: "bg-fuchsia-950",
    border: "border-fuchsia-700",
    button: "bg-fuchsia-600 text-white",
  },
  Chocolate: {
    pageBg: "bg-amber-950",
    panelBg: "bg-stone-900/40",
    cardBg: "bg-white",
    accent: "from-amber-800 to-stone-700",
    accentSoft: "bg-amber-100",
    text: "text-white",
    inputBg: "bg-stone-950",
    border: "border-stone-700",
    button: "bg-stone-700 text-white",
  },
  Lovely: {
    pageBg: "bg-pink-950",
    panelBg: "bg-pink-900/40",
    cardBg: "bg-white",
    accent: "from-pink-400 to-rose-500",
    accentSoft: "bg-pink-100",
    text: "text-white",
    inputBg: "bg-pink-950",
    border: "border-pink-700",
    button: "bg-pink-500 text-white",
  },
  Toxic: {
    pageBg: "bg-green-950",
    panelBg: "bg-green-900/40",
    cardBg: "bg-white",
    accent: "from-green-400 to-lime-500",
    accentSoft: "bg-green-100",
    text: "text-white",
    inputBg: "bg-green-950",
    border: "border-green-700",
    button: "bg-green-600 text-white",
  },
  Darkness: {
    pageBg: "bg-black",
    panelBg: "bg-zinc-900/60",
    cardBg: "bg-white",
    accent: "from-zinc-900 to-purple-900",
    accentSoft: "bg-zinc-100",
    text: "text-white",
    inputBg: "bg-black",
    border: "border-zinc-700",
    button: "bg-zinc-800 text-white",
  },
  Christmas: {
    pageBg: "bg-emerald-950",
    panelBg: "bg-emerald-900/40",
    cardBg: "bg-white",
    accent: "from-red-500 to-emerald-500",
    accentSoft: "bg-emerald-100",
    text: "text-white",
    inputBg: "bg-emerald-950",
    border: "border-emerald-700",
    button: "bg-emerald-600 text-white",
  },
  Void: {
    pageBg: "bg-violet-950",
    panelBg: "bg-violet-900/40",
    cardBg: "bg-white",
    accent: "from-violet-700 to-black",
    accentSoft: "bg-violet-100",
    text: "text-white",
    inputBg: "bg-violet-950",
    border: "border-violet-700",
    button: "bg-violet-700 text-white",
  },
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
    const availableCount = mutationAvailability[mutation];
    acc[mutation] = {
      ownedIds: Array.from({ length: availableCount }, (_, i) => i + 1 <= 8 ? i + 1 : -1).filter(
        (id) => id !== -1
      ),
    };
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
        const parsed = JSON.parse(saved) as TrackerData;
        setTracker(parsed);
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tracker));
  }, [tracker, loaded]);

  const theme = mutationThemes[selectedMutation];

  const mutationBrainrots = useMemo(() => {
    const availableCount = mutationAvailability[selectedMutation];
    return starterBrainrots
      .filter((b) => b.id <= availableCount)
      .filter((b) => b.name.toLowerCase().includes(search.toLowerCase()));
  }, [selectedMutation, search]);

  const ownedForSelected = tracker[selectedMutation]?.ownedIds ?? [];
  const ownedCount = ownedForSelected.length;
  const availableCount = mutationAvailability[selectedMutation];
  const basePaintTarget = Math.max(0, availableCount - 5);
  const percent = Math.round((ownedCount / availableCount) * 100);
  const canPaintBase = ownedCount >= basePaintTarget;

  const toggleOwned = (mutation: MutationName, id: number) => {
    setTracker((prev) => {
      const currentIds = prev[mutation].ownedIds;
      const exists = currentIds.includes(id);

      return {
        ...prev,
        [mutation]: {
          ownedIds: exists
            ? currentIds.filter((ownedId) => ownedId !== id)
            : [...currentIds, id].sort((a, b) => a - b),
        },
      };
    });
  };

  const resetMutation = (mutation: MutationName) => {
    setTracker((prev) => ({
      ...prev,
      [mutation]: { ownedIds: [] },
    }));
  };

  if (!loaded) {
    return (
      <main className="min-h-screen bg-zinc-950 text-white p-6">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl bg-white/10 p-6">Loading tracker...</div>
        </div>
      </main>
    );
  }

  return (
    <main className={`min-h-screen ${theme.pageBg} ${theme.text} p-6 transition-colors duration-300`}>
      <div className="mx-auto max-w-7xl">
        <div className={`rounded-3xl bg-gradient-to-r ${theme.accent} p-6 shadow-xl`}>
          <h1 className="text-3xl font-bold">Fortnite Steal a Brain Rot Tracker</h1>
          <p className="mt-2 text-white/90">
            Track each mutation separately, check paint targets, and manage traits.
          </p>
        </div>

        <div className="mt-6 grid gap-4 xl:grid-cols-4">
          <div className={`${theme.panelBg} rounded-2xl p-4`}>
            <p className="text-sm text-zinc-300">Selected mutation</p>
            <p className="mt-2 text-3xl font-semibold">{selectedMutation}</p>
          </div>
          <div className={`${theme.panelBg} rounded-2xl p-4`}>
            <p className="text-sm text-zinc-300">Owned in mutation</p>
            <p className="mt-2 text-3xl font-semibold">
              {ownedCount}/{availableCount}
            </p>
          </div>
          <div className={`${theme.panelBg} rounded-2xl p-4`}>
            <p className="text-sm text-zinc-300">Base paint target</p>
            <p className="mt-2 text-3xl font-semibold">{basePaintTarget}</p>
          </div>
          <div className={`${theme.panelBg} rounded-2xl p-4`}>
            <p className="text-sm text-zinc-300">Progress</p>
            <p className="mt-2 text-3xl font-semibold">{percent}%</p>
          </div>
        </div>

        <div className="mt-6 rounded-3xl bg-white text-zinc-900 p-5 shadow-sm">
          <div className="flex flex-wrap items-center gap-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search brainrots in selected mutation"
              className="min-w-[260px] flex-1 rounded-2xl border border-zinc-300 px-4 py-3 outline-none"
            />

            <select
              value={selectedMutation}
              onChange={(e) => setSelectedMutation(e.target.value as MutationName)}
              className="rounded-2xl border border-zinc-300 px-4 py-3 outline-none"
            >
              {mutations.map((mutation) => (
                <option key={mutation} value={mutation}>
                  {mutation}
                </option>
              ))}
            </select>

            <button
              onClick={() => resetMutation(selectedMutation)}
              className="rounded-2xl border border-zinc-300 px-4 py-3"
            >
              Reset mutation
            </button>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3 xl:grid-cols-4">
            {mutations.map((mutation) => {
              const count = tracker[mutation].ownedIds.length;
              const total = mutationAvailability[mutation];
              const target = total - 5;
              const done = count >= target;

              return (
                <button
                  key={mutation}
                  onClick={() => setSelectedMutation(mutation)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    selectedMutation === mutation
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-200 bg-zinc-50 hover:bg-zinc-100"
                  }`}
                >
                  <p className="font-semibold">{mutation}</p>
                  <p className="mt-1 text-sm opacity-80">
                    {count}/{total} collected
                  </p>
                  <p className="mt-1 text-xs opacity-70">
                    Paint target: {target}
                  </p>
                  <p className="mt-2 text-xs font-medium">
                    {done ? "Base ready" : "Still collecting"}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl bg-white text-zinc-900 p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold">{selectedMutation} Collection</h2>
                <p className="text-sm text-zinc-500">
                  {availableCount} available brainrots in this mutation
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-zinc-500">Base paint status</p>
                <p className={`text-lg font-semibold ${canPaintBase ? "text-green-600" : "text-orange-600"}`}>
                  {canPaintBase ? "Ready to paint base" : `${basePaintTarget - ownedCount} left`}
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {mutationBrainrots.map((brainrot) => {
                const isOwned = ownedForSelected.includes(brainrot.id);

                return (
                  <div key={`${selectedMutation}-${brainrot.id}`} className="rounded-3xl border border-zinc-200 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold">{brainrot.name}</h3>
                        <p className="mt-1 text-sm text-zinc-500">{brainrot.tier}</p>
                        <p className="mt-1 text-sm text-zinc-500">
                          Mutation: {selectedMutation}
                        </p>
                      </div>
                      <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium">
                        #{brainrot.id}
                      </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between rounded-2xl bg-zinc-50 p-3">
                      <div>
                        <p className="text-xs text-zinc-500">Collected</p>
                        <p className="text-xl font-semibold">{isOwned ? "Yes" : "No"}</p>
                      </div>
                      <button
                        onClick={() => toggleOwned(selectedMutation, brainrot.id)}
                        className={`rounded-xl px-4 py-2 ${theme.button}`}
                      >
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
              <p className="mt-1 text-sm text-zinc-300">
                Money-boost traits for brainrots
              </p>

              <div className="mt-4 space-y-3">
                {traits.map((trait) => (
                  <div
                    key={trait}
                    className="flex items-center justify-between rounded-2xl bg-white/10 p-3"
                  >
                    <span className="font-medium">{trait}</span>
                    <span className="rounded-full bg-white/20 px-3 py-1 text-sm">
                      x{traitMultipliers[trait]}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs text-zinc-300">
                Edit the multiplier numbers at the top of the file if your exact values are different.
              </p>
            </div>

            <div className="rounded-3xl bg-white text-zinc-900 p-5 shadow-sm">
              <h2 className="text-2xl font-bold">Mutation Rules</h2>
              <div className="mt-4 space-y-3 text-sm text-zinc-600">
                <div className="rounded-2xl bg-zinc-50 p-3">
                  Total available in <strong>{selectedMutation}</strong>: {availableCount}
                </div>
                <div className="rounded-2xl bg-zinc-50 p-3">
                  Need <strong>5 less than total</strong> to paint your base
                </div>
                <div className="rounded-2xl bg-zinc-50 p-3">
                  Base target for <strong>{selectedMutation}</strong>: {basePaintTarget}
                </div>
                <div className="rounded-2xl bg-zinc-50 p-3">
                  Current collected: {ownedCount}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}