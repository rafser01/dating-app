// import { User } from '../constant/user'
const User = require('../constant/user').User
describe('Login & Logout test', () => {
  beforeAll(async () => {
    await device.launchApp({
      permissions: { location: 'always', notifications: 'YES' },
    })
  })

  beforeEach(async () => {
    await device.launchApp({
      permissions: { location: 'always', notifications: 'YES' },
    })
    // await device.reloadReactNative()
  })
  it('Login', async () => {
    await element(by.id('testSignIn')).tap()
    await element(by.id('testPhone')).tap()
    await expect(
      element(by.text('What’s your cell phone number?'))
    ).toBeVisible()
    await element(by.id('testPhone')).typeText(User.phone)
    await element(by.id('testBtnNext')).tap()
    await element(by.id('testInput')).typeText(User.otp)
    await element(by.id('tabBarAccountTestID')).tap()
    await element(by.text('Account')).tap()
    await element(by.id('testAccountModalScrollBarID')).scrollTo('bottom')
    await element(by.text('Log out')).tap()
    await expect(element(by.text('Gather'))).toBeVisible()
  })
})
