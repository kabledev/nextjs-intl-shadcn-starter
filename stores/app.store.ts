import { createStore } from "zustand/vanilla"

export type AppValues = {
  globalData: any | null
}

export type AppActions = {
  setState: (data: Partial<AppState>) => void
}

export type AppState = AppValues & AppActions

const defaultState: AppValues = {
  globalData: null,
}

export const createAppStore = (initialState?: Partial<AppState>) =>
  createStore<AppState>()((set) => ({
    ...defaultState,
    ...initialState,
    setState: (data) => set((state) => ({ ...state, ...data })),
  }))
