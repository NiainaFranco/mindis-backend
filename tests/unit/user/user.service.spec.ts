import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from 'src/user/user.service';
import { ConfigServiceMock } from '../utils/config.service.mock';
import { PrismaService } from '@src/prisma/prisma.service';
import { mockDeep } from 'jest-mock-extended';

describe('UserService', () => {
  let service: UserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigServiceMock],
      providers: [UserService, {
        provide: PrismaService,
        useValue: mockDeep()
      }],
    }).compile();

    service = module.get<UserService>(UserService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
