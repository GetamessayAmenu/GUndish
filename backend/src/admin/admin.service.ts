import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Listing } from '../listings/entities/listing.entity';
import { ListingStatus } from '../common/enums/listing-status.enum';
import { ListingsService } from '../listings/listings.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Listing)
    private readonly listingRepo: Repository<Listing>,
    private readonly listingsService: ListingsService,
    private readonly usersService: UsersService,
  ) {}

  async getPendingListings(limit = 50, offset = 0) {
    const [items, total] = await this.listingRepo.findAndCount({
      where: { status: ListingStatus.PENDING_REVIEW },
      relations: ['seller', 'images'],
      order: { createdAt: 'ASC' },
      take: limit,
      skip: offset,
    });
    return { items, total };
  }

  async setListingStatus(
    listingId: string,
    status: ListingStatus.APPROVED | ListingStatus.REJECTED,
  ) {
    const listing = await this.listingsService.findOne(listingId);
    if (listing.status !== ListingStatus.PENDING_REVIEW) {
      throw new BadRequestException('Only pending listings can be approved or rejected');
    }
    listing.status = status;
    await this.listingRepo.save(listing);
    return listing;
  }

  async banUser(userId: string, isBanned: boolean) {
    return this.usersService.setBanned(userId, isBanned);
  }
}
