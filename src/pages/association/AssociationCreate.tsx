import { SubmitHandler, useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { AssociationFormInputs } from "@interfaces/AssociationInterface"
import { User, Calendar, Mail, Phone, MapPin, Landmark, FileText, Globe, LocateFixed } from "lucide-react"
import { useMutation } from "@tanstack/react-query"
import { associationService } from "@services/associationService"
import Button from "@components/Button"
import Alert from "@components/Alert"
import { useState } from "react"

const AssociationCreate = () => {
  const navigate = useNavigate()
  const [isAlert, setIsAlert] = useState<string>("")

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AssociationFormInputs>()

  const createAssociationMutation = useMutation({
    mutationFn: (data: AssociationFormInputs) => associationService.createAssociation(data),
    onSuccess: () => {
      navigate("/admin")
    },
    onError: () => {
      setIsAlert("Erreur lors de la création de l'association'")
    },
  })

  const onSubmit: SubmitHandler<AssociationFormInputs> = (data) => {
    createAssociationMutation.mutate(data)
  }

  const handleCancel = () => {
    navigate("/admin")
  }

  return (
    <div className="mb-[90px] flex w-full flex-col gap-[20px] p-4">
      <h2 className="text-center text-2xl font-bold">Nouvelle association</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-[20px]">
        {/* Nom */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <User size={32} />
            <input
              type="text"
              placeholder="Nom"
              {...register("name", {
                required: "Le nom est obligatoire",
                maxLength: { value: 100, message: "100 caractères max" },
              })}
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
            />
          </div>
          {errors.name && <p className="ml-10 text-sm text-red-500">{errors.name.message}</p>}
        </div>

        {/* Date de fondation */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Calendar size={32} />
            <input
              type="date"
              {...register("foundingDate", {
                required: "La date de fondation est obligatoire",
              })}
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
            />
          </div>
          {errors.foundingDate && <p className="ml-10 text-sm text-red-500">{errors.foundingDate.message}</p>}
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Mail size={32} />
            <input
              type="email"
              placeholder="Email"
              {...register("email", {
                required: "L'email est obligatoire",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Format d'email invalide",
                },
              })}
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
            />
          </div>
          {errors.email && <p className="ml-10 text-sm text-red-500">{errors.email.message}</p>}
        </div>

        {/* Téléphone */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Phone size={32} />
            <input
              type="tel"
              placeholder="Téléphone"
              {...register("phone", {
                required: "Le téléphone est obligatoire",
              })}
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
            />
          </div>
          {errors.phone && <p className="ml-10 text-sm text-red-500">{errors.phone.message}</p>}
        </div>

        {/* Adresse */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <MapPin size={32} />
            <input
              type="text"
              placeholder="Adresse"
              {...register("location", {
                required: "L'adresse est obligatoire",
              })}
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
            />
          </div>
          {errors.location && <p className="ml-10 text-sm text-red-500">{errors.location.message}</p>}
        </div>

        {/* Ville */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Landmark size={32} />
            <input
              type="text"
              placeholder="Ville"
              {...register("city", {
                required: "La ville est obligatoire",
              })}
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
            />
          </div>
          {errors.city && <p className="ml-10 text-sm text-red-500">{errors.city.message}</p>}
        </div>

        {/* Code postal */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <LocateFixed size={32} />
            <input
              type="text"
              placeholder="Code Postal"
              {...register("zipCode", {
                required: "Le code postal est obligatoire",
                pattern: {
                  value: /^\d{5}$/,
                  message: "Le Code Postal doit contenir 5 chiffres",
                },
              })}
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
            />
          </div>
          {errors.zipCode && <p className="ml-10 text-sm text-red-500">{errors.zipCode.message}</p>}
        </div>

        {/* Pays */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Globe size={32} />
            <input
              type="text"
              placeholder="Pays"
              {...register("country", {
                required: "Le pays est obligatoire",
              })}
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
            />
          </div>
          {errors.country && <p className="ml-10 text-sm text-red-500">{errors.country.message}</p>}
        </div>

        {/* Description */}
        <div className="flex flex-col gap-1">
          <div className="flex items-start gap-2">
            <FileText size={32} className="mt-2" />
            <textarea
              placeholder="Description"
              {...register("description", {
                required: "La description est obligatoire",
              })}
              className="block w-full rounded-md border border-gray-600 px-3 py-2 focus:ring-blue-500"
            />
          </div>
          {errors.description && <p className="ml-10 text-sm text-red-500">{errors.description.message}</p>}
        </div>

        {isAlert && <Alert message={isAlert} type="error" />}

        {/* Boutons */}
        <div className="mt-[20px] flex w-full flex-col items-center gap-4">
          <Button size="full" type="submit" color="blue" text="Ajouter" />
          <Button size="full" type="button" color="red" onClick={handleCancel} text="Annuler" />
        </div>
      </form>
    </div>
  )
}

export default AssociationCreate
