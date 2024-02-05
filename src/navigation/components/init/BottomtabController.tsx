import React, { useEffect } from 'react'
import { useRouteContext } from '../../../contexts/route'
type Props = {
    setShowTab: (v: boolean) => void
}
export const BottomTabController: React.FC<Props> = ({setShowTab}) => {
    const { currentRoute } = useRouteContext()

      useEffect(() => {
        let isMounted = true
    if (currentRoute) {
        
      if (
        currentRoute === 'SURVEY_SCREEN' ||
        currentRoute === 'DELETE_ACCOUNT_LANDING_SCREEN' ||
        currentRoute === 'CHATS_SCREEN' ||
        currentRoute === 'PROFILE_SCREEN'
      ) {
       if(isMounted) setShowTab(false)
      } else {
        if(isMounted) setShowTab(true)
      }
    } else {
        if(isMounted) setShowTab(true)
    }

    return () => {
        isMounted = false
    }
  }, [currentRoute])
    return<></>
}