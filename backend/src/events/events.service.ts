import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEvent } from './entities/user-event.entity';
import { EventType } from '../common/enums/event-type.enum';
import { CreateEventDto } from './dto/create-event.dto';
import { ListingsService } from '../listings/listings.service';
import { User } from '../users/entities/user.entity';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(UserEvent)
    private readonly eventRepo: Repository<UserEvent>,
    private readonly listingsService: ListingsService,
  ) {}

  /**
   * Log a user event. AI-ready: events can be streamed to an AI microservice later.
   * - view_listing: increments listing.viewsCount
   * - favorite: increments listing.favoritesCount (idempotency/duplicate handling can be added later)
   * - search: no listing; payload may include { q, filters }
   */
  async create(dto: CreateEventDto, userId: string | null) {
    if (dto.eventType === EventType.VIEW_LISTING) {
      if (!dto.listingId) throw new BadRequestException('listingId required for view_listing');
      try {
        await this.listingsService.incrementViews(dto.listingId);
      } catch {
        // listing may not exist; still log event
      }
    }
    if (dto.eventType === EventType.FAVORITE && dto.listingId) {
      try {
        // Default: +1. Could accept payload { delta: 1 | -1 } to support unfavorite.
        const delta = (dto.payload as { delta?: number })?.delta === -1 ? -1 : 1;
        await this.listingsService.incrementFavorites(dto.listingId, delta as 1 | -1);
      } catch {
        // still log
      }
    }

    const ev = this.eventRepo.create({
      eventType: dto.eventType,
      userId: userId ?? null,
      listingId: dto.listingId ?? null,
      payload: dto.payload ?? null,
    });
    return this.eventRepo.save(ev);
  }
}
