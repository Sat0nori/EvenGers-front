import { CirclePlus, Edit2, Trash2, ChevronDown } from "lucide-react"
import { useNavigate } from "react-router-dom"

interface SectionProps {
  title: string
  items: { id: number; name: string }[] | undefined
  linkToCreate: string
  linkToEdit: (id: number) => string
  onDelete?: (id: number) => void
}

const SectionComponent = ({ title, items, linkToCreate, linkToEdit, onDelete }: SectionProps) => {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center gap-[10px] rounded-xl border-gray-600 bg-white p-4 shadow">
      <div className="flex w-full items-center justify-between">
        <h2 className="text-xl font-semibold">{title}</h2>
        <ChevronDown size={32} />
      </div>

      <ul className="flex w-full flex-col gap-[10px]">
        {items?.map(({ id, name }) => (
          <li key={id} className="flex w-full items-center justify-between text-sm">
            <span className="max-w-[250px] truncate text-lg">{name}</span>
            <div className="flex gap-2">
              <button onClick={() => navigate(linkToEdit(id))}>
                <Edit2 size={20} />
              </button>
              <button onClick={() => onDelete?.(id)}>
                <Trash2 size={20} />
              </button>
            </div>
          </li>
        ))}
      </ul>
      <button onClick={() => navigate(linkToCreate)} className="transition-all duration-200 hover:scale-105">
        <CirclePlus size={32} strokeWidth={3} />
      </button>
    </div>
  )
}

export default SectionComponent
