import React, { useState } from 'react'
import { useEffect } from 'react'
import { View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useQuery } from 'react-query'

import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import { getUserQuotes } from '../../fetchers/user_quotes'
import { TUserQuote } from '../../fetchers/user_quotes.types'

import PhotoCard from '../PhotoCard'
import ProfileAnswerCard from '../ProfileAnswerCard'
import ProfileDetailsCard from '../ProfileDetailsCard'
import ProfileAboutCard from '../ProfileAboutCard'
// import RoundButton from '../RoundButton'
import HeartButton from '../HeartButton'
// import ClapIcon from '../../assets/icons/clap-symbol.png'

import { DiscoverProfileProps } from './DiscoverProfile.props'
import {
  DiscoverProfileLikeCard,
  DiscoverProfileLikeContainer,
  DiscoverProfileUserName,
} from './DiscoverProfile.styled'

const DiscoverProfile = ({
  user,
  onPressLike,
  hideUserTitle,
}: DiscoverProfileProps) => {
  const { data: authUser } = useQuery<TUser, Error>(['Me'], () => getMe())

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

  const matchButton = () => {
    const myUserMatchMode = authUser && authUser.match_mode
    if (myUserMatchMode) {
      if (myUserMatchMode === 'FRIENDS') {
        // return (
        //   <RoundButton
        //     image={ClapIcon}
        //     size={25}
        //     imageSize={25}
        //     onPress={onPressLike}
        //   />
        // )
        return <HeartButton userId={user.id} onPressed={onPressLike} />
      } else {
        return <HeartButton userId={user.id} onPressed={onPressLike} />
      }
    }
    return null
  }

  return (
    <SafeAreaView>
      {!hideUserTitle && user && (
        <DiscoverProfileUserName>{user.first_name}</DiscoverProfileUserName>
      )}
      {/* pic 1 */}
      {user && user.images_urls && user.images_urls[0] && (
        <View>
          <PhotoCard imageUrl={user.images_urls[0]} />
          {!hideUserTitle && (
            <DiscoverProfileLikeContainer>
              {matchButton()}
            </DiscoverProfileLikeContainer>
          )}
        </View>
      )}

      {/* about me */}
      {user && user.about && user.first_name && (
        <View>
          <ProfileAboutCard about={user.about} title={user.first_name} />
          {!hideUserTitle && (
            <DiscoverProfileLikeContainer>
              {matchButton()}
            </DiscoverProfileLikeContainer>
          )}
        </View>
      )}

      {/* pic 2 */}
      {user && user.images_urls && user.images_urls[1] && (
        <View>
          <PhotoCard imageUrl={user.images_urls[1]} />
          {!hideUserTitle && (
            <DiscoverProfileLikeContainer>
              {matchButton()}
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
              isMe={hideUserTitle}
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
            <DiscoverProfileLikeCard>{matchButton()}</DiscoverProfileLikeCard>
          )}
        </View>
      )}

      {/* pic 3 */}
      {user && user.images_urls && user.images_urls[2] && (
        <View>
          <PhotoCard imageUrl={user.images_urls[2]} />
          {!hideUserTitle && (
            <DiscoverProfileLikeContainer>
              {matchButton()}
            </DiscoverProfileLikeContainer>
          )}
        </View>
      )}

      {/* pic 4 */}
      {user && user.images_urls && user.images_urls[3] && (
        <View>
          <PhotoCard imageUrl={user.images_urls[3]} />
          {!hideUserTitle && (
            <DiscoverProfileLikeContainer>
              {matchButton()}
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
            <DiscoverProfileLikeCard>{matchButton()}</DiscoverProfileLikeCard>
          )}
        </View>
      )}

      {/* pic 5 */}
      {user && user.images_urls && user.images_urls[4] && (
        <View>
          <PhotoCard imageUrl={user.images_urls[4]} />
          {!hideUserTitle && (
            <DiscoverProfileLikeContainer>
              {matchButton()}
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
            <DiscoverProfileLikeCard>{matchButton()}</DiscoverProfileLikeCard>
          )}
        </View>
      )}

      {/* pic 6 */}
      {user && user.images_urls && user.images_urls[5] && (
        <View>
          <PhotoCard imageUrl={user.images_urls[5]} />
          {!hideUserTitle && (
            <DiscoverProfileLikeContainer>
              {matchButton()}
            </DiscoverProfileLikeContainer>
          )}
        </View>
      )}
      <View
        style={{
          marginBottom: 100,
        }}
      />
    </SafeAreaView>
  )
}

export default DiscoverProfile
