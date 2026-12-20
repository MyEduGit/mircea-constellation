# MelchiTruth iOS App — Setup

## What it does
Shows every video on the Melchizedek Truth channel with:
- Status badge: PUBLIC / PRIVATE / UNLISTED
- View count
- Publish date
- Filter tabs + search

## 1. Google Cloud setup (5 min, one-time)

1. Go to https://console.cloud.google.com
2. Create project → name it "MelchiTruth"
3. APIs & Services → Enable **YouTube Data API v3**
4. Credentials → Create OAuth 2.0 Client ID → **Web application**
5. Add Authorised redirect URI:
   ```
   https://auth.expo.io/@YOUR_EXPO_USERNAME/melchitruth-ios
   ```
   (find your Expo username with `npx expo whoami`)
6. Copy the **Client ID**

## 2. Add your client ID

Edit `src/config.js`:
```js
export const GOOGLE_CLIENT_ID = 'YOUR_ID.apps.googleusercontent.com';
```

## 3. Run on iPhone

```bash
cd apps/melchitruth-ios
npm install
npx expo start
```

Scan the QR code with the **Expo Go** app on your iPhone.

## Sign in

Sign in with the YouTube channel owner Google account — this lets the app
see private and unlisted videos via the YouTube Data API.
