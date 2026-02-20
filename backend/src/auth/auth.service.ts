import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { User } from '../users/entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const asSeller = dto.asSeller === 'true' || dto.asSeller === '1';
    const role = asSeller ? Role.USER : Role.USER; // All users are now USER, role-based access handled elsewhere
    const user = await this.usersService.create(
      { email: dto.email, phone: dto.phone, password: dto.password, displayName: dto.displayName },
      role,
    );
    return this.issueToken(user);
  }

  async login(dto: LoginDto) {
    if (!dto.email && !dto.phone) {
      throw new BadRequestException('Email or phone is required');
    }
    let user: User | null = null;
    if (dto.email) user = await this.usersService.findByEmail(dto.email);
    else if (dto.phone) user = await this.usersService.findByPhone(dto.phone);

    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid credentials');
    }
    if (user.isBanned) throw new UnauthorizedException('Account suspended');
    return this.issueToken(user);
  }

  private issueToken(user: User) {
    const payload = { sub: user.id, email: user.email, phone: user.phone };
    const accessToken = this.jwtService.sign(payload);
    return { access_token: accessToken, user: { id: user.id, email: user.email, phone: user.phone, role: user.role } };
  }
}
