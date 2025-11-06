import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { UserRole } from '../../db/enums/user-role.enum';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { CreateUserDto, UpdateRoleDto } from './dto/user.dto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // Admin creates internal accounts
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN')
  @Post()
  public async create(@Body() dto: CreateUserDto): Promise<{ id: string }> {
    const passwordHash: string = dto.password; // Expect pre-hashed in service layer or hash here if needed
    const user = await this.userService.createUser({
      fullName: dto.fullName,
      email: dto.email,
      passwordHash,
      phone: dto.phone,
      role: dto.role,
    } as unknown as any);
    return { id: user.userId };
  }

  // Update role
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN')
  @Patch(':id/role')
  public async updateRole(
    @Param('id') id: string,
    @Body() dto: UpdateRoleDto,
  ): Promise<{ id: string; role: UserRole }> {
    const user = await this.userService.updateRole(id, dto.role);
    return { id: user.userId, role: user.role };
  }

  // Get current user
  @UseGuards(AuthGuard('jwt'))
  @Get('me')
  public async getMe(
    @Req() req: any,
  ): Promise<{ id: string; email: string; role: string }> {
    const user = await this.userService.getMe(req.user.sub);
    return { id: user.userId, email: user.email, role: user.role } as any;
  }
}
