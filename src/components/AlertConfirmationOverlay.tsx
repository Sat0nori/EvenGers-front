import Button from "./Button"

interface AlertInterface {
  open: boolean
  message: string
  onConfirm: () => void
  onCancel: () => void
  title?: string
}
const AlertConfirmationOverlay = ({ open, message, onConfirm, onCancel, title }: AlertInterface) => {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-[90%] max-w-md rounded-xl bg-white p-6 text-center shadow-md">
        <h2 className="mb-4 text-2xl font-bold text-red-600">{title}</h2>
        <p className="mb-6">{message}</p>
        <div className="mt-[20px] flex w-full flex-col items-center gap-4">
          <Button color="blue" size="fit" text="Confirmer" onClick={onConfirm} />
          <Button color="red" size="fit" text="Annuler" onClick={onCancel} />
        </div>
      </div>
    </div>
  )
}

export default AlertConfirmationOverlay
