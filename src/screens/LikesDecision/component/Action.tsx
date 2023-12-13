import React, { useEffect, useState } from 'react'
import { Image, TouchableOpacity } from 'react-native'
import { View } from 'react-native-animatable'

import { styles } from '../LikesDecision.styles'
import StarIcon from '../../../assets/icons/super_like_icon.png'
import Button from '../../../components/Button'
import { palette, typography } from '../../../theme'
import { RestyleText } from '../../../components/ReStyleText'
import { useSelector } from 'react-redux'
import { useMutation, useQueryClient } from 'react-query'
import { upsertGrade } from '../../../fetchers/grades'
import {
  TUpsertGradeRequest,
  TUpsertGradeResponse,
} from '../../../fetchers/grades.types'
import { QUERY_USER_REMAINING_LIKES } from '../../../constants/queries'
import { storage } from '../../../utils'
import { IS_OUT_OF_LIKES } from '../../../constants'
import { SENTRY_LOG } from '../../../constants/sentryLog'
import { captureException } from '../../../utils/sentry'
import { useNavigation } from '@react-navigation/native'

type Props = {
  remainingSuperLikes?: number
  sendSuperLike?: () => void
  sendLike?: () => void
  likesText: string
  cancelText: string
  close?: () => void
  isSuperLike?: boolean
  hasSuperLikeFunc: boolean
}
//must be delete after added functionality
const DATA = {
  liked: false,
  recipient_user_id: 'b8acbef7-9552-40f5-af1a-e9e65ec5acd8',
  source: 'discover',
}

export const Action: React.FC<Props> = ({
  likesText,
  remainingSuperLikes,
  sendSuperLike,
  sendLike,
  close,
  cancelText,
  hasSuperLikeFunc,
  isSuperLike,
}) => {
  // to bring subscribe or not
  const { user } = useSelector((state: RootState) => state.auth)
  const [isOutOfLikes, setOutOfLikes] = useState<boolean>(false)
  const queryClient = useQueryClient()
  const { mutate: mutateUpsertGrade } = useMutation(
    (body: TUpsertGradeRequest) => upsertGrade(body),
    {
      onSuccess: async (response: TUpsertGradeResponse) => {
        //on success functionality
      },
      // eslint-disable-next-line
      onError: async (err: any) => {
        await queryClient.invalidateQueries({
          queryKey: [QUERY_USER_REMAINING_LIKES],
        })
        if (err?.response?.data?.msg === 'Out of likes') {
          await storage.setObject(IS_OUT_OF_LIKES, true)
          setOutOfLikes(true)
        } else {
          captureException(
            err?.response?.data?.msg
              ? new Error(err?.response?.data?.msg)
              : new Error(JSON.stringify(err?.response?.data)),
            SENTRY_LOG.UPSERT_GRADE_API_ERROR,
            ''
          )
        }
        await refetchUserRecommendations()
      },
    }
  )
  const navigation = useNavigation()
  return (
    <View>
      <View style={styles.actionContainer}>
        {hasSuperLikeFunc && (
          <TouchableOpacity
            disabled={!remainingSuperLikes}
            style={styles.superLikeBtn}
            onPress={sendSuperLike}>
            <RestyleText
              style={styles.TextStyleForAndrd}
              fontFamily={typography['poppins-semibold']}
              fontSize={15}>
              {remainingSuperLikes}
            </RestyleText>
            <Image source={StarIcon} style={styles.superLikeIndicatorIcon} />
          </TouchableOpacity>
        )}
        <Button
          onPress={() => {
            if (!user?.subscription?.is_subscribed && IS_OUT_OF_LIKES) {
              navigation.navigate('SUBSCRIPTION_SCREEN')
            } else {
              sendLike()
            }
          }}
          style={
            hasSuperLikeFunc
              ? styles.sendLikeBtn
              : isSuperLike
              ? styles.reLikeOfSuperLikes
              : styles.reLikeButton
          }
          text={likesText}
          color={
            hasSuperLikeFunc
              ? palette.yellow2
              : isSuperLike
              ? palette.yellow2
              : palette.primary
          }
          textProps={{
            color: hasSuperLikeFunc
              ? palette.black
              : isSuperLike
              ? palette.black
              : palette.white,
            font: 'poppins-semibold',
            size: 14,
          }}
        />
      </View>
      <TouchableOpacity onPress={close} style={styles.cancelBtn}>
        <RestyleText style={styles.TextStyleForAndrd}>{cancelText}</RestyleText>
      </TouchableOpacity>
    </View>
  )
}
