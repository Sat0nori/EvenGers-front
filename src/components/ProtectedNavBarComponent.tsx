import { Navigate, Outlet } from "react-router"
import NavBarComponent from "./NavBarComponent"
import BottomNavComponent from "./BottomNavComponent"
import { useAuthStore } from "src/store/authStore"
import { useUserStore } from "src/store/userStore"

const ProtectedNavBarComponent = () => {
  const { tokens } = useAuthStore()
  const { user } = useUserStore()

  return tokens && user ? (
    <div className="flex min-h-screen w-full flex-col items-center">
      <NavBarComponent user={user} />
      <BottomNavComponent />
      <Outlet />
    </div>
  ) : (
    <Navigate to="/login" />
  )
}

export default ProtectedNavBarComponent
