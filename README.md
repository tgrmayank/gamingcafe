# Heritage Gaming Cafe (React Native / Expo)

Pura app React Native me hai (Android, iOS aur Web). Koi HTML file nahi.

## Run
    npm install
    npx expo install --fix
    npx expo start --web -c      (browser)
    npx expo start               (phone par Expo Go se QR scan)

## Vercel
GitHub par push karo, Vercel me import karo, Deploy dabao.
`vercel.json` me build command (`npx expo export -p web`) aur output folder (`dist`) pehle se set hai.

## Android APK
    npx eas build -p android --profile preview

## Files
- App.js      navigation (tabs + stack) aur cookie banner
- Screens.js  Home, Games, Bookings, Offers, Notifications, Profile
- Cookie.js   cookie banner, cookie policy, 404 page
- theme.js    colors, shadow, images, games list
