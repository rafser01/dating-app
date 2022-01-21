import React, { useEffect, useState } from 'react'
import {
  SafeAreaView,
  View,
  Image,
  TouchableOpacity,
  Pressable,
  StyleSheet,
} from 'react-native'
import Text from '../../../components/Text'
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../constants/layout'
import XIcon from '../../../assets/icons/x-icon.png'
import WebViewModal from '../../../components/WebViewModal'
import { TERMS_OF_SERVICE_URL } from '../../../constants/urls'
import LikesIcon from '../../../assets/icons/money-3.png'
import AdsIcon from '../../../assets/icons/money-2.png'
import PremiumIcon from '../../../assets/icons/money-1.png'
import Get3xIcon from '../../../assets/icons/money-4.png'
import LifeTimeIcon from '../../../assets/icons/forever.png'
import Month1Icon from '../../../assets/icons/1-month.png'
import Month3Icon from '../../../assets/icons/3-month.png'
import Month6Icon from '../../../assets/icons/6-month.png'

// import { useStripe } from '@stripe/stripe-react-native'
// import { useUserContext } from '../../../contexts/user'
// import { CreatePaymentIntentResponse } from '../../../api/payments'
// import { env } from '../../../config/env'

interface SettingsPremiumProps {
  onCancel: () => void
  onSubscribe: () => void
  setPlan: (plan: string) => void
}

export const data = [
  {
    id: 1,
    package: 'See who has liked you & match with them instantly',
    icon: LikesIcon,
  },
  {
    id: 2,
    package: 'Hide ads so you can send likes uninterrupted',
    icon: AdsIcon,
  },
  {
    id: 3,
    package: 'Premium features apply to friending and dating modes',
    icon: PremiumIcon,
  },
  {
    id: 4,
    package: 'Get unlimited likes per day & increase your odds of a match',
    icon: Get3xIcon,
  },
]

// const API_URL = `${env.API_URL}/api/v2`

const SettingsPremium = ({ onCancel }: SettingsPremiumProps) => {
  // const {
  //   getUserPaymentIntent,
  //   getUserPremium,
  //   updateUserPremium,
  //   userPaymentIntent,
  // } = useUserContext()
  // const { initPaymentSheet, presentPaymentSheet } = useStripe()
  // const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState(1)
  const [termsOfServiceVisible, setTermsOfServiceVisible] = useState(false)
  const [plan, setPlan] = useState<string | null>('1 MONTH')
  // const [key, setKey] = useState<string>('')
  const [amount, setAmount] = useState<number>(24.99)
  // const [paymentIntentObject, setPaymentIntentObject] =
  //   useState<CreatePaymentIntentResponse>()

  console.log(plan)

  const getRandom = () => {
    return data[Math.floor(Math.random() * data.length)]
  }

  const item = getRandom()

  const toggleTerms = () => {
    setTermsOfServiceVisible(!termsOfServiceVisible)
  }

  useEffect(() => {
    // console.log({ amount })
  }, [amount])

  const selectPlan = (plan: number) => {
    if (!plan) {
      setPlan('1 MONTH')
      setSelected(1)
      setAmount(24.99)
    }
    if (plan === 1) {
      setPlan('1 MONTH')
      setSelected(1)
      setAmount(24.99)
    }
    if (plan === 2) {
      setPlan('3 MONTHS')
      setSelected(2)
      setAmount(59.97)
    }
    if (plan === 3) {
      setPlan('6 MONTHS')
      setSelected(3)
      setAmount(77.94)
    }
    if (plan === 4) {
      setPlan('LIFETIME')
      setSelected(4)
      setAmount(119.99)
    }
  }

  // const fetchPaymentSheetParams = async () => {
  //   const response = await fetch(`${API_URL}/create-payment-intent`, {
  //     method: 'POST',
  //     headers: {
  //       'Content-Type': 'application/json',
  //     },
  //     body: JSON.stringify({
  //       amount: amount,
  //     }),
  //   })

  //   // const response = await getUserPaymentIntent({
  //   //   currency: 'usd',
  //   //   amount: `${amount}`,
  //   // })

  //   const { paymentIntent, ephemeralKey, customer, publishableKey } = await response.json()

  //   !response && console.warn('Error fetching intent')

  //   return {
  //     paymentIntent,
  //     ephemeralKey,
  //     customer,
  //     publishableKey,
  //   }
  // // }

  // const initializePaymentSheet = async () => {
  //   const { paymentIntent, ephemeralKey, customer, publishableKey } =
  //     await fetchPaymentSheetParams()

  //   paymentIntent && console.log('intent: ', paymentIntent)
  //   setKey(paymentIntent)

  //   const { error } = await initPaymentSheet({
  //     customerId: customer,
  //     customerEphemeralKeySecret: ephemeralKey,
  //     paymentIntentClientSecret: paymentIntent,
  //     // Set `allowsDelayedPaymentMethods` to true if your business can handle payment
  //     //methods that complete payment after a delay, like SEPA Debit and Sofort.
  //     allowsDelayedPaymentMethods: false,
  //   })
  //   if (!error) {
  //     setLoading(true)
  //   }
  // }

  // const openPaymentSheet = async () => {
  //   const { error } = await presentPaymentSheet()

  //   if (error) {
  //     Alert.alert(`Error code: ${error.code}`, error.message)
  //   } else {
  //     Alert.alert('Success', 'Your payment is confirmed!')
  //   }
  // }

  // useEffect(() => {
  //   initializePaymentSheet()
  // }, [amount])

  return (
    <SafeAreaView>
      <View
        style={{
          width: SCREEN_WIDTH,
          height: SCREEN_HEIGHT,
          backgroundColor: '#842BD7',
          flexDirection: 'column',
          borderRadius: 20,
        }}>
        <WebViewModal
          uri={TERMS_OF_SERVICE_URL}
          visible={termsOfServiceVisible}
          onRequestClose={() => {
            setTermsOfServiceVisible(false)
          }}
        />
        <View style={{ marginVertical: 10 }}>
          <TouchableOpacity
            onPress={onCancel}
            style={{ position: 'absolute', margin: 15 }}>
            <Image source={XIcon} style={{ width: 18, height: 18 }} />
          </TouchableOpacity>
          <View style={{ justifyContent: 'center', alignSelf: 'center' }}>
            <Text color="white" font="nats" weight="600" size={22}>
              Upgrade to Premium
            </Text>
          </View>
        </View>

        <View style={{ alignSelf: 'center', marginVertical: 10 }}>
          <Image
            source={item.icon}
            style={{ width: 50, height: 50 }}
            resizeMode="contain"
          />
        </View>

        <View
          style={{
            alignSelf: 'center',
            marginVertical: 15,
            width: SCREEN_WIDTH * 0.7,
          }}>
          <Text color="white" weight="600" size={22} align="center">
            {`${item.package}`}
          </Text>
        </View>

        <View
          style={{
            alignSelf: 'center',
            marginTop: 20,
            backgroundColor: '#f6f6f6',
            width: SCREEN_WIDTH,
            flex: 1,
          }}>
          <View
            style={{
              alignSelf: 'center',
              marginTop: -10,
              flexDirection: 'row',
              backgroundColor: 'white',
              borderRadius: 10,
              width: 100,
              height: 20,
              position: 'absolute',
              justifyContent: 'space-around',
              alignItems: 'center',
              paddingHorizontal: 10,
            }}>
            <View
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: item.id === 1 ? '#842BD7' : '#e5e5e5',
              }}></View>
            <View
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: item.id === 2 ? '#842BD7' : '#e5e5e5',
              }}></View>
            <View
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: item.id === 3 ? '#842BD7' : '#e5e5e5',
              }}></View>
            <View
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: item.id === 4 ? '#842BD7' : '#e5e5e5',
              }}></View>
          </View>

          <View
            style={{
              alignSelf: 'center',
              marginVertical: 15,
              flexDirection: 'column',
            }}>
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity
                onPress={() => selectPlan(1)}
                style={{
                  width: SCREEN_WIDTH * 0.4,
                  margin: 15,
                  height: SCREEN_WIDTH * 0.3,
                  borderRadius: 10,
                  backgroundColor: 'white',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderColor: selected === 1 ? '#842BD7' : 'white',
                  borderWidth: 2,
                }}>
                <View style={{ alignSelf: 'center', marginVertical: 3 }}>
                  <Image
                    source={Month1Icon}
                    style={{ width: 22, height: 22 }}
                    resizeMode="contain"
                  />
                </View>
                <Text color="gray" weight="600" size={14} align="center">
                  {`1 month`}
                </Text>
                <Text color="gray" weight="600" size={14} align="center">
                  {`$24.99 / month`}
                </Text>
                <View
                  style={{
                    backgroundColor: '#842BD7',
                    top: -(SCREEN_WIDTH * 0.037),
                    paddingHorizontal: 10,
                    paddingVertical: 2,
                    borderRadius: 10,
                    marginTop: 10,
                    position: 'absolute',
                  }}>
                  <Text color="white" weight="600" size={8} align="center">
                    {`MOST POPULAR`}
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => selectPlan(2)}
                style={{
                  width: SCREEN_WIDTH * 0.4,
                  margin: 15,
                  height: SCREEN_WIDTH * 0.3,
                  borderRadius: 10,
                  backgroundColor: 'white',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderColor: selected === 2 ? '#842BD7' : 'white',
                  borderWidth: 2,
                }}>
                <View style={{ alignSelf: 'center', marginVertical: 3 }}>
                  <Image
                    source={Month3Icon}
                    style={{ width: 22, height: 22 }}
                    resizeMode="contain"
                  />
                </View>
                <Text color="gray" weight="600" size={14} align="center">
                  {`3 months`}
                </Text>
                <Text color="gray" weight="600" size={14} align="center">
                  {`$59.97 / 3 months`}
                </Text>

                <View
                  style={{
                    backgroundColor: '#842BD7',
                    paddingHorizontal: 10,
                    paddingVertical: 3,
                    borderRadius: 5,
                    marginTop: 10,
                  }}>
                  <Text color="white" weight="600" size={10} align="center">
                    {`SAVE -20%`}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity
                onPress={() => selectPlan(3)}
                style={{
                  width: SCREEN_WIDTH * 0.4,
                  margin: 15,
                  height: SCREEN_WIDTH * 0.3,
                  borderRadius: 10,
                  backgroundColor: 'white',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderColor: selected === 3 ? '#842BD7' : 'white',
                  borderWidth: 2,
                }}>
                <View style={{ alignSelf: 'center', marginVertical: 3 }}>
                  <Image
                    source={Month6Icon}
                    style={{ width: 22, height: 22 }}
                    resizeMode="contain"
                  />
                </View>
                <Text color="gray" weight="600" size={14} align="center">
                  {`6 months`}
                </Text>
                <Text color="gray" weight="600" size={14} align="center">
                  {`$77.94 / 6 months`}
                </Text>

                <View
                  style={{
                    backgroundColor: '#842BD7',
                    paddingHorizontal: 10,
                    paddingVertical: 3,
                    borderRadius: 5,
                    marginTop: 10,
                  }}>
                  <Text color="white" weight="600" size={10} align="center">
                    {`SAVE -48%`}
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => selectPlan(4)}
                style={{
                  width: SCREEN_WIDTH * 0.4,
                  margin: 15,
                  height: SCREEN_WIDTH * 0.3,
                  borderRadius: 10,
                  backgroundColor: 'white',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderColor: selected === 4 ? '#842BD7' : 'white',
                  borderWidth: 2,
                }}>
                <View style={{ alignSelf: 'center', marginVertical: 3 }}>
                  <Image
                    source={LifeTimeIcon}
                    style={{ width: 22, height: 22 }}
                    resizeMode="contain"
                  />
                </View>
                <Text color="gray" weight="600" size={14} align="center">
                  {`Lifetime`}
                </Text>
                <Text color="gray" weight="600" size={14} align="center">
                  {`$119.99`}
                </Text>

                <View
                  style={{
                    backgroundColor: '#842BD7',
                    paddingHorizontal: 10,
                    paddingVertical: 3,
                    borderRadius: 5,
                    marginTop: 10,
                  }}>
                  <Text color="white" weight="600" size={10} align="center">
                    {`NO SUBSCRIPTION`}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          <Pressable
            onPress={toggleTerms}
            style={{
              alignSelf: 'center',
              marginBottom: 15,
              paddingHorizontal: 20,
            }}>
            <Text color="#555" weight="600" size={12} align="center">
              {`Recurring billing, cancel any time. By tapping the Continue, your payment will be charged to your Google Play account, and your subscription will automatically renew for the same package length at the same price until you cancel in settings in the Google play store. By tapping continue, you agree to our`}
              <Text
                style={{ textDecorationLine: 'underline' }}
                color="#222"
                weight="600"
                size={12}
                align="center">
                {' '}
                Terms.
              </Text>
            </Text>
          </Pressable>

          <TouchableOpacity
            // onPress={openPaymentSheet}
            style={{
              backgroundColor: '#842BD7',
              borderRadius: 25,
              height: 50,
              width: SCREEN_WIDTH * 0.9,
              alignItems: 'center',
              justifyContent: 'center',
              alignSelf: 'center',
              marginVertical: 10,
            }}>
            <Text color="white" font="nats" weight="600" size={22}>
              Continue
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default SettingsPremium

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'white',
  },
  input: {
    backgroundColor: 'white',

    borderRadius: 8,
    fontSize: 20,
    height: 50,
    padding: 10,
    width: '100%',
  },
  card: {
    backgroundColor: '#efefefef',
  },
  cardContainer: {
    height: 50,
    marginVertical: 30,
  },
  closeButton: {
    height: 50,
    width: 50,
    // backgroundColor: "black"
  },
})
