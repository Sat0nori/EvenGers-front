import Button from "@components/Button"
import { AbilityInterface } from "@interfaces/AbilityInterface"
import { abilityService } from "@services/abilityService"
import { userService } from "@services/userService"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Minus, Plus } from "lucide-react"
import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import Ability from "@components/Ability"

// TO DO refacto en même temps que modif

const MemberAbilitiesEdit = () => {
  const { id } = useParams<string>()
  const navigate = useNavigate()
  const { data: userData } = useQuery({
    queryKey: ["User", id],
    queryFn: async () => await userService.getProfileById(Number(id)),
    staleTime: 0,
    enabled: !!id,
  })

  const { data: abilitiesData } = useQuery({
    queryKey: ["Abilities"],
    queryFn: async () => await abilityService.getAbilities(),
    staleTime: 0,
  })

  const [selectedAbilities, setSelectedAbilities] = useState<AbilityInterface[]>([])

  // On récupère la liste des compétences sélectionnées par l'utilisateur
  const userAbilities = abilitiesData?.filter((a) => userData?.abilities.includes(a.id))
  // On récupère le tableau de {ability_id, score} de l'utilisateur
  const averageScoreAbility = userData?.averageScore
  // On récupère la liste totale des compétences moins celles sélectionnée
  const abilityList = abilitiesData?.filter((ability) => !selectedAbilities.some((selected) => selected.id === ability.id)) ?? []

  const [initialized, setInitialized] = useState(false)
  // Initialisation unique de selectedAbilities au chargement des données
  useEffect(() => {
    if (!initialized && (userAbilities?.length ?? 0) > 0) {
      setSelectedAbilities(userAbilities ?? [])
      setInitialized(true)
    }
  }, [userAbilities, initialized])

  const handleAddAbility = (id: number): void => {
    const abilityToAdd = abilitiesData?.find((ability) => ability.id === id)
    if (abilityToAdd) {
      setSelectedAbilities([...selectedAbilities, abilityToAdd])
    }
  }

  const handleRemoveAbility = (id: number): void => {
    const updatedAbilities = selectedAbilities.filter((ability) => ability.id !== id)
    setSelectedAbilities(updatedAbilities)
  }

  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ userId, abilityIds }: { userId: number; abilityIds: number[] }) => userService.updateUser(userId, abilityIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["User", id] })
    },
  })

  const handleValidate = (): void => {
    mutation.mutate({
      userId: Number(id),
      abilityIds: selectedAbilities.map((a) => a.id),
    })
    navigate(`/member/${id}`)
  }

  return (
    <div className="relative mb-[90px] flex w-full flex-col items-center p-4">
      <div className="flex w-full flex-col items-center justify-center gap-4">
        <div className="flex w-full flex-col items-center gap-2">
          <h1 className="text-2xl">Compétence sélectionnées</h1>
          <div className="w-full">
            <div className="flex flex-col gap-4 text-left text-2xl text-gray-900">
              {selectedAbilities &&
                selectedAbilities.map((ability) => {
                  // Trouver le score pour cette compétence
                  const scoreEntry = averageScoreAbility?.find((entry) => entry.ability_id === ability.id)
                  const score = scoreEntry ? Math.ceil(scoreEntry.score) : 0
                  return (
                    <div key={ability.id} className="flex w-full items-center justify-between gap-1">
                      <Ability data={ability.name} score={score} />
                      <Minus size={24} className="cursor-pointer text-red-600" onClick={() => handleRemoveAbility(ability.id)} />
                    </div>
                  )
                })}
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col items-center gap-2">
          <hr className="my-2 w-full border-t border-gray-700" />
          <h1 className="text-2xl">Liste des Compétences</h1>
          <div className="mt-2 w-full">
            <div className="flex flex-col gap-4 text-left text-2xl text-gray-900">
              {abilityList &&
                abilityList.map((ability: AbilityInterface, index: number) => {
                  const scoreEntry = averageScoreAbility?.find((s: { ability_id: number; score: number }) => s.ability_id === ability.id)
                  const scoreRounded = scoreEntry ? Math.ceil(scoreEntry.score) : 0
                  return (
                    <div key={index} className="flex items-center justify-between">
                      <Ability data={ability.name} score={scoreRounded} />
                      <Plus
                        className={`h-7 w-7 ${selectedAbilities.length >= 3 ? "cursor-not-allowed text-gray-400" : "cursor-pointer text-green-600"}`}
                        onClick={() => {
                          if (selectedAbilities.length < 3) handleAddAbility(ability.id)
                        }}
                      />
                    </div>
                  )
                })}
            </div>
          </div>
        </div>
        <hr className="w-full border-t border-gray-700" />
        <div className="mt-[20px] flex w-full flex-col items-center gap-4">
          <Button color="blue" size="full" type="submit" text="Valider" onClick={() => handleValidate()} />
          <Button color="red" size="full" type="submit" text="Annuler" onClick={() => navigate(`/member/${id}`)} />
        </div>
      </div>
    </div>
  )
}

export default MemberAbilitiesEdit
