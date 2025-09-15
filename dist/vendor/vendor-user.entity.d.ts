export declare class VendorUser {
    id: string;
    email: string;
    password: string;
    invited: boolean;
    passwordCreated: boolean;
    status: 'active' | 'suspended';
}
