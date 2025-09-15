import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from '../user/user.entity';
import { UserService } from '../user/user.service';
import { UserRole } from '../user/user.entity';
import * as bcrypt from 'bcryptjs';
import axios from 'axios';


@Injectable()
export class AuthService {
	constructor(
		private readonly userService: UserService,
		private readonly jwtService: JwtService,
	) {}


		// Vendor login (local)
		async validateVendor(email: string, password: string): Promise<{ user: User; access_token: string }> {
			const user = await this.userService.findByEmail(email);
			if (!user || user.role !== UserRole.VENDOR) throw new UnauthorizedException('Invalid credentials');
			if (user.lockUntil && user.lockUntil > new Date()) throw new UnauthorizedException('Account locked. Try later.');
			const valid = await bcrypt.compare(password, user.password || '');
			if (!valid) {
				user.failedLoginAttempts = (user.failedLoginAttempts || 0) + 1;
				if (user.failedLoginAttempts >= 3) {
					user.lockUntil = new Date(Date.now() + 15 * 60 * 1000); // 15 min lock
				}
				throw new UnauthorizedException('Invalid credentials');
			}
			user.failedLoginAttempts = 0;
			user.lockUntil = undefined;
			const access_token = this.signJwt(user);
			return { user, access_token };
		}

			// Staff login (Active Directory via HTTP endpoint)
			async validateStaff(email: string, password: string): Promise<{ user: User; access_token: string }> {
				const endpoint = process.env.AD_ENDPOINT || 'https://mc.leadway.com/interBusinessConnection/interBusinessConnection.svc/general/ActiveDirectoryA';
				const base64Password = Buffer.from(password).toString('base64');
				try {
					const response = await axios.post(endpoint, {
						username: email,
						password: base64Password,
					});
					// You may need to adjust this based on the actual response structure
					if (!response.data || response.data.status !== 'success') {
						throw new UnauthorizedException('Invalid AD credentials');
					}
					let user = await this.userService.findByEmail(email);
					if (!user) {
						user = await this.userService.create({
							id: email,
							email,
							name: email.split('@')[0],
							role: UserRole.PROCUREMENT_OFFICER, // or MANAGER, based on AD group
						});
					}
					const access_token = this.signJwt(user);
					return { user, access_token };
				} catch (err) {
					throw new UnauthorizedException('Invalid AD credentials');
				}
			}

		signJwt(user: User): string {
			return this.jwtService.sign({
				sub: user.id,
				email: user.email,
				role: user.role,
				name: user.name,
			});
			}
}
