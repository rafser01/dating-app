import { Answer } from '../../models/answer.model'

export interface ProfileAnswersProps {
  showRequired?: boolean
  initialAnswers?: Answer[]
  onChangeAnswers?: (answers: Answer[]) => void
}
