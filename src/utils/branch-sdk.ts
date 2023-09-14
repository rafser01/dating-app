import branch from 'react-native-branch'
import {captureMessage} from '@sentry/react-native'
import { REFERRAL_LINK } from '../constants'
import { captureException } from './sentry'
import { storage } from './storage'
import { ampli } from '../ampli'
import referral_data from '../../data/dumy/referral.json'
export const getInitialAttributeFromBranch = async () => {
  const installParams = await branch.getFirstReferringParams() // params from original install
  try {
    if (installParams && installParams['~referring_link']) {
      const raw = installParams['~referring_link']?.split('?')[0]?.split('/')
      const referral_link = raw[raw.length - 1]
      await storage.setString(REFERRAL_LINK, referral_link)
    }
    const latestReferringParams: typeof referral_data = await branch.getLatestReferringParams()
    // console.log('latestReferringParams ', latestReferringParams)
   
    // if(latestReferringParams['$canonical_identifier']){
    //   const identifier = latestReferringParams['$canonical_identifier'].split(":")
    //   if(identifier.length > 1){
    //     await storage.setString(REFERRAL_LINK, identifier[0])
    //   }
      
    //   captureMessage(JSON.stringify(identifier)) // TODO: Debug
    // }
    // if(latestReferringParams['~channel']){
    //   captureMessage(latestReferringParams['~channel']) // TODO: Debug
    // }
    
    // if(latestReferringParams['~referring_link']){
    //   captureMessage(latestReferringParams['~referring_link']) // TODO: Debug
    // }

    if (
      latestReferringParams &&
      latestReferringParams['+clicked_branch_link']
    ) {
      const utm_source = latestReferringParams['utm_source'] // Replace this with the actual parameter name used in your deep link
      const utm_medium = latestReferringParams['utm_medium']
      const utm_campaign = latestReferringParams['utm_campaign']
      if (utm_source) {
        ampli.fillMarketingChannel({
          utm_source: utm_source as string,
        })
      }
      if (utm_medium) {
        ampli.fillTheMediumOfTraffic({
          utm_medium: utm_medium as string,
        })
      }
      if (utm_campaign) {
        ampli.fillCampaignName({
          utm_campaign: utm_campaign as string,
        })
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
