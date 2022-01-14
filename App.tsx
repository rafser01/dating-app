import './src/i18n'
import 'react-native-gesture-handler'
import React, { useRef, useState, RefObject } from 'react'
import { QueryClient, QueryClientProvider } from 'react-query'
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from 'react-native-safe-area-context'
import { NavigationContainerRef } from '@react-navigation/native'
import { enableScreens } from 'react-native-screens'
import { RootNavigator, setRootNavigation } from './src/navigation'
import { exitRoutes } from './src/navigation/constants/exit-routes'
import { ThemeProvider } from './src/theme'
import { AuthProvider } from './src/contexts/auth/auth.context'
import { ActionSheetProvider } from '@expo/react-native-action-sheet'
import useBackButtonHandler from './src/hooks/use-back-button-handler'
import { Provider as PaperProvider } from 'react-native-paper'
import paperTheme from './src/theme/paper-theme'
import { UserProvider } from './src/contexts/user/user.context'
import { UserImageContext } from './src/contexts/user-image'
import { RecommendationProvider } from './src/contexts/recommendation'
import { GradeProvider } from './src/contexts/grade'
import AppWrapper from './AppWrapper'
import { UserQuoteContext } from './src/contexts/user-quote/user-quote.context'
import { PromptProvider } from './src/contexts/prompt'
import { ConversationProvider } from './src/contexts/conversation'
import { SendbirdProvider } from './src/contexts/senbird'
import { RouteProvider } from './src/contexts/route'

import * as Sentry from 'sentry-expo'
import { SENTRY_DSN } from './src/constants/sentry'

Sentry.init({
  dsn: SENTRY_DSN,
  enableInExpoDevelopment: true,
  debug: true, // Sentry will try to print out useful debugging information if something goes wrong with sending an event. Set this to `false` in production.
})

enableScreens()

const canExit = (routeName: string) => exitRoutes.includes(routeName)

const queryClient = new QueryClient()

const App = () => {
  const navigationRef = useRef<NavigationContainerRef>(null)
  const [initialNavigationState] = useState()
  setRootNavigation(navigationRef as RefObject<NavigationContainerRef>)
  useBackButtonHandler(
    navigationRef as RefObject<NavigationContainerRef>,
    canExit
  )

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <ActionSheetProvider>
        <QueryClientProvider client={queryClient}>
          <UserProvider>
            <AuthProvider>
              <PromptProvider>
                <RouteProvider>
                  <RecommendationProvider>
                    <SendbirdProvider>
                      <ConversationProvider>
                        <GradeProvider>
                          <UserImageContext>
                            <UserQuoteContext>
                              <AppWrapper>
                                <ThemeProvider>
                                  <PaperProvider theme={paperTheme}>
                                    <RootNavigator
                                      ref={navigationRef}
                                      initialState={initialNavigationState}
                                    />
                                  </PaperProvider>
                                </ThemeProvider>
                              </AppWrapper>
                            </UserQuoteContext>
                          </UserImageContext>
                        </GradeProvider>
                      </ConversationProvider>
                    </SendbirdProvider>
                  </RecommendationProvider>
                </RouteProvider>
              </PromptProvider>
            </AuthProvider>
          </UserProvider>
        </QueryClientProvider>
      </ActionSheetProvider>
    </SafeAreaProvider>
  )
}

export default App
