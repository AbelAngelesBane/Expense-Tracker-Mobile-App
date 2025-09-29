import 'dotenv/config'; 

export default ({ config }) => {
  // Read private variables from process.env and expose them via the 'extra' key
  // The value will be read from your local .env file during development.
  // During an EAS build, it will be populated by EAS Secrets.
  const appConfigWithExtras = {
    ...config,
    name: "mobile",
    slug: "mobile",
    extra: {
      eas: {
        projectId: process.env.EXPO_PUBLIC_EAS_PROJECT_ID, // Example: Exposing a public EAS project ID
      },
      apiUrl: process.env.EXPO_PUBLIC_API_URL,
    },
  };

  appConfigWithExtras.version = "1.0.0";
  appConfigWithExtras.orientation = "portrait";
  appConfigWithExtras.icon = "./assets/images/icon.png";
  appConfigWithExtras.scheme = "mobile";
  appConfigWithExtras.userInterfaceStyle = "automatic";
  appConfigWithExtras.newArchEnabled = true;
  appConfigWithExtras.ios = {
    supportsTablet: true
  };
  appConfigWithExtras.android = {
    adaptiveIcon: {
      foregroundImage: "./assets/images/adaptive-icon.png",
      backgroundColor: "#ffffff"
    },
    edgeToEdgeEnabled: true,
    usesCleartextTraffic: true
  };
  appConfigWithExtras.web = {
    bundler: "metro",
    output: "static",
    favicon: "./assets/images/favicon.png"
  };
  appConfigWithExtras.plugins = [
    "expo-router",
    [
      "expo-splash-screen",
      {
        image: "./assets/images/splash-icon.png",
        imageWidth: 200,
        resizeMode: "contain",
        backgroundColor: "#ffffff"
      }
    ],
    [
      "expo-build-properties",
      {
        android: {
          usesCleartextTraffic: true
        },
        ios: {
          flipper: true
        }
      }
    ],
    "expo-secure-store",
    "expo-web-browser"
  ];
  appConfigWithExtras.experiments = {
    typedRoutes: true
  };

  return appConfigWithExtras;
};
