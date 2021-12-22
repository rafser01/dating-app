import { User } from "../../models";

export interface LikeCardProps {
  user: User
  disabled: boolean
  onPressed: () => void
}
