import { MatchOption } from '../types/api/match-option'

export type User = {
  id: string
  mobile_number: string
  email?: null | string
  verified: boolean
  age?: null | number
  birth_date?: null | string | Date
  cannabis?: null | string | string
  company?: null | string | string
  about?: null | string
  education?: null | string
  created_at?: Date | string
  drinker?: null | string
  drugs?: null | string
  education_level?: null | string
  ethnicity?: null | string
  existing_kids?: null | string
  first_name?: null | string
  frequent_workout?: null | string
  gender?: null | string
  height?: null | string
  hometown?: null | string
  last_name?: null | string
  latitude?: null | string
  location?: null | string
  longitude?: null | string
  match_mode?: null | MatchOption
  occupation?: null | string
  politics?: null | string
  religion?: null | string
  smoker?: null | string
  want_family?: null | string
  push_enabled?: null | boolean
  premium?: null | boolean
  tutorial_watched?: null | boolean
  go_to_mass?: null | string
}
