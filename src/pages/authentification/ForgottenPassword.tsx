import { userService } from "@services/userService"
import Button from "@components/Button"
import { Link, useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { useMutation } from "@tanstack/react-query"
interface InputInterface {
  email: string
}

// TO DO REFACTO en même temps que la modif

const ForgottenPassword = () => {
  const getEmailMutation = useMutation({
    mutationFn: (data: string) => userService.getUserByEmail(data),
    onSuccess: () => {},
    onError: (error: Error) => {
      console.error("Erreur lors de la création de date :", error)
    },
  })
  const forgottenPasswordMutation = useMutation({
    mutationFn: (id: number) => userService.sendEmailFogottenPassword(id),
    onSuccess: () => {
      navigate("/password/reset")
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
  const handleCreatePassword = async (data: InputInterface) => {
    try {
      const user = await getEmailMutation.mutateAsync(data.email)
      if (user && user.password) {
        forgottenPasswordMutation.mutate(user.id)
      }
    } catch (error) {
      console.error("Erreur lors de la récupération de l'utilisateur :", error)
    }
  }
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-black">
      <h1 className="mb-10 text-center text-6xl font-bold">EVENGERS</h1>
      <div className="flex w-full max-w-md flex-col gap-[10px] bg-white">
        <p className="mb-12 text-center text-3xl">Création d'un nouveau mot de passe</p>
        <form onSubmit={handleSubmit(handleCreatePassword)} className="flex flex-col gap-[20px]">
          <div className="flex w-full flex-col">
            <label className="text-gray-700">E-mail</label>
            <input
              type="email"
              {...register("email", {
                required: "L'email est requis",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Format d'email invalide",
                },
              })}
              placeholder="Votre email"
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
            />
            {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
          </div>
          <div className="mt-[20px] flex w-full flex-col items-center gap-4">
            <Button size="full" type="submit" color="blue" text="Réinitialiser le mot de passe" />
            <Link className="w-full" to={"/login"}>
              <Button size="full" type="button" color="red" text="Annuler" />
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ForgottenPassword
