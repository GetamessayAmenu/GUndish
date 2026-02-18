import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';

/**
 * Rejects requests from banned users.
 * Apply after JwtAuthGuard so user is attached.
 */
@Injectable()
export class BannedUserGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const { user } = context.switchToHttp().getRequest();
    if (user?.isBanned) {
      throw new ForbiddenException('Your account has been suspended');
    }
    return true;
  }
}
