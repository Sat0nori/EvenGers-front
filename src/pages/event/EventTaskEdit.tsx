import Button from "@components/Button"
import EventTaskOverlayComponent from "@components/MemberTaskOverlayComponent"
import TaskOverlayComponent from "@components/TaskOverlayComponent"
import { AbilityInterface } from "@interfaces/AbilityInterface"
import { ProfileEventTaskInterface } from "@interfaces/ProfileEventTaskInterface"
import { eventService } from "@services/eventService"
import { profileService } from "@services/profileService"
import { useQuery } from "@tanstack/react-query"
import { CirclePlus, Trash2 } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import AlertConfirmationModal from "@components/AlertConfirmationOverlay"
import Alert from "@components/Alert"
import { eventAssignmentService } from "@services/eventAssignmentService"

const EventTaskEdit = () => {
  const { id } = useParams<string>()

  // Récupération de l'évènement selon l'id passé en params
  const queryEvent = useQuery({
    queryKey: ["Event", id],
    queryFn: async () => await eventService.getEventById(Number(id)),
  })

  const { data: assignmentData, error: assignmentDataError, isLoading: assignmentDataLoading } = useQuery({
    queryKey: ["abilities_assignment"],
    queryFn: async () => await eventAssignmentService.getEventAssignmentById(Number(id)),
  })

  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const buttonAddMemberRef = useRef<HTMLButtonElement | null>(null)
  const [showTaskOverlay, setShowTaskOverlay] = useState<boolean>(false)
  const [showMemberOverlay, setShowMemberOverlay] = useState<boolean>(false)
  const [tasks, setTasks] = useState<AbilityInterface[]>([])
  const [assignedUsersInTask, setAssignedUsersInTask] = useState<{ ability_id: number; users: ProfileEventTaskInterface[] }[]>([])
  const [selectedAbilityId, setSelectedAbilityId] = useState<number | null>(null)
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [taskToDelete, setTaskToDelete] = useState<AbilityInterface | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (assignmentData?.abilities) {
      setTasks(assignmentData?.abilities)
    }
    if (assignmentData?.assignments) {
      const formattedAssignments = assignmentData.assignments.map((assignment) => ({
        ability_id: assignment.ability_id,
        users: assignment.users.map((user) => ({
          userId: user.userId,
          availabilityId: user.availabilityId,
          firstname: user.firstname || "",
          lastname: user.lastname || "",
        })),
      }))

      setAssignedUsersInTask(formattedAssignments)
    }
  }, [assignmentData])

  // Requête pour récupérer les utilisateurs disponibles à la date de l'événement
  const queryAvailableUsers = useQuery({
    queryKey: ["AvailableUsers", queryEvent.data?.id, selectedAbilityId],
    queryFn: async () => {
      if (queryEvent.data?.id && selectedAbilityId !== null) {
        const result = await profileService.getAvailableUsersByEventIdAndAbilityId(Number(queryEvent.data.id), selectedAbilityId)
        return result
      }
      return []
    },
    enabled: !!queryEvent.data?.id && !!selectedAbilityId,
  })

  const handleTaskOverlayValidate = (selected: AbilityInterface[]) => {
    const toRemove = tasks.filter((task) => !selected.find((selected) => selected.id === task.id))
    const tasksWithUsers = toRemove.filter((task) => assignedUsersInTask.find((group) => group.ability_id === task.id)?.users.length)

    if (tasksWithUsers.length > 0) {
      setTaskToDelete(tasksWithUsers[0])
      setShowConfirmModal(true)
    } else {
      setTasks((prev) => prev.filter((task) => selected.some((selected) => selected.id === task.id)))
    }

    const toAdd = selected.filter((selected) => !tasks.find((task) => task.id === selected.id))
    if (toAdd.length > 0) {
      setTasks((prev) => [...prev, ...toAdd])
    }
  }

  const handleMemberOverlayValidate = (selectedMember: ProfileEventTaskInterface[], ability_id: number) => {
    setAssignedUsersInTask((prev) => {
      const others = prev.filter((item) => item.ability_id !== ability_id)

      return [
        ...others,
        {
          ability_id,
          users: selectedMember,
        },
      ]
    })
  }

  const handleDeleteTask = (id: number) => {
    const taskToRemove = tasks.find((task) => task.id === id)
    const assignedUsers = assignedUsersInTask.find((group) => group.ability_id === id)?.users ?? []
    // si la liste de membres affectée à cette tache n'est pas vide (si la tache contient des membres)
    // on affiche la modal de confirmations
    if (assignedUsers.length > 0) {
      setTaskToDelete(taskToRemove || null)
      setShowConfirmModal(true)
    } else {
      if (taskToRemove) {
        setTasks((prev) => prev.filter((task) => task.id !== id))
        setAssignedUsersInTask((prev) => prev.filter((group) => group.ability_id !== id))
      }
    }
  }

  const handleDeleteTaskUser = (id: number, usersToRemove: ProfileEventTaskInterface[]) => {
    setAssignedUsersInTask((prev) =>
      prev.map((group) =>
        group.ability_id === id
          ? { ...group, users: group.users.filter((user) => !usersToRemove.find((item) => item.userId === user.userId)) }
          : group,
      ),
    )
  }

  const handleOpenOverlay = (task: AbilityInterface) => {
    setSelectedAbilityId(task.id)
    setShowMemberOverlay(true)
  }

  // TO DO Pas de useMutation ???
  const handlePublishEvent = () => {
    const abilityIds = tasks.map((ability) => ability.id)
    const assignments = assignedUsersInTask.flatMap((group) =>
      group.users.map((user) => ({
        userId: user.userId,
        abilityId: group.ability_id,
        availabilityId: user.availabilityId,
      })),
    )
    eventAssignmentService.updateEventAssignmentAndPublish(Number(id), abilityIds, assignments)
    navigate(`/event/${id}`)
  }

  // TO DO Pas de useMutation ???
  const handleSaveEvent = () => {
    const abilityIds = tasks.map((ability) => ability.id)
    const assignments = assignedUsersInTask.flatMap((group) =>
      group.users.map((user) => ({
        userId: user.userId,
        abilityId: group.ability_id,
        availabilityId: user.availabilityId,
      })),
    )
    eventAssignmentService.updateEventAssignmentAndSave(Number(id), abilityIds, assignments)
    navigate(`/event/${id}`)
  }

  return (
    <div className="relative mb-[70px] flex w-full flex-1 flex-col items-center gap-4 px-4">
      <h1 className="mt-4 text-center text-4xl font-bold">{queryEvent.data?.name}</h1>
      <div className="flex w-full flex-col items-center justify-center">
        {assignmentDataLoading && <div className="flex justify-center items-center text-xl p-8">Chargement des affectations...</div>}
        {assignmentDataError && <div className="p-8"><Alert message="Erreur lors du chargement des affectations" type="error" /></div>}
        <div className="w-full">
          {tasks.map((task: AbilityInterface) => {
            if (!task) return null
            return (
              <div key={task.id} className="my-8 flex flex-col gap-[10px] text-2xl text-gray-900">
                <div className="flex items-center justify-between">
                  <div className="flex w-full items-center justify-between">
                    <p>{task.name}</p>
                    <div className="flex gap-[10px]">
                      <button
                        onClick={() => {
                          handleOpenOverlay(task)
                        }}
                        ref={buttonAddMemberRef}
                      >
                        <CirclePlus size={32} />
                      </button>
                      <Trash2 size={32} onClick={() => handleDeleteTask(task.id)} />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-[10px]">
                  {assignedUsersInTask
                    .find((group) => group.ability_id === task.id)
                    ?.users.map((user) => (
                      <div key={user.userId} className="flex w-full items-center justify-between rounded-md bg-gray-300 p-2 text-xl">
                        {user.firstname} {user.lastname}
                        <Trash2 size={32} onClick={() => handleDeleteTaskUser(task.id, [user])} className="cursor-pointer" />
                      </div>
                    ))}
                </div>
              </div>
            )
          })}
        </div>

        <Button color="light-green" size="fit" text="Ajouter une tâche" onClick={() => setShowTaskOverlay(true)} ref={buttonRef} />
        <div className="mt-8 flex w-full justify-center gap-4 p-4">
          <Button
            color="blue"
            size="full"
            text="Publier"
            disabled={tasks.length === 0 || tasks.some((task) => !assignedUsersInTask.find((group) => group.ability_id === task.id)?.users.length)}
            onClick={handlePublishEvent}
          />
          <Button color="light-blue" size="full" text="Enregistrer" onClick={() => handleSaveEvent()} />
        </div>
      </div>
      {/* Composant modale pour choisir les tâches */}
      <TaskOverlayComponent
        open={showTaskOverlay}
        setOpen={setShowTaskOverlay}
        onValidate={handleTaskOverlayValidate}
        onCancel={() => setShowTaskOverlay(false)}
        selectedTasks={tasks}
        buttonRef={buttonRef}
      />

      {/* Composant modale pour affecter des membres aux tâches */}
      <EventTaskOverlayComponent
        open={showMemberOverlay}
        setOpen={setShowMemberOverlay}
        onValidate={handleMemberOverlayValidate}
        onCancel={() => setShowMemberOverlay(false)}
        selectedUsersInTask={assignedUsersInTask}
        selectedAbilityId={selectedAbilityId!}
        availableUsers={queryAvailableUsers.data ?? []}
        buttonRef={buttonAddMemberRef}
      />

      {/* Composant modale qui s'affiche à la suppression d'une tâche si des membres lui sont assignés*/}
      <AlertConfirmationModal
        open={showConfirmModal}
        message={`La tâche "${taskToDelete?.name}" contient des membres assignés. Voulez-vous vraiment la supprimer ?`}
        onCancel={() => {
          setShowConfirmModal(false)
          setTaskToDelete(null)
        }}
        onConfirm={() => {
          if (taskToDelete) {
            setTasks((prev) => prev.filter((t) => t.id !== taskToDelete.id))
            setAssignedUsersInTask((prev) => prev.filter((g) => g.ability_id !== taskToDelete.id))
          }
          setShowConfirmModal(false)
          setTaskToDelete(null)
        }}
      />
    </div>
  )
}

export default EventTaskEdit
