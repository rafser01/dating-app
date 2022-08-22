export interface TSendBirdNotificationPayload {
  aps: TApsDataType
  sendbird: {
    app_id: string
    audience_type: string
    category: 'messaging:offline_notification'
    channel: TPNChannelDataType
    channel_type: 'group_messaging'
    created_at: number
    custom_type: string
    files: []
    mentioned_users: []
    message: string
    message_id: number
    notification_action: string
    push_sound: 'default'
    push_title: 'Gather Staging' | 'Gather'
    recipient: TPNReceipient
    sender: TPNSender
    sqs_ts: number
    translations: object
    type: 'MESG'
    unread_message_count: number
  }
}

export interface TApsDataType {
  alert: TAlertData
  category: string
  'content-available': number
  sound: string
}

export interface TAlertData {
  body: string
  title: string
}

export interface TPNChannelDataType {
  channel_unread_message_count: number
  channel_url: string
  custom_type: string
  name: 'Group Channel' | 'Open Channel'
}
export interface TPNReceipient {
  id: string
  name: string
  push_template: 'default'
}
export interface TPNSender {
  id: string
  name: string
  profile_url: string
  require_auth_for_profile_image: boolean
}
