"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Mission } from "../types/mission";

/**
 * Version du schéma de store (pour migrations futures).
 * Incrémente ce nombre quand tu modifies la structure du state.
 */
const STORE_VERSION = 1;

/**
 * Clé de persistance dans localStorage.
 * Tu peux la changer (ex: "monapp:store:v1").
 */
const STORE_KEY = "app-store";

type MissionsState = {
  missions: Mission[]; // ← tableau vide au départ
};

type MissionsActions = {
  setMissions: (list: Mission[]) => void;
  addMission: (m: Mission) => void;
  updateMission: (m: Mission) => void;  // match par id
  removeMission: (id: string) => void;
  toggleMissionActive: (id: string) => void;
};

export type AppStore = MissionsState & MissionsActions;

/**
 * Store global unique, prêt pour la suite :
 * - persistance localStorage
 * - versioning/migrations
 * - partialize pour exclure des champs sensibles plus tard
 */
export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // ---- état initial ----
      missions: [],

      // ---- actions minimales ----
      __noop: () => set({ missions: get().missions }),
      __reset: () => set({ missions: [] }),

      // ---- actions missions ----
      setMissions: (list: Mission[]) => set({ missions: list }),
      addMission: (m: Mission) => set({ missions: [...get().missions, m] }),
      updateMission: (m: Mission) => set({ missions: get().missions.map((x) => (x.id === m.id ? m : x)) }),
      removeMission: (id: string) => set({ missions: get().missions.filter((x) => x.id !== id) }),
      toggleMissionActive: (id: string) => set({ missions: get().missions.map((x) => (x.id === id ? { ...x, active: !x.active } : x)) }),
    }),
    {
      name: STORE_KEY,
      version: STORE_VERSION,
      storage: createJSONStorage(() => localStorage),

      // Quand tu ajouteras des clés sensibles (ex: token), exclue-les ici.
      partialize: (state) => {
        // Pour l’instant on persiste tout l’état minimal.
        return { ...state };
      },

      // Hook prêt pour transformer l’état si tu changes la structure (quand tu incrémentes STORE_VERSION).
      migrate: (persistedState, version) => {
        if (version < 1) {
          // Exemple si tu venais d’une v0 : return { missions: [], ...persistedState };
        }
        return persistedState as AppStore;
      },
    }
  )
);
