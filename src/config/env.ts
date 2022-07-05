// export type TargetsName = 'dev' | 'staging' | 'production'

// type Environment = {
//   API_URL: string
//   IS_PRODUCTION: boolean
//   TARGET_NAME: TargetsName
//   SENTRY_DSN?: string
//   AMPLITUDE_API_KEY?: string
//   GOOGLE_MAPS_KEY?: string
//   REDUX_LOGGING?: boolean
// }

// const getEnv = (targetName: TargetsName): Environment => {
//   switch (targetName) {
//     case 'production':
//       return {
//         IS_PRODUCTION: true,
//         API_URL: 'https://gatherapp-prod.herokuapp.com',
//         TARGET_NAME: targetName,
//         SENTRY_DSN:
//           'https://f6e61dcfc19c47639b87b5adbe477b00@o1132001.ingest.sentry.io/6177178',
//         AMPLITUDE_API_KEY: 'd7f9391727fb61aa24fe2aab907bef74',
//         GOOGLE_MAPS_KEY: 'AIzaSyDQOU5VVg9y7oyzSpxZvwcB3eFqk63GKjc',
//         REDUX_LOGGING: false,
//       }
//     case 'staging':
//       return {
//         IS_PRODUCTION: false,
//         API_URL: 'https://gatherapp-staging.herokuapp.com',
//         TARGET_NAME: targetName,
//         AMPLITUDE_API_KEY: '4299a75178a3d7b9e3607defdd3db807',
//         GOOGLE_MAPS_KEY: 'AIzaSyDQOU5VVg9y7oyzSpxZvwcB3eFqk63GKjc',
//         REDUX_LOGGING: true,
//         SENTRY_DSN:
//           'https://f6e61dcfc19c47639b87b5adbe477b00@o1132001.ingest.sentry.io/6177178',
//       }
//     // case 'dev':
//     default:
//       return {
//         IS_PRODUCTION: false,
//         API_URL: 'http://localhost:5009',
//         SENTRY_DSN:
//           'https://f6e61dcfc19c47639b87b5adbe477b00@o1132001.ingest.sentry.io/6177178',
//         TARGET_NAME: 'dev',
//         REDUX_LOGGING: false,
//       }
//   }
// }

// // export const env = getEnv('production')
// export const env = getEnv('staging')
// console.info({ env })
