import { useNavigate, useParams } from "react-router-dom"
import { useForm } from "react-hook-form"
import { useMutation, useQuery } from "@tanstack/react-query"
import { typeService } from "@services/typeService"
import Button from "@components/Button"
import { TypeFormInputs } from "@interfaces/TypeInterface"
import { useState } from "react"
import Alert from "@components/Alert"

const TypeEdit = () => {
  const { id } = useParams<{ id: string }>()
  const [isAlert, setIsAlert] = useState<string>("")
  const navigate = useNavigate()

  // Récupération des données du type à modifier
  const { data: type } = useQuery({
    queryKey: ["type", id],
    queryFn: async () => await typeService.getTypeById(Number(id)),
    enabled: !!id,
  })

  // hook form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TypeFormInputs>({
    values: {
      name: type?.name ?? "",
    },
  })

  const updateTypeMutation = useMutation({
    mutationFn: (data: TypeFormInputs) => typeService.updateType(Number(id), { name: data.name.trim() }),
    onSuccess: () => {
      navigate("/admin")
    },
    onError: () => {
      setIsAlert("Erreur lors de la mise à jour")
    },
  })

  const onSubmit = (data: TypeFormInputs) => {
    updateTypeMutation.mutate(data)
  }

  return (
    <div className="flex w-full flex-1 flex-col gap-[20px] bg-white p-4">
      <h1 className="text-center text-2xl font-bold">Modifier le Type</h1>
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
            })}
            className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
          />
          {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
        </div>

        {isAlert && <Alert message={isAlert} type="error" />}

        <div className="mt-[20px] flex w-full flex-col items-center gap-4">
          <Button size="full" type="submit" color="blue" text="Modifier" />
          <Button size="full" type="button" color="red" onClick={() => navigate("/admin")} text="Annuler" />
        </div>
      </form>
    </div>
  )
}

export default TypeEdit
