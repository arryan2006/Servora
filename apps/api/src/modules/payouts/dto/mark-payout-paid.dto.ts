import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class MarkPayoutPaidDto {
  @ApiPropertyOptional({
    description: 'Bank/UTR reference for the manual transfer',
    example: 'UTR1234567890',
  })
  @IsOptional()
  @IsString()
  @MaxLength(64)
  reference?: string;
}
