import { axios } from './axios'
import { TFeedbackRequest, TFeedbackResponse } from './types/feedbacks'
import { URL_FEEDBACK_POST } from './urls'

export const addFeedback = async (
  body: TFeedbackRequest
): Promise<TFeedbackResponse> => {
  const res = await axios.post(URL_FEEDBACK_POST.path(), body)
  return res.data.data
}
