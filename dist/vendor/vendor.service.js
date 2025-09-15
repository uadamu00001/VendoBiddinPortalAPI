"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = __importDefault(require("axios"));
const vendor_user_entity_1 = require("./vendor-user.entity");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
let VendorService = class VendorService {
    vendorUserRepo;
    externalApi = 'https://vendoronboardingapi-test.azurewebsites.net/vendors';
    constructor(vendorUserRepo) {
        this.vendorUserRepo = vendorUserRepo;
    }
    async findAll() {
        const res = await axios_1.default.get(this.externalApi);
        return res.data;
    }
    async findOne(id) {
        const vendors = await this.findAll();
        return vendors.find((v) => v.id === id);
    }
    async inviteVendor(email) {
        let user = await this.vendorUserRepo.findOne({ where: { email } });
        if (!user) {
            user = this.vendorUserRepo.create({ email, invited: true });
        }
        else {
            user.invited = true;
        }
        return this.vendorUserRepo.save(user);
    }
    async createPassword(email, password) {
        let user = await this.vendorUserRepo.findOne({ where: { email } });
        if (!user || !user.invited)
            throw new Error('Vendor not invited');
        user.password = password;
        user.passwordCreated = true;
        return this.vendorUserRepo.save(user);
    }
    async authenticate(email, password) {
        const user = await this.vendorUserRepo.findOne({ where: { email, password } });
        return user || undefined;
    }
};
exports.VendorService = VendorService;
exports.VendorService = VendorService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(vendor_user_entity_1.VendorUser)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], VendorService);
//# sourceMappingURL=vendor.service.js.map