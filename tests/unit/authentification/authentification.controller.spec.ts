import { Test, TestingModule } from '@nestjs/testing';
import { AuthentificationController } from 'src/authentification/authentification.controller';
import { ConfigServiceMock } from '../utils/config.service.mock';
import { AuthentificationService } from '@src/authentification/authentification.service';
import { mockDeep } from 'jest-mock-extended';
import { JwtService } from '@nestjs/jwt';

describe('AuthentificationController', () => {
  let controller: AuthentificationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigServiceMock],
      controllers: [AuthentificationController],
      providers: [
        {
          provide: AuthentificationService, 
          useValue: mockDeep()
        },
        {
          provide: JwtService, 
          useValue: mockDeep()
        }
      ]
    }).compile();

    controller = module.get<AuthentificationController>(AuthentificationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
