import React, { useState } from 'react'
import { useEffect } from 'react'
import { View, Text } from 'react-native'
import { useQuery } from 'react-query'

import { getUserQuotes } from '../../fetchers/user_quotes'
import { TUserQuote } from '../../fetchers/user_quotes.types'

import PhotoCard from '../PhotoCard'
import ProfileAnswerCard from '../ProfileAnswerCard'
import ProfileDetailsCard from '../ProfileDetailsCard'
import ProfileAboutCard from '../ProfileAboutCard'
import HeartButton from '../HeartButton'

import { DiscoverProfileProps } from './DiscoverProfile.props'
import {
  DiscoverProfileLikeCard,
  DiscoverProfileLikeContainer,
  DiscoverProfileBottomView,
  styles,
} from './DiscoverProfile.styled'
import { TUserImage } from '../../fetchers/user_images.types'
import { getImageUrl } from '../../utils/media'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'

const DiscoverProfile = ({
  user,
  onPressLike,
  hideUserTitle,
  isOutOfLikes,
  hideLikeButton,
}: DiscoverProfileProps) => {
  const { user: authUser } = useSelector((state: RootState) => state.auth)
  const { data: userQuotesData } = useQuery<TUserQuote[], Error>(
    ['UserQuotes', user.id],
    () => getUserQuotes(user.id)
  )
  const userQuotes = userQuotesData || []

  const [icon, setIcon] = useState<'clap' | 'heart'>()

  useEffect(() => {
    if (!icon && user && authUser) {
      const myUserMatchMode = authUser.match_mode
      if (myUserMatchMode) {
        if (myUserMatchMode === 'FRIENDS') {
          setIcon('clap')
        } else {
          setIcon('heart')
        }
      }
    }
  }, [icon])

  const onImageLikePress = (index: number) => {
    if (user?.images && user?.images[index]) {
      const images = user?.images?.filter((image) => !image.deleted)
      onPressLike(images[index].id, 'image')
    }
  }

  const onQuoteLike = (index: number) => {
    if (userQuotes && userQuotes[index]) {
      onPressLike(userQuotes[index].id, 'quote')
    }
  }

  const imageUrls =
    user?.images
      ?.filter((image: TUserImage) => !image.deleted)
      .map((image) => getImageUrl(image)) || []

  return (
    <>
      {!hideUserTitle && user && (
        <Text style={styles.name}>{user.first_name}</Text>
      )}
      {/* pic 1 */}
      {imageUrls[0] && (
        <View>
          <PhotoCard imageUrl={imageUrls[0]} />
          {!hideUserTitle && (
            <DiscoverProfileLikeContainer>
              <HeartButton
                hide={hideLikeButton}
                userId={user.id}
                onPressed={() => {
                  onImageLikePress(0)
                }}
                disabled={isOutOfLikes}
              />
            </DiscoverProfileLikeContainer>
          )}
        </View>
      )}

      {/* about me */}
      {user?.about && user?.first_name && (
        <View>
          <ProfileAboutCard about={user.about} title={user.first_name} />
        </View>
      )}

      {/* pic 2 */}
      {imageUrls[1] && (
        <View>
          <PhotoCard imageUrl={imageUrls[1]} />
          {!hideUserTitle && (
            <DiscoverProfileLikeContainer>
              <HeartButton
                hide={hideLikeButton}
                userId={user.id}
                onPressed={() => {
                  onImageLikePress(1)
                }}
                disabled={isOutOfLikes}
              />
            </DiscoverProfileLikeContainer>
          )}
        </View>
      )}

      {/* general info */}
      {user &&
        (user.age ||
          user.location ||
          user.company ||
          user.occupation ||
          user.education) && (
          <View>
            <ProfileDetailsCard
              age={user.age}
              location={user.location}
              company={user.company}
              occupation={user.occupation}
              education={user.education}
            />
          </View>
        )}

      {/* prompt 1 */}
      {user && userQuotes && userQuotes[0] && (
        <View>
          <ProfileAnswerCard
            question={userQuotes[0].prompt.text}
            answer={userQuotes[0].quote}
          />
          {!hideUserTitle && (
            <DiscoverProfileLikeCard>
              <HeartButton
                hide={hideLikeButton}
                userId={user.id}
                onPressed={() => {
                  onQuoteLike(0)
                }}
                disabled={isOutOfLikes}
              />
            </DiscoverProfileLikeCard>
          )}
        </View>
      )}

      {/* pic 3 */}
      {imageUrls[2] && (
        <View>
          <PhotoCard imageUrl={imageUrls[2]} />
          {!hideUserTitle && (
            <DiscoverProfileLikeContainer>
              <HeartButton
                hide={hideLikeButton}
                userId={user.id}
                onPressed={() => {
                  onImageLikePress(2)
                }}
                disabled={isOutOfLikes}
              />
            </DiscoverProfileLikeContainer>
          )}
        </View>
      )}

      {/* pic 4 */}
      {imageUrls[3] && (
        <View>
          <PhotoCard imageUrl={imageUrls[3]} />
          {!hideUserTitle && (
            <DiscoverProfileLikeContainer>
              <HeartButton
                hide={hideLikeButton}
                userId={user.id}
                onPressed={() => {
                  onImageLikePress(3)
                }}
                disabled={isOutOfLikes}
              />
            </DiscoverProfileLikeContainer>
          )}
        </View>
      )}

      {/* prompt 2 */}
      {user && userQuotes && userQuotes[1] && (
        <View>
          <ProfileAnswerCard
            question={userQuotes[1].prompt.text}
            answer={userQuotes[1].quote}
          />
          {!hideUserTitle && (
            <DiscoverProfileLikeCard>
              <HeartButton
                hide={hideLikeButton}
                userId={user.id}
                onPressed={() => {
                  onQuoteLike(1)
                }}
                disabled={isOutOfLikes}
              />
            </DiscoverProfileLikeCard>
          )}
        </View>
      )}

      {/* pic 5 */}
      {imageUrls[4] && (
        <View>
          <PhotoCard imageUrl={imageUrls[4]} />
          {!hideUserTitle && (
            <DiscoverProfileLikeContainer>
              <HeartButton
                hide={hideLikeButton}
                userId={user.id}
                onPressed={() => {
                  onImageLikePress(4)
                }}
                disabled={isOutOfLikes}
              />
            </DiscoverProfileLikeContainer>
          )}
        </View>
      )}

      {/* prompt 3 */}
      {user && userQuotes && userQuotes[2] && (
        <View>
          <ProfileAnswerCard
            question={userQuotes[2].prompt.text}
            answer={userQuotes[2].quote}
          />
          {!hideUserTitle && (
            <DiscoverProfileLikeCard>
              <HeartButton
                hide={hideLikeButton}
                userId={user.id}
                onPressed={() => {
                  onQuoteLike(2)
                }}
                disabled={isOutOfLikes}
              />
            </DiscoverProfileLikeCard>
          )}
        </View>
      )}

      {/* pic 6 */}
      {imageUrls[5] && (
        <View>
          <PhotoCard imageUrl={imageUrls[5]} />
          {!hideUserTitle && (
            <DiscoverProfileLikeContainer>
              <HeartButton
                hide={hideLikeButton}
                userId={user.id}
                onPressed={() => {
                  onImageLikePress(5)
                }}
                disabled={isOutOfLikes}
              />
            </DiscoverProfileLikeContainer>
          )}
        </View>
      )}
      <DiscoverProfileBottomView />
    </>
  )
}

export default DiscoverProfile
