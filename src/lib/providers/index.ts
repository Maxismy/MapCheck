import { getRuntimeConfig, isLivePlacesEnabled } from '../config/env';
import { GooglePlacesProvider } from './google-places-provider';
import { MockDataProvider } from './mock-provider';
import type { PlacesDataProvider } from './types';

export function getPlacesDataProvider(forceMock = false): PlacesDataProvider {
  if (!isLivePlacesEnabled(forceMock)) {
    return new MockDataProvider();
  }

  const { googlePlacesApiKey } = getRuntimeConfig();
  if (!googlePlacesApiKey) {
    return new MockDataProvider();
  }

  return new GooglePlacesProvider(googlePlacesApiKey);
}
