import { useState } from "react"
import { Star } from "lucide-react"

interface AbilityComponentInterface {
  data: string
  score: number
}

const Ability = ({ data, score }: AbilityComponentInterface) => {
  const [hidden, setHidden] = useState(false)
  return (
    <div className="item-center flex w-full justify-between">
      <p className={`${hidden ? "" : "truncate"} max-w-[170px] text-2xl text-gray-900`} onClick={() => setHidden(!hidden)}>
        {data.charAt(0).toUpperCase() + data.slice(1)}
      </p>
      <div className="flex items-center gap-1">
        <Star className={score >= 1 ? "fill-blue-700 text-gray-800" : "text-gray-600"} />
        <Star className={score >= 2 ? "fill-blue-700 text-gray-800" : "text-gray-600"} />
        <Star className={score >= 3 ? "fill-blue-700 text-gray-800" : "text-gray-600"} />
        <Star className={score >= 4 ? "fill-blue-700 text-gray-800" : "text-gray-600"} />
        <Star className={score >= 5 ? "fill-blue-700 text-gray-800" : "text-gray-600"} />
      </div>
    </div>
  )
}

export default Ability
