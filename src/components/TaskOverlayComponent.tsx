import { Dispatch, RefObject, SetStateAction, useEffect, useRef, useState } from "react"
import { useClickOutside } from "@hooks/useClickOutside"
import { AbilityInterface } from "@interfaces/AbilityInterface"
import { Plus, Minus } from "lucide-react"
import Button from "./Button"
import { useQuery } from "@tanstack/react-query"
import { abilityService } from "@services/abilityService"

// Interface décrivant les props attendues par le composant TaskOverlay
export interface TaskOverlayInterface {
  open: boolean
  setOpen: Dispatch<SetStateAction<boolean>>
  onValidate: (abilities: AbilityInterface[]) => void
  onCancel: () => void
  selectedTasks: AbilityInterface[]
  buttonRef: RefObject<HTMLButtonElement | null>
}

const TaskOverlayComponent = ({ open, setOpen, onValidate, onCancel, selectedTasks, buttonRef }: TaskOverlayInterface) => {
  // Référence au conteneur principal de l'overlay, utile pour le clic extérieur
  const addTaskRef = useRef<HTMLDivElement | null>(null)

  // État local des tâches sélectionnées dans cette modale
  const [localSelected, setLocalSelected] = useState<AbilityInterface[]>([])

  // requête pour obtenir toutes les tâches
  const { data: abilityData } = useQuery({
    queryKey: ["abilities"],
    queryFn: async () => await abilityService.getAbilities(),
  })

  // Ferme la modale si l'utilisateur clique en dehors
  useClickOutside(addTaskRef, () => setOpen(false), buttonRef)

  // Lorsque la modale s’ouvre, on initialise les tâches locales
  // avec une copie des tâches déjà sélectionnées (évite les mutations directes)
  useEffect(() => {
    if (open) {
      setLocalSelected([...selectedTasks])
    }
  }, [open, selectedTasks])

  // Ajoute une tâche à la sélection locale si elle n'est pas déjà présente
  const addAbility = (ability: AbilityInterface) => {
    setLocalSelected((prev) => [...prev, abilityData?.find((a) => a.id === ability.id)!])
  }

  // Supprime une tâche de la sélection locale
  const removeAbility = (ability: AbilityInterface): void => {
    setLocalSelected((prev) => prev.filter((a) => a.id !== ability.id))
  }
  const handleValidate = () => {
    onValidate(localSelected)
    setOpen(false)
  }
  return (
    // Conteneur principal de la modale, masqué si `open` est false
    <div
      ref={addTaskRef}
      className={`${
        open ? "" : "hidden"
      } absolute right-0 z-50 mb-[70px] flex w-[90%] flex-col items-center border border-gray-300 bg-white shadow-lg`}
    >
      {/* Zone scrollable contenant toutes les tâches disponibles */}
      <div className="flex h-[600px] w-full flex-col gap-[10px] overflow-scroll pt-[10px]">
        {abilityData?.map((ability: AbilityInterface, index: number) => (
          <div key={index} className="flex w-full items-center justify-between px-[20px]">
            <p className="text-xl">{ability.name}</p>

            {/* Affiche un bouton "Minus" si la tâche est déjà sélectionnée, sinon un bouton "Plus" */}
            {localSelected.some((a) => a.id === ability.id) ? (
              <div onClick={() => removeAbility(ability)}>
                <Minus className="text-red-600" />
              </div>
            ) : (
              <div onClick={() => addAbility(ability)}>
                <Plus className="text-green-600" />
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Boutons de validation ou annulation, placés en bas de la modale */}
      <div className="mt-[20px] flex w-full flex-col items-center gap-4 px-5 pb-4">
        {/* Envoie la sélection vers le parent puis ferme la modale */}
        <Button color="blue" size="full" text="Valider" onClick={handleValidate} />
        <Button color="light-blue" size="full" text="Annuler" onClick={onCancel} ref={buttonRef} />
      </div>
    </div>
  )
}

export default TaskOverlayComponent
