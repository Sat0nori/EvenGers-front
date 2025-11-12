import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import Button from "@components/Button"
import { useMutation } from "@tanstack/react-query"
import { authService } from "@services/authService"
import Alert from "@components/Alert"
import { RegisterInterface } from "@interfaces/RegisterInterface"

const RegisterPage = () => {
  const navigate = useNavigate()
  const [isAlert, setIsAlert] = useState<string>("")

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInterface>()

  const createUserMutation = useMutation({
    mutationFn: async (data: RegisterInterface) => await authService.register({ email: data.email, password: data.password }),
    onSuccess: () => {
      navigate("/login")
    },
    onError: () => {
      setIsAlert("Identifiants invalides")
    },
  })

  const handleRegister = async (data: RegisterInterface) => {
    if (data.password !== data.confirmPassword) {
      setIsAlert("Les mots de passe ne correspondent pas")
      return
    }
    createUserMutation.mutate(data)
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-black">
      <h1 className="mb-10 text-center text-6xl font-bold">EVENGERS</h1>
      <div className="flex w-full flex-col bg-white p-1">
        <p className="mb-12 text-center text-3xl">Inscription à l’espace membre</p>
        <form onSubmit={handleSubmit(handleRegister)} className="flex w-full flex-col gap-[30px]">
          <div>
            <label htmlFor="email" className="text-gray-700">
              Email
            </label>
            <input
              data-cy="email"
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
            {errors.email && <span className="text-red-500">{errors.email.message}</span>}
          </div>
          <div>
            <label htmlFor="password" className="text-gray-700">
              Mot de passe
            </label>
            <input
              data-cy="password"
              type="password"
              {...register("password", {
                required: "Le mot de passe est requis",
                minLength: { value: 8, message: "Le mot de passe doit contenir au moins 8 caractères" },
                maxLength: { value: 32, message: "Le mot de passe ne doit pas contenir plus de 32 caractères" },
              })}
              placeholder="Votre mot de passe"
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
            />
            {errors.password && <span className="text-red-500">{errors.password.message}</span>}
          </div>

          <div>
            <label htmlFor="confirmPassword" className="text-gray-700">
              Confirmation du mot de passe
            </label>
            <input
              data-cy="confirmPassword"
              type="password"
              {...register("confirmPassword", {
                required: "Le mot de passe est requis",
                minLength: { value: 8, message: "Le mot de passe doit contenir au moins 8 caractères" },
                maxLength: { value: 32, message: "Le mot de passe ne doit pas contenir plus de 32 caractères" },
              })}
              placeholder="Confirmation du mot de passe"
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
            />
            {errors.confirmPassword && <span className="text-red-500">{errors.confirmPassword.message}</span>}
          </div>

          {isAlert && <Alert message={isAlert} type="error" />}

          <div className="flex w-full flex-col items-center gap-[30px]">
            <Button color="blue" size="fit" text="S'inscrire" dataCy="register" type="submit" />
            <span className="text-black">
              Déjà un compte ?{" "}
              <Link className="text-blue-600" to={"/login"}>
                Se connecter
              </Link>
            </span>
            <Link to="/about" className="text-blue-600 hover:underline">
              Qui sommes-nous ?
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default RegisterPage
