/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useEffect } from 'react'
import { Modal, View, TouchableOpacity, Platform } from 'react-native'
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
} from './Settings.styled'
import Text from '../../components/Text'
import ArrowRightIcon from '../../assets/icons/arrow-right.png'
// import SettingsEditPofile from './components/SettingsEditPofile'
import AccountModal from '../../components/AccountModal'
import SettingIcon from '../../assets/icons/settings.png'
import PenIcon from '../../assets/icons/pen.png'
import HandIcon from '../../assets/icons/hand-wave.png'
import PreferenceIcon from '../../assets/icons/preference.png'
import SettingsMode from './components/SettingsMode'
import { useAuthContext } from '../../contexts/auth'
import { MatchOption } from '../../types/api/match-option'
import { SettingsProps } from '.'
import { useUserContext } from '../../contexts/user'
import WebViewModal from '../../components/WebViewModal'
import { HELP_URL } from '../../constants/urls'
import { typography } from '../../theme'
import PreferenceModal from '../../components/PreferenceModal'
import { useUserImageContext, useUserImages } from '../../contexts/user-image'
import { ScrollView } from 'react-native-gesture-handler'
import { SCREEN_WIDTH } from '../../constants/layout'
import SettingsPremium from './components/SettingsPremium'
import { SettingsNavigator } from '../../navigation/Settings.navigator'
import { Divider } from 'react-native-paper'
import { UpsertUserQuoteRequest } from '../../api/user-quote'
import { UploadImageType } from '../../types/upload-image'
import { useUserQuoteContext, useUserQuotes } from '../../contexts/user-quote'
import { REQUIRED_PHOTOS_QUANTITY } from '../../constants/photo'
import { REQUIRED_ANSWERS_QUANTITY } from '../../constants/answer'
import LeftIcon from '../../assets/icons/left-icon.png'
import Loader from '../../components/Loader'
import { SafeAreaView } from 'react-native-safe-area-context'

const SettingsScreen = ({ navigation }: SettingsProps) => {
  const { user } = useAuthContext()
  const { userLocation } = useUserContext()
  const { getUserImages } = useUserImageContext()
  const userImages = useUserImages(user?.id)
  const { userPreference, showPreferenceModal, setShowModal } = useUserContext()
  const [mode, setMode] = useState<MatchOption | null | undefined>(
    (user && user.match_mode) || null
  )

  const [showHelpForm, setShowHelpForm] = useState(false)
  const [userImage, setUserImage] = useState(userImages[0]?.url)

  const [editProfileModalOpen, setEditProfileModalOpen] =
    useState<boolean>(false)
  const [modeModalOpen, setModeModalOpen] = useState<boolean>(false)
  const [accountModalOpen, setAccountModalOpen] = useState<boolean>(false)
  const [premiumModal, setPremiumModal] = useState<boolean>(false)
  // const [stripeModal, setStripeModal] = useState<boolean>(false)
  const toggleEditProfileModal = () => setEditProfileModalOpen((open) => !open)
  const toggleModeModal = () => setModeModalOpen((open) => !open)
  const toggleAccountModal = () => setAccountModalOpen((open) => !open)
  const [isPremium, setIsPremium] = useState<boolean>(false)
  const [plan, setPlan] = useState<string | null>('1 MONTH')

  console.log(plan)

  useEffect(() => {
    if (userImages.length === 0) {
      getUserImages(user?.id)
    } else if (userImages.length > 0) {
      setUserImage(userImages[0]?.url)
    }
  }, [])

  useEffect(() => {
    if (user && user.premium) {
      setIsPremium(true)
    }
  }, [user])

  const handleDoneMode = (updateMode: MatchOption) => {
    setMode(updateMode)
    toggleModeModal()
  }

  const togglePremiumModal = () => {
    setPremiumModal(!premiumModal)
    setPlan('')
  }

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

  const toCapitalizeFirstLetter = (mode: string): string => {
    const _mode = `${mode}`
    return `${_mode.charAt(0).toUpperCase()}${_mode.slice(1).toLowerCase()}`
  }

  const showLocationName = () => {
    let placeName = ''
    if (user && user.location) {
      placeName = user.location
    }
    if (userLocation) {
      placeName = userLocation
    }
    return placeName
  }

  //Profile EDIT
  const [showMessageInValid, setShowMessageInValid] = useState<boolean>(false)
  const [photosToUpload, setPhotosToUpload] = useState<UploadImageType[]>([])
  const [photosToRemove, setPhotosToRemove] = useState<UploadImageType[]>([])
  const {
    uploadImages,
    updateUserImage,
    uploadImagesLoading,
    userImagesLoading,
    updateUserImageLoading,
  } = useUserImageContext()
  const [userQuotesToUpdate, setUserQuotesToUpdate] = useState<
    UpsertUserQuoteRequest[]
  >([])
  const userQuotes = useUserQuotes(user?.id)
  const { upsertUserQuotes, loadingUpsertUserQuotes, getUserQuotes } =
    useUserQuoteContext()

  useEffect(() => {
    if (userQuotes.length === 0 && user) {
      getUserQuotes(user?.id)
    }
  }, [])

  useEffect(() => {
    validateRequired()
  }, [photosToUpload, userQuotes])

  const handleDone = async () => {
    validateRequired()
    toggleEditProfileModal()
    if (photosToUpload.length >= REQUIRED_PHOTOS_QUANTITY) {
      if (photosToRemove.length > 0 && user) {
        const photosToHide = photosToRemove.filter((photos) => !photos.visible)
        photosToHide.forEach(async (photo) => {
          if (photo.orderIndex > 2) {
            await updateUserImage({
              content_type: `image/com/${photo.uri.split('.com/')[1]}`,
              order_index: photo.orderIndex.toString(),
              visible: false,
            })
          }
        })
        await getUserImages(user.id)
      }
      const photos = photosToUpload.filter((photo) => !photo.remote)
      await uploadImages(
        photosToUpload.length !== userImages.length ? photosToUpload : photos
      )
    }
    if (userQuotesToUpdate.length === REQUIRED_ANSWERS_QUANTITY) {
      await upsertUserQuotes(userQuotesToUpdate).then(() =>
        getUserQuotes(user?.id)
      )
    }
  }

  const validateRequired = () => {
    if (
      (userImages.length < REQUIRED_PHOTOS_QUANTITY &&
        photosToUpload.length < REQUIRED_PHOTOS_QUANTITY) ||
      (userQuotesToUpdate.length < REQUIRED_ANSWERS_QUANTITY &&
        userQuotes.length < REQUIRED_ANSWERS_QUANTITY)
    ) {
      setShowMessageInValid(true)
      setInterval(() => {
        setShowMessageInValid(false)
      }, 5000)
    }
  }

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <SettingsContainer>
        <SettingsContainerUserItem onPress={toggleEditProfileModal}>
          <SettingsUserContainer>
            {userImage && (
              <SettingsUserImageContainer source={{ uri: userImage }} />
            )}
          </SettingsUserContainer>
          <SettingsUserNameContainer onPress={toggleEditProfileModal}>
            <SettingsContainerItemIcon
              source={PenIcon}
              style={{
                width: 16,
                height: 16,
              }}
            />
            <Text
              align="center"
              size={18}
              style={{
                fontFamily: `${typography.nats}`,
                width: 35,
                lineHeight: 25,
                marginBottom: 0,
              }}>
              {user?.first_name}
            </Text>
          </SettingsUserNameContainer>
        </SettingsContainerUserItem>
        {!isPremium && (
          <TouchableOpacity
            onPress={togglePremiumModal}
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
        )}
        <SettingsContainerItem onPress={toggleModeModal}>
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
              {mode ? toCapitalizeFirstLetter(mode) : 'Select Mode'}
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
        <SettingsContainerItem onPress={() => setShowModal(true)}>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            Preferences
          </Text>
          <SettingsContainerItemIcon source={PreferenceIcon} />
        </SettingsContainerItem>
        <SettingsContainerItem onPress={toggleAccountModal}>
          <Text size={22} style={{ fontFamily: `${typography.nats}` }}>
            Account
          </Text>
          <SettingsContainerItemIcon source={SettingIcon} />
        </SettingsContainerItem>
        <SettingsContainerItem onPress={() => setShowHelpForm(true)}>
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
              {toCapitalizeFirstLetter(showLocationName())}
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
          visible={editProfileModalOpen}>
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
                onPress={toggleEditProfileModal}>
                {uploadImagesLoading ||
                  loadingUpsertUserQuotes ||
                  updateUserImageLoading ||
                  (userImagesLoading ? (
                    <Loader />
                  ) : (
                    <IconButton source={LeftIcon} />
                  ))}
              </HeaderButton>
            </Header>
          </SafeAreaView>
          <Divider />
          <SettingsNavigator />
        </Modal>

        <Modal
          animationType="slide"
          transparent={false}
          visible={modeModalOpen}>
          <SettingsMode
            value={mode}
            onDone={handleDoneMode}
            onCancel={toggleModeModal}
          />
        </Modal>
        <Modal animationType="slide" transparent={true} visible={premiumModal}>
          <SettingsPremium onCancel={togglePremiumModal} />
        </Modal>

        <AccountModal
          visible={accountModalOpen}
          onRequestClose={() => setAccountModalOpen(false)}
        />
        <WebViewModal
          uri={HELP_URL}
          visible={showHelpForm}
          onRequestClose={() => {
            setShowHelpForm(false)
          }}
        />
        <PreferenceModal
          userPreference={userPreference}
          visible={showPreferenceModal}
          onHandleModal={() => {
            setShowModal(!showPreferenceModal)
          }}
        />
      </SettingsContainer>
    </ScrollView>
  )
}

export default SettingsScreen
