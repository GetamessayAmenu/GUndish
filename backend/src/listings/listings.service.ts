import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Listing } from './entities/listing.entity';
import { Image } from './entities/image.entity';
import { ListingStatus } from '../common/enums/listing-status.enum';
import { ListingType } from '../common/enums/listing-type.enum';
import { Role } from '../common/enums/role.enum';
import { CreateListingDto } from './dto/create-listing.dto';
import { UpdateListingDto } from './dto/update-listing.dto';
import { ListingQueryDto } from './dto/listing-query.dto';
import { CreateListingFormDataDto } from './dto/create-listing-form-data.dto';
import { User } from '../users/entities/user.entity';
import { RiskScoringService } from './services/risk-scoring.service';

@Injectable()
export class ListingsService {
  constructor(
    @InjectRepository(Listing)
    private readonly listingRepo: Repository<Listing>,
    @InjectRepository(Image)
    private readonly imageRepo: Repository<Image>,
    private readonly riskScoringService: RiskScoringService,
  ) {}

  async create(dto: CreateListingDto | CreateListingFormDataDto, seller: User): Promise<Listing> {
    if (seller.role !== Role.USER) {
      throw new ForbiddenException('Only authenticated users can create listings');
    }
    const listing = new Listing();
    listing.title = dto.title;
    listing.description = dto.description;
    
    // Handle price conversion for both DTO types
    if (dto instanceof CreateListingFormDataDto) {
      listing.price = String(dto.price);
    } else {
      listing.price = String(dto.price);
    }
    
    listing.size = dto.size ?? null;
    listing.color = dto.color ?? null;
    listing.brand = dto.brand ?? null;
    listing.condition = dto.condition ?? null;
    listing.location = dto.location ?? null;
    listing.listingType = dto.listingType ?? ListingType.SALE;
    listing.rentPeriod = dto.rentPeriod ?? null as any;
    listing.deposit = dto.deposit ? String(dto.deposit) : null as any;
    listing.sellerId = seller.id;
    const saved = await this.listingRepo.save(listing);
    
    // Calculate risk score and set status
    const riskScore = await this.riskScoringService.calculateRiskScore(saved, seller);
    const status = this.riskScoringService.determineStatus(riskScore);
    
    // Update listing with determined status
    saved.status = status;
    await this.listingRepo.save(saved);
    
    if (dto.images?.length) {
      const toInsert = dto.images.slice(0, 10).map((img, i) =>
        this.imageRepo.create({
          url: img.url,
          sortOrder: img.sortOrder ?? i,
          listingId: saved.id as string,
        }),
      );
      await this.imageRepo.save(toInsert);
    }
    return this.findOne(saved.id as string, ['seller', 'images']);
  }

  async findOne(id: string, relations: string[] = ['seller', 'images']): Promise<Listing> {
    const listing = await this.listingRepo.findOne({
      where: { id },
      relations,
      order: { images: { sortOrder: 'ASC' } },
    });
    if (!listing) throw new NotFoundException('Listing not found');
    return listing;
  }

  /** For public route: return only if approved or low visibility. */
  async findOnePublic(id: string): Promise<Listing> {
    const listing = await this.findOne(id);
    if (listing.status !== ListingStatus.APPROVED && listing.status !== ListingStatus.LOW_VISIBILITY) {
      throw new NotFoundException('Listing not found');
    }
    return listing;
  }

  async findPublic(query: ListingQueryDto): Promise<{ items: Listing[]; total: number }> {
    const qb = this.listingRepo
      .createQueryBuilder('l')
      .leftJoinAndSelect('l.images', 'img')
      .leftJoinAndSelect('l.seller', 's')
      .where('l.status IN (:...statuses)', { statuses: [ListingStatus.APPROVED, ListingStatus.LOW_VISIBILITY] })
      .orderBy('l.createdAt', 'DESC');

    if (query.search) {
      qb.andWhere(
        '(LOWER(l.title) LIKE LOWER(:search) OR LOWER(l.description) LIKE LOWER(:search) OR LOWER(l.brand) LIKE LOWER(:search))',
        { search: `%${query.search}%` },
      );
    }
    if (query.brand) qb.andWhere('LOWER(l.brand) = LOWER(:brand)', { brand: query.brand });
    if (query.size) qb.andWhere('LOWER(l.size) = LOWER(:size)', { size: query.size });
    if (query.color) qb.andWhere('LOWER(l.color) = LOWER(:color)', { color: query.color });
    if (query.condition) qb.andWhere('LOWER(l.condition) = LOWER(:condition)', { condition: query.condition });
    if (query.location) qb.andWhere('LOWER(l.location) LIKE LOWER(:location)', { location: `%${query.location}%` });
    if (query.minPrice != null) qb.andWhere('l.price >= :minPrice', { minPrice: String(query.minPrice) });
    if (query.maxPrice != null) qb.andWhere('l.price <= :maxPrice', { maxPrice: String(query.maxPrice) });
    if (query.listingType) qb.andWhere('l.listingType = :listingType', { listingType: query.listingType });

    const total = await qb.getCount();
    const items = await qb
      .skip(query.offset ?? 0)
      .take(query.limit ?? 20)
      .getMany();
    return { items, total };
  }

  async findBySeller(sellerId: string, user: User): Promise<Listing[]> {
    if (user.id !== sellerId && user.role !== Role.ADMIN) {
      throw new ForbiddenException('Not allowed to view this seller listings');
    }
    return this.listingRepo.find({
      where: { sellerId },
      relations: ['images'],
      order: { createdAt: 'DESC', images: { sortOrder: 'ASC' } },
    });
  }

  async update(id: string, dto: UpdateListingDto, user: User): Promise<Listing> {
    const listing = await this.findOne(id);
    if (listing.sellerId !== user.id && user.role !== Role.ADMIN) {
      throw new ForbiddenException('Not allowed to update this listing');
    }
    if (listing.status !== ListingStatus.PENDING_REVIEW && listing.status !== ListingStatus.APPROVED) {
      throw new BadRequestException('Cannot edit rejected listing');
    }
    if (dto.title !== undefined) listing.title = dto.title;
    if (dto.description !== undefined) listing.description = dto.description;
    if (dto.price !== undefined) listing.price = String(dto.price);
    if (dto.size !== undefined) listing.size = dto.size;
    if (dto.color !== undefined) listing.color = dto.color;
    if (dto.brand !== undefined) listing.brand = dto.brand;
    if (dto.condition !== undefined) listing.condition = dto.condition;
    if (dto.location !== undefined) listing.location = dto.location;
    if (dto.images !== undefined) {
      await this.imageRepo.delete({ listingId: id });
      if (dto.images.length) {
        const toInsert = dto.images.slice(0, 10).map((img, i) =>
          this.imageRepo.create({
            url: img.url,
            sortOrder: img.sortOrder ?? i,
            listingId: id,
          }),
        );
        await this.imageRepo.save(toInsert);
      }
    }
    await this.listingRepo.save(listing);
    return this.findOne(id);
  }

  async incrementViews(id: string): Promise<void> {
    await this.listingRepo.increment({ id }, 'viewsCount', 1);
  }

  async incrementFavorites(id: string, delta: 1 | -1): Promise<void> {
    await this.listingRepo.increment({ id }, 'favoritesCount', delta);
  }
}
