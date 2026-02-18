import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_GUARD } from '@nestjs/core';

import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { AppController } from './app.controller';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ListingsModule } from './listings/listings.module';
import { AdminModule } from './admin/admin.module';
import { EventsModule } from './events/events.module';

import { User } from './users/entities/user.entity';
import { Listing } from './listings/entities/listing.entity';
import { Image } from './listings/entities/image.entity';
import { UserEvent } from './events/entities/user-event.entity';

@Module({
  controllers: [AppController],
  providers: [
    { provide: APP_GUARD, useClass: JwtAuthGuard },
  ],
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: ['.env', '.env.local'] }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'gundish',
      entities: [User, Listing, Image, UserEvent],
      synchronize: process.env.NODE_ENV !== 'production', // disable in prod; use migrations
      logging: process.env.DB_LOGGING === 'true',
    }),
    AuthModule,
    UsersModule,
    ListingsModule,
    AdminModule,
    EventsModule,
  ],
})
export class AppModule {}
