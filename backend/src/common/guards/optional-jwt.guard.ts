import {
  Injectable,
  CanActivate,
  ExecutionContext,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { UsersService } from '../../users/users.service';

/**
 * Optional JWT: if Authorization Bearer is present and valid, sets request.user.
 * Otherwise continues with user undefined. Use on @Public routes like POST /events.
 */
@Injectable()
export class OptionalJwtGuard implements CanActivate {
  constructor(
    private jwt: JwtService,
    private users: UsersService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request>();
    const auth = req.headers?.authorization;
    if (!auth || !auth.startsWith('Bearer ')) return true;

    const token = auth.slice(7);
    try {
      const payload = this.jwt.verify<{ sub: string }>(token);
      const user = await this.users.findByIdForAuth(payload.sub);
      if (user && !user.isBanned) (req as unknown as { user?: unknown }).user = user;
    } catch {
      // ignore invalid/expired token
    }
    return true;
  }
}
