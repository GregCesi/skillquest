"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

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

/**
 * État minimal — structure de base prête à évoluer.
 * _bootCount sert uniquement de témoin technique (tu peux l’ignorer).
 */
type BaseState = {
  _bootCount: number;
};

/**
 * Actions minimales — __noop pour tester l’écriture, __reset pour repartir proprement.
 */
type BaseActions = {
  __noop: () => void;
  __reset: () => void;
};

export type AppStore = BaseState & BaseActions;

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
      _bootCount: 0,

      // ---- actions minimales ----
      __noop: () => set({ _bootCount: get()._bootCount + 1 }),
      __reset: () => set({ _bootCount: 0 }),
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
          // Exemple si tu venais d’une v0 : return { _bootCount: 0, ...persistedState };
        }
        return persistedState as AppStore;
      },
    }
  )
);
