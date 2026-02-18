import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { EventType } from '../../common/enums/event-type.enum';
import { User } from '../../users/entities/user.entity';
import { Listing } from '../../listings/entities/listing.entity';

/**
 * user_events: for AI-ready analytics (view_listing, search, favorite).
 * Extensible: add payload (JSON) later for search query, filters, etc.
 */
@Entity('user_events')
export class UserEvent {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  eventType: EventType;

  @Column('uuid', { nullable: true })
  userId: string | null;

  @ManyToOne(() => User, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'userId' })
  user: User | null;

  @Column('uuid', { nullable: true })
  listingId: string | null;

  @ManyToOne(() => Listing, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'listingId' })
  listing: Listing | null;

  /** Optional JSON: e.g. { q: "red dress" } for search, { source: "home" } for view. */
  @Column('jsonb', { nullable: true })
  payload: Record<string, unknown> | null;

  @CreateDateColumn()
  createdAt: Date;
}
