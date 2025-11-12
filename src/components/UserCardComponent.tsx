import { ProfileInterface } from "@interfaces/ProfileInterface"
import { Crown, Speech } from "lucide-react"
interface UserCardInterface {
  user: ProfileInterface
}

const UserCardComponent = ({ user }: UserCardInterface) => {
  return (
    <div className="flex h-[42px] w-full items-center px-[20px]">
      <div className="flex items-center gap-[10px]">
        <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-gray-200">
          <p className="text-xl">
            {user.firstname.substring(0, 1)}
            {user.lastname.substring(0, 1)}
          </p>
        </div>
        {user.user.role.name === "ADMIN" ? (
          <Crown size={32} className="text-yellow-500" />
        ) : (
          user.user.role.name != "ADMIN" && <Speech size={32} className={user.user.role.name === "ORGANIZER" ? "text-black" : "invisible"} />
        )}
      </div>
      <p className="w-full pl-[15px] text-xl">
        {user.firstname} {user.lastname.toUpperCase()}
      </p>
    </div>
  )
}

export default UserCardComponent
