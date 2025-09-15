import { Controller, Get, Put, Body, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { User } from './user.entity';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
	constructor(private readonly userService: UserService) {}

	@Get('profile')
	@UseGuards(JwtAuthGuard)
		async getProfile(@Req() req): Promise<User> {
			const user = await this.userService.findByEmail(req.user.email);
			if (!user) throw new Error('User not found');
			return user;
		}

}
