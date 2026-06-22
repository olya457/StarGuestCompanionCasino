import type {NavigatorScreenParams} from '@react-navigation/native';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Main: undefined;
};

export type EventsStackParamList = {
  EventsHome: undefined;
  EventDetail: {eventId: string};
  VenueDetail: {venueId: string};
};

export type VenuesStackParamList = {
  VenuesHome: undefined;
  VenueDetail: {venueId: string};
  EventDetail: {eventId: string};
};

export type MenuStackParamList = {
  MenuHome: undefined;
  Cart: undefined;
  OrderPlaced: undefined;
};

export type AppTabParamList = {
  HomeTab: undefined;
  EventsTab: NavigatorScreenParams<EventsStackParamList>;
  VenuesTab: NavigatorScreenParams<VenuesStackParamList>;
  MenuTab: NavigatorScreenParams<MenuStackParamList>;
  LightingTab: undefined;
  ClimateTab: undefined;
};
