import { useEffect, useState } from 'react'
import compareVersions from 'compare-versions'
import DeviceInfo from 'react-native-device-info'
import phone from 'phone'

import { getMinimumVersion } from '../../fetchers/version'
import { captureException } from '../../utils/sentry'
import store, { RootState, updateForceUpdateSequences } from '../../store'
import { useSelector } from 'react-redux'
import { ampli } from '../../ampli'
import { normalizePhone } from '../../utils/normalize-phone'
import { isArrayValidAndIndexInBounds } from '../../utils/extract'
const NEXT_SCHEDULE_OF_FORCE_UPGRADE = 96 * 60 * 60 * 1000 // 96 Hours
export interface TInitApp {
  isLowerThanMinimumVersion: boolean
  setIsLowerThanMinimumVersion: (value: boolean) => void
}
export const useInitApp = (): TInitApp => {
  const [minimumVersion, setMinimumVersion] = useState<string | null>(null)
  const { forUpdateSequences, user } = useSelector(
    (state: RootState) => state.auth
  )
  const [isLowerThanMinimumVersion, setIsLowerThanMinimumVersion] =
    useState<boolean>(false)

  const initialize = async () => {
    // Do something. E. g: load token from the storage
  }
  useEffect(() => {
    getMinimumVersion()
      .then(({ minimum_version }) => {
        setMinimumVersion(minimum_version)
      })
      .catch((err) => {
        captureException(err as Error, '', '')
      })
  }, [])

  useEffect(() => {
    if (minimumVersion) {
      try {
        const appVersion = DeviceInfo.getVersion()

        if (user?.mobile_number) {
          const user_id = isArrayValidAndIndexInBounds(
            user?.mobile_number?.split(
              phone(user?.mobile_number || '')?.countryCode as string
            ),
            1
          )
            ? normalizePhone(
                user?.mobile_number?.split(
                  phone(user?.mobile_number || '')?.countryCode as string
                )[1]
              )
            : false
          if (user_id && appVersion) {
            ampli.identify(user_id, {
              appVersion: appVersion,
            })
          }
        }

        if (compareVersions(appVersion, minimumVersion) < 0) {
          if (forUpdateSequences?.length) {
            const now = new Date().getTime()
            const difference =
              now - forUpdateSequences[forUpdateSequences.length - 1].time
            if (difference > NEXT_SCHEDULE_OF_FORCE_UPGRADE) {
              setIsLowerThanMinimumVersion(true)
            }
          } else {
            setIsLowerThanMinimumVersion(true)
          }
        } else {
          store?.dispatch(updateForceUpdateSequences(true))
        }
      } catch (error) {
        captureException(error as Error, '', '')
      }
    }
  }, [minimumVersion])

  useEffect(() => {
    initialize()
  }, [])
  return {
    isLowerThanMinimumVersion,
    setIsLowerThanMinimumVersion,
  }
}
