import { useForm, SubmitHandler } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { useMutation } from "@tanstack/react-query"
import { typeService } from "@services/typeService"
import Button from "@components/Button"
import { TypeFormInputs } from "@interfaces/TypeInterface"
import { useState } from "react"
import Alert from "@components/Alert"

const TypeCreate = () => {
  const navigate = useNavigate()
  const [isAlert, setIsAlert] = useState<string>("")

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TypeFormInputs>()

  const createTypeMutation = useMutation({
    mutationFn: (data: TypeFormInputs) => typeService.createType({ name: data.name.trim() }),
    onSuccess: () => {
      navigate("/admin")
    },
    onError: () => {
      setIsAlert("Erreur lors de la création du type")
    },
  })

  const onSubmit: SubmitHandler<TypeFormInputs> = (data) => {
    createTypeMutation.mutate(data)
  }

  return (
    <div className="flex w-full flex-1 flex-col gap-[20px] bg-white p-4">
      <h1 className="text-center text-2xl font-bold">Nouveau Type</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-[20px]">
        <div className="flex flex-col gap-[5px]">
          <label htmlFor="name" className="block text-lg font-medium">
            Nom
          </label>
          <input
            id="name"
            type="text"
            placeholder="Nom"
            {...register("name", {
              required: "Le nom est requis",
              maxLength: {
                value: 50,
                message: "Le nom ne doit pas dépasser 50 caractères",
              },
            })}
            className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
          />
          {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
        </div>

        {isAlert && <Alert message={isAlert} type="error" />}

        <div className="mt-[20px] flex w-full flex-col items-center gap-4">
          <Button size="full" type="submit" color="blue" text="Ajouter" />
          <Button size="full" type="button" color="red" onClick={() => navigate("/admin")} text="Annuler" />
        </div>
      </form>
    </div>
  )
}

export default TypeCreate
