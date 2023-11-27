import React, { useState } from 'react'
import { Alert, Platform, TouchableOpacity, View } from 'react-native'
import { getAvailablePurchases, useIAP, withIAPContext } from 'react-native-iap'
import * as Sentry from '@sentry/react-native'

import { SettingsContainerItemIcon } from '../../screens/Settings/Settings.styled'
import ArrowRightIcon from '../../assets/icons/arrow-right.png'

import {
  AccountModalSubHeader,
  ActivityIndicator,
  MembershipDetailText,
  styles,
} from './AccountModal.styled'

import { useMutation } from 'react-query'
import { updateReceipt } from '../../screens/Settings/SubscriptionModal/Subscription.api'
import { ReceiptPostRequest } from '../../screens/Settings/SubscriptionModal/Subscription.props'
import { SENTRY_LOG } from '../../constants/sentryLog'
import { getMe } from '../../fetchers/users'
import { Color } from '../../theme/color'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '../../store'
import { getUserThunk, setUser } from '../../store/user'
import { translate } from '../../i18n'
import { captureException } from '../../utils/sentry'
import { RestyleText } from '../ReStyleText'
import { typography } from '../../theme'
import { DynamicDivider } from '../Divider'

let timeOutId: undefined | ReturnType<typeof setInterval>

const RestorePurchaseComponent: React.FC = () => {
  const [isLoading, setLoading] = useState<boolean>(false)
  const { connected } = useIAP()
  const dispatch = useDispatch<AppDispatch>()

  const { mutate: mutateReceipt } = useMutation(
    (body: ReceiptPostRequest) => updateReceipt(body),
    {
      onSuccess: () => {
        timeOutId = setInterval(async () => {
          const user = await getMe()
          if (user?.subscription) {
            dispatch(getUserThunk())
            dispatch(setUser(user))
            clearInterval(timeOutId)
            setLoading(false)
          }
        }, 3000)
      },
      onError: (e) => {
        Sentry.captureException(
          new Error(
            JSON.stringify({
              type: SENTRY_LOG.restore_purchase_error,
              error: e,
            })
          )
        )
        setLoading(false)
        Alert.alert(
          'Failed',
          e?.response?.data?.msg || translate('accountModal.restorePurchase')
        )
      },
    }
  )

  return (
    <>
      <RestyleText
        fontFamily={typography['poppins-semibold']}
        color="paragraph"
        paddingTop={'thirty'}
        paddingVertical={'ten'}
        fontSize={15}>
        {translate('accountModal.subscription')}
      </RestyleText>
      <DynamicDivider expandRight={true} />
      {isLoading ? (
        <ActivityIndicator color={Color.PURPLE} size={'small'} />
      ) : (
        <TouchableOpacity
          style={styles.membershipBlockContainer}
          onPress={async () => {
            setLoading(true)
            if (connected) {
              try {
                const availablePurchases = await getAvailablePurchases()
                const sortedAvailablePurchases = availablePurchases.sort(
                  (a, b) => b.transactionDate - a.transactionDate
                )
                if (sortedAvailablePurchases.length) {
                  mutateReceipt({
                    receipt:
                      typeof sortedAvailablePurchases[0] == 'object'
                        ? JSON.stringify(sortedAvailablePurchases[0])
                        : sortedAvailablePurchases[0],
                    platform: Platform.OS as 'ios' | 'android',
                  })
                } else {
                  setLoading(false)
                  Alert.alert(
                    translate('accountModal.restorePurchase'),
                    translate('accountModal.weCouldntFind')
                  )
                }
              } catch (error) {
                setLoading(false)
                Alert.alert(
                  translate('accountModal.errorRestoringPurchase'),
                  error?.message
                )
                captureException(error as Error, '', '')
              }
            } else {
              setLoading(false)
            }
          }}>
          <View>
            <RestyleText
              fontFamily={typography['poppins-medium']}
              fontSize={15}
              color="black"
              paddingVertical={'ten'}>
              {translate('accountModal.restorePurchases')}
            </RestyleText>
          </View>
          <SettingsContainerItemIcon
            source={ArrowRightIcon}
            style={styles.arrowIcon}
          />
        </TouchableOpacity>
      )}
    </>
  )
}

export const RestorePurchase = withIAPContext(RestorePurchaseComponent)
