import React, { useRef } from 'react'
import { Alert } from 'react-native'
import ActionSheet from 'react-native-actionsheet'
import { useQueryClient, useMutation, useQuery } from 'react-query'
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
  MessageReportIcon,
  MessageHeaderWrapper,
  ImageWrapper,
} from './MessageHeader.styled'
import BackIcon from '../../../assets/icons/back.png'
import DotIcon from '../../../assets/icons/elipses.png'
import { TUser } from '../../../fetchers/users.types'
import { TConversation } from '../../../fetchers/conversations.types'
import { getMe } from '../../../fetchers/users'

export interface MessageHeaderProps {
  onBack: () => void
  params: {
    conversation: TConversation
  }
}

const MessageHeader = ({ onBack, params }: MessageHeaderProps) => {
  const navigation = useNavigation()
  const queryClient = useQueryClient()

  const { data: authUser } = useQuery<TUser, Error>(['Me'], () => getMe())
  const conversationUserChat = params.conversation.members.find(
    (member) => member.user_id !== authUser?.id
  )

  const handleBack = async () => {
    onBack()
  }

  const { mutate: mutateReportOrUnmatchGrade } = useMutation(
    (body: TReportOrUnmatchUserRequest) => reportOrUnmatchUser(body),
    {
      onSuccess: async (response: TReportOrUnmatchUserResponse) => {
        if (response?.unmatched && !response?.reported) {
          Alert.alert('Submitted', 'Account successfully unmatched')
          queryClient.invalidateQueries(['Conversations'])
          navigation.navigate('MATCHES_SCREEN' as never)
        }
        if (response?.unmatched && response?.reported) {
          Alert.alert(
            'Submitted',
            'Account successfully reported and unmatched'
          )
          queryClient.invalidateQueries(['Conversations'])
          navigation.navigate('MATCHES_SCREEN' as never)
        }
        if (!response?.unmatched && response?.reported) {
          Alert.alert('Submitted', 'Account successfully reported')
        }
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
    if (!conversationUserChat) {
      return
    }
    if (conversationUserChat) {
      await mutateReportOrUnmatchGrade({
        reported: reported,
        unmatched: unmatched,
        user_id: conversationUserChat.user_id,
      })
    }
  }

  return (
    <MessageHeaderContainer>
      <MessageHeaderWrapper>
        <ImageWrapper onPress={handleBack}>
          <MessageHeaderIcon source={BackIcon} />
          <MessageHeaderTitle onPress={handleBack}>
            {conversationUserChat?.nickname}
          </MessageHeaderTitle>
        </ImageWrapper>
        <ImageWrapper
          onPress={() => {
            actionSheet.current.show()
          }}>
          <MessageReportIcon source={DotIcon} />
        </ImageWrapper>
      </MessageHeaderWrapper>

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
