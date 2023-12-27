import { Platform } from 'react-native'
import {
  TProfileMeasurement,
  TSelectedElement,
} from '../store/likes/Likes.type'
import { RecommendedUser } from '../fetchers/users.types'
import _ from 'lodash'
/**
 * @description device is android or ios
 * @returns true if ios else false
 */
export const isIOS = () => (Platform.OS === 'ios' ? true : false)

export const subtractYears = (numOfYears: number, date = new Date()) => {
  date.setFullYear(date.getFullYear() - numOfYears)
  return date
}

export const extractSelectedElement = (
  setElement: (v: TProfileMeasurement) => void,
  selectedElement: TSelectedElement,
  profileMeasurement: TProfileMeasurement
) => {
  if (!setElement || !selectedElement || !profileMeasurement) {
    return
  }
  if (selectedElement?.elementType == 'image') {
    switch (selectedElement?.index) {
      case 0:
        setElement(profileMeasurement['pic1View' as KeyType])
        return
      case 1:
        setElement(profileMeasurement['pic2View' as KeyType])
        return
      case 2:
        setElement(profileMeasurement['pic3View' as KeyType])
        return
      case 3:
        setElement(profileMeasurement['pic4View' as KeyType])
        return
      case 4:
        setElement(profileMeasurement['pic5View' as KeyType])
        return
      case 5:
        setElement(profileMeasurement['pic6View' as KeyType])
        return
    }
  } else if (selectedElement?.elementType == 'quote') {
    switch (selectedElement?.index) {
      case 0:
        setElement(profileMeasurement['quote1View' as KeyType])
        return
      case 1:
        setElement(profileMeasurement['quote2View' as KeyType])
        return
      case 2:
        setElement(profileMeasurement['quote3View' as KeyType])
        return
    }
  }
}

export const mergeRecommendations = (
  source: RecommendedUser[],
  latest: RecommendedUser[]
) => {
  console.log("merge recommendation00000")
  const updated = _.unionBy(source, latest, 'id')
  return updated
}

const usPhoneNumberRegex =
  /(\+?1\s*[-.\s]?)?\(?(\d{3})\)?[-.\s]?(\d{3})[-.\s]?(\d{4})/
const foreignPhoneNumberRegex = /((\+|00)\d{1,3}|[^\d+])+(\d{5,14})/

export const domesticPhoneNumberContained = (message: string) => {
  const match = usPhoneNumberRegex.exec(message)

  return match ? match[0] : null
}

export const foreignPhoneNumberContained = (message: string) => {
  const domesticPhoneNumber = usPhoneNumberRegex.test(message)
  if (domesticPhoneNumber) {
    // this is a US phone number, so we should ignore it for this function's purpose
    return null
  }

  const match = foreignPhoneNumberRegex.exec(message)

  return match ? match[0] : null
}

export const validateEmail = (text: string) => {
  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/
  const isValid = emailRegex.test(text)

  return isValid
}

export const findMax = (num1: number, num2: number) => {
  return Math.max(num1, num2)
}

export function capitalizeFirstLetter(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}
