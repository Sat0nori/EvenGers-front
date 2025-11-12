import { useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom"
import { useMutation, useQuery } from "@tanstack/react-query"
import { roleService } from "@services/roleService"
import Button from "@components/Button"
import { RoleFormInputs } from "@interfaces/RoleInterface"
import { useState } from "react"
import Alert from "@components/Alert"

const RoleEdit = () => {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const [isAlert, setIsAlert] = useState<string>("")

  // Récupération des données du rôle à modifier
  const { data: role } = useQuery({
    queryKey: ["roleList", id],
    queryFn: async () => await roleService.getRoleById(Number(id)),
    enabled: !!id,
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RoleFormInputs>({
    values: {
      name: role?.name ?? "",
      level: role?.level ?? 0,
    },
  })

  const updateRoleMutation = useMutation({
    mutationFn: (data: RoleFormInputs) =>
      roleService.updateRole(Number(id), {
        name: data.name.trim(),
        level: data.level,
      }),
    onSuccess: () => {
      navigate("/admin")
    },
    onError: () => {
      setIsAlert("Erreur lors de la modification du rôle")
    },
  })

  const onSubmit = (data: RoleFormInputs) => {
    updateRoleMutation.mutate({
      ...data,
      level: Number(data.level),
    })
  }

  return (
    <div className="mb-[90px] flex w-full flex-col gap-[20px] p-4">
      <h2 className="text-center text-3xl font-bold">Modifier le Rôle</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-[20px]">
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
          <Button size="full" type="submit" color="blue" text="Modifier" />
          <Button size="full" type="button" color="red" onClick={() => navigate("/admin")} text="Annuler" />
        </div>
      </form>
    </div>
  )
}

export default RoleEdit
