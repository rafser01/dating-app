import { createStackNavigator } from '@react-navigation/stack'
import React, { useState, useEffect } from 'react'
import LikesScreen from '../screens/Likes'
import LikesProfileScreen from '../screens/LikesProfile/LikesProfile'
import { palette } from '../theme/palette'
import TabHeader from './components/TabHeader'
import ItsAMatchScreen from '../screens/ItsAMatch'
import { User } from '../models'
import OutOfLikesScreen from '../screens/OutOfLikes'
import { MessagesNavigator } from './Messages.navigator'
import MessageHeader from './components/MessageHeader'
import { View, Modal, TouchableOpacity, Image } from 'react-native'
import { useAuthContext } from '../contexts/auth'
import { useUserContext } from '../contexts/user'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../constants/layout'
import SettingsPremium from '../screens/Settings/components/SettingsPremium'
import { Text } from '../components'
import HeartIcon from '../assets/icons/heart.png'

export type LikesParamList = {
  LIKES_SCREEN: undefined
  LIKES_PROFILE_SCREEN: { user: User }
  ITS_A_MATCH_SCREEN: {
    matchedUser: User
    from?: 'LIKES_SCREEN'
  }
  OUT_OF_LIKES_SCREEN: undefined
  MESSAGES_NAVIGATOR: undefined
}

const Stack = createStackNavigator<LikesParamList>()

export function LikesNavigator() {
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
    <Stack.Navigator
      initialRouteName="LIKES_SCREEN"
      headerMode="screen"
      screenOptions={{
        cardStyle: {
          backgroundColor: palette.background,
        },
      }}>
      <Stack.Screen
        name="LIKES_SCREEN"
        component={LikesScreen}
        options={{
          header: () => (
            <>
              <TabHeader title="Likes You" />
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
            </>
          ),
        }}
      />
      <Stack.Screen
        name="LIKES_PROFILE_SCREEN"
        component={LikesProfileScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ITS_A_MATCH_SCREEN"
        component={ItsAMatchScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="OUT_OF_LIKES_SCREEN"
        component={OutOfLikesScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="MESSAGES_NAVIGATOR"
        component={MessagesNavigator}
        options={{
          header: ({ navigation, scene }) => (
            <MessageHeader
              onBack={navigation.goBack}
              params={scene.route.params}
            />
          ),
        }}
      />
    </Stack.Navigator>
  )
}
