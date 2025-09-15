export declare enum UserRole {
    PROCUREMENT_OFFICER = "procurement_officer",
    PROCUREMENT_MANAGER = "procurement_manager",
    VENDOR = "vendor"
}
export interface User {
    id: string;
    email: string;
    password?: string;
    name: string;
    department?: string;
    role: UserRole;
    status?: 'active' | 'suspended';
    vendorCompanyId?: string;
    failedLoginAttempts?: number;
    lockUntil?: Date;
}
