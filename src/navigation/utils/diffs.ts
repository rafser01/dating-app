import isEqual from 'lodash/isEqual'

export const compareAndDispatchIfChanged = (newData, existing, dispatchAction) => {
    if (!isEqual(newData, existing)) {
        dispatchAction()
    }
  }