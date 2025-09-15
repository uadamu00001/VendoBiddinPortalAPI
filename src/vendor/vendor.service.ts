import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { Vendor } from './vendor.entity';
import { VendorUser } from './vendor-user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class VendorService {
	private readonly externalApi = 'https://vendoronboardingapi-test.azurewebsites.net/vendors';

	constructor(
		@InjectRepository(VendorUser)
		private readonly vendorUserRepo: Repository<VendorUser>,
	) {}

	async findAll(): Promise<Vendor[]> {
		const res = await axios.get(this.externalApi);
		return res.data;
	}

	async findOne(id: string): Promise<Vendor | undefined> {
		const vendors = await this.findAll();
		return vendors.find((v: Vendor) => v.id === id);
	}

	// Invitation: create or update VendorUser, set invited=true
	async inviteVendor(email: string): Promise<VendorUser> {
		let user = await this.vendorUserRepo.findOne({ where: { email } });
		if (!user) {
			user = this.vendorUserRepo.create({ email, invited: true });
		} else {
			user.invited = true;
		}
		return this.vendorUserRepo.save(user);
	}

	// Create password for invited vendor
	async createPassword(email: string, password: string): Promise<VendorUser> {
		let user = await this.vendorUserRepo.findOne({ where: { email } });
		if (!user || !user.invited) throw new Error('Vendor not invited');
		user.password = password;
		user.passwordCreated = true;
		return this.vendorUserRepo.save(user);
	}

    // Authenticate vendor
    async authenticate(email: string, password: string): Promise<VendorUser | undefined> {
        const user = await this.vendorUserRepo.findOne({ where: { email, password } });
        return user || undefined;
    }
}
