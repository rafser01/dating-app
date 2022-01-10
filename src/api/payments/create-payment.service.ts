import {
  CreatePaymentIntent,
  CreatePaymentIntentResponse,
} from './create-payment.types'
import { axios } from '../axios'

class CreatePaymentService {
  url = '/create-payment-intent'

  getPaymentIntent = async (
    body: CreatePaymentIntent
  ): Promise<CreatePaymentIntentResponse> => {
    const { data } = await axios.post(this.url, body)
    return data.data
  }
}

export default new CreatePaymentService()
