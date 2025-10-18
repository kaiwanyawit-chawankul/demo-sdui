# Server Driven UI Demo

A React Native demonstration of Server Driven UI (SDUI) architecture, where the UI layout and components are dynamically rendered based on JSON configuration received from a server.

## What is Server Driven UI?

Server Driven UI is an architectural pattern where the user interface is defined by the server and sent to the client as structured data (typically JSON). The client then renders this data into actual UI components. This approach enables:

- **Dynamic UI Updates**: Change the app's interface without releasing new app versions
- **A/B Testing**: Serve different UI layouts to different users
- **Personalization**: Customize the UI based on user preferences or behavior
- **Rapid Iteration**: Update the UI quickly based on user feedback or business requirements

## Project Structure

```
demo-sdui/
├── App.tsx                          # Main app component with navigation
├── screens/
│   └── ServerDrivenScreen.tsx       # Screen that fetches and renders server-driven content
├── components/
│   ├── Renderer.tsx                 # Generic component renderer
│   └── ComponentRegistry.tsx        # Maps component types to React components
└── utils/
    └── api.ts                       # Mock API for fetching UI layouts
```

## Component Breakdown

### 1. **App.tsx**
The main application component that sets up React Navigation with a single stack navigator. It defines the navigation structure and routes.

### 2. **ServerDrivenScreen.tsx**
The core screen component that:
- Fetches UI layout data from the server (mocked in this demo)
- Handles loading states and error handling
- Renders the dynamic UI using the Renderer component
- Manages navigation actions triggered by UI components

### 3. **Renderer.tsx**
A generic component that:
- Takes an array of UI components and renders them
- Maps component types to actual React components using the ComponentRegistry
- Handles component actions (like navigation)
- Provides a clean separation between UI definition and rendering logic

### 4. **ComponentRegistry.tsx**
A registry that maps component types to their React implementations:
- **Text**: Renders text content with styling
- **Image**: Displays images from URLs with proper styling
- **Button**: Interactive buttons that can trigger actions

### 5. **api.ts**
Contains the mock API and type definitions:
- **UIComponent**: Interface defining the structure of individual UI components
- **UIScreen**: Interface for complete screen layouts
- **fetchScreenLayout()**: Mock function that simulates server responses with different screen layouts

## Features Demonstrated

- ✅ Dynamic component rendering from JSON
- ✅ Navigation between different server-driven screens
- ✅ Loading states and error handling
- ✅ Type-safe component definitions
- ✅ Extensible component registry
- ✅ Action handling (navigation, etc.)

## How to Run the App

### Prerequisites
- Node.js >= 20
- React Native development environment set up
- iOS Simulator (for iOS) or Android Emulator (for Android)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **For iOS (macOS only):**
   ```bash
   cd ios && pod install && cd ..
   ```

### Running the App

1. **Start the Metro bundler:**
   ```bash
   npm start
   ```

2. **Run on iOS:**
   ```bash
   npm run ios
   ```

3. **Run on Android:**
   ```bash
   npm run android
   ```

### Available Scripts

- `npm start` - Start the Metro bundler
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run lint` - Run ESLint
- `npm test` - Run Jest tests

## Demo Flow

1. **Home Screen**: Displays a welcome message, an image, and a "Next" button
2. **Details Screen**: Shows additional content with a "Go Back" button
3. **Navigation**: Both screens are server-driven and can be navigated between

## Extending the Demo

To add new component types:

1. **Update the UIComponent interface** in `utils/api.ts`:
   ```typescript
   export interface UIComponent {
     type: "text" | "image" | "button" | "your-new-type";
     // ... other properties
   }
   ```

2. **Add the component to ComponentRegistry** in `components/ComponentRegistry.tsx`:
   ```typescript
   export const ComponentRegistry = {
     // ... existing components
     "your-new-type": ({ /* props */ }) => <YourComponent />,
   };
   ```

3. **Include the new component in your server response** in `utils/api.ts`

## Technologies Used

- **React Native 0.82.0** - Mobile app framework
- **React Navigation 7.x** - Navigation library
- **TypeScript** - Type safety
- **React 19.1.1** - UI library

## License

This is a demo project for educational purposes.




