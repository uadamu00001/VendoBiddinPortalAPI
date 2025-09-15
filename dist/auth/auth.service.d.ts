import { JwtService } from '@nestjs/jwt';
import { User } from '../user/user.entity';
import { UserService } from '../user/user.service';
export declare class AuthService {
    private readonly userService;
    private readonly jwtService;
    constructor(userService: UserService, jwtService: JwtService);
    validateVendor(email: string, password: string): Promise<{
        user: User;
        access_token: string;
    }>;
    validateStaff(email: string, password: string): Promise<{
        user: User;
        access_token: string;
    }>;
    signJwt(user: User): string;
}
