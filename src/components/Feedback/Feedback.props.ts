export interface TFeedback {
  isVisible: boolean
  setVisibleRating: (value: boolean) => void
  ratingVisibleType: 'initial' | 'twoWeeks' | 'fourWeeks' | null
}
