import { GetUserLocationRequest, GetUserLocationResponse } from '.'
import { axios } from '../axios'

class MapService {
  private url = 'https://maps.googleapis.com/maps/api/place/nearbysearch/json'
  private googleMapsKey = 'AIzaSyDQOU5VVg9y7oyzSpxZvwcB3eFqk63GKjc'

  getLocationName = async (
    location: GetUserLocationRequest
  ): Promise<GetUserLocationResponse[]> => {
    const res = await axios.get(
      `${this.url}?location=${location.lat},${location.lng}&radius=500&key=${this.googleMapsKey}`
    )
    return res.data.results
  }
}

export default new MapService()
