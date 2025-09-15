import { Injectable } from '@nestjs/common';
import { User } from './user.entity';

@Injectable()
export class UserService {
	private users: User[] = [];

	async findByEmail(email: string): Promise<User | undefined> {
		return this.users.find((u) => u.email === email);
	}

	async create(user: User): Promise<User> {
		this.users.push(user);
		return user;
	}

	async update(email: string, update: Partial<User>): Promise<User | undefined> {
		const user = await this.findByEmail(email);
		if (!user) return undefined;
		Object.assign(user, update);
		return user;
	}
}
