import React from 'react';
import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {FloatingTabBar} from './FloatingTabBar';
import type {
  AppTabParamList,
  EventsStackParamList,
  MenuStackParamList,
  VenuesStackParamList,
} from './types';
import {ClimateScreen} from '../screens/ClimateScreen';
import {
  EventDetailInEventsScreen,
  EventDetailInVenuesScreen,
  EventsScreen,
} from '../screens/EventsScreen';
import {HomeScreen} from '../screens/HomeScreen';
import {LightingScreen} from '../screens/LightingScreen';
import {CartScreen, MenuScreen, OrderPlacedScreen} from '../screens/MenuScreen';
import {
  VenueDetailInEventsScreen,
  VenueDetailInVenuesScreen,
  VenuesScreen,
} from '../screens/VenuesScreen';

const Tab = createBottomTabNavigator<AppTabParamList>();
const EventsStack = createNativeStackNavigator<EventsStackParamList>();
const VenuesStack = createNativeStackNavigator<VenuesStackParamList>();
const MenuStack = createNativeStackNavigator<MenuStackParamList>();

function renderTabBar(props: BottomTabBarProps) {
  return <FloatingTabBar {...props} />;
}

function EventsNavigator() {
  return (
    <EventsStack.Navigator screenOptions={{headerShown: false}}>
      <EventsStack.Screen name="EventsHome" component={EventsScreen} />
      <EventsStack.Screen
        name="EventDetail"
        component={EventDetailInEventsScreen}
      />
      <EventsStack.Screen
        name="VenueDetail"
        component={VenueDetailInEventsScreen}
      />
    </EventsStack.Navigator>
  );
}

function VenuesNavigator() {
  return (
    <VenuesStack.Navigator screenOptions={{headerShown: false}}>
      <VenuesStack.Screen name="VenuesHome" component={VenuesScreen} />
      <VenuesStack.Screen
        name="VenueDetail"
        component={VenueDetailInVenuesScreen}
      />
      <VenuesStack.Screen
        name="EventDetail"
        component={EventDetailInVenuesScreen}
      />
    </VenuesStack.Navigator>
  );
}

function MenuNavigator() {
  return (
    <MenuStack.Navigator screenOptions={{headerShown: false}}>
      <MenuStack.Screen name="MenuHome" component={MenuScreen} />
      <MenuStack.Screen name="Cart" component={CartScreen} />
      <MenuStack.Screen name="OrderPlaced" component={OrderPlacedScreen} />
    </MenuStack.Navigator>
  );
}

export function AppTabs() {
  return (
    <Tab.Navigator
      tabBar={renderTabBar}
      screenOptions={{headerShown: false, tabBarHideOnKeyboard: true}}>
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{tabBarAccessibilityLabel: 'Home'}}
      />
      <Tab.Screen
        name="EventsTab"
        component={EventsNavigator}
        options={{tabBarAccessibilityLabel: 'Events'}}
      />
      <Tab.Screen
        name="VenuesTab"
        component={VenuesNavigator}
        options={{tabBarAccessibilityLabel: 'Venues'}}
      />
      <Tab.Screen
        name="MenuTab"
        component={MenuNavigator}
        options={{tabBarAccessibilityLabel: 'Menu'}}
      />
      <Tab.Screen
        name="LightingTab"
        component={LightingScreen}
        options={{tabBarAccessibilityLabel: 'Lighting'}}
      />
      <Tab.Screen
        name="ClimateTab"
        component={ClimateScreen}
        options={{tabBarAccessibilityLabel: 'Climate'}}
      />
    </Tab.Navigator>
  );
}
