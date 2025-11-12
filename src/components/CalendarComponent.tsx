import { useClickOutside } from "@hooks/useClickOutside"
import { CalendarComponentInterface, CalendarDateInput } from "@interfaces/AvailabilityInterface"
import { availabilityService } from "@services/availabilityService"
import { useMutation } from "@tanstack/react-query"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useRef, useState } from "react"
import { useCalendarStore } from "src/store/calendarStore"

const daysOfWeek = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"]

const CalendarComponent = ({ open, setOpen, buttonRef }: CalendarComponentInterface) => {
  const calendarRef = useRef<HTMLDivElement | null>(null)
  useClickOutside(calendarRef, () => setOpen(false), buttonRef)
  const today = new Date()
  const [currentMonth, setCurrentMonth] = useState<number>(today.getMonth())
  const [currentYear, setCurrentYear] = useState<number>(today.getFullYear())
  const { availability, addDateCalendar, removeDateCalendar } = useCalendarStore()

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (year: number, month: number) => {
    const day = new Date(year, month, 1).getDay() // 0 (Dim) → 6 (Sam)
    return (day + 6) % 7 // Récupère la position du premier jour du mois
  }

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear(currentYear - 1)
    } else {
      setCurrentMonth(currentMonth - 1)
    }
  }

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear(currentYear + 1)
    } else {
      setCurrentMonth(currentMonth + 1)
    }
  }

  const daysInCurrentMonth = getDaysInMonth(currentYear, currentMonth)
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth)

  //Récupérer les jours du mois précédent
  const prevMonthDate = new Date(currentYear, currentMonth - 1)
  const daysInPrevMonth = getDaysInMonth(prevMonthDate.getFullYear(), prevMonthDate.getMonth())

  const days = []

  // Jours du mois précédent (pour compléter le début)
  for (let i = firstDay - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i
    const date = new Date(currentYear, currentMonth - 1, day)
    days.push({
      day: day,
      currentMonth: false,
      date,
    })
  }

  // Jours du mois actuel
  for (let i = 1; i <= daysInCurrentMonth; i++) {
    const date = new Date(currentYear, currentMonth, i)
    days.push({
      day: i,
      currentMonth: true,
      date,
    })
  }

  // Jours du mois suivant (pour compléter à 42)
  const remaining = 42 - days.length
  for (let i = 1; i <= remaining; i++) {
    const date = new Date(currentYear, currentMonth + 1, i)
    days.push({
      day: i,
      currentMonth: false,
      date,
    })
  }

  const monthName = new Date(currentYear, currentMonth).toLocaleString("fr-FR", {
    month: "long",
  })
  const addCalendarMutation = useMutation({
    mutationFn: (data: CalendarDateInput) => availabilityService.createAvailability(data),
    onError: (error: Error) => {
      console.error("Erreur lors de la création de date :", error)
    },
  })
  const removeCalendarMutation = useMutation({
    mutationFn: (id: number) => availabilityService.removeAvailability(id),
    onSuccess: () => {},
    onError: (error: Error) => {
      console.error("Erreur lors de la création de date :", error)
    },
  })
  const handleaddDateCalendar = async (date: Date) => {
    const endDate = new Date(date)
    endDate.setHours(23, 59, 59, 999)
    const dateObj = {
      startDate: date,
      endDate: endDate,
      associationId: 1,
    }
    const response = await addCalendarMutation.mutateAsync(dateObj)
    if (response.id) {
      const dateObjWithId = {
        ...dateObj,
        id: response.id,
      }
      addDateCalendar(dateObjWithId)
    }
  }

  const handleremoveDateCalendar = (date: Date) => {
    const dateCalendar = new Date(date)
    const itemToRemove = availability.find((item) => {
      const itemDate = new Date(item.startDate)
      itemDate.setHours(0, 0, 0, 0)
      return itemDate.getTime() === dateCalendar.getTime()
    })
    if (!itemToRemove) {
      console.warn("Date non trouvée dans le store.")
      return
    }
    removeDateCalendar(itemToRemove)
    removeCalendarMutation.mutate(itemToRemove.id)
  }

  return (
    <div
      ref={calendarRef}
      className={`${open ? "" : "hidden"} absolute top-[30px] right-[20px] z-10 mx-auto mt-10 w-[90%] rounded-lg border bg-white p-4 shadow-md`}
    >
      <div className="mb-4 flex items-center justify-between">
        <button onClick={prevMonth} className="cursor-pointer px-2 text-xl">
          <ChevronLeft />
        </button>
        <h2 className="text-xl font-bold">
          {monthName.charAt(0).toUpperCase() + monthName.slice(1)} {currentYear}
        </h2>
        <button onClick={nextMonth} className="cursor-pointer px-2 text-xl">
          <ChevronRight />
        </button>
      </div>

      <div className="mb-2 grid grid-cols-7 text-center font-semibold">
        {daysOfWeek.map((day: string) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2 text-center">
        {days.map((dayItem, index) =>
          dayItem.currentMonth ? (
            availability.find((a) => new Date(a.startDate).getTime() === new Date(dayItem.date).getTime()) ? (
              <div
                key={index}
                onClick={() => handleremoveDateCalendar(dayItem.date)}
                className="flex h-10 cursor-pointer items-center justify-center rounded border bg-green-400 text-black"
              >
                {dayItem.day}
              </div>
            ) : (
              <div
                key={index}
                onClick={() => handleaddDateCalendar(dayItem.date)}
                className="flex h-10 cursor-pointer items-center justify-center rounded border text-black"
              >
                {dayItem.day}
              </div>
            )
          ) : (
            <div key={index} className="flex h-10 items-center justify-center rounded border text-gray-400">
              {dayItem.day}
            </div>
          ),
        )}
      </div>
    </div>
  )
}

export default CalendarComponent
