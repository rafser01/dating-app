import { useEffect, useState } from 'react'
import compareVersions from 'compare-versions'
import DeviceInfo from 'react-native-device-info'

import { getMinimumVersion } from '../../fetchers/version'
import { captureException } from '../../utils/sentry'

export interface TInitApp {
  isLowerThanMinimumVersion: boolean
}
export const useInitApp = (): TInitApp => {
  const [minimumVersion, setMinimumVersion] = useState<string | null>(null)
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
        if (compareVersions(appVersion, minimumVersion) <= 0) {
          setIsLowerThanMinimumVersion(true)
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
  }
}
