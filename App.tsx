import './src/i18n'
import 'react-native-gesture-handler'
import React, { useRef, useState, RefObject } from 'react'
import { View } from 'react-native'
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
import { useEffect } from 'react'
import * as SplashScreen from 'expo-splash-screen'
import { logger } from './src/utils/logger'
import { useCallback } from 'react'
import { useFonts } from 'expo-font'
import FlashMessage from 'react-native-flash-message'
import { UserProvider } from './src/contexts/user/user.context'
import { UserImageContext } from './src/contexts/user-image'
import { RecommendationProvider } from './src/contexts/recommendation'
import { GradeProvider } from './src/contexts/grade'
import InitApp from './InitApp'
import { UserQuoteContext } from './src/contexts/user-quote/user-quote.context'
import { PromptProvider } from './src/contexts/prompt'

enableScreens()

const canExit = (routeName: string) => exitRoutes.includes(routeName)

const App = () => {
  const [fontsLoaded] = useFonts({
    'Aclonica-Regular': require('./src/assets/fonts/Aclonica-Regular.ttf'),
    'Alata-Regular': require('./src/assets/fonts/Alata-Regular.ttf'),
    'HelveticaNeue-Regular': require('./src/assets/fonts/HelveticaNeue-Regular.ttf'),
    'HelveticaNeue-Bold': require('./src/assets/fonts/HelveticaNeue-Bold.ttf'),
    'HelveticaNeue-Italic': require('./src/assets/fonts/HelveticaNeue-Italic.ttf'),
  })
  const [appIsReady, setAppIsReady] = useState(false)
  const navigationRef = useRef<NavigationContainerRef>(null)
  const [initialNavigationState] = useState()
  setRootNavigation(navigationRef as RefObject<NavigationContainerRef>)
  useBackButtonHandler(
    navigationRef as RefObject<NavigationContainerRef>,
    canExit
  )

  useEffect(() => {
    async function prepare() {
      try {
        await new Promise(resolve => setTimeout(resolve, 2000))
      } catch (err) {
        logger.warn(err)
      } finally {
        setAppIsReady(true)
      }
    }

    prepare()
  }, [fontsLoaded])

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) await SplashScreen.hideAsync()
  }, [appIsReady])

  if (!appIsReady && !fontsLoaded) {
    return null
  }

  return (
    <View onLayout={onLayoutRootView} style={{ flex: 1 }}>
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        <ActionSheetProvider>
          <ThemeProvider>
            <AuthProvider>
              <PromptProvider>
                <UserProvider>
                  <RecommendationProvider>
                    <GradeProvider>
                      <UserImageContext>
                        <UserQuoteContext>
                          <PaperProvider theme={paperTheme}>
                            <InitApp />
                            <RootNavigator
                              ref={navigationRef}
                              initialState={initialNavigationState}
                            />
                          </PaperProvider>
                        </UserQuoteContext>
                      </UserImageContext>
                    </GradeProvider>
                  </RecommendationProvider>
                </UserProvider>
              </PromptProvider>
            </AuthProvider>
          </ThemeProvider>
        </ActionSheetProvider>
      </SafeAreaProvider>
      <FlashMessage position="top" />
    </View>
  )
}

export default App
