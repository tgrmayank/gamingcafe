import React, { useEffect } from 'react'
import { View } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { Ionicons } from '@expo/vector-icons'
import { C } from './theme'
import { Bookings, Games, Home, Notifications, Offers, Profile } from './Screens'
import { CookieBanner, CookiePolicy, NotFound, loadConsent } from './Cookie'

const Tab = createBottomTabNavigator()
const Stack = createNativeStackNavigator()
const navRef = createNavigationContainerRef()

const ICONS = { Home: 'home', Bookings: 'calendar', Games: 'game-controller', Offers: 'gift', Profile: 'person' }

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: C.p,
        tabBarInactiveTintColor: C.muted,
        tabBarLabelStyle: { fontSize: 10.5, fontWeight: '700' },
        tabBarStyle: { backgroundColor: C.card, borderTopColor: C.line },
        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons name={focused ? ICONS[route.name] : ICONS[route.name] + '-outline'} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Bookings" component={Bookings} />
      <Tab.Screen name="Games" component={Games} />
      <Tab.Screen name="Offers" component={Offers} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  )
}

const linking = {
  prefixes: [],
  config: {
    screens: {
      Tabs: { screens: { Home: '', Bookings: 'bookings', Games: 'games', Offers: 'offers', Profile: 'profile' } },
      Notifications: 'notifications',
      CookiePolicy: 'cookie-policy',
      NotFound: '*',
    },
  },
}

export default function App() {
  useEffect(() => {
    loadConsent()
  }, [])

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <View style={{ flex: 1, alignItems: 'center', backgroundColor: '#dfeaf8' }}>
        <View style={{ flex: 1, width: '100%', maxWidth: 480, backgroundColor: C.bg }}>
          <NavigationContainer ref={navRef} linking={linking} documentTitle={{ formatter: () => 'Heritage Gaming Cafe' }}>
            <Stack.Navigator screenOptions={{ headerTintColor: C.ink, headerShadowVisible: false, headerStyle: { backgroundColor: C.bg } }}>
              <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
              <Stack.Screen name="Notifications" component={Notifications} />
              <Stack.Screen name="CookiePolicy" component={CookiePolicy} options={{ title: 'Cookie Policy' }} />
              <Stack.Screen name="NotFound" component={NotFound} options={{ headerShown: false }} />
            </Stack.Navigator>
          </NavigationContainer>
          <CookieBanner onPolicy={() => navRef.isReady() && navRef.navigate('CookiePolicy')} />
        </View>
      </View>
    </SafeAreaProvider>
  )
}
