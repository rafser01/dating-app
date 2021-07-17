import React, { useState, useEffect } from 'react'
import { View } from 'react-native'
import PreferenceModal from '../../components/PreferenceModal'
import { PermissionHandler } from '../../utils/permission-handler'
import TabHeader from '../../navigation/components/TabHeader'
import {
  DiscoverDislikeContainer,
  DiscoverPreference,
  DiscoverPreferenceIcon,
  DiscoverUserName,
} from './Discover.styled'
import PreferenceIcon from '../../assets/icons/preference.png'
import DiscoverEmptyState from './components/DiscoverEmptyState'
import { DiscoverContent } from './Discover.styled'
import PhotoCard from '../../components/PhotoCard'
import ProfileAnswerCard from '../../components/ProfileAnswerCard'
import { ScrollView } from 'react-native-gesture-handler'
import ProfileDetailsCard from '../../components/ProfileDetailsCard'
import RoundButton from '../../components/RoundButton'
import DislikeIcon from '../../assets/icons/dislike.png'
import { useAuthContext } from '../../contexts/auth'
import { UserProfile } from '../../models/user-profile.model'
import { useRecommendationContext } from '../../contexts/recommendation'
import { useUserContext } from '../../contexts/user'

const mockUserList: UserProfile[] = [
  {
    name: 'Olivia',
    photo:
      'https://static.wikia.nocookie.net/transformers/images/6/63/MeganFox.jpg/revision/latest/scale-to-width-down/645?cb=20140424184434&path-prefix=es',
    question: 'My favorite weekend activity',
    answer: 'Brunch after mass!',
  },
  {
    name: 'Kyli',
    photo: 'https://media.resources.festicket.com/www/artists/alicia-keys.jpg',
    age: '21',
    location: 'Upper Northwest',
  },
  {
    name: 'Beyonce',
    photo:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcB0jYNNpxhQD9JxRJ2HjMRR8-kzhVE3pr4w&usqp=CAU',
    question: 'Typical Sunday',
    answer: 'Bacon egg and cheese and whatever premier league game is on',
  },
]

const DiscoverScreen = () => {
  const { user } = useAuthContext()
  const [isLocationEnabled, setIsLocationEnabled] = useState<boolean>(true)
  const [visible, setVisible] = useState<boolean>(false)

  const { getUserPreference, userPreference } = useUserContext()
  const { userRecommendations, getUserRecommendations } =
    useRecommendationContext()

  useEffect(() => {
    if (user) {
      const { latitude, longitude } = user
      if (!latitude && !longitude) {
        setIsLocationEnabled(false)
      } else {
        setIsLocationEnabled(true)
      }
    } else {
      (async () => {
        setIsLocationEnabled(
          await PermissionHandler.requestLocationPermission()
        )
      })()
    }
    (async () => {
      if (!userPreference) {
        await getUserPreference()
      }
    })()
    ;(async () => {
      if (!userRecommendations) {
        await getUserRecommendations()
      }
    })()
  }, [])

  const handlePreferencesPopup = () => {
    setVisible(!visible)
  }

  return (
    <View>
      <TabHeader
        title="Discover"
        renderIcon={
          <DiscoverPreference onPress={() => setVisible(!visible)}>
            <DiscoverPreferenceIcon source={PreferenceIcon} />
          </DiscoverPreference>
        }
      />
      <DiscoverContent>
        {!mockUserList ? (
          <DiscoverEmptyState
            isLocationEnabled={isLocationEnabled}
            onPreferencePopup={handlePreferencesPopup}
          />
        ) : (
          <ScrollView>
            {mockUserList.map((user: UserProfile, index: number) => {
              return (
                <View key={index}>
                  <DiscoverUserName>{user.name}</DiscoverUserName>
                  <PhotoCard src={user.photo} />
                  {user.question && user.answer && (
                    <ProfileAnswerCard
                      question={user.question}
                      answer={user.answer}
                    />
                  )}
                  {user.age && user.location && (
                    <ProfileDetailsCard
                      age={user.age}
                      location={user.location}
                    />
                  )}
                </View>
              )
            })}
          </ScrollView>
        )}
      </DiscoverContent>
      <PreferenceModal
        userPreference={userPreference}
        visible={visible}
        onHandleModal={() => {
          setVisible(!visible)
        }}
      />
      <DiscoverDislikeContainer>
        <RoundButton image={DislikeIcon} size={35} shadowBackground />
      </DiscoverDislikeContainer>
    </View>
  )
}

export default DiscoverScreen
