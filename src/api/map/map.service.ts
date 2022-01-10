import { GOOGLE_MAPS_KEY, GOOGLE_MAPS_FAKE_LOCATION } from '@env'

import { GetUserLocationRequest, GetUserLocationResponse } from '.'
import { axios } from '../axios'

class MapService {
  private url = 'https://maps.googleapis.com/maps/api/place/nearbysearch/json'
  private googleMapsKey =
    GOOGLE_MAPS_KEY || 'AIzaSyDQOU5VVg9y7oyzSpxZvwcB3eFqk63GKjc'

  getLocationName = async (
    location: GetUserLocationRequest
  ): Promise<GetUserLocationResponse[]> => {
    const res = await axios.get(
      `${this.url}?location=${location.lat},${location.lng}&radius=500&key=${this.googleMapsKey}`
    )
    if (res.data?.error_message) {
      console.error(
        'ERROR: from https://maps.googleapis.com: ',
        res.data?.error_message
      )
      if (GOOGLE_MAPS_FAKE_LOCATION) {
        return [
          {
            name: GOOGLE_MAPS_FAKE_LOCATION,
          },
        ]
      }
    }
    return res.data.results
  }
}

export default new MapService()
