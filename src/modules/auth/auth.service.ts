import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from '../../db/entities/user.entity';
import { UserRole } from '../../db/enums/user-role.enum';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

export interface SignupInput {
  fullName: string;
  email: string;
  password: string;
  phone: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthToken {
  accessToken: string;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User) private readonly userModel: typeof User,
    private readonly jwtService: JwtService,
  ) {}

  public async signup(input: SignupInput): Promise<AuthToken> {
    const normalizedEmail: string = input.email.trim().toLowerCase();
    const existed: User | null = await this.userModel.findOne({
      where: { email: normalizedEmail },
    });
    if (existed) {
      throw new BadRequestException('Email đã tồn tại');
    }
    const hashed: string = await bcrypt.hash(input.password, 10);
    const values = {
      fullName: input.fullName,
      email: normalizedEmail,
      password: hashed,
      phone: input.phone,
      role: UserRole.CUSTOMER,
    };
    const user: User = await this.userModel.create(values as unknown as any);
    const accessToken: string = await this.signToken(user);
    return { accessToken };
  }

  public async login(input: LoginInput): Promise<AuthToken> {
    const normalizedEmail: string = input.email.trim().toLowerCase();
    const user: User | null = await this.userModel.findOne({
      where: { email: normalizedEmail },
    });
    if (!user) {
      throw new UnauthorizedException('Đăng nhập thất bại');
    }
    const match: boolean = await bcrypt.compare(input.password, user.password);
    if (!match) {
      throw new UnauthorizedException('Đăng nhập thất bại');
    }
    const accessToken: string = await this.signToken(user);
    return { accessToken };
  }

  private async signToken(user: User): Promise<string> {
    return this.jwtService.signAsync({
      sub: user.userId,
      email: user.email,
      role: user.role,
    });
  }
}
