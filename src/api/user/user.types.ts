import { User } from '../../models/user.model'

export type UserUpdateRequest = Omit<User, 'id' | 'mobile_number' | 'verified'>
