import Alert from "@components/Alert"
import Button from "@components/Button"
import { LoginInterface } from "@interfaces/LoginInterface"
import { authService } from "@services/authService"
import { useMutation } from "@tanstack/react-query"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router-dom"

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInterface>()
  const navigate = useNavigate()
  const [isAlert, setIsAlert] = useState<string>("")

  const loginMutation = useMutation({
    mutationFn: (data: LoginInterface) => authService.login(data),
    onSuccess: () => {
      navigate("/")
    },
    onError: () => {
      setIsAlert("Identifiants invalides")
    },
  })

  const onSubmit = async (data: LoginInterface) => {
    loginMutation.mutate(data)
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-black">
      <h1 className="mb-10 text-center text-6xl font-bold">EVENGERS</h1>
      <div className="flex w-full max-w-md flex-col gap-[10px] bg-white">
        <p className="mb-12 text-center text-3xl">Connexion à l’espace membre</p>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-[20px]">
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-gray-700">
              Email
            </label>
            <input
              type="email"
              data-cy="email"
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
          <div className="flex flex-col">
            <label htmlFor="password" className="text-gray-700">
              Mot de passe
            </label>
            <div className="flex flex-col items-end gap-[10px]">
              <div className="flex w-full flex-col">
                <input
                  data-cy="password"
                  type="password"
                  {...register("password", {
                    required: "Le mot de passe est requis",
                  })}
                  placeholder="Votre mot de passe"
                  className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
                />
                {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
              </div>
              <Link to="/password/forgotten">
                <span className="text-gray-500 underline">Mot de passe oublié ?</span>
              </Link>
            </div>
          </div>

          {isAlert && <Alert message={isAlert} type="error" />}

          <div className="mt-12 flex flex-col items-center gap-[30px]">
            <Button color="blue" size="fit" text="Se Connecter" type="submit" dataCy="login" />
            <span className="text-black">
              Pas de compte ?{" "}
              <Link className="text-blue-600" to={"/register"}>
                S'inscrire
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

export default LoginPage
