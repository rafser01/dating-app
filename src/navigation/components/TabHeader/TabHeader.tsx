import React, { useMemo, useState, useEffect } from 'react'
import { IconButton } from 'react-native-paper'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Divider, Margin } from '../../../components'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants/layout'
import { TabHeaderProps } from './TabHeader.props'
import {
  TabHeaderContainer,
  TabHeaderIconContainer,
  TabHeaderTitle,
} from './TabHeader.styled'
import { View, Modal, TouchableOpacity, Image } from 'react-native'
import SettingsPremium from '../../../screens/Settings/components/SettingsPremium'
import { Text } from '../../../components'
import HeartIcon from '../../../assets/icons/heart.png'
import { useAuthContext } from '../../../contexts/auth'
import { useUserContext } from '../../../contexts/user'

const TabHeader = ({
  title,
  iconProps,
  renderIcon,
  divider,
}: TabHeaderProps) => {
  const { top } = useSafeAreaInsets()

  const shouldRenderIcon = useMemo(
    () => !!iconProps || !!renderIcon,
    [iconProps, renderIcon]
  )
  const { user } = useAuthContext()
  const { interestedUsers, getInterestedUsers } = useUserContext()
  const [isPremium, setIsPremium] = useState<boolean>(false)
  const [plan, setPlan] = useState<string | null>('')
  const [premiumModal, setPremiumModal] = useState<boolean>(false)

  useEffect(() => {
    if (interestedUsers.length === 0) {
      getInterestedUsers()
    }
    if (interestedUsers.length > 0 && user && user.premium) {
      setIsPremium(true)
    }
  }, [])

  const togglePremiumModal = () => {
    setPremiumModal(!premiumModal)
    setPlan('')
  }

  const handlePremium = () => {
    if (plan === '1 MONTH') {
      const price = 24.99
      console.warn(price)
      //Send payment to Google Pay or Apple Pay
    }
    if (plan === '3 MONTH') {
      const price = 59.97
      console.warn(price)
      //Send payment to Google Pay or Apple Pay
    }
    if (plan === '6 MONTH') {
      const price = 77.94
      console.warn(price)
      //Send payment to Google Pay or Apple Pay
    }
    if (plan === 'LIFETIME') {
      const price = 119.99
      console.warn(price)
      //Send payment to Google Pay or Apple Pay
    }
  }

  return (
    <TabHeaderContainer>
      {shouldRenderIcon && (
        <TabHeaderIconContainer top={top}>
          {iconProps && <IconButton {...iconProps} />}
          {renderIcon ? renderIcon : null}
        </TabHeaderIconContainer>
      )}
      <Margin mt={SCREEN_HEIGHT * 0.055} />

      <TabHeaderTitle>{title}</TabHeaderTitle>

      {divider && <Divider mt={7.5} style={{ width: SCREEN_WIDTH }} />}

      {!isPremium && interestedUsers.length > 0 && (
        <View
          style={{
            position: 'absolute',
            width: SCREEN_WIDTH,
            height: SCREEN_HEIGHT * 0.4,
            backgroundColor: '#842BD7',
            paddingTop: SCREEN_HEIGHT * 0.05,
            flexDirection: 'column',
            zIndex: 50,
          }}>
          <View style={{ alignSelf: 'center', marginTop: 20 }}>
            <Image
              source={HeartIcon}
              style={{ width: 22, height: 22 }}
              resizeMode="contain"
            />
          </View>

          <View
            style={{
              alignSelf: 'center',
              marginVertical: 15,
              width: SCREEN_WIDTH * 0.9,
            }}>
            <Text color="white" weight="600" size={24} align="center">
              {`See who's already liked you`}
            </Text>
          </View>

          <View
            style={{
              alignSelf: 'center',
              marginVertical: 15,
              width: SCREEN_WIDTH * 0.7,
            }}>
            <Text color="white" weight="600" size={18} align="center">
              {`Upgade to premium to see the ${interestedUsers.length} people who already liked you`}
            </Text>
          </View>

          <TouchableOpacity
            onPress={togglePremiumModal}
            style={{
              backgroundColor: 'white',
              borderRadius: 25,
              height: 50,
              width: SCREEN_WIDTH * 0.5,
              alignItems: 'center',
              justifyContent: 'center',
              alignSelf: 'center',
              marginVertical: 10,
              zIndex: 50,
            }}>
            <Text size={22} color="black" font="nats">
              Upgrade to Premium
            </Text>
          </TouchableOpacity>
          <Modal
            animationType="slide"
            transparent={true}
            visible={premiumModal}>
            <SettingsPremium
              onCancel={togglePremiumModal}
              onSubscribe={handlePremium}
              setPlan={setPlan}
            />
          </Modal>
        </View>
      )}
    </TabHeaderContainer>
  )
}

export default TabHeader
