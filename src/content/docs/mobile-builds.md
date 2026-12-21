---
title: Build a mobile app
description: Build an Expo app for Android and iPhone from its own eas.json, on your machines, and install it from a QR code.
---

Builds an Expo (React Native) app from the files `eas build` reads, its **eas.json** and its **app
config** (`app.json`, `app.config.js` or `app.config.ts`), on your machines instead of Expo's. The
same repository builds with `eas build` or in Zelyq, unchanged. No Expo account is used.

```yaml
- expo-build:
    platform: android            # or ios (on the team's Mac: runs-on: [macos])
    profile: preview             # a build profile in eas.json (default: production)
```

What the profile decides, as in `eas build`:

| eas.json | In Zelyq |
|---|---|
| `extends` | Profiles are merged the same way; `env`, `android` and `ios` merge key by key |
| `distribution: internal` / `store` | Android: an **APK** for internal, an **app bundle (.aab)** for the store. iOS: an ad hoc `.ipa`, or an App Store build |
| `android.buildType`, `android.gradleCommand` | The APK or bundle, or exactly those Gradle tasks |
| `developmentClient: true` | A development build (debug) |
| `ios.simulator: true` | A simulator `.app` (packed as `.tar.gz`) |
| `ios.buildConfiguration`, `ios.scheme` | Passed to Xcode |
| `env` | Set for the whole build, the app config included. The step's own `env:` wins |
| `node` | That Node version, when it is on Zelyq's approved list |
| `prebuildCommand` | Run instead of `npx expo prebuild` |
| `channel` | Written into the build for expo-updates, as `eas build` writes it |
| `cli.appVersionSource: remote`, `autoIncrement` | Zelyq keeps the build number Expo would keep on its servers, per app and platform, and counts it up |
| `credentialsSource: local` | Signs with the repository's `credentials.json`, one entry per target included |
| `ios.enterpriseProvisioning: universal` | An internal build signed in-house (Apple Enterprise), for any device of the organization; `adhoc` (the default) is for the iPhones registered |
| `withoutCredentials: true` | Android: signed with the debug key (a test build) |

Settings only Expo's servers use (`image`, `resourceClass`, `environment`, `cache`…) are named in
the log and left to Zelyq: the machine is the pipeline's `runs-on`, and Expo's hosted environment
variables are not read. Give those as the step's `env`, from Vault.

The step also runs:

- **Install** with the app's lockfile (npm, pnpm, yarn), unless an earlier step did.
- **expo doctor**: its advice is in the log; the build goes on whatever it says.
- **Prebuild**, skipped when `android/` or `ios/` is in the repository (as `eas build` does).
- The **version** and **build number** written into the generated native project, in every
  target (iOS extensions carry their app's, as Apple asks); the app's own files are never changed.
- The **fingerprint** (Expo's own, from `@expo/fingerprint`), shown in the log and as an output.

The built file lands in `expo-build/android/` or `expo-build/ios/`, named
`<slug>-<version>-<build>.apk` (or `.aab`, `.ipa`, `.tar.gz`). Keep it with `artifacts:`:

```yaml
artifacts:
  - name: android-build
    path: expo-build/android
```

With an `id:`, later steps read `steps.<id>.outputs.artifact`, `version`, `build_number`,
`fingerprint` and `profile`.

## Install on a phone: a QR code

An artifact that holds a phone app shows **Install on a phone** beside it on the run's page: an
Android `.apk` (such as a `preview` build), or an iPhone `.ipa` built with
`distribution: internal`. It opens a QR code: scan it with the phone's camera, open the link, and
tap **Install**. The phone does not sign in to Zelyq: the link carries
a signature, made with the server's own key, for that one artifact.

- Anyone with the link can install the app, so share it as you would the file. It works for
  **7 days**, or until the artifact is cleaned up ([keep](/docs/pipeline-inputs#keeping-runs)); press the
  button again for a new one.
- The QR code holds the address Zelyq is open at in your browser. Open Zelyq at an address the
  phone reaches too (its public address, not `localhost` or a VM's private address), or the phone
  cannot load the link.
- The first time, Android asks to allow installs from the browser. An app signed with another key
  (Expo's, say) must be uninstalled first.
- Store bundles (`.aab`) are not offered: Google Play installs bundles.

**On an iPhone**, Apple decides which iPhones may install an app, by how it is signed:

- An **internal** (ad hoc) build installs only on the iPhones registered in your Apple Developer
  account when it was built; the run's log says how many. For another iPhone, add its device ID
  (UDID) under **Devices** in the Apple Developer account, then build again. An account registers
  up to 100 iPhones a year.
- An **App Store** build (`distribution: store`) does not install from a link: it is uploaded to
  App Store Connect (`upload: true`), and testers install it from the TestFlight app once Apple has
  processed it. The run's log and the install page say so.
- iPhones install only from an **https** address with a trusted certificate. Zelyq builds the
  link from `ZELYQ_PUBLIC_URL` when it is set, else from the address the page was opened at.
- Open the link in Safari (the Camera does), tap **Install**, then **Install** again in the
  message: the app appears on the home screen.

Every field:

```yaml
- expo-build:
    platform: android
    profile: production
    build-number: auto           # a number, or auto (one above anything built). Empty: as eas.json says
    version: 1.2.0               # empty: the app config's
    package: com.acme.shop       # Android, instead of the app config's (bundle-id: for iOS)
    build-type: app-bundle       # apk or app-bundle, instead of the profile's
    distribution: store          # store, internal or simulator, instead of the profile's
    architectures: [arm64-v8a]   # Android CPU types; fewer builds faster (default: all four)
    keystore: vault://ANDROID_UPLOAD_KEYSTORE            # Android upload key: the keystore file, base64
    keystore-password: vault://ANDROID_UPLOAD_KEYSTORE_PASSWORD
    key-alias: upload
    key-password: vault://ANDROID_UPLOAD_KEY_PASSWORD
    service-account: vault://GOOGLE_PLAY_SERVICE_ACCOUNT  # Android: send the .aab to Google Play
    track: internal              # internal, alpha, beta or production, instead of eas.json's submit profile
    # upload: false              # only build: send it later with Submit on the run's page
    # iOS: the team's Apple Distribution certificate, and the App Store Connect key
    # certificate: vault://IOS_CERT_P12_BASE64           # the .p12 file, base64
    # certificate-password: vault://IOS_CERT_PASSWORD
    # api-key: vault://APPSTORE_CONNECT_API_KEY          # the .p8 file
    # key-id: ABC123DEF4
    # issuer-id: 57246542-96fe-1a63-e053-0824d011072a
    # team-id: ABCDE12345        # only without a certificate (Xcode's automatic signing)
    # provisioning-profiles:     # instead of profiles made with the key: the team's own, by bundle id
    #   com.acme.shop: vault://SHOP_PROFILE                # each .mobileprovision file, base64
    #   com.acme.shop.share: vault://SHOP_SHARE_PROFILE    # one per extension
    # upload: true               # an App Store build is uploaded to App Store Connect (default)
```

**Signing.** Android: the upload key the step names (from Vault), else `credentials.json` when the
profile says `credentialsSource: local`, else the debug key for a `withoutCredentials` or
development build. A release with none of these stops and says so. Simulator builds are not signed.

iOS on a device, best first:

- **The team's certificate and the App Store Connect key** (`certificate`, `certificate-password`,
  `api-key`, `key-id`, `issuer-id`). Each build, Zelyq makes every target's profile at Apple for
  that certificate (App Store, ad hoc for the iPhones registered in your Apple account, or in-house),
  signs with them, and uploads with the key. The certificate goes into a keychain of the run's own,
  deleted with it: nothing is made or left on the Mac, and every build is signed by the same
  certificate. A `.p12` exported by a newer OpenSSL is read too.
- **The team's certificate and its own profiles** (`certificate`, `certificate-password`,
  `provisioning-profiles`): one `.mobileprovision` per bundle id, from Vault. No App Store Connect
  key is needed to sign; with one, the build is uploaded too. This is how an **Apple Enterprise**
  account signs, as it has no App Store Connect.
- **The App Store Connect key alone** (with `team-id`): Xcode's automatic signing, which makes a
  certificate of its own on the Mac and keeps it there, and signs every target itself. The key
  needs the Admin role.
- **`credentials.json`**, when the profile says `credentialsSource: local`: one
  `ios.provisioningProfilePath` and `ios.distributionCertificate`, or, for an app with extensions,
  one entry per target named as in Xcode (`ios.Shop`, `ios.ShopShare`), as for `eas build`.

**Apps with extensions** (a share extension, widgets, a notification service, an App Clip, a watch
app). Zelyq reads every target the scheme builds from the Xcode project, as `eas build` does, each
with its bundle id and entitlements, and signs each with its own profile. With the App Store Connect
key, for each target it:

- registers its bundle id at Apple when it is not there yet (`com.acme.shop.share`);
- turns on the capabilities its entitlements use (Push Notifications, App Groups, Associated
  Domains, Sign in with Apple, iCloud…), and never turns any off;
- makes its profile.

Before the long build, every profile is checked against its target: the bundle id, App Store or ad
hoc or in-house, the certificate, and the entitlements. Whatever does not fit is said at once, with
what to do. Apple's API cannot assign an **App Group**, a **Merchant ID** or an **iCloud container**
to a bundle id (no tool can with a key, `eas build` included). Assign it once at
developer.apple.com, under **Identifiers**; the log names the id and the group.

The step's `bundle-id` replaces the app's, and the same start of the extensions' ids
(`com.acme.shop.share` becomes `com.acme.store.share`).

**In-house (Apple Enterprise).** An internal profile with `ios: {enterpriseProvisioning: universal}`
in eas.json is signed in-house: it installs on any device of the organization, from the QR code,
with no list of iPhones. Give the step the in-house certificate with the team's in-house profiles
(`provisioning-profiles`), or a `credentials.json`.

The whole App Store build, on the team's Mac:

```yaml
name: App Store build
runs-on: [macos]
source: {app: Shop}
stages:
  - name: Build
    steps:
      - checkout: true
      - setup: node@22
      - expo-build:
          platform: ios
          profile: production
          certificate: vault://IOS_CERT_P12_BASE64
          certificate-password: vault://IOS_CERT_PASSWORD
          api-key: vault://APPSTORE_CONNECT_API_KEY
          key-id: ABC123DEF4
          issuer-id: 57246542-96fe-1a63-e053-0824d011072a
```

## Send it to Google Play

With `service-account`, an Android store build goes to Google Play once it is built, as
`eas build --auto-submit` sends it:

```yaml
name: Google Play build
runs-on: local
source: {app: Shop}
stages:
  - name: Build
    steps:
      - checkout: true
      - expo-build:
          platform: android
          profile: production
          build-number: auto
          keystore: vault://ANDROID_UPLOAD_KEYSTORE
          keystore-password: vault://ANDROID_UPLOAD_KEYSTORE_PASSWORD
          key-alias: upload
          key-password: vault://ANDROID_UPLOAD_KEY_PASSWORD
          service-account: vault://GOOGLE_PLAY_SERVICE_ACCOUNT
artifacts:
  - name: android-build
    path: expo-build/android
```

- **Where it goes** is eas.json's `submit` profile of the same name, read as `eas submit` reads it
  (`extends` too): `android.track` (`internal`, `alpha`, `beta`, `production`; default
  `internal`), `releaseStatus` (`completed`, `draft`, `inProgress` with `rollout`, `halted`) and
  `changesNotSentForReview`. The step's `track:` wins over the file. No submit profile: Internal
  testing, released.
- **The service account** is the JSON key of a Google Cloud service account, invited in Play
  Console → **Users and permissions** with the release permissions for the app. Put the whole file
  in Vault; the Store page keeps it as `GOOGLE_PLAY_SERVICE_ACCOUNT`, so one entry serves both.
  The key is used on the Zelyq server only: the `.aab` is read from the machine onto the server and
  sent from there, and the key never goes to the machine. A `serviceAccountKeyPath` in eas.json is
  not read: Zelyq never takes keys from the repository.
- **What Google Play takes** is a signed store build, as an app bundle. A profile that makes an APK
  or an internal build, or a release signed with the debug key, stops before the build and says so.
- **An app never published** on Google Play takes releases only as drafts: Zelyq sends it as a draft,
  and a person releases that first one in Play Console. **An app Google Play does not have yet**
  needs its first `.aab` uploaded by hand (Testing → Internal testing → Create release): Google lets
  no tool make an app's first upload. The step stops and says so; download the `.aab` from the run.
- **A build number Google Play already has** is refused: build again with a higher
  `build-number`, or `build-number: auto`.
- `upload: false` builds and keeps the bundle without sending it: send it later with **Submit**.

**Build first, submit later.** Every signed Android store bundle a run builds is listed under
**Stores** on the run's page. Until it is sent, and once the run has passed, **Submit to Google
Play** sends it: pick the track (eas.json's submit profile is the default), and Zelyq sends the
bundle the run kept, with the service account the step named (else `GOOGLE_PLAY_SERVICE_ACCOUNT`)
from Vault. A bundle the pipeline sent itself, or that was submitted already, shows where it went,
who sent it and when, instead of the button.

- Submit needs the **editor** role, and the right to use that Vault entry (a Protected one: admins).
- It sends the file from the run's artifact, so keep `expo-build/android` with `artifacts:`. A
  bundle no artifact kept says so instead of offering Submit.
- A bundle is sent once: a second press, or two people at once, are refused. If Google Play
  refuses it, nothing is marked, and it can be sent again.
- Who sent what is in the team's Activity.

**Where it runs.** Android runs on Linux or macOS. On the **local runner**, an Android build starts
from Zelyq's Android image (Node 22, Java 17 and the Android SDK, ready), with 8 GB of memory, and
Gradle's downloads are kept between runs. The image is built on the server the first time
(10 to 15 minutes, once); see *Android build image* in Admin → Settings → Pipelines. iOS runs only
on the team's Mac, with Xcode and CocoaPods installed.

On an **SSH runner** (or when this server's local runner is turned off), the machine brings its own
tools:

- Linux or macOS, with about **8 GB of memory** and **15 GB of free disk** for the first build
  (the Android SDK and Gradle's downloads stay there for the next ones).
- `curl`, and `unzip` (or Python, or Java's `jar`) to fetch the Android SDK the first time.
- Node and Java, from `setup:` steps before the build. Without them the step stops and names the
  line to add.

```yaml
name: Android preview
runs-on: build-01                # your SSH runner
source:
  repo: https://github.com/you/shop
  token: vault://GITHUB_TOKEN
stages:
  - name: Build
    steps:
      - checkout: true
      - setup: node@22
      - setup: java@17
      - expo-build:
          platform: android
          profile: preview       # an APK, which installs on a phone from a QR code
          keystore: vault://ANDROID_UPLOAD_KEYSTORE
          keystore-password: vault://ANDROID_UPLOAD_KEYSTORE_PASSWORD
          key-alias: upload
          key-password: vault://ANDROID_UPLOAD_KEY_PASSWORD
artifacts:
  - name: android-build
    path: expo-build/android
```

For Google Play, the same pipeline with `profile: production` (or `distribution: store` and
`build-type: app-bundle`) makes the signed `.aab` to upload.
