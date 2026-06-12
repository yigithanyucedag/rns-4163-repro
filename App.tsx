/**
 * Minimal reproduction for react-native-screens#4163
 *
 * iOS 26, dark appearance: header bar ITEMS (unstable_headerRightItems /
 * headerRight) are re-created when a native bottom tab regains focus, and the
 * freshly created item's liquid-glass capsule paints its first composited
 * frame with the DEFAULT (light) material — a visible light flash on every
 * tab switch back. The custom headerTitle view persists and never flashes;
 * push/pop within the stack doesn't flash either.
 *
 * Repro: run on an iOS 26 simulator/device, then switch Home <-> Other
 * repeatedly and watch the gear capsule in the top-right.
 */
import React, {useEffect} from 'react';
import {Appearance, Text, View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createNativeBottomTabNavigator} from '@bottom-tabs/react-navigation';

const BG = '#13110D';
const FG = '#F1EAD6';

function Filler({label}: {label: string}) {
  return (
    <View style={{flex: 1, backgroundColor: BG, alignItems: 'center', justifyContent: 'center'}}>
      <Text style={{color: FG, fontSize: 18}}>{label}</Text>
      <Text style={{color: FG, opacity: 0.6, marginTop: 8, textAlign: 'center', paddingHorizontal: 32}}>
        Switch tabs back and forth and watch the gear capsule in the header —
        it flashes light on every refocus. The title capsule does not.
      </Text>
    </View>
  );
}

// Custom title view — persists across tab refocus, never flashes.
function TitleCapsule() {
  return (
    <View style={{backgroundColor: '#2A251D', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5}}>
      <Text style={{color: FG, fontSize: 11, letterSpacing: 1}}>TITLE CAPSULE</Text>
    </View>
  );
}

const Stack = createNativeStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTransparent: true,
        headerShadowVisible: false,
        contentStyle: {backgroundColor: BG},
      }}>
      <Stack.Screen
        name="HomeScreen"
        options={{
          title: 'Home',
          headerTitle: () => <TitleCapsule />,
          // THE FLASHING ITEM — re-created on every tab refocus.
          unstable_headerRightItems: () => [
            {
              type: 'button' as const,
              label: 'Settings',
              icon: {type: 'sfSymbol' as const, name: 'gearshape'},
              onPress: () => {},
            },
          ],
        }}>
        {() => <Filler label="Home" />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

function OtherStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTransparent: true,
        headerShadowVisible: false,
        contentStyle: {backgroundColor: BG},
      }}>
      <Stack.Screen name="OtherScreen" options={{title: 'Other'}}>
        {() => <Filler label="Other" />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

const Tab = createNativeBottomTabNavigator();

export default function App() {
  // Match the native trait to the (dark) app theme — the flash is most visible
  // in dark appearance, where the default-light first frame stands out.
  useEffect(() => {
    Appearance.setColorScheme('dark');
  }, []);

  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{sceneStyle: {backgroundColor: BG}}}>
        <Tab.Screen
          name="Home"
          component={HomeStack}
          options={{tabBarIcon: () => ({sfSymbol: 'house'})}}
        />
        <Tab.Screen
          name="Other"
          component={OtherStack}
          options={{tabBarIcon: () => ({sfSymbol: 'star'})}}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
