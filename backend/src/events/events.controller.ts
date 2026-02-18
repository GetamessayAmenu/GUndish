import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User } from '../users/entities/user.entity';
import { Public } from '../common/decorators/public.decorator';
import { OptionalJwtGuard } from '../common/guards/optional-jwt.guard';

/**
 * POST /events — Log user actions for AI-ready analytics.
 * Public: works with or without JWT. userId set when valid Bearer is sent (OptionalJwtGuard).
 */
@Controller('events')
@UseGuards(OptionalJwtGuard)
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Public()
  @Post()
  create(@Body() dto: CreateEventDto, @CurrentUser() user?: User) {
    return this.eventsService.create(dto, user?.id ?? null);
  }
}
