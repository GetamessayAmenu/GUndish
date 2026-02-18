import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ListingsService } from './listings.service';
import { CreateListingDto } from './dto/create-listing.dto';
import { UpdateListingDto } from './dto/update-listing.dto';
import { ListingQueryDto } from './dto/listing-query.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { BannedUserGuard } from '../common/guards/banned-user.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Role } from '../common/enums/role.enum';
import { User } from '../users/entities/user.entity';

@Controller('listings')
export class ListingsController {
  constructor(private readonly listingsService: ListingsService) {}

  /** Public: approved listings only, with filters. */
  @Public()
  @Get()
  findPublic(@Query() query: ListingQueryDto) {
    return this.listingsService.findPublic(query);
  }

  @Get('seller/:sellerId')
  @UseGuards(JwtAuthGuard, BannedUserGuard)
  findBySeller(@Param('sellerId') sellerId: string, @CurrentUser() user: User) {
    return this.listingsService.findBySeller(sellerId, user);
  }

  /** Public: single listing (approved only). Views increment via POST /events. */
  @Public()
  @Get(':id')
  findOnePublic(@Param('id') id: string) {
    return this.listingsService.findOnePublic(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, BannedUserGuard, RolesGuard)
  @Roles(Role.SELLER, Role.ADMIN)
  create(@Body() dto: CreateListingDto, @CurrentUser() user: User) {
    return this.listingsService.create(dto, user);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, BannedUserGuard)
  update(
    @Param('id') id: string,
    @Body() dto: UpdateListingDto,
    @CurrentUser() user: User,
  ) {
    return this.listingsService.update(id, dto, user);
  }
}
