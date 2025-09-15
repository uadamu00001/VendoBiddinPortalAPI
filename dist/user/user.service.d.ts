import { User } from './user.entity';
export declare class UserService {
    private users;
    findByEmail(email: string): Promise<User | undefined>;
    create(user: User): Promise<User>;
    update(email: string, update: Partial<User>): Promise<User | undefined>;
}
