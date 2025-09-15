

import { Controller, Post, Body, UnauthorizedException, Get, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
	constructor(private readonly authService: AuthService) {}
	@Get('me')
	@UseGuards(JwtAuthGuard)
	getProfile(@Req() req) {
		return req.user;
	}

		@Post('login/vendor')
		async vendorLogin(@Body() body: { email: string; password: string }) {
			const { user, access_token } = await this.authService.validateVendor(body.email, body.password);
			return { user, access_token };
		}

		@Post('login/staff')
		async staffLogin(@Body() body: { email: string; password: string }) {
			const { user, access_token } = await this.authService.validateStaff(body.email, body.password);
			return { user, access_token };
		}
}
