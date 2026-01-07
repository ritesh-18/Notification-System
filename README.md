# FCM Integration Guide - Angular Standalone

## Prerequisites
- Node.js (v18 or higher)
- Angular CLI (`npm install -g @angular/cli`)
- Firebase project

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Add a web app to your Firebase project
4. Copy the Firebase configuration object

## Step 2: Generate VAPID Key

1. In Firebase Console, go to **Project Settings** > **Cloud Messaging**
2. Under **Web Push certificates**, click **Generate key pair**
3. Copy the VAPID key

## Step 3: Installation

```bash
# Create new Angular project (if needed)
ng new fcm-angular-app --standalone --routing

# Navigate to project
cd fcm-angular-app

# Install dependencies
npm install @angular/fire firebase rxjs
```

## Step 4: File Structure

Create the following files in your project:

```
src/
├── app/
│   ├── services/
│   │   └── fcm.service.ts
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts
├── assets/
│   └── icons/
│       ├── icon-72x72.png
│       ├── icon-192x192.png
│       └── badge-72x72.png
├── firebase-messaging-sw.js
├── manifest.webmanifest
├── main.ts
└── index.html
```

## Step 5: Update Index.html

Add manifest link to `src/index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>FCM Angular App</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
  <link rel="manifest" href="manifest.webmanifest">
  <meta name="theme-color" content="#4285f4">
</head>
<body>
  <app-root></app-root>
</body>
</html>
```

## Step 6: Configure Firebase

Replace placeholders in these files with your Firebase credentials:

### In `app.config.ts`:
- YOUR_API_KEY
- YOUR_PROJECT_ID
- YOUR_SENDER_ID
- YOUR_APP_ID

### In `fcm.service.ts`:
- YOUR_VAPID_KEY_HERE (from Firebase Console)

### In `firebase-messaging-sw.js`:
- All Firebase config values

## Step 7: Create Icons

Generate PWA icons or use placeholders:
- 72x72, 96x96, 128x128, 144x144, 152x152, 192x192, 384x384, 512x512

Place them in `src/assets/icons/`

## Step 8: Run the Application

```bash
# Development server
ng serve

# Production build
ng build --configuration production
```

Open `http://localhost:4200` in your browser.

## Step 9: Test FCM

1. Click "Enable Notifications" button
2. Grant permission when prompted
3. Copy the FCM token displayed
4. Send a test notification from Firebase Console:
   - Go to **Cloud Messaging** > **Send your first message**
   - Enter title and body
   - Click **Send test message**
   - Paste the FCM token
   - Click **Test**

## Testing Different Scenarios

### Test Foreground Messages
Keep the app open and send a notification. You should see:
- Console log in browser
- Browser notification
- Notification displayed in the app UI

### Test Background Messages
Minimize or close the browser tab, then send a notification. You should see:
- Browser notification via service worker
- Clicking opens the app

## Cross-Platform Testing

### Windows
- Chrome, Edge, Firefox (latest versions)
- Notifications work on all browsers

### macOS
- Chrome, Safari (16.4+), Firefox, Edge
- Enable notifications in System Preferences

### Linux
- Chrome, Firefox, Edge
- May need to enable notifications in system settings

### Mobile (PWA)
- Android: Chrome, Samsung Internet, Firefox
- iOS: Safari 16.4+ (requires installing as PWA)

## Deployment Checklist

- [ ] Replace all Firebase config placeholders
- [ ] Add VAPID key to fcm.service.ts
- [ ] Generate proper app icons
- [ ] Test on HTTPS (required for service workers)
- [ ] Configure CORS if needed
- [ ] Set up backend to store FCM tokens
- [ ] Implement token refresh logic
- [ ] Add error handling and retry logic
- [ ] Test on multiple browsers/devices
- [ ] Configure Firebase Cloud Messaging API

## Security Best Practices

1. **Never commit Firebase credentials** to version control
2. Use environment variables for configuration
3. Validate tokens on the backend
4. Implement token rotation
5. Use HTTPS in production
6. Sanitize notification content
7. Implement rate limiting

## Troubleshooting

### Service Worker Not Registering
- Ensure you're using HTTPS (or localhost)
- Check browser console for errors
- Verify file path in angular.json

### Token Not Generated
- Check VAPID key is correct
- Verify Firebase config is correct
- Ensure notifications permission granted
- Check browser console for errors

### Notifications Not Showing
- Verify permission status
- Check if notifications are enabled in OS settings
- Test in incognito mode
- Clear browser cache and service workers

### Background Messages Not Working
- Verify service worker is active (DevTools > Application > Service Workers)
- Check firebase-messaging-sw.js is accessible at root
- Look for errors in service worker console

## Additional Resources

- [Firebase Cloud Messaging Documentation](https://firebase.google.com/docs/cloud-messaging)
- [AngularFire Documentation](https://github.com/angular/angularfire)
- [Web Push Notifications Guide](https://web.dev/push-notifications-overview/)

## Support

For issues specific to:
- Firebase: Check Firebase Console > Support
- Angular: Visit Angular GitHub repository
- Browser compatibility: Check [Can I Use](https://caniuse.com/push-api)
