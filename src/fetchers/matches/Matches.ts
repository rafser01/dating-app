import { axios } from '../axios'
import { URL_MATCHES } from '../urls'
import { Matches } from './Maches.props'

export const getMatch = async (id: string): Promise<Matches> => {
  if (!id) {
    return Promise.reject('Channel URL does not exist')
  }
  const res = await axios.get(URL_MATCHES.path({ id }))
  return res.data
}
