import { ProfileInterface } from "./ProfileInterface"

export interface ProfileEventTaskInterface extends Pick<ProfileInterface, "userId" | "firstname" | "lastname"> {
  averageScore?: number
  availabilityId: number
}
