import React from 'react'
// import { Modal } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
// import SettingsPremium from '../Settings/components/SettingsPremium'
import {
  OutOfLikesButton,
  OutOfLikesContainer,
  OutOfLikesDescription,
  OutOfLikesDescriptionContainer,
  OutOfLikesTitle,
} from './OutOfLikes.styled'

const OutOfLikesScreen = () => {
  // const [isPremium, setIsPremium] = useState<boolean>(false)
  // const [plan, setPlan] = useState<string | null>('1 MONTH')
  // const [premiumModal, setPremiumModal] = useState<boolean>(false)

  const togglePremiumModal = () => {
    // setPremiumModal(!premiumModal)
    // setPlan('')
  }

  // const handlePremium = () => {
  //   if (plan === '1 MONTH') {
  //     const price = 24.99
  //     console.warn(price)
  //     //Send payment to Google Pay or Apple Pay
  //   }
  //   if (plan === '3 MONTHS') {
  //     const price = 59.97
  //     console.warn(price)
  //     //Send payment to Google Pay or Apple Pay
  //   }
  //   if (plan === '6 MONTHS') {
  //     const price = 77.94
  //     console.warn(price)
  //     //Send payment to Google Pay or Apple Pay
  //   }
  //   if (plan === 'LIFETIME') {
  //     const price = 119.99
  //     console.warn(price)
  //     //Send payment to Google Pay or Apple Pay
  //   }
  // }

  return (
    <SafeAreaView>
      <OutOfLikesContainer>
        <OutOfLikesTitle>You’re out of</OutOfLikesTitle>
        <OutOfLikesTitle>likes - for today!</OutOfLikesTitle>
        <OutOfLikesDescriptionContainer>
          <OutOfLikesDescription>
            Want to see more great people?
          </OutOfLikesDescription>
          <OutOfLikesDescription>
            Upgrade to Premium, or wait
          </OutOfLikesDescription>
          <OutOfLikesDescription>
            until tomorrow for more potential
          </OutOfLikesDescription>
          <OutOfLikesDescription>connections</OutOfLikesDescription>
        </OutOfLikesDescriptionContainer>
        <OutOfLikesButton textProps={{ size: 25 }} onPress={togglePremiumModal}>
          See more today
        </OutOfLikesButton>
        {/* <Modal animationType="slide" transparent={true} visible={premiumModal}>
          <SettingsPremium
            onCancel={togglePremiumModal}
            onSubscribe={handlePremium}
            setPlan={setPlan}
          />
        </Modal> */}
      </OutOfLikesContainer>
    </SafeAreaView>
  )
}

export default OutOfLikesScreen
