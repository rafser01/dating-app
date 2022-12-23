![gather banner](https://user-images.githubusercontent.com/19823989/140739107-ac39ca4e-8944-488f-96f0-270480e4a3fc.png)

Meet new Catholics on Gather! Whether you want to make new friends or date someone special, Gather helps you meet new Catholics and start real, authentic relationships. Match, chat, and then meet new Catholics on this Catholic friending/dating app. Meet cool people, make new friends, or date and find love. Start online, end offline.

## API Docs

API Documentation: https://gatherapp-staging.herokuapp.com/docs

## Styles Guide

https://www.figma.com/file/bLQt0zwr5iBdc2jcqxGuVc/Pivot?node-id=0%3A1

- Spacing should be consistent and whitespace thought of as a first class technique up there with color and typefaces.
- Should be used for borders widths, margins, paddings.

```
import { spacing } from 'theme/spacing'

const styles = StyleSheet.create({
 styleName : {
     margin: spacing.small,
     padding: spacing['xl'],
 }
}

```

## Fonts:

So here’s the hierarchy:

- Launch screen header ("Gather"): Aclonica
- Chat: Helvetica Neue
- Everything else: Alata

### Adding a new font

1. Find .ttf on Google Fonts
2. Add to `src/assets/fonts`
3. Run `npx react-native-asset`

## Setup & Run Locally:

### Clone repository

```
git clone https://github.com/Come-Gather/gather-app.git
```

### Change directory

```
cd gather
```

### Install dependencies

```
yarn setup
```

### Run Android

```
yarn android:staging
```

### Run iOS

```
yarn ios:staging
```

Note: Use OTP in command line for verification code

## Internal / Staging Testing

We have separate apps set up in Google Play and App Store Connect to make testing more straightforward

### Android Internal Testing

1. Open Android Studio
2. Build -> Generate Signed Bundle
3. Get keystore info from 1Password
4. Select `stagingRelease` variant
5. Create new internal testing release in Google Play
6. Add this build and rollout to internal testing group

### iOS Internal Testing

1. Open xCode
2. Select Gather (Staging) scheme
3. Product -> Archive
4. Distribute to Testflight
5. Add internal testing group on Testflight

## Production Builds

## Android Production Build

1. Open Android Studio
2. Build -> Generate Signed Bundle
3. Get keystore info from 1Password
4. Select `productionRelease` variant
5. Create new internal testing release in Google Play
6. Add this build and rollout to internal testing group

### IOS Production Build

1. Open xCode
2. Select Gather scheme
3. Product -> Archive
4. Distribute to Testflight
5. Add internal testing group on Testflight

## OTA Deploy (TBD)

Pushes app over the air to user's phone. Good when you don't need to notify user of change and/or we need to update the Expo SDK.

```
expo publish --release-channel prod
```

Publishing to `prod` release channel is the ONLY way the app will connect to our production BE

## App Structure

We defined the following structure to work

| Folder     | Bussiness Logic                                               |
| ---------- | ------------------------------------------------------------- |
| api        | for service logic                                             |
| components | for reusable components                                       |
| constants  | for constant variables                                        |
| contexts   | for consumable states                                         |
| hooks      | for custom hooks                                              |
| models     | for the global interface and types                            |
| navigation | for the navigation stack for every module                     |
| screens    | for all app screen                                            |
| templates  | for all layout components which are used on different screens |
| theme      | for styles set up                                             |
| utils      | for reusable useful code                                      |

### Components

For create a screen, layout or reusable component we need to follow the next structure

- ComponentName

  - ComponentName.tsx (React Native Component)

![carbon (1)](https://user-images.githubusercontent.com/19823989/140749194-327c5110-33ca-47b1-8d4f-606d120d366c.png)

- ComponentName.props.ts (Types for all props)

![carbon (2)](https://user-images.githubusercontent.com/19823989/140749512-7f654693-0844-48d7-bec6-6029c0083acf.png)

- ComponentName.styled.ts (All styles using styled components)

![carbon (4)](https://user-images.githubusercontent.com/19823989/140751089-67d42ecb-963e-4147-a7da-4803b9c646ba.png)

- index.ts (For export)

![carbon (3)](https://user-images.githubusercontent.com/19823989/140749679-1c28da42-9155-4e5e-8ced-fe3163705fde.png)

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

Please make sure to update tests as appropriate.

### Install jdk 11:

```shell
brew tap AdoptOpenJDK/openjdk
brew install adoptopenjdk11
```

Set jdk path:

Project structure: set jdk location Like /Library/Java/JavaVirtualMachines/adoptopenjdk-11.jdk/Contents/Home

if you face android jdk 1.8 issue even you have already installed jdk 11 then simply run this command

```shell
brew tap homebrew/cask-versions
brew install --cask zulu11
```

# PUSH NOTIFICATION Configuration for production and staging

Changes required in following files:

- Experience ID in generate token
- app.json
  - slug
  - bundle id
- Bundle id in info.plist
- Update slug url in Expo.plist

Note: Updates will take effect once we publish changes through build and `expo publish` command (one time only). On next time build, we should only update bundle id through Xcode no other changes required. We have pointed same certificate for production and staging.

# E2E Test (With Detox)

**Configuration File** -> .detoxrc.json

Update Simulator name for iOS and emulator name for android.

`iOS: devices.simulator.device.type`

`Android: devices.emulator.device.avdName`

Troubleshot:
`applesimutils command not found`
Solution: Install applesimutils (https://github.com/wix/AppleSimulatorUtils)

**Test run command**

iOS

- `yarn e2e:ios-build` Once build cmd successfully completed, we can run as many as test.

- `yarn e2e:ios`

Android: (Not yet tested)

- `yarn e2e:ios-build`
- `yarn e2e:android`

Troubleshot

iOS
`node: command not found`
`react-native: command not found`

Solution: Add .xcode.env or .xcode.env.local in ios directory and set node binary path

`export NODE_BINARY=$(which node)`

`ln -s $(which node) /usr/local/bin/node`

# Amplitude

Install ampli-cli

`
brew tap amplitude/ampli
brew install ampli
npm install -g @amplitude/ampli

ampli pull react-native -b main

`
