import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Listing } from './entities/listing.entity';
import { Image } from './entities/image.entity';
import { Report } from './entities/report.entity';
import { ListingsService } from './listings.service';
import { ListingsController } from './listings.controller';
import { ReportsController } from './reports.controller';
import { RiskScoringService } from './services/risk-scoring.service';
import { ReportsService } from './services/reports.service';

@Module({
  imports: [TypeOrmModule.forFeature([Listing, Image, Report])],
  controllers: [ListingsController, ReportsController],
  providers: [ListingsService, RiskScoringService, ReportsService],
  exports: [ListingsService],
})
export class ListingsModule {}
