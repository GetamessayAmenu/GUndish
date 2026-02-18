import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEvent } from './entities/user-event.entity';
import { EventsService } from './events.service';
import { EventsController } from './events.controller';
import { ListingsModule } from '../listings/listings.module';
import { AuthModule } from '../auth/auth.module';
import { UsersModule } from '../users/users.module';
import { OptionalJwtGuard } from '../common/guards/optional-jwt.guard';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEvent]),
    ListingsModule,
    AuthModule,
    UsersModule,
  ],
  controllers: [EventsController],
  providers: [EventsService, OptionalJwtGuard],
  exports: [EventsService],
})
export class EventsModule {}
