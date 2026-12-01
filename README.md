# kidwell (React Native)

A children's clinic booking app for parents, built with **React Native + Expo** from the kidwell Figma design.
It is the worked example for CSE304 Human Computer Interface, Lab 8: *Prompt it: AI turns the design into a working app*.

**Live web version:** https://alansalamm55.github.io/kidwell-rn/

## What you can do

- **Book a visit:** Home → Choose a doctor → pick a day and time → Check and book → *You're all set!*
- **Move a visit:** Visits → Move → pick a new time → *Visit moved!*
- Cancel a visit (asks first, with Undo), see the empty state, and use **Profile → Reset demo** to start again.

All data is sample data kept on your device. Nothing is sent anywhere.

## Run it on your phone

1. Install [Node.js](https://nodejs.org) (LTS) and the **Expo Go** app on your phone.
2. In this folder:

   ```bash
   npm install
   npx expo start
   ```

3. Scan the QR code: with the Camera app on iPhone, or inside Expo Go on Android.
   Your phone and computer must be on the same Wi-Fi (or run `npx expo start --tunnel`).

Press `w` in the terminal to open the web version in your browser.

## Build the web version

```bash
npx expo export -p web   # writes the site to dist/
```

`app.json` sets `experiments.baseUrl` to `/kidwell-rn` so the site works at `username.github.io/kidwell-rn/`.
Remove it if you host at the root of a domain (for example on Vercel).

## Project structure

```
src/app/          screens; each file is a route (expo-router)
  (tabs)/         Home, Visits, Doctors, Profile, with the floating tab bar
  book/ confirm  booking flow     move/ moved/   move flow
src/components/   shared UI: buttons, cards, Welly, tab bar, slot grid
src/constants/    theme.ts: colours, fonts, spacing (the Figma tokens)
src/data/         clinic.ts: doctors, children, times (demo data)
src/store/        visits.tsx: app state with React context
assets/images/    app icons and the Welly mascot
```
