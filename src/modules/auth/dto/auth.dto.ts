import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { LoginInput, SignupInput } from '../auth.service';

export class SignupDto implements SignupInput {
  @IsString()
  @IsNotEmpty({ message: 'Họ tên không được để trống' })
  public fullName!: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? String(value).trim().toLowerCase() : value,
  )
  @IsEmail(
    {
      allow_ip_domain: false,
      domain_specific_validation: true,
      require_tld: true,
      allow_utf8_local_part: true,
    },
    { message: 'Email không hợp lệ' },
  )
  @IsNotEmpty({ message: 'Email không được để trống' })
  public email!: string;

  @IsString({ message: 'Mật khẩu phải là chuỗi' })
  @MinLength(6, { message: 'Mật khẩu phải tối thiểu 6 ký tự' })
  public password!: string;

  @IsString({ message: 'Số điện thoại phải là chuỗi' })
  public phone!: string;
}

export class LoginDto implements LoginInput {
  @Transform(({ value }) =>
    typeof value === 'string' ? String(value).trim().toLowerCase() : value,
  )
  @IsEmail(
    {
      allow_ip_domain: false,
      domain_specific_validation: true,
      require_tld: true,
      allow_utf8_local_part: true,
    },
    { message: 'Email không hợp lệ' },
  )
  @IsNotEmpty({ message: 'Email không được để trống' })
  public email!: string;

  @IsString({ message: 'Mật khẩu phải là chuỗi' })
  @MinLength(6, { message: 'Mật khẩu phải tối thiểu 6 ký tự' })
  public password!: string;
}


