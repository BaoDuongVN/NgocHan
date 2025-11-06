import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from '../../db/entities/user.entity';
import { UserRole } from '../../db/enums/user-role.enum';

export interface CreateUserInput {
  fullName: string;
  email: string;
  passwordHash: string;
  phone: string;
  role: UserRole;
}

@Injectable()
export class UserService {
  constructor(@InjectModel(User) private readonly userModel: typeof User) {}

  public async createUser(input: CreateUserInput): Promise<User> {
    const values = {
      fullName: input.fullName,
      email: input.email,
      password: input.passwordHash,
      phone: input.phone,
      role: input.role,
    };
    return this.userModel.create(values as unknown as any);
  }

  public async updateRole(userId: string, role: UserRole): Promise<User> {
    const user: User | null = await this.userModel.findByPk(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    user.role = role;
    await user.save();
    return user;
  }

  public async getMe(userId: string): Promise<User> {
    const user: User | null = await this.userModel.findByPk(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
}
