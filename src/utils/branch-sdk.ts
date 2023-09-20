import branch from 'react-native-branch'

import { REFERRAL_LINK } from '../constants'
import { captureException } from './sentry'
import { storage } from './storage'

export const getInitialAttributeFromBranch = async () => {
  const installParams = await branch.getFirstReferringParams() // params from original install
  try {
    if (installParams && installParams['~referring_link']) {
      const raw = installParams['~referring_link']?.split('?')[0]?.split('/')
      const referral_link = raw[raw.length - 1]
      await storage.setString(REFERRAL_LINK, referral_link)
    }
  } catch (error) {
    captureException(
      error as Error,
      'Error in branch referral link parse',
      'File - AppWrapper'
    )
  }
}
