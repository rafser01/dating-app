import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { Platform } from 'react-native'
import { getSubscriptionPackages } from '../../screens/Settings/SubscriptionModal/Subscription.api'
import { SubscriptionProduct } from '../../screens/Settings/SubscriptionModal/Subscription.props'
import { captureException } from '../../utils/sentry'

const initialState = {
  subscriptionProducts: [] as SubscriptionProduct[],
  areProductsLoading: false as boolean,
}
export const getSubsCriptionProductThunk = createAsyncThunk(
  'common/getSubscriptionPackages',
  async () => {
    return await getSubscriptionPackages(Platform.OS as 'ios' | 'android')
  }
)

const CommonSlice = createSlice({
  name: 'commonSlice',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getSubsCriptionProductThunk.pending, (state) => {
      state.areProductsLoading = true
    }),
      builder.addCase(
        getSubsCriptionProductThunk.fulfilled,
        (state, { payload }) => {
          state.subscriptionProducts = payload
          state.areProductsLoading = false
        }
      ),
      builder.addCase(
        getSubsCriptionProductThunk.rejected,
        (state, { error }) => {
          state.areProductsLoading = false
          captureException(error as Error, '', '')
        }
      )
  },
})

export default CommonSlice.reducer
