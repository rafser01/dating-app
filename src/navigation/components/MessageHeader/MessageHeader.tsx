import React, { useEffect, useRef, useState } from 'react'
import { Alert, View } from 'react-native'
import ActionSheet from 'react-native-actionsheet'
import { useQueryClient, useMutation } from 'react-query'
import { useNavigation } from '@react-navigation/native'

import { reportOrUnmatchUser } from '../../../fetchers/grades'
import {
  TReportOrUnmatchUserResponse,
  TReportOrUnmatchUserRequest,
} from '../../../fetchers/grades.types'
import {
  MessageHeaderContainer,
  MessageHeaderIcon,
  MessageHeaderTitle,
  MessageHeaderContent,
  MessageReportIcon,
} from './MessageHeader.styled'
import BackIcon from '../../../assets/icons/back.png'
import { TConversationMember } from '../../../fetchers/conversations.types'
import { useSendbirdContext } from '../../../contexts/senbird'
import DotIcon from '../../../assets/icons/elipses.png'
import messageHandler from '../../../utils/message-handler'
import { storage } from '../../../utils/storage'

export interface MessageHeaderProps {
  onBack: () => void
  params?: {
    user?: TConversationMember
  }
}

const MessageHeader = ({ onBack, params }: MessageHeaderProps) => {
  const navigation = useNavigation()
  const queryClient = useQueryClient()
  const { setCurrentUserChannel } = useSendbirdContext()

  const user = params && params.user

  const [userNickName, setUserNickName] = useState<string | null>()

  useEffect(() => {
    getUserNickName()
  }, [user])

  const getUserNickName = async () => {
    if (user) {
      if (user?.nickname === 'None') {
        const channel_url = user?.channel_url
        if (channel_url) {
          const storeNickName =
            channel_url && (await storage.getString(channel_url))
          setUserNickName(storeNickName)
        }
      } else {
        setUserNickName(user?.nickname)
      }
    }
  }

  const handleBack = () => {
    setCurrentUserChannel('')
    onBack()
  }

  const { mutate: mutateReportOrUnmatchGrade } = useMutation(
    (body: TReportOrUnmatchUserRequest) => reportOrUnmatchUser(body),
    {
      onSuccess: async (response: TReportOrUnmatchUserResponse) => {
        if (response?.unmatched && !response?.reported) {
          Alert.alert('Submitted', 'Account successfully unmatched')
          queryClient.invalidateQueries(['Conversations'])
          navigation.navigate('MATCHES_SCREEN')
        }
        if (response?.unmatched && response?.reported) {
          Alert.alert(
            'Submitted',
            'Account successfully reported and unmatched'
          )
          queryClient.invalidateQueries(['Conversations'])
          navigation.navigate('MATCHES_SCREEN')
        }
        if (!response?.unmatched && response?.reported) {
          Alert.alert('Submitted', 'Account successfully reported')
        }
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onError: (err: any) => {
        messageHandler.danger(JSON.stringify(err.response.data), false)
      },
    }
  )

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const actionSheet: any = useRef<ActionSheet>(null)
  const optionArray = ['Unmatch Only', 'Unmatch & Report', 'Report', 'Cancel']

  const handleReportOrUnmatchUser = async (
    reported: boolean | undefined,
    unmatched: boolean | undefined
  ) => {
    if (!user) {
      return
    }
    if (user) {
      await mutateReportOrUnmatchGrade({
        reported: reported,
        unmatched: unmatched,
        user_id: user.user_id,
      })
    }
  }

  return (
    <MessageHeaderContainer>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <MessageHeaderContent onPress={handleBack}>
          <MessageHeaderIcon source={BackIcon} />
          <MessageHeaderTitle>{userNickName}</MessageHeaderTitle>
        </MessageHeaderContent>
        <MessageHeaderContent
          onPress={() => {
            actionSheet.current.show()
          }}>
          <MessageReportIcon source={DotIcon} />
        </MessageHeaderContent>
      </View>

      <ActionSheet
        ref={actionSheet}
        title={'Actions'}
        options={optionArray}
        cancelButtonIndex={3}
        destructiveButtonIndex={3}
        onPress={(index: number) => {
          switch (index) {
            case 0:
              // Unmatch
              Alert.alert(
                'Are you sure?',
                'Are you sure you want to unmatch user?',
                [
                  {
                    text: 'Cancel',
                    style: 'cancel',
                  },
                  {
                    text: 'OK',
                    onPress: () => {
                      handleReportOrUnmatchUser(undefined, true)
                    },
                  },
                ]
              )
              break
            case 1:
              // Unmatch & Report
              Alert.alert(
                'Are you sure?',
                'Are you sure you want to report and unmatch user?',
                [
                  {
                    text: 'Cancel',
                    style: 'cancel',
                  },
                  {
                    text: 'OK',
                    onPress: () => {
                      handleReportOrUnmatchUser(true, true)
                    },
                  },
                ]
              )
              break
            case 2:
              // Report
              handleReportOrUnmatchUser(true, undefined)
              break
            case 3:
              // Cancel
              break
            default:
              break
          }
        }}
      />
    </MessageHeaderContainer>
  )
}

export default MessageHeader
