import { BadRequestException, Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';

import { IntegrationsConfigService } from '../../config/integrations-config.service';

export interface Prediction {
  placeId: string;
  description: string;
}

export interface PlaceDetail {
  formattedAddress: string;
  line1: string;
  city: string;
  state: string;
  pincode: string;
  lat: number;
  lng: number;
}

/**
 * Google Places proxy — keeps the Maps API key server-side (never shipped to the
 * client). Used by customer manual address entry (autocomplete + details).
 */
@Injectable()
export class PlacesService {
  private readonly logger = new Logger(PlacesService.name);

  constructor(private readonly integrations: IntegrationsConfigService) {}

  private async key(): Promise<string> {
    const { values } = await this.integrations.getConfig('google_maps');
    const apiKey = values.apiKey;
    if (!apiKey) throw new ServiceUnavailableException('Maps not configured');
    return apiKey;
  }

  async autocomplete(input: string, sessionToken?: string): Promise<Prediction[]> {
    const q = input?.trim();
    if (!q || q.length < 3) return [];
    const key = await this.key();
    const url = new URL('https://maps.googleapis.com/maps/api/place/autocomplete/json');
    url.searchParams.set('input', q);
    url.searchParams.set('key', key);
    url.searchParams.set('components', 'country:in');
    if (sessionToken) url.searchParams.set('sessiontoken', sessionToken);
    const res = await fetch(url, { method: 'GET' });
    if (!res.ok) throw new ServiceUnavailableException('Places lookup failed');
    const body = (await res.json()) as {
      status: string;
      predictions?: { place_id: string; description: string }[];
    };
    if (body.status !== 'OK' && body.status !== 'ZERO_RESULTS') {
      this.logger.warn(`Places autocomplete status ${body.status}`);
      if (body.status === 'ZERO_RESULTS') return [];
    }
    return (body.predictions ?? []).map((p) => ({ placeId: p.place_id, description: p.description }));
  }

  async details(placeId: string, sessionToken?: string): Promise<PlaceDetail> {
    if (!placeId) throw new BadRequestException('placeId required');
    const key = await this.key();
    const url = new URL('https://maps.googleapis.com/maps/api/place/details/json');
    url.searchParams.set('place_id', placeId);
    url.searchParams.set('key', key);
    url.searchParams.set('fields', 'formatted_address,geometry,address_component,name');
    if (sessionToken) url.searchParams.set('sessiontoken', sessionToken);
    const res = await fetch(url, { method: 'GET' });
    if (!res.ok) throw new ServiceUnavailableException('Place details failed');
    const body = (await res.json()) as {
      status: string;
      result?: {
        formatted_address?: string;
        name?: string;
        geometry?: { location?: { lat: number; lng: number } };
        address_components?: { long_name: string; short_name: string; types: string[] }[];
      };
    };
    if (body.status !== 'OK' || !body.result?.geometry?.location) {
      throw new ServiceUnavailableException(`Place details unavailable (${body.status})`);
    }
    const r = body.result;
    const comp = (type: string) =>
      r.address_components?.find((c) => c.types.includes(type))?.long_name ?? '';
    const city = comp('locality') || comp('administrative_area_level_2') || comp('sublocality') || '';
    return {
      formattedAddress: r.formatted_address ?? r.name ?? '',
      line1: [r.name, comp('route')].filter(Boolean).join(', ') || r.formatted_address || '',
      city,
      state: comp('administrative_area_level_1'),
      pincode: comp('postal_code'),
      lat: r.geometry!.location!.lat,
      lng: r.geometry!.location!.lng,
    };
  }
}
