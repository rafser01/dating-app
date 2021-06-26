import { NavigationState, PartialState } from '@react-navigation/native'

// Gets the current screen from navigation state
export default function getActiveRouteName(
  state: NavigationState | PartialState<NavigationState>
): string | null {
  const index = state.index ? state.index : null
  if (!index) return null
  const route = state.routes[index]

  if (route.state) {
    // Dive into nested navigators
    return getActiveRouteName(route.state)
  }

  return route.name
}
