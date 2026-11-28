# Heritage Gaming Cafe (React Native / Expo)

One codebase for Android, iOS and Web. No folders, no HTML files.

## Run
    npm install
    npx expo install --fix      (aligns package versions with Expo)
    npx expo start --web        (browser)
    npx expo start              (scan QR with Expo Go on your phone)

## GitHub
    git init && git add . && git commit -m "init"
    git remote add origin <repo-url> && git push -u origin main

## Vercel
Import the GitHub repo on vercel.com and click Deploy.
`vercel.json` already has the build command (`expo export -p web`), output folder and the rewrite that makes the custom 404 work.

## Android APK
    npx eas build -p android --profile preview
