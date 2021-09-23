import { User } from "../../models";

export interface LikeCardProps {
  user: User
  onPressed: () => void
}
