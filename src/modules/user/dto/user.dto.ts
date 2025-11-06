import { IsEmail, IsEnum, IsNotEmpty, IsString, MinLength } from "class-validator";
import { UserRole } from "../../../db/enums/user-role.enum";

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  public fullName!: string;

  @IsEmail()
  public email!: string;

  @IsString()
  @MinLength(6)
  public password!: string;

  @IsString()
  public phone!: string;

  @IsEnum(UserRole)
  public role!: UserRole;
}

export class UpdateRoleDto {
  @IsEnum(UserRole)
  public role!: UserRole;
}


