import { AuthService } from './auth.service';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    getProfile(req: any): any;
    vendorLogin(body: {
        email: string;
        password: string;
    }): Promise<{
        user: import("../user/user.entity").User;
        access_token: string;
    }>;
    staffLogin(body: {
        email: string;
        password: string;
    }): Promise<{
        user: import("../user/user.entity").User;
        access_token: string;
    }>;
}
