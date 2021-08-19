import React from 'react'
import { ScrollView } from 'react-native-gesture-handler'
import { IconButton } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'
import { LikesProfileProps } from '.'
import DiscoverProfile from '../../components/DiscoverProfile'
import RoundButton from '../../components/RoundButton'
import { useRecommendationContext } from '../../contexts/recommendation'
import { DiscoverDislikeContainer } from '../Discover/Discover.styled'
import DislikeIcon from '../../assets/icons/dislike.png'
import {
  LikesProfileBackContainer,
  LikesProfileContainer,
  LikesProfileDiscoverContainer,
} from './LikesProfile.styled'

const LikesProfileScreen = ({ navigation }: LikesProfileProps) => {
  const { userRecommendations } = useRecommendationContext()
  return (
    <SafeAreaView>
      <LikesProfileContainer>
        <LikesProfileBackContainer>
          <IconButton
            icon="chevron-left"
            size={28}
            onPress={() => navigation.goBack()}
          />
        </LikesProfileBackContainer>
        <ScrollView>
          {userRecommendations && userRecommendations.length > 0 && (
            <LikesProfileDiscoverContainer>
              <DiscoverProfile
                userId={userRecommendations[0].id}
                onPressLike={() => {
                  //   handleLike(userRecommendations[0].id)
                }}
              />
            </LikesProfileDiscoverContainer>
          )}
        </ScrollView>
        <DiscoverDislikeContainer>
          <RoundButton
            image={DislikeIcon}
            size={35}
            shadowBackground
            onPress={() => {
              navigation.navigate('ITS_A_MATCH_SCREEN')
            }}
          />
        </DiscoverDislikeContainer>
      </LikesProfileContainer>
    </SafeAreaView>
  )
}

export default LikesProfileScreen
