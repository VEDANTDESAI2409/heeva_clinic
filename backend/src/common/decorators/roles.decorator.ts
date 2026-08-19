import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';
/** Restricts a route to specific admin roles: ADMIN | EDITOR | VIEWER */
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);
