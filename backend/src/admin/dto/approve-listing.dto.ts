import { IsIn } from 'class-validator';
import { ListingStatus } from '../../common/enums/listing-status.enum';

export class ApproveListingDto {
  @IsIn([ListingStatus.APPROVED, ListingStatus.REJECTED])
  status: ListingStatus.APPROVED | ListingStatus.REJECTED;
}
