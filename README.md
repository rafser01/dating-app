![gather banner](https://user-images.githubusercontent.com/19823989/140739107-ac39ca4e-8944-488f-96f0-270480e4a3fc.png)

Meet new Catholics on Gather! Whether you want to make new friends or date someone special, Gather helps you meet new Catholics and start real, authentic relationships. Match, chat, and then meet new Catholics on this Catholic friending/dating app. Meet cool people, make new friends, or date and find love. Start online, end offline.

## Docs

API Documentation: https://documenter.getpostman.com/view/7156055/TzecCQpD

## Styles Guide

https://www.figma.com/file/bLQt0zwr5iBdc2jcqxGuVc/Pivot?node-id=0%3A1

## Fonts:

So here’s the hierarchy:

- Launch screen header ("Gather"): Aclonica
- Chat: Helvetica Neue
- Everything else: Alata

## Setup:

- Clone repository

```
git clone https://github.com/Come-Gather/gather-app.git
```

- Change directory

```
cd gather
```

- Install dependencies

```
yarn
yarn global add expo-cli
```

- Run locally

```
yarn start
```

Note: Use OTP in command line for verification code

## Deploy (new deploy to store)

Good for when we want to let user know of changes and/or update Expo SDK.

Before run a new build, you will need to change expo `version`, `buildNumber` (IOS) and `versionCode` (android)

![carbon](https://user-images.githubusercontent.com/19823989/140742577-4f3b2a48-17d7-43a4-aea4-1e43834349a1.png)

- Setup credentials

```
expo login
```

Use the expo credentials from 1Password to login and authorize your terminal for building, deploying and publishing

### Android Build

```
expo build:android
```

Select build type: app-bundle

### IOS Build

#### Build

```
expo build:ios
```

Select build type: archive

This will require you to signin to the apple developer's account.

For Two-factor Authentication, contact Eric to authorize your sign in with the 6-digit-code sent to him (doesn't require every time, but definitely for first time deployers).

The following credentials will be requested (appleId, ascAppId, appleTeamId) will be requested on your terminal.

Check the eas.json file for the credentials (submit.production.ios{ appleId, ascAppId, appleTeamId })

Once authorized, you will prompted to select with team to deploy with, select Koin Technologies LLC for both prompts.

Continue until the build finishes. Once completed, download the build

#### Upload to Testflight

In order to upload to TestFlight, you'll need [Apple's Transporter app](https://apps.apple.com/us/app/transporter/id1450874784?mt=12).

## OTA Deploy

Pushes app over the air to user's phone. Good when you don't need to notify user of change and/or we need to update the Expo SDK.

```
expo publish --release-channel prod
```

Publishing to `prod` release channel is the ONLY way the app will connect to our production BE

## Develop

For run the sim locally and press Run on Android or Run on iOS

open the url = http://localhost:19002/

![image](https://user-images.githubusercontent.com/19823989/140751605-b5bcd673-ac47-4acb-bf10-12aa5b8eea9b.png)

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

# Bare workflow:

Install latest packages:
`yarn`

## iOS:

Xcode version: 12.5xx + (I have upgraded to 13.4.1). This may ask you to upgrade MacOS as well.
`cd ios`
`npx pod-install` OR `pod install`

Open project into Xcode:
Select `ios/Gather.workspace` file from file explorer and open through Xcode

## Android:

### Android Studio

It may ask to upgrade android studio:

If you like to ignore, add properties in

gradle.properties ➝ android.injected.studio.version.check=false

Troubleshot:

jlink does not exist:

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
