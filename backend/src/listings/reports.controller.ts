import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Patch,
  Delete,
} from '@nestjs/common';
import { ReportsService } from './services/reports.service';
import { ReportReason } from './entities/report.entity';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { BannedUserGuard } from '../common/guards/banned-user.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Role } from '../common/enums/role.enum';
import { User } from '../users/entities/user.entity';
import { ListingStatus } from '../common/enums/listing-status.enum';

export class CreateReportDto {
  reason: ReportReason;
  description?: string;
}

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Post('listings/:listingId')
  @UseGuards(JwtAuthGuard, BannedUserGuard)
  async createReport(
    @Param('listingId') listingId: string,
    @CurrentUser() user: User,
    @Body() createReportDto: CreateReportDto,
  ) {
    return this.reportsService.createReport(
      listingId,
      user.id,
      createReportDto.reason,
      createReportDto.description,
    );
  }

  @Get('listings/:listingId')
  @UseGuards(JwtAuthGuard, BannedUserGuard, RolesGuard)
  @Roles(Role.ADMIN)
  async getReportsForListing(@Param('listingId') listingId: string) {
    return this.reportsService.getReportsForListing(listingId);
  }

  @Get()
  @UseGuards(JwtAuthGuard, BannedUserGuard, RolesGuard)
  @Roles(Role.ADMIN)
  async getAllReports() {
    return this.reportsService.getAllReports();
  }

  @Patch('listings/:listingId/approve')
  @UseGuards(JwtAuthGuard, BannedUserGuard, RolesGuard)
  @Roles(Role.ADMIN)
  async approveListing(@Param('listingId') listingId: string) {
    return this.reportsService.updateListingStatus(listingId, ListingStatus.APPROVED);
  }

  @Patch('listings/:listingId/reject')
  @UseGuards(JwtAuthGuard, BannedUserGuard, RolesGuard)
  @Roles(Role.ADMIN)
  async rejectListing(
    @Param('listingId') listingId: string,
    @Body() body: { reason?: string }
  ) {
    return this.reportsService.updateListingStatus(listingId, ListingStatus.REJECTED, body.reason);
  }

  @Patch('listings/:listingId/hide')
  @UseGuards(JwtAuthGuard, BannedUserGuard, RolesGuard)
  @Roles(Role.ADMIN)
  async hideListing(@Param('listingId') listingId: string) {
    return this.reportsService.updateListingStatus(listingId, ListingStatus.HIDDEN);
  }
}
