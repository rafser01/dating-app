import React, { useEffect, useState } from 'react'
import { Modal, View, Platform } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import { Divider } from 'react-native-paper'
import { useQuery } from 'react-query'

import { getMe } from '../../fetchers/users'
import { TUser } from '../../fetchers/users.types'
import { getUserImages } from '../../fetchers/user_images'
import { TUserImage } from '../../fetchers/user_images.types'
import {
  SettingsContainer,
  SettingsContainerItem,
  SettingsContainerUserItem,
  SettingsContainerItemIcon,
  SettingsUserContainer,
  SettingsUserImageContainer,
  SettingsUserNameContainer,
  Header,
  HeaderButton,
  IconButton,
  AvatarLoader,
} from './Settings.styled'
import Text from '../../components/Text'
import ArrowRightIcon from '../../assets/icons/arrow-right.png'
import AccountModal from '../../components/AccountModal'
import SettingIcon from '../../assets/icons/settings.png'
import PenIcon from '../../assets/icons/pen.png'
import HandIcon from '../../assets/icons/hand-wave.png'
import PreferenceIcon from '../../assets/icons/preference.png'
import SettingsMode from './components/SettingsMode'
import { SettingsProps } from '.'
import WebViewModal from '../../components/WebViewModal'
import { HELP_URL } from '../../constants/urls'
import { typography } from '../../theme'
import PreferenceModal from '../../components/PreferenceModal'

// import { SCREEN_WIDTH } from '../../constants/layout'
// import SettingsPremium from './components/SettingsPremium'
import { SettingsNavigator } from '../../navigation/Settings.navigator'
import LeftIcon from '../../assets/icons/left-icon.png'
import Loader from '../../components/Loader'
import { SafeAreaView } from 'react-native-safe-area-context'

const SettingsScreen = ({ navigation }: SettingsProps) => {
  const [imageLoading, setImageLoading] = useState(false)

  const { data: user } = useQuery<TUser, Error>(['Me'], () => getMe())

  const { data: userImages, isLoading: loadingUserImages } = useQuery<
    TUserImage[],
    Error
  >(['UserImages'], () => getUserImages(user?.id))

  const [userImage, setUserImage] = useState<string>()

  useEffect(() => {
    if (userImages) {
      const userFirstImage = userImages[0]?.url
      setUserImage(userFirstImage)
    }
  }, [userImages])

  // const userImage = userImages ? userImages[0]?.url : null

  // const handleStripePayment = async () => {
  //   setPremiumModal(!premiumModal)
  //   setStripeModal(true)
  // }

  // const handlePremium = () => {
  //   if (plan === '1 MONTH' || !plan) {
  //     const price = 24.99
  //     // console.warn(price)
  //     //Send payment to Google Pay or Apple Pay
  //     handleStripePayment()
  //   }
  //   if (plan === '3 MONTHS') {
  //     const price = 59.97
  //     // console.warn(price)
  //     //Send payment to Google Pay or Apple Pay
  //     handleStripePayment()
  //   }
  //   if (plan === '6 MONTHS') {
  //     const price = 77.94
  //     // console.warn(price)
  //     //Send payment to Google Pay or Apple Pay
  //     handleStripePayment()
  //   }
  //   if (plan === 'LIFETIME') {
  //     const price = 119.99
  //     // console.warn(price)
  //     //Send payment to Google Pay or Apple Pay
  //     handleStripePayment()
  //   }
  // }

  // const [showStripeModal, setShowStripeModal] = useState<boolean>(false)
  const [showProfileModal, setShowProfileModal] = useState<boolean>(false)
  // const [showPremiumModal, setShowPremiumModal] = useState<boolean>(false)
  const [showModeModal, setShowModeModal] = useState<boolean>(false)
  const [showPreferencesModal, setShowPreferencesModal] =
    useState<boolean>(false)
  const [showHelpModal, setShowHelpModal] = useState<boolean>(false)
  const [showAccountModal, setShowAccountModal] = useState<boolean>(false)

  const toCapitalizeFirstLetter = (mode: string): string => {
    const _mode = `${mode}`
    return `${_mode.charAt(0).toUpperCase()}${_mode.slice(1).toLowerCase()}`
  }

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <SettingsContainer>
        <SettingsContainerUserItem onPress={() => setShowProfileModal(true)}>
          <SettingsUserContainer>
            {!loadingUserImages && userImage && (
              <SettingsUserImageContainer
                source={{ uri: userImage }}
                onLoadStart={() => setImageLoading(true)}
                onLoadEnd={() => setImageLoading(false)}
              />
            )}
            {(loadingUserImages || imageLoading) && (
              <AvatarLoader>
                <Loader color="white" />
              </AvatarLoader>
            )}
          </SettingsUserContainer>
          <SettingsUserNameContainer onPress={() => setShowProfileModal(true)}>
            <SettingsContainerItemIcon
              source={PenIcon}
              style={{
                width: 30,
                height: 30,
              }}
            />
            <Text
              align="center"
              size={20}
              style={{
                fontFamily: `${typography.nats}`,
                width: '100%',
                lineHeight: 32,
                marginBottom: 0,
              }}>
              {user?.first_name}
            </Text>
          </SettingsUserNameContainer>
        </SettingsContainerUserItem>
        {/* Premium modal for future monetization */}
        {/* {!user?.premium && (
          <TouchableOpacity
            onPress={() => setShowPremiumModal(true)}
            style={{
              backgroundColor: '#842BD7',
              borderRadius: 25,
              height: 50,
              width: SCREEN_WIDTH * 0.5,
              alignItems: 'center',
              justifyContent: 'center',
              alignSelf: 'center',
              marginVertical: 10,
            }}>
            <Text
              size={22}
              style={{ color: 'white', fontFamily: `${typography.nats}` }}>
              Upgrade to Premium
            </Text>
          </TouchableOpacity>
        )} */}
        <SettingsContainerItem onPress={() => setShowModeModal(true)}>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            Mode
          </Text>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text
              size={18}
              style={{
                color: '#ababab',
                fontWeight: 'bold',
                fontFamily: `${typography.nats}`,
              }}>
              {user?.match_mode
                ? toCapitalizeFirstLetter(user?.match_mode)
                : 'Select Mode'}
            </Text>
            <SettingsContainerItemIcon
              source={ArrowRightIcon}
              style={{
                width: 16,
                height: 16,
                tintColor: '#ababab',
              }}
            />
          </View>
        </SettingsContainerItem>
        <SettingsContainerItem onPress={() => setShowPreferencesModal(true)}>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            Preferences
          </Text>
          <SettingsContainerItemIcon source={PreferenceIcon} />
        </SettingsContainerItem>
        <SettingsContainerItem onPress={() => setShowAccountModal(true)}>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            Account
          </Text>
          <SettingsContainerItemIcon source={SettingIcon} />
        </SettingsContainerItem>
        <SettingsContainerItem onPress={() => setShowHelpModal(true)}>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            Help
          </Text>
          <SettingsContainerItemIcon
            source={HandIcon}
            style={{
              width: 30,
              height: 30,
            }}
          />
        </SettingsContainerItem>
        <SettingsContainerItem
          onPress={() =>
            navigation.navigate('SIGN_UP_LOCATION_SCREEN', { from: 'settings' })
          }>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            Location
          </Text>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text
              size={18}
              style={{
                color: '#ababab',
                fontWeight: 'bold',
                fontFamily: `${typography.nats}`,
              }}>
              {toCapitalizeFirstLetter(user?.location || '')}
            </Text>
            <SettingsContainerItemIcon
              source={ArrowRightIcon}
              style={{
                width: 16,
                height: 16,
                tintColor: '#ababab',
              }}
            />
          </View>
        </SettingsContainerItem>

        {/*Edit profile toggle*/}
        <Modal
          animationType="slide"
          transparent={false}
          visible={showProfileModal}>
          <SafeAreaView>
            <Header>
              <Text
                size={Platform.OS === 'ios' ? 22 : 20}
                align="center"
                weight="bold"
                font="alata"
                color="#842BD7">
                Gather
              </Text>
              <HeaderButton
                style={{ position: 'absolute', top: 15, left: 20 }}
                onPress={() => setShowProfileModal(false)}>
                <IconButton source={LeftIcon} />
              </HeaderButton>
            </Header>
          </SafeAreaView>
          <Divider />
          <SettingsNavigator />
        </Modal>

        <Modal
          animationType="slide"
          transparent={false}
          visible={showModeModal}>
          <SettingsMode
            onSuccess={() => setShowModeModal(false)}
            onCancel={() => setShowModeModal(false)}
          />
        </Modal>
        {/* Premium modal for future monetization */}
        {/* <Modal
          animationType="slide"
          transparent={true}
          visible={showPremiumModal}>
          <SettingsPremium
            onCancel={() => {
              setShowPremiumModal(false)
            }}
          />
        </Modal> */}
        <AccountModal
          visible={showAccountModal}
          onRequestClose={() => {
            setShowAccountModal(false)
          }}
        />
        <WebViewModal
          uri={HELP_URL}
          visible={showHelpModal}
          onRequestClose={() => {
            setShowHelpModal(false)
          }}
        />
        <PreferenceModal
          visible={showPreferencesModal}
          onRequestClose={() => {
            setShowPreferencesModal(false)
          }}
        />
      </SettingsContainer>
    </ScrollView>
  )
}

export default SettingsScreen
