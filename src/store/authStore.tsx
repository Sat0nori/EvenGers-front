import { create } from "zustand"
import { persist } from "zustand/middleware"
export interface AuthInterface {
  access_token: string
  refresh_token?: string
}

interface StoreState {
  tokens: AuthInterface
  addToken: (tokens: AuthInterface) => void
}

export const useAuthStore = create<StoreState>()(
  persist(
    (set) => ({
      tokens: { access_token: "", refresh_token: "" },
      addToken: (tokens) => set({ tokens }),
    }),
    {
      name: "tokens",
      partialize: (state) => ({ tokens: state.tokens }),
    },
  ),
)
