import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Vendor {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty()
  @Column({ unique: true })
  companyName: string;

  @ApiProperty()
  @Column()
  rcBnNumber: string;

  @ApiProperty()
  @Column()
  contactPersonName: string;

  @ApiProperty()
  @Column()
  category: string;

  @ApiProperty()
  @Column()
  phoneNumber: string;

  @ApiProperty()
  @Column()
  emailAddress: string;

  @ApiProperty({ enum: ['active', 'suspended'] })
  @Column({ default: 'active' })
  status: 'active' | 'suspended';
}
