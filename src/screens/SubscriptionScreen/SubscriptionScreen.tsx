import React, { useEffect, useState } from 'react'
import { IconButton } from 'react-native-paper'
import {
  Alert,
  Platform,
  View,
  ImageBackground,
  Image,
  StyleSheet,
  Pressable,
} from 'react-native'
import _ from 'lodash'
import { useMutation } from 'react-query'
import * as Sentry from '@sentry/react-native'
import { AppEventsLogger } from 'react-native-fbsdk-next'
import { ReceiptPostRequest } from './Subscription.type'

import { SCREEN_HEIGHT, SCREEN_WIDTH } from './../../constants/layout'

import Loader from './../../components/Loader'
import WebViewModal from './../../components/WebViewModal'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from './../../store'
import { getUserThunk, setUser } from './../../store/user'

import { Url } from './../../constants'
import { SENTRY_LOG } from './../../constants/sentryLog'
import { translate } from './../../i18n'
import { ampli } from './../../ampli'

import { withIAPContext } from 'react-native-iap'

import { useSubscriptionV2 } from './../../hooks/use-subscription/useSubscription_v2'
import { RestyleText } from './../../components/ReStyleText'
import { Box } from './../../components/Box'
import FeatureList from './components/FeatureList'
import { dynamicCSS } from './../../utils/styleUtils'
import { IS_BIG_SCREEN, IS_IOS } from './../../constants/breakpoint'
import { ScrollView } from 'react-native-gesture-handler'
import BGImageSrc from '../../assets/images/gatherPlusHeader.png'
import { palette, typography } from './../../theme'
import { ReStyleButtonContainer } from './../../components/ButtonContainer/ButtonContainer'
import { updateReceipt } from '../Settings/SubscriptionModal/Subscription.api'
import { Package } from '../Settings/SubscriptionModal/components/Package'
import { useIAP } from 'react-native-iap'
import { FullScreenLoader } from '../../components/Loader/FullScreenLoader'
import useNavigationBack from '../../hooks/use-goBack/useNavigationBack'
import { formatDate } from '../../utils/dateUtils'
import { useNavigation, useRoute } from '@react-navigation/native'
import { updateUserProfile } from '../../fetchers/users'

let timer: undefined | ReturnType<typeof setInterval> | number
type Props = {
  goBack?: () => void
}
const SubscriptionScreen: React.FC<Props> = ({ goBack: goBackScreen }) => {
  const goBackByNavigator = useNavigationBack()
  const route = useRoute()
  const navigation = useNavigation()
  const goBack = () => {
    if (goBackScreen) {
      return goBackScreen()
    } else {
      return goBackByNavigator()
    }
  }
  const navigateToScreen = () => {
    if (route?.params?.type) {
      if (route.params.type == 'signup') {
        updateUserProfile({
          pending_signup_step: 'SIGN_UP_WELCOME_SCREEN',
        }).then((response) => {
          dispatch(setUser(response))
          navigation.navigate('SIGN_UP_WELCOME_SCREEN')
        })
      } else if (route.params.type == '10th_session') {
        navigation.navigate('PRIMARY_NAVIGATOR')
      }
    }
  }
  const { connected } = useIAP()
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
    let isMounted = true
    if (isPullUser && !user?.subscription) {
      if (isMounted) dispatch(getUserThunk())
      if (isMounted) setPullUser(false)
    }

    if (user?.subscription && timer && timer !== -1) {
      if (isMounted) logAnalytics()
      if (isMounted) setLoading(false)
      if (isMounted) clearInterval(timer)
      if (isMounted) Alert.alert('Thank you for subscribing')
      timer = -1
      if (isMounted) {
        if (!route.params || !Object.keys(route.params).includes('type')) {
          goBack()
          return
        }
        navigateToScreen()
      }
    }
    return () => {
      isMounted = false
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

  let i = 0

  // data
  const featureList = [
    {
      id: 1,
      imgSource: require('../../assets/icons/unlimited.png'),
      title: translate('upgradePremium.sendUnlimited'),
    },
    {
      id: 2,
      imgSource: require('../../assets/icons/profile.png'),
      title: translate('upgradePremium.seeEveryone'),
    },
    {
      id: 3,
      imgSource: require('../../assets/icons/recommend.png'),
      title: translate('upgradePremium.getRecommended'),
    },
    {
      id: 4,
      imgSource: require('../../assets/icons/ads.png'),
      title: translate('upgradePremium.enjoyGather'),
    },
  ]

  return (
    <View style={styles.container}>
      {/** Loader */}
      {isSubscriptionListLoading ? <FullScreenLoader /> : null}
      {/* =-=-= Terms and condition :: modal =-=-= */}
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
              source={require('../../assets/images/gatherPlus.png')}
            />
            {/* --- close view --- */}
            <Box style={styles.closeButtonContainer}>
              <IconButton
                onPress={() => {
                  if (isLoading) return
                  goBack()
                }}
                color="white"
                icon={'close'}
                size={25}
              />
            </Box>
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
      {/* =-=-= Package Container =-=-= */}
      <Box style={styles.packageContainer}>
        <Box marginVertical={'medium'} style={dynamicCSS('height', '33%')}>
          {featureList.map((feature) => (
            <FeatureList
              key={feature.id}
              imgSource={feature.imgSource}
              title={feature.title}
            />
          ))}
        </Box>
        {connected &&
        (!user?.subscription || user?.subscription?.from_award) ? (
          <>
            <Box style={styles.packageItemContainer}>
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
            </Box>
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

            <View>
              <Pressable style={styles.pressableText}>
                <RestyleText
                  fontFamily="poppins-medium"
                  letterSpacing={0.5}
                  textAlign="center"
                  fontSize={IS_BIG_SCREEN ? 9 : 8}
                  color="black3">
                  {translate('upgradePremium.byTappingSubscribe', {
                    store:
                      Platform.OS == 'android' ? 'Google Play' : 'App Store',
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
              </Pressable>
            </View>
          </>
        ) : user?.subscription?.expiration_date ? (
          <Box style={styles.renewsContainer}>
            <RestyleText style={styles.renewTextStyle}>
              {`Renews on ${formatDate(user?.subscription?.expiration_date)}`}
            </RestyleText>
          </Box>
        ) : null}
      </Box>
    </View>
  )
}

export default withIAPContext(SubscriptionScreen)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  headerBg: {
    height: SCREEN_HEIGHT * 0.33,
    width: SCREEN_WIDTH,
  },
  gatherPlusImg: {
    alignSelf: 'center',
    position: 'absolute',
    height: SCREEN_HEIGHT * 0.07,
    width: '40%',
    top: SCREEN_WIDTH * 0.125,
  },
  closeButtonContainer: {
    position: 'absolute',
    right: 10,
    marginTop: 50,
    width: 50,
  },
  gatherPlusHeaderContainer: {
    flexDirection: 'row',
    marginTop: SCREEN_HEIGHT * 0.19,
    paddingHorizontal: SCREEN_WIDTH * 0.075,
  },
  packageContainer: {
    height: '67%',
    paddingHorizontal: 20,
  },
  renewsContainer: {
    alignItems: 'center',
    marginTop: 260,
  },
  renewTextStyle: {
    fontFamily: typography['poppins-semibold'],
    color: palette.grey7,
    fontSize: 15,
  },
  packageItemContainer: {
    marginVertical: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  subscriptionRow: {
    flexDirection: 'row',
    marginTop: SCREEN_HEIGHT * 0.035,
  },
  subscribeContainer: {
    borderRadius: 25,
    height: 50,
    width: SCREEN_WIDTH * 0.9,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 10,
  },
  pressableText: {
    paddingLeft: 10,
    paddingRight: 10,
    marginBottom: 10,
  },
})
