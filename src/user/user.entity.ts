import { Injectable } from '@nestjs/common';

export enum UserRole {
  PROCUREMENT_OFFICER = 'procurement_officer',
  PROCUREMENT_MANAGER = 'procurement_manager',
  VENDOR = 'vendor',
}

export interface User {
  id: string;
  email: string;
  password?: string; // hashed, for vendors only
  name: string;
  department?: string;
  role: UserRole;
  status?: 'active' | 'suspended';
  vendorCompanyId?: string; // for vendors
  failedLoginAttempts?: number;
  lockUntil?: Date;
}

