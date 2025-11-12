import Button from "@components/Button"
import { notificationService } from "@services/notificationService"
import { CircleAlert } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

// TO DO REFACTO quand modif

const EventNotification = () => {
  const navigate = useNavigate()
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const handleSend = () => {
    if (!message.trim()) {
      setError("Veuillez entrer un message.")
      return
    }
    notificationService.sendNotif(message)
    navigate(-1)
  }

  return (
    <div className="mb-[70px] flex w-full flex-1 flex-col items-center gap-8 px-[20px]">
      <h1 className="mt-5 flex w-full flex-col items-center text-3xl font-bold">Demande de bénévoles</h1>
      <div className="flex w-full flex-col gap-1">
        <textarea
          className="w-full rounded-lg border p-2"
          rows={5}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value)
            if (error) setError("")
          }}
          placeholder="Veuillez entrer ici votre message..."
        />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <p className="flex items-start gap-2">
          <CircleAlert />
          Notification générale
        </p>
      </div>
      <div className="mt-[20px] flex w-full flex-col items-center gap-4">
        <Button color="blue" size="full" type="submit" text="Publier" onClick={() => handleSend()} />
        <Button color="red" size="full" type="button" text="Annuler" onClick={() => navigate(-1)} />
      </div>
    </div>
  )
}

export default EventNotification
