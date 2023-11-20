import React, { useEffect, useState } from 'react'
import Modal from 'react-native-modal'
import { IconButton } from 'react-native-paper'
import {
  Alert,
  Platform,
  View,
  ImageBackground,
  Image,
  ActivityIndicator,
} from 'react-native'
import _ from 'lodash'
import { useMutation } from 'react-query'
import * as Sentry from '@sentry/react-native'

import { AppEventsLogger } from 'react-native-fbsdk-next'

import {
  ReceiptPostRequest,
  SubscriptionModalProps,
} from './Subscription.props'
import {
  CloseView,
  PackageItemContainer,
  PackagesContainer,
  PressableText,
  styles,
  TermsGroup,
} from './Subscription.styled'
import { SCREEN_HEIGHT } from '../../../constants/layout'
import { Package } from './components/Package'

import Loader from '../../../components/Loader'
import WebViewModal from '../../../components/WebViewModal'
import { useDispatch } from 'react-redux'
import { AppDispatch, RootState } from '../../../store'
import { getUserThunk } from '../../../store/user'
import { useSelector } from 'react-redux'
import { updateReceipt } from './Subscription.api'

import { Url } from '../../../constants'

import { SENTRY_LOG } from '../../../constants/sentryLog'
import { translate } from '../../../i18n'
import { ampli } from '../../../ampli'
import { withIAPContext } from 'react-native-iap'
import { useSubscriptionV2 } from '../../../hooks/use-subscription/useSubscription_v2'
import { RestyleText } from '../../../components/ReStyleText'
import { Box } from '../../../components/Box'
import FeatureList from './components/FeatureList'
import { dynamicCSS } from '../../../utils/styleUtils'
import { IS_BIG_SCREEN, IS_IOS } from '../../../constants/breakpoint'
import { ScrollView } from 'react-native-gesture-handler'
import BGImageSrc from '../../../assets/images/gatherPlusHeader.png'
import { palette, typography } from '../../../theme'
import { ReStyleButtonContainer } from '../../../components/ButtonContainer/ButtonContainer'

let timer: undefined | ReturnType<typeof setInterval> | number

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isSubscriptionVisible,
  close,
}) => {
  const [selectedProductIndex, setSelectedProductIndex] = useState<number>(2)
  const [isLoading, setLoading] = useState<boolean>(false)
  const [isPullUser, setPullUser] = useState<boolean>(false)
  const [termsOfServiceVisible, setTermsOfServiceVisible] =
    useState<boolean>(false)

  const dispatch = useDispatch<AppDispatch>()
  const { user } = useSelector((state: RootState) => state.auth)
  const { isSubscriptionVisibleFromEmail } = useSelector(
    (state: RootState) => state.commonStore
  )
  const { isSubscriptionListLoading, subscriptionProducts: packages } =
    useSelector((state: RootState) => state.commonStore)

  const { mutate: mutateReceipt } = useMutation(
    (body: ReceiptPostRequest) => updateReceipt(body),
    {
      onSuccess: () => {
        timer = setInterval(() => {
          setPullUser(true)
        }, 2000)
      },
      onError: (e) => {
        Sentry.captureException(
          new Error(
            JSON.stringify({
              type: SENTRY_LOG.validate_api_error,
              error: e,
            })
          )
        )
        setLoading(false)

        Alert.alert('Failed', e?.response?.data?.msg || 'Subscription')
      },
    }
  )

  const { subscriptionProducts } = useSelector(
    (state: RootState) => state.commonStore
  )
  const { requestPurchase } = useSubscriptionV2({
    setLoading,
    mutateReceipt,
    subscriptionProducts,
  })
  useEffect(() => {
    if (isPullUser && !user?.subscription) {
      dispatch(getUserThunk())
      setPullUser(false)
    }

    if (user?.subscription && timer && timer !== -1) {
      logAnalytics()
      setLoading(false)
      clearInterval(timer)
      Alert.alert('Thank you for subscribing')
      timer = -1
      close()
    }
  }, [isPullUser])

  const logAnalytics = async () => {
    if (user?.subscription) {
      ampli.subscription({
        $productId: user.subscription.product_id,
        duration: user.subscription.duration,
        $price: user.subscription.price,
        isSubscribedFromEmailLink: isSubscriptionVisibleFromEmail,
      })
      // FB event log
      AppEventsLogger.logPurchase(user.subscription.price, 'USD', {
        $productId: user.subscription.product_id,
        duration: user.subscription.duration,
      })
    }
  }
  // const sliderTimer = () => {
  //   carouselTimer = setInterval(() => {
  //     _goToNextPage()
  //   }, 3500)
  // }

  // useEffect(() => {
  //   if (isSubscriptionVisible) {
  //     sliderTimer()
  //   }
  //   return () => clearCarouselTimer()
  // }, [isSubscriptionVisible])

  // const _goToNextPage = (index?: number) => {
  //   if (typeof index == 'number') {
  //     setCarouselIndex(index)
  //     list?.current?.scrollToIndex({
  //       index: index,
  //       animated: true,
  //     })
  //     currentSlideIndex = index
  //     sliderTimer()
  //     return
  //   }
  //   if (currentSlideIndex >= SUBSCRIPTION_CAROUSEL_DATA.length - 1)
  //     currentSlideIndex = -1
  //   list?.current?.scrollToIndex({
  //     index: ++currentSlideIndex,
  //     animated: true,
  //   })
  //   setCarouselIndex(currentSlideIndex)
  // }

  // const clearCarouselTimer = () => {
  //   if (carouselTimer) {
  //     clearInterval(carouselTimer)
  //     carouselTimer = undefined
  //   }
  // }

  let i = 0

  // should fetch api from backend
  const featureList = [
    {
      id: 1,
      imgSource: require('../../../assets/icons/unlimited.png'),
      title: translate('upgradePremium.sendUnlimited'),
    },
    {
      id: 2,
      imgSource: require('../../../assets/icons/profile.png'),
      title: translate('upgradePremium.seeEveryone'),
    },
    {
      id: 3,
      imgSource: require('../../../assets/icons/recommend.png'),
      title: translate('upgradePremium.getRecommended'),
    },
    {
      id: 4,
      imgSource: require('../../../assets/icons/ads.png'),
      title: translate('upgradePremium.enjoyGather'),
    },
  ]

  return (
    <Modal
      style={styles.modal}
      animationType="slide"
      backdropOpacity={0}
      showContent={false}
      isVisible={isSubscriptionVisible}
      animationInTiming={450}
      animationOutTiming={500}
      useNativeDriver={true}
      coverScreen={true}
      hideModalContentWhileAnimating={true}
      animationIn={'slideInUp'}
      animationOut={'slideOutDown'}>
      <View style={styles.modalContainer}>
        <WebViewModal
          uri={Url.TERMS_OF_SERVICE}
          visible={termsOfServiceVisible}
          onRequestClose={() => {
            setTermsOfServiceVisible(false)
          }}
        />
        {/* * -=-=-= header bg image =-=-=- * */}
        <ImageBackground
          resizeMode="cover"
          style={styles.headerBg}
          source={BGImageSrc}>
          <Box
            height={SCREEN_HEIGHT * 0.33}
            style={dynamicCSS('backgroundColor', 'rgba(68, 68, 68, 0.50)')}>
            <Box alignItems="center">
              <Image
                style={styles.gatherPlusImg}
                source={require('../../../assets/images/gatherPlus.png')}
              />
              <CloseView>
                <IconButton
                  onPress={() => {
                    if (isLoading) return
                    close()
                  }}
                  color="white"
                  icon={'close'}
                  size={25}
                />
              </CloseView>
            </Box>
            <RestyleText
              fontWeight={IS_IOS ? '700' : '100'}
              fontFamily={
                IS_IOS
                  ? typography.sourceSerif4
                  : typography['SourceSerif4_18pt-SemiBold']
              }
              color="white"
              textAlign="center"
              fontSize={26}
              letterSpacing={-0.5}
              style={styles.gatherPlusHeaderContainer}>
              {translate('upgradePremium.sendAndGatherHeader')}
            </RestyleText>
          </Box>
        </ImageBackground>

        {/** packages */}
        <PackagesContainer>
          <Box marginVertical={'medium'} style={dynamicCSS('height', '33%')}>
            {featureList.map((feature) => (
              <FeatureList
                key={feature.id}
                imgSource={feature.imgSource}
                title={feature.title}
              />
            ))}
          </Box>
          {isSubscriptionListLoading ? (
            <Box justifyContent="center" alignItems="center">
              <ActivityIndicator color={palette.grey10} size={'small'} />
            </Box>
          ) : null}
          <PackageItemContainer>
            {_.chunk(packages, 4).map((rowArray, index) => {
              {
                /** package row */
              }
              return (
                <ScrollView
                  showsHorizontalScrollIndicator={false}
                  horizontal={true}
                  key={index}
                  style={styles.subscriptionRow}>
                  {rowArray.map((item) => {
                    i++
                    return (
                      <Package
                        key={i}
                        item={item}
                        index={i - 1}
                        selected={selectedProductIndex}
                        setSelected={setSelectedProductIndex}
                      />
                    )
                  })}
                </ScrollView>
              )
            })}
          </PackageItemContainer>
          {/* UI bug: settings screen subscribe button are overwidth in android platform */}
          <ReStyleButtonContainer
            backgroundColor={
              selectedProductIndex == -1 ? 'subscribeDisable' : 'activeLink'
            }
            style={styles.subscribeContainer}
            onPress={() => {
              if (packages) {
                if (timer && timer == -1) {
                  timer = 0
                }
                requestPurchase(packages[selectedProductIndex].product_id)
              } else {
                Alert.alert(translate('settings.noPackagesAvailable'))
              }
            }}
            disabled={
              isLoading ? true : selectedProductIndex == -1 ? true : false
            }>
            {isLoading ? (
              <Loader color="white" size={24} />
            ) : (
              <RestyleText
                fontFamily="poppins-medium"
                textAlign="center"
                color="white"
                fontSize={15}>
                {translate('upgradePremium.subscribe')}
              </RestyleText>
            )}
          </ReStyleButtonContainer>

          <TermsGroup>
            <PressableText>
              <RestyleText
                fontFamily="poppins-medium"
                letterSpacing={0.5}
                textAlign="center"
                fontSize={IS_BIG_SCREEN ? 9 : 8}
                color="black3">
                {translate('upgradePremium.byTappingSubscribe', {
                  store: Platform.OS == 'android' ? 'Google Play' : 'App Store',
                })}
                <RestyleText
                  fontFamily="poppins-medium"
                  letterSpacing={0.5}
                  textAlign="center"
                  fontSize={IS_BIG_SCREEN ? 9 : 8}
                  color="black3"
                  onPress={() => setTermsOfServiceVisible(true)}
                  // eslint-disable-next-line react-native/no-inline-styles
                  style={{ textDecorationLine: 'underline' }}>
                  {' '}
                  {translate('settings.terms')}
                </RestyleText>
              </RestyleText>
            </PressableText>
          </TermsGroup>
        </PackagesContainer>
      </View>
    </Modal>
  )
}

export const Subscription = withIAPContext(SubscriptionModal)
