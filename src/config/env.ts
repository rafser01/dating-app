export type TargetsName = 'dev' | 'staging' | 'production'

type Environment = {
  API_URL: string
  IS_PRODUCTION: boolean
  TARGET_NAME: TargetsName
}

export const env: Environment = {
  IS_PRODUCTION: !__DEV__,
  API_URL: __DEV__
    ? 'https://gatherapp-staging.herokuapp.com/'
    : 'https://gatherapp-prod.herokuapp.com/',
  TARGET_NAME: __DEV__ ? 'dev' : 'production',
}

// export const env: Environment = {
//   IS_PRODUCTION: !__DEV__,
//   API_URL: 'https://gatherapp-prod.herokuapp.com/',
//   TARGET_NAME: __DEV__ ? 'dev' : 'production',
// }

console.log(env)
