import React, { forwardRef, useImperativeHandle, useState } from 'react'
import { StyleSheet, ViewStyle } from 'react-native'
import Animated, { useAnimatedStyle } from 'react-native-reanimated'
import { ampli } from '../../../ampli'
import { translate } from '../../../i18n'
import { Action } from '../../../screens/LikesDecision/component/Action'
import { TextBox } from '../../../screens/LikesDecision/component/TextBox'
import { TUpsertGradeRequest } from '../../../fetchers/grades.types'
import { TUser } from '../../../fetchers/users.types'

type Props = {
  remainingSuperLikes: number
  sendLike: () => void
  mutateUpsertGrade: (v: TUpsertGradeRequest) => void
  friend: TUser
  id: string
  from: 'discover' | 'like'
  close: () => void
  type: 'comment' | 'message'
  isMatch: boolean
  hasSuperLikeFunc: boolean
}

export const Comment: React.FC<Props> = forwardRef(
  (
    {
      remainingSuperLikes,
      sendLike,
      mutateUpsertGrade,
      friend,
      id,
      from,
      close,
      type,
      isMatch,
      hasSuperLikeFunc,
    },
    ref
  ) => {
    useImperativeHandle(ref, () => ({
      keyboardOpen() {
        setTextBoxStyle({ backgroundColor: 'white' })
      },
      keyboardClose() {
        setTextBoxStyle({})
      },
    }))
    const [inputText, setInputText] = useState<string>('')
    const [textBoxStyle, setTextBoxStyle] = useState<ViewStyle>({})
    const animatedStyled = useAnimatedStyle(() => ({}))
    const sendSuperLike = () => {
      if (remainingSuperLikes <= 0) {
        return
      }

      if (type == 'image') {
        mutateUpsertGrade({
          recipient_user_id: friend.id,
          liked: true,
          image_id: id,
          source: from,
          comment: inputText,
          super_like: true,
        })
      } else {
        mutateUpsertGrade({
          recipient_user_id: friend.id,
          liked: true,
          quote_id: id,
          source: from,
          comment: inputText,
          super_like: true,
        })
      }
      close(true, 'match')
    }
    return (
      <Animated.View
        // ref={commentViewRef}
        style={[animatedStyled, styles.container]}>
        <TextBox
          inputText={inputText}
          setInputText={setInputText}
          type={isMatch ? 'message' : 'comment'}
          style={textBoxStyle}
        />
        <Action
          sendSuperLike={sendSuperLike}
          remainingSuperLikes={remainingSuperLikes}
          close={() => close(false)}
          cancelText={translate('common.cancel')}
          hasSuperLikeFunc={hasSuperLikeFunc}
          likesText={
            isMatch
              ? `${translate('likesDecision.matchWith')} ${friend?.first_name}`
              : translate('likesDecision.send_like')
          }
          sendLike={() => {
            sendLike()
            ampli.clickSendLike()
            const payload: TUpsertGradeRequest = {
              // recipient_user_id: friend.id,
              liked: true,
              source: from,
            }
            if (type == 'image') {
              payload.image_id = id
            } else {
              payload.quote_id = id
            }
            if (isMatch) {
              payload.isMatch = true
            }
            if (inputText?.length) {
              if (isMatch) {
                payload.message = inputText
              } else {
                payload.comment = inputText
              }
            }

            mutateUpsertGrade(payload)
          }}
        />
      </Animated.View>
    )
  }
)
const styles = StyleSheet.create({
  container: { width: '92%', alignSelf: 'center' },
})
