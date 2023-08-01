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
    const latestReferringParams = await branch.getLatestReferringParams()
    if (
      latestReferringParams &&
      latestReferringParams['+clicked_branch_link']
    ) {
      const utm_source = latestReferringParams['utm_source'] // Replace this with the actual parameter name used in your deep link
      const utm_medium = latestReferringParams['utm_medium']
      const utm_campaign = latestReferringParams['utm_campaign']
      if (utm_source) {
        // Log the marketing channel data or use it for further analysis
        alert(`utm_source ${utm_source}`)
      }
      if (utm_medium) {
        alert(`utm_medium  ${utm_medium}`)
      }
      if (utm_campaign) {
        alert(`utm_campaign ${utm_campaign}`)
      }
    }
  } catch (error) {
    captureException(
      error as Error,
      'Error in branch referral link parse',
      'File - AppWrapper'
    )
  }
}
// utm_source, -> marketing channel (where)
// utm_campaign -> campaign name, (name of the campaign)
// utm_medium -> type of promotion like social_media, cpc,
