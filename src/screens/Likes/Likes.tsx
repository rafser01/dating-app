import React, { useState } from 'react'
import { Modal } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useMutation, useQuery } from 'react-query'

import { updateUserProfile, getUserInterested } from '../../fetchers/users'
import useOnceCall from '../../hooks/use-one-call/use-one-call'
import { TUserUpdateRequest, TUser } from '../../fetchers/users.types'
import HeartIcon from '../../assets/icons/heart_primary.png'
import EmptySection from '../../components/EmptySection'
import LikeCard from '../../components/LikeCard'
import { LikesProps } from './Likes.props'
import TutorialModal from '../../components/TutorialModal'
import {
  LikesCardsContainer,
  LikesContainer,
  LikesEmptyContainer,
  UpgradeModalContainer,
  UpgradeButton,
  UpgradeButtonText,
  UpgradeModalText,
} from './Likes.styled'
import { useSelector } from 'react-redux'
import { RootState } from '../../store'

const LikesScreen = ({ navigation }: LikesProps) => {
  const [showTutorialModal, setShowTutorialModal] = useState<boolean>(false)
  const [showUpgradeModal, setUpgradeModal] = useState<boolean>(true)

  const { user } = useSelector((state: RootState) => state.auth)
  const { data: interestedUsersData } = useQuery<TUser[], Error>(
    ['UserInterested', user?.id],
    () => getUserInterested()
  )

  const { mutate: mutateUpdateUserProfile } = useMutation(
    (body: TUserUpdateRequest) => updateUserProfile(body),
    {
      onSuccess: (response: TUser) => {
        if (response?.tutorial_watched) {
          // console.log(response?.tutorial_watched) //debug updating this value on server side
          setShowTutorialModal(false)
        }
      },
    }
  )

  useOnceCall(() => {
    if (!user?.tutorial_watched) {
      setShowTutorialModal(true)
    }
  }, !!user)

  return (
    <SafeAreaView>
      <LikesContainer>
        {interestedUsersData && interestedUsersData.length === 0 ? (
          <LikesEmptyContainer>
            <EmptySection
              message="You&#x2019;re new here! No likes yet. Keep liking people to increase the odds!"
              image={HeartIcon}
              size={120}
            />
            <TutorialModal
              visible={showTutorialModal}
              islikedPage={true}
              onClose={() => setShowTutorialModal(false)}
              onOk={async () => {
                setShowTutorialModal(false)
                await mutateUpdateUserProfile({
                  tutorial_watched: true,
                })
              }}
              ms={5000}
              tutorial="You choose whether to connect with the people that like you"
            />
          </LikesEmptyContainer>
        ) : (
          <ScrollView>
            <LikesCardsContainer>
              {interestedUsersData?.map((user, index) => (
                <LikeCard
                  user={user}
                  key={index}
                  disabled={showUpgradeModal} //Changed to false since moenetisation is postponed.
                  onPressed={() =>
                    navigation.navigate('LIKES_PROFILE_SCREEN', {
                      user,
                    })
                  }
                />
              ))}
            </LikesCardsContainer>
            {/* premium prompt for future monetization purppose */}
            {/* {!isPremium && interestedUsers?.length > 0 && (
                <PremiumPromptModal />
              )} */}
            <Modal
              animationType="slide"
              transparent={true}
              visible={showUpgradeModal}
              onBackdropPress={() => setUpgradeModal(!showUpgradeModal)}>
              <UpgradeModalContainer>
                <UpgradeButton
                  onPress={() => setUpgradeModal(!showUpgradeModal)}>
                  <UpgradeButtonText>Upgrade</UpgradeButtonText>
                </UpgradeButton>
                <UpgradeModalText>
                  See and match with who likes you by upgrading to Premium
                </UpgradeModalText>
              </UpgradeModalContainer>
            </Modal>
          </ScrollView>
        )}
      </LikesContainer>
    </SafeAreaView>
  )
}

export default LikesScreen
