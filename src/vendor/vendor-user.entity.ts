import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class VendorUser {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  password: string; // hashed

  @Column({ default: false })
  invited: boolean;

  @Column({ default: false })
  passwordCreated: boolean;

  @Column({ default: 'active' })
  status: 'active' | 'suspended';
}
