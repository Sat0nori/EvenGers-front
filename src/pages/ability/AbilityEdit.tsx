import { useForm, SubmitHandler } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom"
import { useMutation, useQuery } from "@tanstack/react-query"
import { abilityService } from "@services/abilityService"
import Button from "@components/Button"
import { AbilityFormInputs } from "@interfaces/AbilityInterface"
import { useState } from "react"
import Alert from "@components/Alert"

const AbilityEdit = () => {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const [isAlert, setIsAlert] = useState<string>("")

  // Chargement de l’ability existante à modifier
  const { data: ability } = useQuery({
    queryKey: ["ability", id],
    queryFn: async () => await abilityService.getAbilityById(Number(id)),
    enabled: !!id,
  })

  // hook form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AbilityFormInputs>({ values: { name: ability?.name ?? "" } })

  const updateAbilityMutation = useMutation({
    mutationFn: (data: AbilityFormInputs) => abilityService.updateAbility(Number(id), { name: data.name.trim() }),
    onSuccess: () => {
      navigate("/admin")
    },
    onError: () => {
      setIsAlert("Erreur lors de la mise à jour")
    },
  })

  const onSubmit: SubmitHandler<AbilityFormInputs> = (data) => {
    updateAbilityMutation.mutate(data)
  }

  const handleCancel = () => {
    navigate("/admin")
  }

  return (
    <div className="flex w-full flex-1 flex-col gap-[20px] bg-white p-4">
      <h1 className="text-center text-2xl font-bold">Modifier la Tâche</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-[20px]">
        <div>
          <label htmlFor="name" className="mb-1 block text-lg font-medium">
            Nom de la Tâche
          </label>
          <input
            type="text"
            placeholder="Nom de la Tâche"
            {...register("name", {
              required: "Le nom est requis",
              maxLength: {
                value: 50,
                message: "Le nom ne doit pas dépasser 50 caractères",
              },
            })}
            className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
          />
          {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
        </div>

        {isAlert && <Alert message={isAlert} type="error" />}

        <div className="mt-[20px] flex w-full flex-col items-center gap-4">
          <Button size="full" type="submit" color="blue" text="Modifer" />
          <Button size="full" type="button" color="red" onClick={handleCancel} text="Annuler" />
        </div>
      </form>
    </div>
  )
}

export default AbilityEdit
