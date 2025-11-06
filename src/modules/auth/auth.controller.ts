import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService, AuthToken } from './auth.service';
import { SignupDto, LoginDto } from './dto/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  @HttpCode(HttpStatus.CREATED)
  public async signup(
    @Body() dto: SignupDto,
  ): Promise<{ status: number; message: string; data: AuthToken }> {
    const token: AuthToken = await this.authService.signup(dto);
    return {
      status: HttpStatus.CREATED,
      message: 'Đăng ký thành công',
      data: token,
    };
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  public async login(
    @Body() dto: LoginDto,
  ): Promise<{ status: number; message: string; data: AuthToken }> {
    const token: AuthToken = await this.authService.login(dto);
    return {
      status: HttpStatus.OK,
      message: 'Đăng nhập thành công',
      data: token,
    };
  }
}
