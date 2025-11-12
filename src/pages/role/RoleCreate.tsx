import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { roleService } from "@services/roleService"
import { RoleFormInputs } from "@interfaces/RoleInterface"
import { useMutation } from "@tanstack/react-query"
import Button from "@components/Button"
import Alert from "@components/Alert"
import { useState } from "react"

const RoleCreate = () => {
  const navigate = useNavigate()
  const [isAlert, setIsAlert] = useState<string>("")

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RoleFormInputs>()

  const createRoleMutation = useMutation({
    mutationFn: (data: RoleFormInputs) => roleService.createRole(data),
    onSuccess: () => {
      navigate("/admin")
    },
    onError: () => {
      setIsAlert("Erreur lors de la création du rôle")
    },
  })

  const onRoleCreate = (data: RoleFormInputs) => {
    createRoleMutation.mutate({
      ...data,
      level: Number(data.level),
    })
  }

  return (
    <div className="mb-[90px] flex w-full flex-col gap-[20px] p-4">
      <h2 className="text-center text-3xl font-bold">Nouveau Rôle</h2>

      <form onSubmit={handleSubmit(onRoleCreate)} className="flex flex-col gap-[20px]">
        {/* Nom */}
        <div className="flex flex-col gap-1">
          <label className="text-lg font-medium">Nom</label>
          <div className="flex items-center gap-2">
            <input
              {...register("name", {
                required: "Le nom est obligatoire",
                maxLength: { value: 50, message: "50 caractères max" },
              })}
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
              placeholder="Nom du rôle"
            />
          </div>
          {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
        </div>

        {/* Niveau de permission */}
        <div className="flex flex-col gap-1">
          <label className="text-lg font-medium">Niveau de permission (1-99)</label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={1}
              max={99}
              {...register("level", {
                required: "Le niveau est obligatoire",
                min: { value: 1, message: "Min. 1" },
                max: { value: 99, message: "Max. 99" },
              })}
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
              placeholder="Niveau"
            />
          </div>
          {errors.level && <p className="text-sm text-red-500">{errors.level.message}</p>}
        </div>

        {isAlert && <Alert message={isAlert} type="error" />}

        {/* Boutons */}
        <div className="mt-[20px] flex w-full flex-col items-center gap-4">
          <Button size="full" type="submit" color="blue" text="Ajouter" />
          <Button size="full" type="button" color="red" onClick={() => navigate("/admin")} text="Annuler" />
        </div>
      </form>
    </div>
  )
}

export default RoleCreate
