# PWA Demo - Progressive Web App with .NET MVC

This is a demo Progressive Web App (PWA) combined with .NET MVC, showcasing basic PWA features.

## PWA Features

- **App Installation**: Can be installed on device like a native app
- **Offline Operation**: Uses Service Worker to cache and work without internet
- **Push Notifications**: Send notifications to user device
- **Responsive Design**: Automatically adjusts interface to screen size
- **App-like Experience**: Interface and experience similar to native app

## Project Structure

```
pwa-demo/
├── Controllers/
│   └── HomeController.cs          # Main controller
├── Models/
│   ├── TaskModel.cs              # Task model
│   └── ErrorViewModel.cs         # Error page model
├── Views/
│   ├── Home/
│   │   ├── Index.cshtml          # Home page
│   │   ├── Privacy.cshtml        # Privacy page
│   │   └── Error.cshtml          # Error page
│   └── Shared/
│       └── _Layout.cshtml        # Main layout
├── wwwroot/
│   ├── css/
│   │   └── site.css              # Custom CSS
│   ├── js/
│   │   └── site.js               # Main JavaScript
│   ├── icons/                    # PWA icons (auto-generated)
│   ├── manifest.json             # PWA manifest
│   └── sw.js                     # Service Worker
├── Program.cs                    # Entry point
└── pwa-demo.csproj              # Project file
```

## How to Run the Application

1. **Install .NET 8.0 SDK**
2. **Run the application**:
   ```bash
   dotnet run
   ```
3. **Access**: Open browser and go to `http://localhost:5000`

## How to Test PWA

1. **Install the app**:
   - Open the app in Chrome/Edge
   - Click the "Install" icon on the address bar
   - Or use the "Install app" menu

2. **Test offline**:
   - Install the app first
   - Turn off internet connection
   - Open the app - still works normally

3. **Test notifications**:
   - Enable notifications when prompted
   - Use keyboard shortcut `Ctrl+Shift+N` to send test notification

## Key Features

### Task Management
- Add new tasks
- View task list
- Mark as completed
- Offline storage

### PWA Features
- **Service Worker**: Cache resources and work offline
- **Web App Manifest**: App configuration
- **Push Notifications**: Push notifications
- **Background Sync**: Sync data when connected

## Keyboard Shortcuts

- `Ctrl+Shift+I`: Show PWA install prompt
- `Ctrl+Shift+N`: Send test notification

## Notes

- PWA icons are auto-generated in `wwwroot/icons/` folder
- Icon sizes: 72x72, 96x96, 128x128, 144x144, 152x152, 192x192, 384x384, 512x512
- Format: PNG
- Icons have gradient background with "PWA Demo" text

## Further Development

To further develop the application:

1. **Database**: Add Entity Framework for data storage
2. **Authentication**: Add user authentication
3. **API**: Create Web API for mobile app
4. **Real-time**: Add SignalR for real-time updates
5. **Offline Storage**: Use IndexedDB for offline storage
