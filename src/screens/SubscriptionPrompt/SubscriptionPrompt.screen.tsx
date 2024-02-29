import React, { useEffect, useState } from 'react'
import { Box } from '../../components/Box'
import FastImage from 'react-native-fast-image'
import SubscriptionPromptImage from '../../assets/images/SubscriptionPrompt.png'
import { SafeAreaView } from 'react-native-safe-area-context'
import { SCREEN_WIDTH } from '../../constants'
import { palette, typography } from '../../theme'
import { RestyleText } from '../../components/ReStyleText'
import { translate } from '../../i18n'
import { SubscriptionOption } from './SubscrionOption'
import { Divider } from '../../components'
import { StyleSheet } from 'react-native'
import Button from '../../components/Button'
import { IS_BIG_SCREEN } from '../../constants/breakpoint'
import { dynamicCSS } from '../../utils/styleUtils'
import { useNavigation, useRoute } from '@react-navigation/native'
import { useDispatch } from 'react-redux'

import { updateSubscriptionPromptSeen } from '../../store'
import { useMutation } from 'react-query'
import { TUserUpdateRequest } from '../../fetchers/users.types'
import { updateUserProfile } from '../../fetchers/users'
import { FullScreenLoader } from '../../components/Loader/FullScreenLoader'
import { getSubsCriptionProductThunk } from '../../store/common'
export const SubscriptionPrompt = () => {
  const dispatch = useDispatch<AppDispatch>()
  const route = useRoute()
  const navigation = useNavigation()
  const [isLoading, setLoader] = useState<boolean>(false)

  const {
    mutate: mutateUpdateUserProfile,
    isLoading: loadingUpdateUserProfile,
  } = useMutation(
    (body: TUserUpdateRequest) =>
      updateUserProfile({
        ...body,
        pending_signup_step: 'SIGN_UP_WELCOME_SCREEN', // 'SIGN_UP_WELCOME_SCREEN',
      }),
    {
      onSuccess: (response: TUser) => {
        setLoader(false)
        navigation.navigate(
          response.pending_signup_step || 'SIGN_UP_WELCOME_SCREEN' // 'SIGN_UP_WELCOME_SCREEN'
        )
      },
    }
  )

  useEffect(() => {
    if (!route.params || !Object.keys(route.params).includes('type')) return
    dispatch(updateSubscriptionPromptSeen(route.params.type))
    dispatch(getSubsCriptionProductThunk())
  }, [route?.params])
  return (
    <SafeAreaView style={styles.safeArea}>
      <Box style={styles.imageContainer}>
        <FastImage style={styles.image} source={SubscriptionPromptImage} />
      </Box>
      <Box style={styles.title}>
        <Box style={dynamicCSS('paddingVertical', 20)}>
          <RestyleText style={styles.titleText}>
            {translate('subscriptionPrompt.subscribersGoOnTwice')}
          </RestyleText>
        </Box>

        <Box style={dynamicCSS('paddingHorizontal', 5)}>
          <SubscriptionOption
            title={translate('subscriptionPrompt.Send unlimited likes')}
            description={translate(
              'subscriptionPrompt.Connect for more potential dates'
            )}
          />
          <Divider />
          <SubscriptionOption
            title={translate('subscriptionPrompt.See everyone who likes you')}
            description={translate(
              'subscriptionPrompt.Match instantly and start chatting'
            )}
          />
          <Divider />
          <SubscriptionOption
            title={translate('subscriptionPrompt.Send unlimited likes')}
            description={translate(
              'subscriptionPrompt.Connect for more potential dates'
            )}
          />
          <Divider />
          <SubscriptionOption
            title={translate('subscriptionPrompt.Send unlimited likes')}
            description={translate(
              'subscriptionPrompt.Connect for more potential dates'
            )}
          />
        </Box>
      </Box>
      {/* Moved this Box outside and applied position absolute to make it fixed at the bottom */}
      <Box style={styles.buttonContainer}>
        <Button
          variant="text"
          onPress={() => {
            if (!route.params || !Object.keys(route.params).includes('type'))
              return
            navigation.navigate('SUBSCRIPTION_SCREEN', {
              type: route.params.type,
            })
          }}
          disabled={loadingUpdateUserProfile}
          textProps={{
            color: palette.white,
            font: 'poppins-semibold',
            size: IS_BIG_SCREEN ? 15 : 14,
            weight: '700',
          }}
          mt={10}
          tx="settings.checkItOut"
          style={styles.checkoutButtonStyle}
        />
        <Button
          variant="text"
          onPress={() => {
            if (!route.params || !Object.keys(route.params).includes('type'))
              return
            if (route?.params?.type == 'signup') {
              // update pending step to welcome screen
              mutateUpdateUserProfile({})
              // add a loader
              return
            }
            navigation.goBack()
          }}
          disabled={loadingUpdateUserProfile}
          textProps={{
            color: palette.black,
            font: 'GoulongBold',
            size: IS_BIG_SCREEN ? 15 : 14,
            weight: '400',
          }}
          mt={5}
          tx="refer.maybe_later"
          style={dynamicCSS('height', 40)}
        />
      </Box>
      {isLoading && <FullScreenLoader />}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: palette.white,
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
  },
  imageContainer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  image: {
    width: SCREEN_WIDTH * 0.55,
    height: SCREEN_WIDTH * 0.55,
  },
  title: { paddingHorizontal: 30, flex: 1 },
  titleText: {
    fontFamily: typography['TiemposHeadline-Semibold'],
    fontSize: 28,
    textAlign: 'center',
    lineHeight: 30,
    letterSpacing: 0.5,
  },
  checkoutButtonStyle: { backgroundColor: palette.primary, height: 50 },
})
