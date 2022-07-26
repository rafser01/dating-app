import React, { useState, useEffect } from 'react'
import { View, Modal, TouchableOpacity, Image, StyleSheet } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { useQuery } from 'react-query'

import { getMe, getUserInterested } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import SettingsPremium from '../../screens/Settings/components/SettingsPremium'
import { Text } from '../../components'
import HeartIcon from '../../assets/icons/heart.png'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/layout'
import XIcon from '../../assets/icons/x-icon.png'
import { Color } from '../../theme/color'
import { theme } from '../../theme'

const PremiumPromptModal = () => {
  const navigation = useNavigation()
  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())
  const { data: interestedUsersData } = useQuery<TUser[], Error>(
    ['UserInterested', user?.id],
    () => getUserInterested()
  )
  const interestedUsers = interestedUsersData || []

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isPremium, setIsPremium] = useState<boolean>(false)
  const [plan, setPlan] = useState<string | null>('1 MONTH')
  const [premiumModal, setPremiumModal] = useState<boolean>(false)
  const [showTab, setShowTab] = useState<boolean>(true)

  useEffect(() => {
    if (interestedUsers.length > 0 && user && user.premium) {
      setIsPremium(true)
      setShowTab(false)
    }
  }, [user])

  const togglePremiumModal = () => {
    setPremiumModal(!premiumModal)
    setPlan('')
  }

  const handlePremium = () => {
    if (plan === '1 MONTH') {
      const price = 24.99
      console.log(price)
    }
    if (plan === '3 MONTHS') {
      const price = 59.97
      console.log(price)
    }
    if (plan === '6 MONTHS') {
      const price = 77.94
      console.log(price)
    }
    if (plan === 'LIFETIME') {
      const price = 119.99
      console.log(price)
    }
  }

  const onRequestClose = () => {
    setShowTab(!showTab)
    navigation.goBack()
  }

  return (
    <Modal
      animationType="slide"
      transparent={true}
      onRequestClose={onRequestClose}
      visible={showTab}>
      <TouchableOpacity style={styles.container}>
        <View style={styles.closeContainer}>
          <Image
            source={HeartIcon}
            style={styles.heartIcon}
            resizeMode="contain"
          />
          <TouchableOpacity
            onPress={onRequestClose}
            style={styles.closeIconStyle}>
            <Image source={XIcon} style={styles.closeIconImageStyle} />
          </TouchableOpacity>
        </View>

        <View style={styles.alreadyLikedContainer}>
          <Text color="white" weight="600" size={24} align="center">
            {`See who's already liked you`}
          </Text>
        </View>

        <View style={styles.upgradeTextContainer}>
          <Text color="white" weight="600" size={18} align="center">
            {`Upgade to premium to see the ${interestedUsers.length} people who already liked you`}
          </Text>
        </View>

        <TouchableOpacity
          onPress={togglePremiumModal}
          style={styles.premiumModalContainer}>
          <Text size={22} color="black" font="nats">
            Upgrade to Premium
          </Text>
        </TouchableOpacity>
        <Modal animationType="slide" transparent={true} visible={premiumModal}>
          <SettingsPremium
            onCancel={togglePremiumModal}
            onSubscribe={handlePremium}
            setPlan={setPlan}
          />
        </Modal>
      </TouchableOpacity>
    </Modal>
  )
}

export default PremiumPromptModal

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.47,
    backgroundColor: Color.PURPLE,
    paddingTop: SCREEN_HEIGHT * 0.05,
    flexDirection: 'column',
  },
  closeContainer: { alignSelf: 'center', marginTop: 20 },
  heartIcon: { width: 22, height: 22, marginTop: SCREEN_WIDTH * 0.15 },
  closeIconStyle: { position: 'absolute', left: SCREEN_WIDTH * 0.42 },
  closeIconImageStyle: { width: 18, height: 18 },
  alreadyLikedContainer: {
    alignSelf: 'center',
    marginVertical: 15,
    width: SCREEN_WIDTH * 0.9,
  },
  upgradeTextContainer: {
    alignSelf: 'center',
    marginVertical: 15,
    width: SCREEN_WIDTH * 0.7,
  },
  premiumModalContainer: {
    backgroundColor: theme.colors.white,
    borderRadius: 25,
    height: 50,
    width: SCREEN_WIDTH * 0.5,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 10,
  },
})
