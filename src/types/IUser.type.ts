export type UserRole = 'admin' | 'user'

export interface IUser {
    id: string
    name: string
    email: string
    telephone: string
    role: UserRole
    business_id: string | null
    partner_id: string | null
}

export interface ICreateUser {
    name: string
    email: string
    telephone: string
    role: UserRole
    business_id: string | null
    partner_id: string | null
    password: string;
}

export interface IUpdateUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    telephone: string;
    business_id: string | null;
    partner_id: string | null;
    password?: string;
}