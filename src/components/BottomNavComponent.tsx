import { House, Plus, Users } from "lucide-react"
import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { useUserStore } from "src/store/userStore"

const BottomNavComponent = () => {
  const { user } = useUserStore()
  const location = useLocation()
  const [activeTab, setActiveTab] = useState<string>("home")
  return (
    <nav className="fixed right-0 bottom-0 left-0 z-10 rounded-t-xl border-2 border-gray-200 bg-white">
      <div className="flex h-16 items-center justify-around px-4">
        <button
          onClick={() => setActiveTab("home")}
          className={`flex flex-col items-center ${activeTab === "home" ? "text-blue-500" : "text-gray-500"}`}
        >
          <Link to={"/"}>
            <House size={40} />
          </Link>
        </button>

        {user && ["ADMIN", "ORGANIZER"].includes(user?.role.name) && ["/"].includes(location.pathname) && (
          <button onClick={() => {}} className="-mt-6 cursor-pointer rounded-full border-4 border-white bg-blue-500 p-3 text-white">
            <Link to={`${location.pathname === "/" ? "/event/create" : "/member/profile/create"}`}>
              <Plus size={40} />
            </Link>
          </button>
        )}

        <button
          onClick={() => setActiveTab("profile")}
          className={`flex flex-col items-center ${activeTab === "profile" ? "text-blue-500" : "text-gray-500"}`}
        >
          <Link to={"/members"}>
            <Users size={40} />
          </Link>
        </button>
      </div>
    </nav>
  )
}

export default BottomNavComponent
