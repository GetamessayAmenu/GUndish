import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { ListingStatus } from '../../common/enums/listing-status.enum';
import { ListingType } from '../../common/enums/listing-type.enum';
import { RentPeriod } from '../../common/enums/rent-period.enum';
import { User } from '../../users/entities/user.entity';
import { Image } from './image.entity';

@Entity('listings')
export class Listing {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column('decimal', { precision: 12, scale: 2 })
  price: string;

  @Column({ type: 'varchar', nullable: true })
  size: string | null;

  @Column({ type: 'varchar', nullable: true })
  color: string | null;

  @Column({ type: 'varchar', nullable: true })
  brand: string | null;

  @Column({ type: 'varchar', nullable: true })
  condition: string | null;

  @Column({ type: 'varchar', nullable: true })
  location: string | null;

  @Column({ type: 'varchar', default: ListingType.SALE })
  listingType: ListingType;

  @Column({ type: 'varchar', nullable: true })
  rentPeriod?: RentPeriod;

  @Column('decimal', { precision: 12, scale: 2, nullable: true })
  deposit?: string;

  @Column({ type: 'varchar', default: ListingStatus.APPROVED })
  status: ListingStatus;

  @Column({ type: 'int', default: 0 })
  viewsCount: number;

  @Column({ type: 'int', default: 0 })
  favoritesCount: number;

  @Column('uuid')
  sellerId: string;

  @ManyToOne(() => User, (u) => u.listings, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'sellerId' })
  seller: User;

  @OneToMany(() => Image, (img) => img.listing, { cascade: true })
  images: Image[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
