export interface NotificationPayload {
  type: NotificationType
}

export enum NotificationType {
  LIKE = 'LIKE',
  MATCH = 'MATCH',
  NEW_MESSAGE = 'NEW_MESSAGE',
  REFERRAL_SUPER_LIKES = 'REFERRAL_SUPER_LIKES',
}
