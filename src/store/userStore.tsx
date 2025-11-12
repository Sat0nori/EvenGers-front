import { UserPayload } from "@interfaces/UserInterface"
import { create } from "zustand"
import { persist } from "zustand/middleware"

interface UserState {
  user: UserPayload | null
  setUser: (user: UserPayload) => void
  clearUser: () => void
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      clearUser: () => set({ user: null }),
    }),
    {
      name: "user-storage",
    },
  ),
)
