import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Property } from './property.entity';

@Entity()
export class PropertyFeatures {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  bedroom: number;

  @Column()
  bathrooms: number;

  @Column()
  parkSpots: number;

  @Column()
  area: number;

  @Column()
  hasBalcony: boolean;

  @Column()
  hasSwimingPool: boolean;

  @OneToOne(() => Property, (propert) => propert.propertyFeature)
  @JoinColumn()
  property: Property;
}
