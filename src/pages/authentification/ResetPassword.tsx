import { useState } from "react"
import { userService } from "@services/userService"
import Button from "@components/Button"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { useMutation, useQuery } from "@tanstack/react-query"
interface InputInterface {
  oldPassword: string
  password: string
  confirmPassword: string
}

// TO DO REFACTO en même temps que la modif

const ResetPassword = () => {
  const queryUser = useQuery({
    queryKey: ["UserProfileById"],
    queryFn: async () => await userService.getProfileById(1),
  })
  const resetPasswordMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: string }) => userService.createNewPassword(id, data),
    onSuccess: () => {
      navigate("/login")
    },
    onError: (error: Error) => {
      console.error("Erreur lors de la création de date :", error)
    },
  })
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InputInterface>()
  const navigate = useNavigate()
  const [isAlert, setIsAlert] = useState<string>("")
  const handleCreatePassword = (data: InputInterface) => {
    switch (true) {
      case data.password !== data.confirmPassword:
        setIsAlert("Les mots de passe doivent être identiques")
        break
      case queryUser.data && queryUser.data.password !== data.oldPassword:
        setIsAlert("Mot de passe actuel invalide")
        break
      case data.oldPassword === data.password:
        setIsAlert("Le mot de passe ne doit pas être identique à l'ancien")
        break
      default:
        resetPasswordMutation.mutate({ id: 1, data: data.password })
        break
    }
  }
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-black">
      <h1 className="mb-10 text-center text-6xl font-bold">EVENGERS</h1>
      <div className="flex w-full max-w-md flex-col gap-[10px] bg-white">
        <p className="mb-12 text-center text-3xl">Création d'un nouveau mot de passe</p>
        <form onSubmit={handleSubmit(handleCreatePassword)} className="flex flex-col gap-[20px]">
          <div className="flex w-full flex-col">
            <label className="text-gray-700">Mot de passe actuel</label>
            <input
              type="password"
              {...register("oldPassword", {
                minLength: { value: 8, message: "Le mot de passe doit contenir au moins 8 caractères" },
                maxLength: { value: 32, message: "Le mot de passe ne doit pas contenir plus de 32 caractères" },
                required: "Le mot de passe est requis",
              })}
              placeholder="Votre mot de passe"
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
            />
            {errors.oldPassword && <p className="text-sm text-red-500">{errors.oldPassword.message}</p>}
          </div>
          <div className="flex w-full flex-col">
            <label className="text-gray-700">Nouveau mot de passe</label>
            <input
              type="password"
              {...register("password", {
                minLength: { value: 8, message: "Le mot de passe doit contenir au moins 8 caractères" },
                maxLength: { value: 32, message: "Le mot de passe ne doit pas contenir plus de 32 caractères" },
                required: "Le mot de passe est requis",
              })}
              placeholder="Votre mot de passe"
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
            />
            {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
          </div>
          <div className="flex w-full flex-col">
            <label className="text-gray-700">Confirmation du mot de passe</label>
            <input
              type="password"
              {...register("confirmPassword", {
                minLength: { value: 8, message: "Le mot de passe doit contenir au moins 8 caractères" },
                maxLength: { value: 32, message: "Le mot de passe ne doit pas contenir plus de 32 caractères" },
                required: "Le mot de passe est requis",
              })}
              placeholder="Votre mot de passe"
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
            />
            {errors.confirmPassword && <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>}
          </div>
          {isAlert && <div className="mb-4 rounded-xl bg-red-50 p-4 text-sm font-normal text-red-500">{isAlert}</div>}
          <div className="mt-[20px] flex w-full flex-col items-center gap-4">
            <Button size="full" type="submit" color="blue" text="Valider" />
            <Button size="full" type="button" color="red" text="Annuler" />
          </div>
        </form>
      </div>
    </div>
  )
}

export default ResetPassword
