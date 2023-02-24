export interface ProfileAnswerCardProps {
  question: string
  answer: string
  loading?: boolean
  source?: 'discover' | 'like'
  isAnimate?: boolean
}
