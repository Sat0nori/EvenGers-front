import { useState } from "react"
import SectionComponent from "../../components/SectionComponent"
import { roleData } from "../../data/roleData"
import { associationData } from "../../data/associationData"
import { abilityData } from "../../data/abilityData"
import { RoleInterface } from "@interfaces/RoleInterface"
import { AbilityInterface } from "@interfaces/AbilityInterface"
import { AssociationInterface } from "@interfaces/AssociationInterface"
import { useQuery } from "@tanstack/react-query"
import { typeService } from "@services/typeService"
import { presetService } from "@services/presetService"
import { roleService } from "@services/roleService"
import { associationService } from "@services/associationService"
import { abilityService } from "@services/abilityService"

const AdminPage = () => {
  const [roles, setRoles] = useState<RoleInterface[]>(roleData) // à supprimer
  const [associations, setAssociations] = useState<AssociationInterface[]>(associationData) // à supprimer
  const [abilities, setAbilities] = useState<AbilityInterface[]>(abilityData) // à supprimer

  // TO DO faire les delete en la refacto

  const dataPresetList = useQuery({
    queryKey: ["presetList"],
    queryFn: async () => await presetService.getAllPresets(),
  })

  const RoleList = useQuery({
    queryKey: ["roleList"],
    queryFn: async () => await roleService.getRoles(),
  })

  const AssociationList = useQuery({
    queryKey: ["associationList"],
    queryFn: async () => await associationService.getAssociations(),
  })

  const AbilityList = useQuery({
    queryKey: ["abilityList"],
    queryFn: async () => await abilityService.getAbilities(),
  })

  const dataTypeList = useQuery({
    queryKey: ["typeList"],
    queryFn: async () => await typeService.getTypes(),
  })

  const handleDeletePreset = (id: number) => {
    if (window.confirm("Confirmer la suppression du preset ?")) {
      return //ajouter usemutation
    }
  }

  const handleDeleteRole = (id: number) => {
    if (window.confirm("Confirmer la suppression de ce rôle ?")) {
      setRoles((prev) => prev.filter((role) => role.id !== id)) //ajouter usemutation
    }
  }

  const handleDeleteAssociation = (id: number) => {
    if (window.confirm("Confirmer la suppression de cette association ?")) {
      setAssociations((prev) => prev.filter((a) => a.id !== id)) //ajouter usemutation
    }
  }

  const handleDeleteAbility = (id: number) => {
    if (window.confirm("Confirmer la suppression de cette tâche ?")) {
      setAbilities((prev) => prev.filter((a) => a.id !== id)) //ajouter usemutation
    }
  }

  const handleDeleteType = (id: number) => {
    if (!window.confirm("Confirmer la suppression de ce type ?")) return //ajouter usemutation
  }

  return (
    <div className="mb-[90px] min-h-screen w-full p-4">
      <h1 className="mb-4 text-center text-3xl font-bold">Mode Administrateur</h1>

      {/* Sections */}
      <section className="flex flex-col gap-[10px]">
        <SectionComponent
          title="Pré-réglages"
          items={dataPresetList.data?.map((p) => ({ id: p.id, name: p.name }))}
          linkToCreate="/admin/preset/create"
          linkToEdit={(id) => `/admin/preset/${id}/edit`}
          onDelete={handleDeletePreset}
        />

        <SectionComponent
          title="Rôles"
          items={RoleList.data?.map((role) => ({ id: role.id, name: role.name }))}
          linkToCreate="/admin/role/create"
          linkToEdit={(id) => `/admin/role/${id}/edit`}
          onDelete={handleDeleteRole}
        />

        <SectionComponent
          title="Associations"
          items={AssociationList.data?.map((a) => ({ id: a.id, name: a.name }))}
          linkToCreate="/admin/association/create"
          linkToEdit={(id) => `/admin/association/${id}/edit`}
          onDelete={handleDeleteAssociation}
        />

        <SectionComponent
          title="Tâches"
          items={AbilityList.data?.map((a) => ({ id: a.id, name: a.name }))}
          linkToCreate="/admin/ability/create"
          linkToEdit={(id) => `/admin/ability/${id}/edit`}
          onDelete={handleDeleteAbility}
        />

        <SectionComponent
          title="Types"
          items={dataTypeList.data?.map((t) => ({ id: t.id, name: t.name }))}
          linkToCreate="/admin/type/create"
          linkToEdit={(id) => `/admin/type/${id}/edit`}
          onDelete={handleDeleteType}
        />
      </section>
    </div>
  )
}

export default AdminPage
