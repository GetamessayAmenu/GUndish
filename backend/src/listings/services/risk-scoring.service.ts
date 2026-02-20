import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThanOrEqual, LessThan } from 'typeorm';
import { Listing } from '../entities/listing.entity';
import { User } from '../../users/entities/user.entity';
import { ListingStatus } from '../../common/enums/listing-status.enum';
import { Role } from '../../common/enums/role.enum';
import { Between } from 'typeorm';

@Injectable()
export class RiskScoringService {
  constructor(
    @InjectRepository(Listing)
    private readonly listingRepo: Repository<Listing>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async calculateRiskScore(listing: Listing, user: User): Promise<number> {
    let riskScore = 0;

    // 1. New user penalty (account age < 7 days)
    const userAge = this.getUserAgeInDays(user);
    if (userAge < 7) {
      riskScore += 25;
    } else if (userAge < 30) {
      riskScore += 10;
    }

    // 2. Too many listings in short time
    const recentListings = await this.getRecentListingsCount(user.id);
    if (recentListings > 10) {
      riskScore += 20;
    } else if (recentListings > 5) {
      riskScore += 10;
    }

    // 3. Price anomaly detection
    const priceRisk = await this.calculatePriceRisk(listing.price);
    riskScore += priceRisk;

    // 4. Suspicious words in description
    const suspiciousWords = [
      'telegram', 'whatsapp only', 'deposit first', 'investment', 
      'quick money', 'urgent', 'act now', 'limited time',
      'western union', 'money transfer', 'crypto payment'
    ];
    const description = listing.description.toLowerCase();
    const foundSuspiciousWords = suspiciousWords.filter(word => description.includes(word));
    riskScore += foundSuspiciousWords.length * 15;

    // 5. Duplicate detection
    const duplicateRisk = await this.checkDuplicates(listing.title, listing.description, user.id);
    riskScore += duplicateRisk;

    // 6. Decrease risk for trusted users
    const approvedListings = await this.getApproveListingsCount(user.id);
    if (approvedListings > 20) {
      riskScore -= 15;
    } else if (approvedListings > 10) {
      riskScore -= 10;
    } else if (approvedListings > 5) {
      riskScore -= 5;
    }

    // 7. Verification bonus
    if (user.email && user.phone) {
      riskScore -= 5;
    }
    if (user.role === Role.ADMIN) {
      riskScore -= 10;
    }

    return Math.max(0, Math.min(100, riskScore));
  }

  private getUserAgeInDays(user: User): number {
    const now = new Date();
    const created = new Date(user.createdAt);
    const diffTime = Math.abs(now.getTime() - created.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  private async getRecentListingsCount(userId: string): Promise<number> {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    return this.listingRepo.count({
      where: {
        sellerId: userId,
        createdAt: MoreThanOrEqual(sevenDaysAgo)
      }
    });
  }

  private async getApproveListingsCount(userId: string): Promise<number> {
    return this.listingRepo.count({
      where: {
        sellerId: userId,
        status: ListingStatus.APPROVED
      }
    });
  }

  private async calculatePriceRisk(price: string): Promise<number> {
    const priceNum = parseFloat(price);
    let risk = 0;

    // Very low prices are suspicious
    if (priceNum < 10) {
      risk += 20;
    } else if (priceNum < 50) {
      risk += 10;
    }

    return risk;
  }

  private async checkDuplicates(title: string, description: string, userId: string): Promise<number> {
    const similarListings = await this.listingRepo.count({
      where: [
        { sellerId: userId, title },
        { sellerId: userId, description }
      ]
    });

    if (similarListings > 3) {
      return 20;
    } else if (similarListings > 1) {
      return 10;
    }

    return 0;
  }

  determineStatus(riskScore: number): ListingStatus {
    if (riskScore <= 30) {
      return ListingStatus.APPROVED;
    } else if (riskScore <= 60) {
      return ListingStatus.LOW_VISIBILITY;
    } else {
      return ListingStatus.PENDING_REVIEW;
    }
  }
}
