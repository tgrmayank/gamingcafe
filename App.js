import React, { useEffect } from 'react'
import { Platform, View } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Ionicons } from '@expo/vector-icons'

import { C } from './theme'
import { Home, Games, Bookings, Offers, Notifications, Profile } from './Screens'
import { CookieBanner, CookiePolicy, NotFound, loadConsent } from './Cookie'

const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()

const ICONS = {
  Home: ['home', 'home-outline'],
  Games: ['game-controller', 'game-controller-outline'],
  Bookings: ['calendar', 'calendar-outline'],
  Offers: ['gift', 'gift-outline'],
  Profile: ['person', 'person-outline'],
}

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: C.p,
        tabBarInactiveTintColor: C.muted,
        tabBarLabelStyle: { fontSize: 11, fontWeight: '700' },
        tabBarStyle: { backgroundColor: '#fff', borderTopColor: C.line },
        tabBarIcon: ({ focused, color, size }) => {
          const pair = ICONS[route.name] || ICONS.Home
          return <Ionicons name={focused ? pair[0] : pair[1]} size={size} color={color} />
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Games" component={Games} />
      <Tab.Screen name="Bookings" component={Bookings} />
      <Tab.Screen name="Offers" component={Offers} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  )
}

// Web URLs (and the custom 404 via the "*" route)
const linking = {
  prefixes: [],
  config: {
    screens: {
      Tabs: {
        screens: {
          Home: '',
          Games: 'games',
          Bookings: 'bookings',
          Offers: 'offers',
          Profile: 'profile',
        },
      },
      Notifications: 'notifications',
      CookiePolicy: 'cookie-policy',
      NotFound: '*',
    },
  },
}

const navRef = React.createRef()

export default function App() {
  useEffect(() => {
    loadConsent()
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      // mobile browsers: 100% height can hide the bottom tab bar behind the browser toolbar
      const st = document.createElement('style')
      st.textContent =
        'html,body{height:100%;margin:0;background:#eef6ff}#root{height:100vh;height:100dvh;display:flex}'
      document.head.appendChild(st)
      return () => st.remove()
    }
  }, [])

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        <NavigationContainer ref={navRef} linking={Platform.OS === 'web' ? linking : undefined}>
          <Stack.Navigator
            screenOptions={{
              headerTintColor: C.ink,
              headerStyle: { backgroundColor: '#fff' },
              headerTitleStyle: { fontWeight: '800' },
              contentStyle: { backgroundColor: C.bg },
            }}
          >
            <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
            <Stack.Screen name="Notifications" component={Notifications} options={{ title: 'Notifications' }} />
            <Stack.Screen name="CookiePolicy" component={CookiePolicy} options={{ title: 'Cookie Policy' }} />
            <Stack.Screen name="NotFound" component={NotFound} options={{ headerShown: false }} />
          </Stack.Navigator>
        </NavigationContainer>
        <CookieBanner onPolicy={() => navRef.current?.navigate('CookiePolicy')} />
      </View>
    </SafeAreaProvider>
  )
}
