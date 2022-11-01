import React, { useEffect, useRef, useState } from 'react'
import {
  TextInput,
  View,
  TouchableOpacity,
  Image,
  Animated,
  Easing,
} from 'react-native'
import { useQuery } from 'react-query'
import * as Animatable from 'react-native-animatable'

import { Text } from '../../components'
import Button from '../../components/Button'

import PhotoCard from '../../components/PhotoCard'
import ProfileAnswerCard from '../../components/ProfileAnswerCard'

import { TUserImage } from '../../fetchers/user_images.types'
import { getUserQuotes } from '../../fetchers/user_quotes'
import { TUserQuote } from '../../fetchers/user_quotes.types'
import { translate } from '../../i18n'
import { palette } from '../../theme'
import { getImageUrl } from '../../utils/media'
import { TLikesDecision } from './LikesDecision.props'
import StarIcon from '../../assets/icons/star.png'
import { styles } from './LikesDecision.styles'
import { SendSuperLikesAnimation } from './SendSuperLikesAnimation'

export const LikesDecision: React.FC<TLikesDecision> = ({
  type,
  id,
  friend,
  remainingSuperLikes,
  cancel,
  onRegularLike,
}) => {
  const mainViewToCenter = useRef(new Animated.Value(0)).current
  const [comments, setComments] = useState<string>('')
  const [isSendLikeAnimationVisible, setSendLikeAnimation] =
    useState<boolean>(false)
  useEffect(() => {
    Animated.timing(mainViewToCenter, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
      easing: Easing.ease,
    }).start()
  }, [])

  if (!id) {
    return null
  }
  const { data: userQuotesData } = useQuery<TUserQuote[], Error>(
    ['UserQuotes', id],
    () => getUserQuotes(friend.id)
  )

  const getImage = () => {
    const image = friend?.images?.filter(
      (image: TUserImage) => image.id == id
    )[0]

    return getImageUrl(image)
  }

  const renderTitle = () => {
    return (
      <View>
        <Text style={styles.name}>{friend.first_name}</Text>
      </View>
    )
  }

  const renderImage = () => {
    return (
      <View>
        <PhotoCard imageUrl={getImage()} />
      </View>
    )
  }
  const renderQuote = () => {
    return (
      <View>
        <ProfileAnswerCard
          question={
            userQuotesData?.filter((item) => item.id == id)[0]?.prompt?.text ||
            ''
          }
          answer={
            userQuotesData?.filter((item) => item.id == id)[0]?.quote || ''
          }
        />
      </View>
    )
  }

  const remainingCharacterLimit = 180 - comments.length

  const renderComment = () => {
    return (
      <View style={styles.comment}>
        <TextInput
          maxLength={180}
          multiline={true}
          placeholder={translate('likesDecision.add_a_comment')}
          placeholderTextColor={palette.grey4}
          value={comments}
          onChangeText={setComments}
          style={styles.commentInput}
        />
        <View style={styles.doneGroup}>
          <View style={styles.height}>
            {remainingCharacterLimit < 50 && (
              <Animatable.Text
                easing={'ease-in-out'}
                useNativeDriver={true}
                animation="fadeIn"
                style={{
                  color:
                    remainingCharacterLimit < 10
                      ? palette.error
                      : palette.grey3,
                }}>
                {remainingCharacterLimit}
              </Animatable.Text>
            )}
          </View>
          <View style={styles.height}>
            <Text>{translate('common.done')}</Text>
          </View>
        </View>
      </View>
    )
  }

  const sendSuperLike = () => {
    setSendLikeAnimation(true)
    setTimeout(() => {
      setSendLikeAnimation(false)
    }, 3000)
  }

  const renderAction = () => {
    return (
      <View>
        <View style={styles.actionContainer}>
          <TouchableOpacity style={styles.superLikeBtn} onPress={sendSuperLike}>
            <Text>{remainingSuperLikes}</Text>
            <Image source={StarIcon} style={styles.superLikeIndicatorIcon} />
          </TouchableOpacity>
          <Button
            onPress={() => onRegularLike(id, type)}
            style={styles.sendLikeBtn}
            text={translate('likesDecision.send_like')}></Button>
        </View>
        <TouchableOpacity
          onPress={() => {
            Animated.timing(mainViewToCenter, {
              toValue: 0,
              duration: 300,
              useNativeDriver: true,
              easing: Easing.ease,
            }).start(cancel)
          }}
          style={styles.cancelBtn}>
          <Text>{translate('common.cancel')}</Text>
        </TouchableOpacity>
      </View>
    )
  }
  return (
    <>
      <Animated.View
        style={[
          styles.container,
          {
            transform: [
              {
                translateY: mainViewToCenter.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [
                    0,
                    type == 'quote' ? 100 : 70,
                    type == 'quote' ? 200 : 140,
                  ],
                }),
              },
            ],
            opacity: mainViewToCenter.interpolate({
              inputRange: [0, 0.2, 0.5, 1],
              outputRange: [0, 0.2, 0.5, 1],
            }),
          },
        ]}>
        {renderTitle()}
        {type == 'image' ? renderImage() : renderQuote()}
        {renderComment()}
        {renderAction()}
      </Animated.View>
      {isSendLikeAnimationVisible && (
        <SendSuperLikesAnimation
          stopAnimation={() => setSendLikeAnimation(false)}
        />
      )}
    </>
  )
}
