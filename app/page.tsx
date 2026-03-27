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

type Brainrot = {
  id: number;
  name: string;
  tier: Tier;
  mutation: string;
  owned: number;
};

const STORAGE_KEY = "fortnite-brainrot-tracker-v1";

const mutations = [
  "Default",
  "Gold",
  "Diamond",
  "Rainbow",
  "Heaven",
  "Galaxy",
  "Zombie",
  "Dreamy",
  "Ice & Fire",
  "Carnival",
  "Aqua",
  "Neon",
  "Halloween",
  "Chocolate",
  "Lovely",
  "Toxic",
  "Darkness",
  "Christmas",
  "Void",
];

const starterBrainrots: Brainrot[] = Array.from({ length: 214 }, (_, i) => ({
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
  mutation: mutations[i % mutations.length],
  owned: i < 8 ? 1 : 0,
}));

export default function Page() {
  const [brainrots, setBrainrots] = useState<Brainrot[]>(starterBrainrots);
  const [search, setSearch] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Brainrot[];
        setBrainrots(parsed);
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(brainrots));
  }, [brainrots, loaded]);

  const filtered = useMemo(() => {
    return brainrots.filter((b) =>
      b.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [brainrots, search]);

  const ownedUnique = brainrots.filter((b) => b.owned > 0).length;
  const totalOwned = brainrots.reduce((sum, b) => sum + b.owned, 0);
  const progress = Math.round((ownedUnique / 214) * 100);

  const updateOwned = (id: number, change: number) => {
    setBrainrots((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, owned: Math.max(0, b.owned + change) } : b
      )
    );
  };

  const resetAll = () => {
    setBrainrots(starterBrainrots);
    localStorage.removeItem(STORAGE_KEY);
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
    <main className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl bg-gradient-to-r from-fuchsia-600 to-violet-600 p-6 shadow-xl">
          <h1 className="text-3xl font-bold">Fortnite Steal a Brain Rot Tracker</h1>
          <p className="mt-2 text-white/90">
            Track all 214 brainrots, mutations, and your collection progress.
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl bg-white/10 p-4">
            <p className="text-sm text-zinc-300">Owned unique</p>
            <p className="mt-2 text-3xl font-semibold">{ownedUnique}/214</p>
          </div>
          <div className="rounded-2xl bg-white/10 p-4">
            <p className="text-sm text-zinc-300">Total copies</p>
            <p className="mt-2 text-3xl font-semibold">{totalOwned}</p>
          </div>
          <div className="rounded-2xl bg-white/10 p-4">
            <p className="text-sm text-zinc-300">Completion</p>
            <p className="mt-2 text-3xl font-semibold">{progress}%</p>
          </div>
          <div className="rounded-2xl bg-white/10 p-4">
            <p className="text-sm text-zinc-300">Save status</p>
            <p className="mt-2 text-lg font-semibold">Saved on this device</p>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search brainrots"
            className="w-full rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none"
          />
          <button
            onClick={resetAll}
            className="rounded-2xl border border-zinc-700 bg-zinc-900 px-4 py-3 whitespace-nowrap"
          >
            Reset
          </button>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((b) => (
            <div key={b.id} className="rounded-3xl bg-white text-zinc-900 p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">{b.name}</h2>
                  <p className="mt-1 text-sm text-zinc-500">
                    {b.tier} · {b.mutation}
                  </p>
                </div>
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium">
                  #{b.id}
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl bg-zinc-50 p-3">
                <div>
                  <p className="text-xs text-zinc-500">Owned</p>
                  <p className="text-2xl font-semibold">{b.owned}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => updateOwned(b.id, -1)}
                    className="rounded-xl border border-zinc-300 px-4 py-2"
                  >
                    -
                  </button>
                  <button
                    onClick={() => updateOwned(b.id, 1)}
                    className="rounded-xl bg-zinc-900 px-4 py-2 text-white"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}