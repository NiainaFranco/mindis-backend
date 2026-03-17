import  bcrypt from 'bcrypt';
import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from 'src/user/user.service';
import { BCRYPT_SALT } from 'src/utils/usefull-variables.util';
import { Role } from 'generated/prisma/enums';
import { AuthentificationService } from 'src/authentification/authentification.service';
import { PrismaService } from '@src/prisma/prisma.service';
import { mockDeep } from "jest-mock-extended"
import { ConfigServiceMock } from '../utils/config.service.mock';
import { AuthentifiedUserDto } from '@src/authentification/dto/authentified-user.dto';

describe('AuthentificationService', () => {
  let service: AuthentificationService;
  let prismaService: PrismaService;
  const mockArgs = {
    email: "test@gmail.com",
    password: "myPassWord"
  }
  const mockReturnValue = {
          id:"something", 
          email: "test@gmail.com",
          password: bcrypt.hashSync(mockArgs.password, BCRYPT_SALT),
          role: Role.ADMIN
  }
  const mockUserServiceValue = {
    getUserByEmail: jest.fn().mockResolvedValue(mockReturnValue),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigServiceMock],
      providers: [
        AuthentificationService,
        {
          provide: PrismaService,
          useValue: mockDeep<PrismaService>(),
        },
        {
          provide: UserService,
          useValue: mockUserServiceValue,
        },
      ],
    }).compile();
    service = module.get<AuthentificationService>(AuthentificationService);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', async () => {
    expect(service).toBeDefined();
  });

  it('should verify user by password and email', async ()=>{
    const actual = await service.verifyUser(mockArgs);
    expect(mockUserServiceValue.getUserByEmail).toHaveBeenCalledWith(mockArgs.email);
    expect(actual).toBe(mockReturnValue)
  })
  it('should return user based on provided userDTO', async ()=>{
    prismaService.user.count = jest.fn().mockResolvedValue(1);
    const user = {
        email: "test@gmail.com",
        role: Role.ADMIN,
        id: "something"
      }
    const acual = await service.whoami({
      decodedJwt: user
    });
    expect(prismaService.user.count).toHaveBeenCalledWith({
      where: {
        id: 'something',
      },
    });
    expect(acual).toBe(user);
  })
});
