export type TargetsName = 'dev' | 'staging' | 'production'

type Environment = {
  API_URL: string
  IS_PRODUCTION: boolean
  TARGET_NAME: TargetsName
  SENTRY_DSN?: string
  AMPLITUDE_API_KEY?: string
  GOOGLE_MAPS_KEY?: string
}

export const env: Environment = {
  IS_PRODUCTION: !__DEV__,
  API_URL: __DEV__
    ? 'https://gatherapp-staging.herokuapp.com/'
    : 'https://gatherapp-prod.herokuapp.com/',
  TARGET_NAME: __DEV__ ? 'dev' : 'production',
  SENTRY_DSN:
    'https://f6e61dcfc19c47639b87b5adbe477b00@o1132001.ingest.sentry.io/6177178',
  AMPLITUDE_API_KEY: __DEV__
    ? '4299a75178a3d7b9e3607defdd3db807'
    : 'd7f9391727fb61aa24fe2aab907bef74',
  GOOGLE_MAPS_KEY: 'AIzaSyDQOU5VVg9y7oyzSpxZvwcB3eFqk63GKjc',
}

// export const env: Environment = {
//   IS_PRODUCTION: !__DEV__,
//   API_URL: 'http://localhost:5009',
//   TARGET_NAME: __DEV__ ? 'dev' : 'production',
// }

// console.log(env)
