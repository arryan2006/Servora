import { Controller, Get, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';

import { Roles } from '../../common/decorators/roles.decorator';
import { PlacesService } from './places.service';

@ApiTags('places')
@ApiBearerAuth('access-token')
@Controller('geo/places')
export class PlacesController {
  constructor(private readonly places: PlacesService) {}

  @Get('autocomplete')
  @Roles(Role.customer, Role.engineer, Role.admin)
  @ApiOperation({ summary: 'Google Places autocomplete (server-proxied)' })
  autocomplete(@Query('q') q: string, @Query('session') session?: string) {
    return this.places.autocomplete(q, session);
  }

  @Get('details')
  @Roles(Role.customer, Role.engineer, Role.admin)
  @ApiOperation({ summary: 'Google Place details → address + lat/lng' })
  details(@Query('placeId') placeId: string, @Query('session') session?: string) {
    return this.places.details(placeId, session);
  }
}
