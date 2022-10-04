export interface TFeedbackRequest {
  rating: number
  text?: string
}

export interface TFeedbackResponse {
  id: string
  text: string
  rating: number
}
