import { Vendor } from './vendor.entity';
import { VendorUser } from './vendor-user.entity';
import { Repository } from 'typeorm';
export declare class VendorService {
    private readonly vendorUserRepo;
    private readonly externalApi;
    constructor(vendorUserRepo: Repository<VendorUser>);
    findAll(): Promise<Vendor[]>;
    findOne(id: string): Promise<Vendor | undefined>;
    inviteVendor(email: string): Promise<VendorUser>;
    createPassword(email: string, password: string): Promise<VendorUser>;
    authenticate(email: string, password: string): Promise<VendorUser | undefined>;
}
