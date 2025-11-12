import { useState, useRef, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { AbilityInterface } from "@interfaces/AbilityInterface"
import { TypeInterface } from "@interfaces/TypeInterface"
import TaskOverlayComponent from "@components/TaskOverlayComponent"
import { useForm } from "react-hook-form"
import { useMutation, useQuery } from "@tanstack/react-query"
import { presetService } from "@services/presetService"
import { Trash2 } from "lucide-react"
import Button from "@components/Button"
import { PresetFormInputs } from "@interfaces/PresetInterface"
import { typeService } from "@services/typeService"
import Alert from "@components/Alert"

const PresetEdit = () => {
  // Récupération de l'identifiant du preset depuis l'URL
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const [selectedTasks, setSelectedTasks] = useState<AbilityInterface[]>([])
  const [showTaskOverlay, setShowTaskOverlay] = useState<boolean>(false)
  const [isAlert, setIsAlert] = useState<string>("")

  // Chargement du preset existant (avec type et tâches) à modifier
  const { data: preset } = useQuery({
    queryKey: ["preset", id],
    queryFn: async () => await presetService.getPresetById(Number(id)),
  })

  // peut être à mettre en store ? (pour gérer le cache)
  useEffect(() => {
    if (preset?.abilities) {
      setSelectedTasks(preset.abilities)
    }
  }, [preset])

  // Chargement des types
  const { data: types = [] } = useQuery({
    queryKey: ["typeList"],
    queryFn: async () => await typeService.getTypes(),
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PresetFormInputs>({
    values: {
      name: preset?.name ?? "",
      abilityIds: preset?.abilities.map((ability) => ability.id) ?? [],
      typeId: preset?.typeId ?? 0,
    },
  })

  // Mutation
  const updatePresetMutation = useMutation({
    mutationFn: (data: { name: string; abilityIds: number[]; typeId: number }) =>
      presetService.updatePreset(Number(id), {
        name: data.name.trim(),
        abilityIds: selectedTasks.map((task) => task.id),
        typeId: Number(data.typeId),
      }),
    onSuccess: () => {
      navigate("/admin")
    },
    onError: () => {
      setIsAlert("Erreur lors de la mise à jour du preset")
    },
  })

  // Soumission du formulaire
  const onPresetUpdate = (data: PresetFormInputs) => {
    updatePresetMutation.mutate(data)
  }

  return (
    <div className="mb-[90px] flex w-full flex-1 flex-col">
      <div className="flex flex-col gap-[20px] px-4 py-6">
        <h2 className="flex flex-col text-center text-2xl font-bold">Modifier le Pré-réglage</h2>

        {/* Formulaire hook-form */}
        <form onSubmit={handleSubmit(onPresetUpdate)} className="flex w-full flex-col gap-[20px]">
          {/* Sélecteur de type avec gestion d'erreur */}
          <div className="flex flex-col">
            <div className="flex flex-col gap-[10px]">
              <label htmlFor="type" className="text-lg font-medium">
                Type
              </label>
              <select
                {...register("typeId", { required: "Le type est obligatoire" })}
                className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
              >
                <option value="">Choisir un type</option>
                {types.map((type: TypeInterface) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>
            {errors.typeId && <p className="text-red-500">{errors.typeId.message}</p>}
          </div>

          {/* Champ texte pour saisir le nom du preset */}
          <div className="flex flex-col">
            <div className="flex flex-col gap-[10px]">
              <label htmlFor="name" className="text-lg font-medium">
                Nom
              </label>
              <input
                type="text"
                placeholder="Nom"
                {...register("name", { required: "Le nom est obligatoire" })}
                className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
              />
            </div>
            {errors.name && <p className="text-red-600">{errors.name.message}</p>}
          </div>

          {/* Liste des tâches ajoutées */}
          {selectedTasks && (
            <ul className="flex flex-col gap-[15px]">
              {selectedTasks.map((task: AbilityInterface) => (
                <li key={task.id} className="flex items-center justify-between">
                  <span>{task.name}</span>
                  <button onClick={() => setSelectedTasks((prev) => prev.filter((tasks) => tasks.id !== task.id))} aria-label="Supprimer la tâche">
                    <Trash2 size={20} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {isAlert && <Alert message={isAlert} type="error" />}

          {/* Bouton pour ouvrir la modale d'ajout de tâche */}
          <Button type="button" color="light-green" size="full" text="Ajouter une tâche" onClick={() => setShowTaskOverlay(true)} />
          <div className="mt-[20px] flex w-full flex-col items-center gap-4">
            <Button type="submit" color="blue" size="full" text="Valider" />
            <Button type="button" color="red" size="full" text="Annuler" onClick={() => navigate("/admin")} />
          </div>
        </form>
      </div>

      {/* Composant modale pour choisir les tâches */}
      <TaskOverlayComponent
        open={showTaskOverlay}
        setOpen={setShowTaskOverlay}
        onValidate={(selected) => setSelectedTasks(selected)}
        onCancel={() => setShowTaskOverlay(false)}
        selectedTasks={selectedTasks}
        buttonRef={buttonRef}
      />
    </div>
  )
}

export default PresetEdit
