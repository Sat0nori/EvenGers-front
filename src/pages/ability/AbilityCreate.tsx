import { useForm, SubmitHandler } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { useMutation } from "@tanstack/react-query"
import { abilityService } from "@services/abilityService"
import { AbilityFormInputs } from "@interfaces/AbilityInterface"
import Button from "@components/Button"
import { useState } from "react"
import Alert from "@components/Alert"

const AbilityCreate = () => {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AbilityFormInputs>()
  const [isAlert, setIsAlert] = useState<string>("")

  const createAbilityMutation = useMutation({
    mutationFn: (data: AbilityFormInputs) => abilityService.createAbility(data),
    onSuccess: () => {
      navigate("/admin")
    },
    onError: () => {
      setIsAlert("Erreur lors de la création de la tâche")
    },
  })

  const onSubmit: SubmitHandler<AbilityFormInputs> = (data) => {
    createAbilityMutation.mutate(data)
  }

  const handleCancel = () => {
    navigate("/admin")
  }

  return (
    <div className="flex w-full flex-1 flex-col gap-[20px] bg-white p-4">
      <h1 className="text-center text-2xl font-bold">Nouvelle Tâche</h1>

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
          <Button size="full" type="submit" color="blue" text="Ajouter" />
          <Button size="full" type="button" color="red" onClick={handleCancel} text="Annuler" />
        </div>
      </form>
    </div>
  )
}

export default AbilityCreate
