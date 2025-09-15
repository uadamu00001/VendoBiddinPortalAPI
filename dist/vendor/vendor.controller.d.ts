import { VendorService } from './vendor.service';
import { Vendor } from './vendor.entity';
export declare class VendorController {
    private readonly vendorService;
    constructor(vendorService: VendorService);
    findAll(): Promise<Vendor[]>;
    findOne(id: string): Promise<Vendor | undefined>;
}
