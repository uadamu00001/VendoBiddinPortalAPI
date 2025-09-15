import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { VendorService } from './vendor.service';
import { Vendor } from './vendor.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('Vendor')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('vendor')
export class VendorController {
	constructor(private readonly vendorService: VendorService) {}


	@Get()
	async findAll(): Promise<Vendor[]> {
		return this.vendorService.findAll();
	}

	@Get(':id')
	async findOne(@Param('id') id: string): Promise<Vendor | undefined> {
		return this.vendorService.findOne(id);
	}

}
