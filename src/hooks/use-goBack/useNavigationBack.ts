import { StackActions, useNavigation } from '@react-navigation/core'
import { useCallback } from 'react'

const useNavigationBack = (count = 1): (() => void) => {
  const navigation = useNavigation()
  /*
   * optimized back handler(closure concept)
   * if we need two step back, we can. 
   */
  const goBack = useCallback(() => {
    const popAciton = StackActions.pop(count)
    navigation.dispatch(popAciton)
  }, [count, navigation])

  return goBack
}
export default useNavigationBack
