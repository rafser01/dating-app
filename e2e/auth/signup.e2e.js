// import { User } from '../constant/user'
const User = require('../constant/user').User
function generate() {
  return Math.round(Math.random() * 9999)
}
let generated = generate()
while (String(generated).length < 4) {
  generated = generate()
}
const phone = '000000' + generated
const email = phone + '@comegather.app'
const { device, waitFor } = require('detox')
async function initDetox() {
  const instance = await this.detox.init(undefined, { launchApp: false })
  await instance.device.launchApp({ permissions: { notifications: 'YES' } })
  return instance
}

// Note: Location permission automatically does not works
// User upload image part left.
describe('Signup test', () => {
  beforeAll(async () => {
    // await detox.init({}, {launchApp: false})

    await device.launchApp({
      permissions: { notifications: 'YES' },
    })
    // await initDetox()
  })

  it('Signup Phone Number', async () => {
    await element(by.id('testSignIn')).tap()
    await element(by.id('testPhone')).tap()
    await expect(
      element(by.text('What’s your cell phone number?'))
    ).toBeVisible()

    await element(by.id('testPhone')).typeText(phone)
    await element(by.id('testBtnNext')).tap()
    await element(by.id('testInput')).typeText(User.otp)
  })
  it('Enter email address ', async () => {
    await element(by.id('testInputEmail')).typeText(email)
    await element(by.id('testBtnNext')).tap()
    await expect(element(by.text('Enable location'))).toBeVisible()
  })
  // it('Enable location', async () => {
  //   // await device.setLocation("37.785834", "-122.406417")
  //   await element(by.id('testLocationButton')).tap()

  //   // await waitFor(element(by.id('testLocationButton'))).withTimeout(10000)
  //   await waitFor(element(by.id('testLocationName')))
  //     .toBeVisible()
  //     .withTimeout(20000)
  //   // await new Promise((r) => setTimeout(r, 4000))

  //   // element(by.id('testLocationName')).toBeVisible()
  //   await element(by.id('testBtnNext')).tap()
  //   await expect(
  //     element(by.text('Never miss a message from someone great'))
  //   ).toBeVisible()
  // })
  // it('Enable notification', async () => {
  //   await element(by.id('testEnableNotification')).tap()
  //   await element(by.id('testBtnNext')).tap()
  //   await expect(element(by.text(`What's your name?`))).toBeVisible()
  // })
  // it('Enter name', async () => {
  //   await element(by.id('testNameField')).typeText(User.name)
  //   await element(by.id('testBtnNext')).tap()
  //   await expect(element(by.text(`What's your date of birth?`))).toBeVisible()
  // })
  // it('Enter date of birth', async () => {
  //   await element(by.id('testBtnNext')).tap()
  //   await expect(element(by.text(`What’s your gender?`))).toBeVisible()
  // })
  // it('Enter your gender', async () => {
  //   await element(by.id('testMaleButton')).tap()
  //   await element(by.id('testBtnNext')).tap()
  //   await expect(element(by.text(`How often do you go to mass?`))).toBeVisible()
  // })
  // it('How often you go to mass', async () => {
  //   await element(by.id('testMassDaily')).tap()
  //   await element(by.id('testBtnNext')).tap()
  //   await expect(element(by.text(`Pick a mode`))).toBeVisible()
  // })
  // it('Pick a mode', async () => {
  //   await element(by.id('testModeDateTestId')).tap()
  //   await element(by.id('testBtnNext')).tap()
  //   await expect(
  //     element(by.text(`Use your best photos & show who you are!`))
  //   ).toBeVisible()
  // })
  // it('Upload Images', async () => {
  //   // Todo: Mock the logic to upload images
  //   await element(by.id('testBtnNext')).tap()
  //   await expect(element(by.text(`Write your profile answers`))).toBeVisible()
  // })
  // const writeAnswers = async () => {
  //   try {
  //     await element(by.text('Add')).tap()
  //   } catch (e) {
  //     await element(by.text('Replace')).tap()
  //   }
  //   await element(by.id('testProfileAnswerModalEditButton')).tap()
  //   await waitFor(element(by.text('Believe it or not, I'))).toBeVisible()
  //   await element(by.text('Believe it or not, I')).tap()
  //   await element(by.id('testProfileAnswerModalTextArea')).typeText('test')
  //   await element(by.id('testProfileAnswersModalSaveButton')).tap()
  // }

  // it('Profile Answers', async () => {
  //   await element(by.id('testProfileAnswer')).atIndex(0).tap()
  //   await writeAnswers()
  //   await element(by.id('testProfileAnswer')).atIndex(1).tap()
  //   await writeAnswers()
  //   await element(by.id('testProfileAnswer')).atIndex(2).tap()
  //   await writeAnswers()
  //   await element(by.id('testBtnNext')).tap()
  //   await expect(element(by.text(`Welcome to Gather`))).toBeVisible()
  // })

  // it('Welcome to Gather', async () => {
  //   await element(by.id('testIAgree')).tap()
  // })
})
