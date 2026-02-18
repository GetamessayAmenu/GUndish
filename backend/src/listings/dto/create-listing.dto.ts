import {
  IsArray,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ListingType } from '../../common/enums/listing-type.enum';
import { RentPeriod } from '../../common/enums/rent-period.enum';

export class ImageUrlDto {
  @IsUrl()
  url: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  sortOrder?: number;
}

export class CreateListingDto {
  @IsString()
  @MaxLength(200)
  title: string;

  @IsString()
  @MaxLength(5000)
  description: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  size?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  color?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  brand?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  condition?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  location?: string;

  @IsOptional()
  @IsEnum(ListingType)
  listingType?: ListingType = ListingType.SALE;

  @IsOptional()
  @IsEnum(RentPeriod)
  rentPeriod?: RentPeriod;

  @IsOptional()
  @IsNumber()
  @Min(0)
  deposit?: number;

  /** Image URLs (from Cloudinary or other CDN). Max 10. */
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ImageUrlDto)
  images?: ImageUrlDto[];
}
