import React, { useState } from 'react'
import Animated, { useAnimatedStyle } from 'react-native-reanimated'
import { ampli } from '../../../ampli'
import { translate } from '../../../i18n'
import { Action } from '../../../screens/LikesDecision/component/Action'
import { TextBox } from '../../../screens/LikesDecision/component/TextBox'

export const Comment = ({remainingSuperLikes, sendSuperLike, sendLike,mutateUpsertGrade, friend, id, from, close}) => {
    const [inputText, setInputText] = useState<string>('')

    const animatedStyled = useAnimatedStyle(() => ({

    }))
    return (
        <Animated.View
        // ref={commentViewRef}
        style={animatedStyled}
        >
        <TextBox
          inputText={inputText}
          setInputText={setInputText}
          type="comment"
        />
        <Action
          sendSuperLike={sendSuperLike}
          remainingSuperLikes={remainingSuperLikes}
          close={close}
          cancelText={translate('common.cancel')}
          hasSuperLikeFunc={true}
          likesText={`${translate('likesDecision.send_like')}`}
          sendLike={() => {
            sendLike()
            ampli.clickSendLike()
            if (type == 'image') {
              mutateUpsertGrade({
                recipient_user_id: friend.id,
                liked: true,
                image_id: id,
                source: from,
                comment: inputText,
              })
            } else {
              mutateUpsertGrade({
                recipient_user_id: friend.id,
                liked: true,
                quote_id: id,
                source: from,
                comment: inputText,
              })
            }
          }}
        />
      </Animated.View>
    )
}