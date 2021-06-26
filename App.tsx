import './src/i18n'
import 'react-native-gesture-handler'
import React, { useRef, useState, RefObject } from 'react'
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
import useBackButtonHandler from './src/hooks/use-back-button-handler'
import { Provider as PaperProvider } from 'react-native-paper'
import paperTheme from './src/theme/paper-theme'

enableScreens()

const canExit = (routeName: string) => exitRoutes.includes(routeName)

const App = () => {
  const navigationRef = useRef<NavigationContainerRef>(null)
  const [initialNavigationState] = useState()
  // const [isRestoringNavigationState, setIsRestoringNavigationState] = useState(
  //   true,
  // )

  setRootNavigation(navigationRef as RefObject<NavigationContainerRef>)
  useBackButtonHandler(
    navigationRef as RefObject<NavigationContainerRef>,
    canExit
  )

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <ThemeProvider>
        <AuthProvider>
          <PaperProvider theme={paperTheme}>
            <RootNavigator
              ref={navigationRef}
              initialState={initialNavigationState}
            />
          </PaperProvider>
        </AuthProvider>
      </ThemeProvider>
      {/* <FlashMessage position="top" /> */}
    </SafeAreaProvider>
  )
}

export default App
