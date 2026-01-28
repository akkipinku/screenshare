# Screen Share Test App

A React + Vite + TypeScript application for testing browser screen sharing capabilities using the native `getDisplayMedia` Web API.

## Features

- ✅ Browser compatibility detection
- ✅ Complete state management (idle, requesting, active, error)
- ✅ Live screen preview with metadata
- ✅ Error handling for all permission scenarios
- ✅ Stream lifecycle management with auto-cleanup
- ✅ Retry functionality
- ✅ Responsive, mobile-safe design
- ✅ TypeScript type safety
- ✅ Custom React hook architecture

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Plain CSS** - Styling (no UI libraries)
- **Native Web APIs** - Screen sharing (`getDisplayMedia`)

## Getting Started

### Prerequisites

- Node.js v18 or higher
- npm or yarn

### Installation

```bash
# Clone or navigate to the project
cd screen-share-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at **http://localhost:5173/**

### Building for Production

```bash
npm run build
```

The production build will be in the `dist/` directory.

## Usage

### 1. Homepage
- Open the app in your browser
- Check if your browser supports screen sharing
- Click "Start Screen Test" button

### 2. Screen Test Page
- Click "Start Screen Share" button
- Select a screen, window, or tab from the browser picker
- View live preview and stream metadata
- Stop sharing using browser controls or the "Stop Sharing" button
- Use "Retry" to start a new session

## Project Structure

```
src/
├── components/
│   ├── Button.tsx          # Reusable button component
│   └── Button.css
├── hooks/
│   └── useScreenShare.ts   # Custom hook for screen sharing logic
├── pages/
│   ├── Home.tsx            # Homepage with compatibility check
│   ├── Home.css
│   ├── ScreenTest.tsx      # Screen sharing test interface
│   └── ScreenTest.css
├── App.tsx                 # Router setup
├── App.css                 # Global styles
└── main.tsx                # Entry point
```

## Key Implementation Details

### Custom Hook: `useScreenShare`

Encapsulates all screen sharing logic:
- Manages MediaStream state
- Handles permission requests
- Detects stream ending via `track.onended`
- Implements proper cleanup on unmount
- Extracts metadata (resolution, display type)

### State Management

Handles these states explicitly:
- **Idle**: Ready to start
- **Requesting**: Permission dialog open (button disabled)
- **Active**: Stream live with video preview
- **Error**: Permission denied, cancelled, or failed

### Error Handling

- Permission denied → Shows error message
- User cancelled picker → Shows cancellation message
- Stream ended → Updates UI immediately
- Unknown errors → Shows descriptive message

## Browser Support

✅ **Supported:**
- Chrome 72+
- Edge 79+

⚠️ **Limited/Not Supported:**
- Firefox (has API but may differ)
- Safari (limited support)
- Mobile browsers (generally unavailable)

## License

MIT

## Notes

This is a demonstration application showcasing:
- Proper use of Web APIs
- React best practices
- Custom hook patterns
- Clean code architecture
- Comprehensive error handling
- Memory leak prevention
