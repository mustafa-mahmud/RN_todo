import { SplashScreen, Stack } from 'expo-router';
import './../global.css';
import { useFonts } from 'expo-font';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

const RootLayout = () => {
  const [fontsLoaded] = useFonts({
    Robo_Bold: require('./../assets/fonts/RobotoMono-Bold.ttf'),
    Robo_Medium: require('./../assets/fonts/RobotoMono-Medium.ttf'),
    Robo_Regular: require('./../assets/fonts/RobotoMono-Regular.ttf'),
    Underdog: require('./../assets/fonts/Underdog-Regular.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);
  /////////////////////////////////////////////////
  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
};

export default RootLayout;
