import type {ImageSourcePropType} from 'react-native';

export type VenueId =
  | 'sky-lounge'
  | 'infinity-pool'
  | 'vineyard-restaurant'
  | 'private-beach'
  | 'signature-restaurant'
  | 'garden-cinema'
  | 'kids-club'
  | 'serenity-pavilion';

export type ResortEvent = {
  id: string;
  title: string;
  dateTime: string;
  location: string;
  venueId: VenueId;
  shortDescription: string;
  description: [string, string];
  image: ImageSourcePropType;
};

export type Venue = {
  id: VenueId;
  name: string;
  hours: string;
  phone: string;
  shortDescription: string;
  description: [string, string];
  image: ImageSourcePropType;
  gallery: ImageSourcePropType[];
  events: string[];
  coordinate: {
    latitude: number;
    longitude: number;
  };
};

export type MenuCategoryId = 'starters' | 'mains' | 'desserts' | 'drinks';

export type MenuItem = {
  id: string;
  categoryId: MenuCategoryId;
  name: string;
  price: number;
  ingredients: string;
  image: ImageSourcePropType;
};

export type MenuCategory = {
  id: MenuCategoryId;
  title: string;
};

export type CartLine = {
  item: MenuItem;
  quantity: number;
};

export type LightingSettings = {
  brightness: number;
  preset: string;
  bedroom: boolean;
  lounge: boolean;
  balcony: boolean;
  nightLight: boolean;
  autoDim: boolean;
};

export type ClimateSettings = {
  temperature: number;
  mode: string;
  preset: string;
  ecoMode: boolean;
  autoOff: boolean;
};
