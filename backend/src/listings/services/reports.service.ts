import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Report, ReportReason } from '../entities/report.entity';
import { Listing } from '../entities/listing.entity';
import { ListingStatus } from '../../common/enums/listing-status.enum';

@Injectable()
export class ReportsService {
  constructor(
    @InjectRepository(Report)
    private readonly reportRepo: Repository<Report>,
    @InjectRepository(Listing)
    private readonly listingRepo: Repository<Listing>,
  ) {}

  async createReport(listingId: string, reporterId: string, reason: ReportReason, description?: string): Promise<Report> {
    // Check if user already reported this listing
    const existingReport = await this.reportRepo.findOne({
      where: {
        listingId,
        reporterId,
        reason,
      }
    });

    if (existingReport) {
      throw new Error('You have already reported this listing for this reason');
    }

    const report = this.reportRepo.create({
      listingId,
      reporterId,
      reason,
      description,
    });

    const savedReport = await this.reportRepo.save(report);

    // Check if this listing has multiple reports and should be reviewed
    await this.checkListingForAutoReview(listingId);

    return savedReport;
  }

  private async checkListingForAutoReview(listingId: string): Promise<void> {
    const reportCount = await this.reportRepo.count({
      where: { listingId }
    });

    // If 3 or more reports, automatically set to pending review
    if (reportCount >= 3) {
      await this.listingRepo.update(listingId, {
        status: ListingStatus.PENDING_REVIEW
      });
    }
  }

  async getReportsForListing(listingId: string): Promise<Report[]> {
    return this.reportRepo.find({
      where: { listingId },
      relations: ['reporter'],
      order: { createdAt: 'DESC' }
    });
  }

  async getAllReports(): Promise<Report[]> {
    return this.reportRepo.find({
      relations: ['listing', 'reporter'],
      order: { createdAt: 'DESC' }
    });
  }

  async updateListingStatus(listingId: string, status: ListingStatus, reason?: string): Promise<void> {
    await this.listingRepo.update(listingId, { status });
    
    // If rejecting, you might want to log the reason
    if (status === ListingStatus.REJECTED && reason) {
      console.log(`Listing ${listingId} rejected: ${reason}`);
    }
  }
}
