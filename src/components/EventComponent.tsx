import { EventInterface } from "@interfaces/EventInterface"
import { Calendar, MapPin } from "lucide-react"

interface eventInfoInterface {
  eventInfo: EventInterface
}

const EventComponent = ({ eventInfo }: eventInfoInterface) => {
  return (
    <div className="flex gap-5 border">
      {/* Image */}

      <section className="flex h-[150px] w-[150px]">
        <img src={eventInfo.eventPicture} className="h-full w-full object-cover" />
      </section>

      {/* Details */}
      <section className="flex flex-col items-start gap-1 py-5">
        <p className="max-w-[150px] truncate">{eventInfo.name}</p>
        <p>{eventInfo.type.name}</p>
        <div className="flex gap-2">
          <MapPin />
          {eventInfo.address.city}
        </div>
        <div className="flex gap-2">
          <Calendar />
          {eventInfo.startDate}
        </div>
      </section>
    </div>
  )
}

export default EventComponent
