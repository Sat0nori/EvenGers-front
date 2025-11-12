import { useState, useRef } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft, Bell, Check, Eye, EyeClosed, LogOut, X } from "lucide-react"
import { useClickOutside } from "@hooks/useClickOutside"
import { useMutation, useQuery } from "@tanstack/react-query"
import { notificationService } from "@services/notificationService"
import { NotificationInterface } from "@interfaces/NotificationInterface"
import { useNavigate, useLocation } from "react-router-dom"
import { UserPayload } from "@interfaces/UserInterface"
interface userNavbarInterface {
  user: UserPayload
}

const NavbarComponent = ({ user }: userNavbarInterface) => {
  const [open, setOpen] = useState<boolean>(false)
  const [openNotif, setOpenNotif] = useState<boolean>(false)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const notifRef = useRef<HTMLButtonElement | null>(null)
  const menuNotifRef = useRef<HTMLDivElement | null>(null)
  useClickOutside(menuRef, () => setOpen(false), buttonRef)
  useClickOutside(menuNotifRef, () => setOpenNotif(false), notifRef)
  const location = useLocation()
  const navigate = useNavigate()

  const getNotif = useQuery({
    queryKey: ["getNotif"],
    queryFn: async () => await notificationService.getNotifsByUser(user.user.id),
    staleTime: 0,
  })

  const changeStatus = useMutation({
    mutationFn: (id: number) => notificationService.changeStatus(id),
    onSuccess: () => {
      getNotif.refetch()
    },
    onError: (error) => {
      console.log(error)
    },
  })

  const deleteNotif = useMutation<void, Error, { id: number; userId: number }>({
    mutationFn: ({ id, userId }) => notificationService.deleteNotif(id, userId),
    onSuccess: () => {
      getNotif.refetch()
    },
    onError: (error) => {
      console.log(error)
    },
  })

  const handleStatus = (id: number) => {
    changeStatus.mutate(id)
  }

  const handleDelete = (id: number) => {
    deleteNotif.mutate({ id, userId: user.user.id })
  }

  return (
    <div className="w-full border-b border-gray-200 bg-white">
      <nav className="w-full px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex w-full items-center justify-between">
            {/* Title */}
            <ArrowLeft
              size="32"
              className={`cursor-pointer text-gray-700 ${["/", "/members"].includes(location.pathname) ? "invisible" : "visible"}`}
              onClick={() => navigate(-1)}
            />
            <div className="flex w-full items-center justify-center pl-11 text-2xl">
              <Link to={"/"}>
                <div className="border-b-2 border-gray-900 font-medium text-gray-900">EvenGers</div>
              </Link>
            </div>

            {/* Cloche */}
            <div className="flex items-center gap-[10px]">
              <button onClick={() => setOpenNotif(!openNotif)} ref={notifRef}>
                <Bell />
              </button>

              {/* Avatar */}
              <div className="relative">
                <button onClick={() => setOpen(!open)} ref={buttonRef} className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200">
                  <span className="text-sm font-medium text-gray-600">
                    {user.profile.firstname.substring(0, 1)}
                    {user.profile.lastname.substring(0, 1)}
                  </span>
                </button>
              </div>
            </div>

            {/* Dropdown Profil*/}
            <div className={`${open ? "" : "hidden"} absolute top-12 right-0 z-50 mt-2 w-48 rounded-md bg-white shadow-lg`} ref={menuRef}>
              <div className="flex w-full items-center border-b border-gray-300 pb-2">
                <div className="ml-3 w-full px-4">
                  <div className="text-base font-medium text-gray-800">
                    {user.profile.firstname} {user.profile.lastname}
                  </div>
                  <div className="text-sm font-medium text-gray-500">
                    {user?.role.name === "MEMBER"
                      ? "Membre"
                      : user?.role.name === "VOLUNTEER"
                        ? "Bénévole"
                        : user?.role.name === "ORGANIZER"
                          ? "Organisateur"
                          : user?.role.name.toLowerCase()}
                  </div>
                </div>
              </div>
              <div className="py-1">
                <Link to={`/member/${user?.user.id}`}>
                  <div className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setOpen(!open)}>
                    Mon Profil
                  </div>
                </Link>
                <Link to={"/myEvents"}>
                  <div className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setOpen(!open)}>
                    Mes évènements
                  </div>
                </Link>
                <Link to={"/admin"}>
                  <div className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setOpen(!open)}>
                    Mode Admin
                  </div>
                </Link>
                <Link to={"/login"}>
                  <div className="flex gap-2 px-4 py-2 text-sm text-red-600 hover:bg-gray-100" onClick={() => setOpen(!open)}>
                    Déconnexion <LogOut />
                  </div>
                </Link>
              </div>
            </div>

            {/* Dropdown Notification */}
            <div
              className={`${openNotif ? "" : "hidden"} absolute top-12 right-5 z-50 mt-4 w-[90%] rounded-md border bg-white shadow-lg`}
              ref={menuNotifRef}
            >
              {getNotif.data?.length === 0 && <h2 className="flex justify-center">Aucune notifications</h2>}
              {getNotif.data &&
                getNotif.data.map((item: NotificationInterface, index) => (
                  <div
                    key={index}
                    className={`${item.userHasNotifications?.[0].isRead ? "bg-gray-400" : ""} flex h-20 flex-col items-end border-b px-1`}
                  >
                    <div className="flex w-full justify-between">
                      <p>{item.name}</p>
                      <X size={24} onClick={() => handleDelete(item.id)} />
                    </div>
                    <p className="w-full">{item.description}</p>
                    <div className="flex w-full justify-end">
                      {item.type === "VOLUNTEERREQUEST" && (
                        <div className="flex w-full justify-center gap-8">
                          <button className="flex text-green-400">
                            <Check />
                            Disponible
                          </button>
                          <button className="flex text-red-400">
                            <X />
                            Indisponible
                          </button>
                        </div>
                      )}
                      {item.userHasNotifications?.[0].isRead ? (
                        <EyeClosed onClick={() => handleStatus(item.id)} />
                      ) : (
                        <Eye onClick={() => handleStatus(item.id)} />
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default NavbarComponent
