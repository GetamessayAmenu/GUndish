import { IsEnum, IsOptional, IsUUID, IsObject } from 'class-validator';
import { EventType } from '../../common/enums/event-type.enum';

export class CreateEventDto {
  @IsEnum(EventType)
  eventType: EventType;

  @IsOptional()
  @IsUUID()
  listingId?: string;

  @IsOptional()
  @IsObject()
  payload?: Record<string, unknown>;
}
