export interface NotificationPayload {
  type: NotificationType
}

export enum NotificationType {
  LIKES,
  MATCH,
  SUPER_LIKES_REWARD,
  NEW_MESSAGE,
}
