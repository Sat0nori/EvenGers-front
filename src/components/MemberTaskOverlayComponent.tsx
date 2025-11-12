import { useClickOutside } from "@hooks/useClickOutside"
import { CirclePlus, Minus, Plus, Star } from "lucide-react"
import { Dispatch, RefObject, SetStateAction, useEffect, useRef, useState } from "react"
import Button from "./Button"
import { useNavigate, useParams } from "react-router"
import { ProfileEventTaskInterface } from "@interfaces/ProfileEventTaskInterface"

export type AssignUserInTask = {
  ability_id: number
  users: ProfileEventTaskInterface[]
}

// Interface décrivant les props attendues par le composant EventTaskOverlayComponent
export interface EventTaskOverlayInterface {
  open: boolean
  setOpen: Dispatch<SetStateAction<boolean>>
  onValidate: (users: ProfileEventTaskInterface[], ability_id: number) => void
  onCancel: () => void
  selectedUsersInTask: AssignUserInTask[]
  selectedAbilityId: number
  availableUsers: ProfileEventTaskInterface[]
  buttonRef: RefObject<HTMLButtonElement | null>
}

const EventTaskOverlayComponent = ({
  open,
  setOpen,
  onValidate,
  onCancel,
  selectedUsersInTask,
  selectedAbilityId,
  availableUsers,
  buttonRef,
}: EventTaskOverlayInterface) => {
  const navigate = useNavigate()
  const { id } = useParams<string>()

  // Référence au conteneur principal de l'overlay, utile pour le clic extérieur
  const addUserRef = useRef<HTMLDivElement | null>(null)

  // État local des membres sélectionnées dans cette modale
  const [localSelected, setLocalSelected] = useState<ProfileEventTaskInterface[]>([])

  // Ferme overlay si l'utilisateur clique en dehors
  useClickOutside(addUserRef, () => setOpen(false), buttonRef)

  // Lorsque l'overlay s’ouvre, on initialise les membres
  // avec une copie des membres déjà sélectionnées (évite les mutations directes)
  useEffect(() => {
    if (open && selectedAbilityId !== null) {
      const group = selectedUsersInTask.find((g) => g.ability_id === selectedAbilityId)
      setLocalSelected(group?.users ?? [])
    }
  }, [open, selectedUsersInTask, selectedAbilityId])

  // Récupère les id des users qui sont assignés à une tâche
  // (Tableau qui garde tous les id des users de selectedUsersInTask)
  const alreadyAssignedIds = selectedUsersInTask.flatMap((group) => group.users.map((user) => user.userId))

  // Récupère les utilisateurs disponible (availableUsers) qui ne sont pas assignés à une tâches
  // (tableau qui garde seulement les users dont l'id n'est pas dans alreadyAssignedIds)

  const filteredUsers: ProfileEventTaskInterface[] = availableUsers.filter(
    (user: ProfileEventTaskInterface) => !alreadyAssignedIds.includes(user.userId),
  )

  // Ajoute un membre à la sélection locale s'il n'est pas déjà présent
  const addUser = (user: ProfileEventTaskInterface) => {
    if (!localSelected.some((u) => u.userId === user.userId)) {
      setLocalSelected((prev) => [...prev, user])
    }
  }

  // Supprime un membre de la sélection locale
  const removeUser = (user: ProfileEventTaskInterface): void => {
    setLocalSelected((prev) => prev.filter((u) => u.userId !== user.userId))
  }
  const handleValidate = () => {
    onValidate(localSelected, selectedAbilityId)
    setOpen(false)
  }

  return (
    // Conteneur principal de la modale, masqué si `open` est false
    <div
      ref={addUserRef}
      className={`${open ? "" : "hidden"} b absolute right-0 z-50 mb-[70px] flex w-[90%] flex-col items-center border border-gray-300 bg-white shadow-lg`}
    >
      {/* Zone scrollable contenant tous les membres disponibles */}
      <div className="flex h-[600px] w-full flex-col gap-[10px] overflow-scroll pt-[10px]">
        {filteredUsers.map((user: ProfileEventTaskInterface, index: number) => (
          <div key={index} className="w-full items-center justify-between px-[20px]">
            <div className="flex w-full items-center justify-between">
              <p className="text-xl">
                {user.userId} {user.firstname} {user.lastname}
              </p>

              {/* Affiche un bouton "Minus" si le membre est déjà sélectionnée, sinon un bouton "Plus" */}
              {localSelected.some((u) => u.userId === user.userId) ? (
                <div onClick={() => removeUser(user)}>
                  <Minus className="text-red-600" />
                </div>
              ) : (
                <div onClick={() => addUser(user)}>
                  <Plus className="text-green-600" />
                </div>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Star className={Math.ceil(user.averageScore ?? 0) >= 1 ? "fill-blue-700 text-gray-800" : "text-gray-600"} />
              <Star className={Math.ceil(user.averageScore ?? 0) >= 2 ? "fill-blue-700 text-gray-800" : "text-gray-600"} />
              <Star className={Math.ceil(user.averageScore ?? 0) >= 3 ? "fill-blue-700 text-gray-800" : "text-gray-600"} />
              <Star className={Math.ceil(user.averageScore ?? 0) >= 4 ? "fill-blue-700 text-gray-800" : "text-gray-600"} />
              <Star className={Math.ceil(user.averageScore ?? 0) >= 5 ? "fill-blue-700 text-gray-800" : "text-gray-600"} />
            </div>
          </div>
        ))}
      </div>
      {/* Boutons de validation ou annulation, placés en bas de la modale */}
      <div className="mt-[20px] flex w-full flex-col items-center gap-4 px-5 pb-4">
        {/* Bouton pour Demander des bénévoles */}
        <div className="flex flex-col items-center gap-2 text-2xl font-bold">
          <p>Demande de bénévoles</p>
          <CirclePlus className="h-9 w-9" onClick={() => navigate(`/event/${id}/notification`)} />
        </div>
        {/* Envoie la sélection vers le parent puis ferme la modale */}
        <Button color="blue" size="full" text="Valider" onClick={handleValidate} />
        <Button color="light-blue" size="full" text="Annuler" onClick={onCancel} ref={buttonRef} />
      </div>
    </div>
  )
}

export default EventTaskOverlayComponent
