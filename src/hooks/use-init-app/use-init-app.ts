import { useContext, useEffect } from 'react'

function useInitApp() {
  const initialize = async () => {
    // Do something. E. g: load token from the storage
  }

  useEffect(() => {
    initialize()
  }, [])
}

export default useInitApp