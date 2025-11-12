import Button from "@components/Button"
import { Link } from "react-router-dom"

const WhoAreWe = () => {
  return (
    <div className="flex min-h-screen flex-col justify-center gap-[10px] bg-white px-4 text-black">
      <h1 className="mb-9 text-center text-6xl font-bold">EVENGERS</h1>
      <p className="text-xl">
        <span className="font-bold">Evengers </span>
        est une application conçue pour aider les associations à gérer leur groupes de bénévoles dans le cadre d’évènements organisés par des
        partenaires externes (collectivités, entreprises, festivals...).
      </p>
      <p className="text-xl">Elle permet de :</p>
      <ul className="list-disc px-4 text-xl">
        <li>Visualiser les tâches à réaliser sur un évènement donné.</li>
        <li>Trouver et affecter les bénévoles selon leurs compétences et disponibilités.</li>
        <li>Suivre les participations et retours d’expériences après les évènements.</li>
      </ul>
      <p className="text-xl">
        Notre but : simplifier la mobilisation des bénévoles pour des actions concrètes, ponctuelles, et souvent cruciales pour la réussite d’un
        évènement.
      </p>
      <Link to="/login" className="flex w-full justify-center">
        <Button color="blue" size="fit" text="Retour" />
      </Link>
    </div>
  )
}

export default WhoAreWe
