import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/sequelize';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { AuthService } from './auth.service';
import { User } from '../../db/entities/user.entity';
import { UserRole } from '../../db/enums/user-role.enum';

describe('AuthService', () => {
  let service: AuthService;
  let userModel: any;
  let jwtService: JwtService;

  beforeEach(async () => {
    const mockUserModel = {
      findOne: jest.fn(),
      create: jest.fn(),
    };

    const mockJwtService = {
      sign: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: getModelToken(User),
          useValue: mockUserModel,
        },
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    userModel = module.get(getModelToken(User));
    jwtService = module.get<JwtService>(JwtService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('signup', () => {
    it('should create a new user and return access token', async () => {
      const email = 'test@example.com';
      const password = 'password123';
      const fullName = 'Test User';
      const phone = '0900000000';

      userModel.findOne.mockResolvedValue(null);
      userModel.create.mockResolvedValue({
        userId: 'user-id',
        email,
        fullName,
        phone,
        role: UserRole.CUSTOMER,
      });
      jwtService.sign.mockReturnValue('mock-token');

      const result = await service.signup({ email, password, fullName, phone });

      expect(result.accessToken).toBe('mock-token');
      expect(userModel.findOne).toHaveBeenCalledWith({
        where: { email: email.toLowerCase().trim() },
      });
      expect(userModel.create).toHaveBeenCalled();
    });
  });

  describe('login', () => {
    it('should return access token for valid credentials', async () => {
      const email = 'test@example.com';
      const password = 'password123';
      const hashedPassword = await bcrypt.hash(password, 10);

      userModel.findOne.mockResolvedValue({
        userId: 'user-id',
        email,
        password: hashedPassword,
      });
      jwtService.sign.mockReturnValue('mock-token');

      const result = await service.login({ email, password });

      expect(result.accessToken).toBe('mock-token');
    });

    it('should throw error for invalid email', async () => {
      userModel.findOne.mockResolvedValue(null);

      await expect(
        service.login({ email: 'wrong@example.com', password: 'password123' }),
      ).rejects.toThrow('Email hoặc mật khẩu không đúng');
    });
  });
});

