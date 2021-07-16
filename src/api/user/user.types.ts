import { User } from '../../models/user.model'

export type UserUpdateRequest = Omit<User, 'id' | 'mobile_number' | 'verified'>

// export type UserPreference = {
//   id: string
//   interested_in_gender: string
//   max_age: number
//   max_distance: number
//   min_age: number
//   cannabis?: null | string | string
//   drinker?: null | string
//   drugs?: null | string
//   existing_kids?: null | string
//   smoker?: null | string
//   want_family?: null | string
// }

