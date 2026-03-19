import { Test, TestingModule } from '@nestjs/testing';
import { AuthentificationController } from 'src/authentification/authentification.controller';
import { ConfigServiceMock } from '../utils/config.service.mock';
import { AuthentificationService } from '@src/authentification/authentification.service';
import { mockDeep } from 'jest-mock-extended';
import { JwtService } from '@nestjs/jwt';
import { createMock } from "@golevelup/ts-jest"
import { ExecutionContext } from '@nestjs/common';
import { Request, Response } from 'express';
import { Role } from 'generated/prisma/enums';
import { ConfigService } from '@nestjs/config';
import { CreateUserDTO } from '@src/authentification/dto/create-user.dto';

describe('AuthentificationController', () => {
  let controller: AuthentificationController;
  let jwtService: JwtService;
    const executionContext = createMock<ExecutionContext>()
    let config : ConfigService;
    let service: AuthentificationService; 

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
    jwtService = module.get<JwtService>(JwtService);
    config = module.get<ConfigService>(ConfigService)
    service = module.get<AuthentificationService>(AuthentificationService)
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
  it('should register the user and return the created record', async ()=>{
    const mockUser : CreateUserDTO = {
      email: "test@gmail.com",
      password: "hello",
      role: Role.ADMIN
    }
    service.register = jest.fn().mockReturnValue(mockUser)
   const actual = await controller.register(mockUser) 
   expect(service.register).toHaveBeenCalledWith(mockUser)
   expect(actual).toEqual({message: "user created"})
  })

  it('should return the user attached to the request object', async ()=>{
    const request = executionContext.switchToHttp().getRequest() as Request;
    const mockUser = {
      email: "test@gmail.com",
      id: "something",
      role: Role.ADMIN
    }
    request.user = mockUser
    const actual = controller.whoami(request)
    expect(actual).toEqual(mockUser)
  })
  it('should take the user attached to the request object and return a message.', async ()=>{
    const request = executionContext.switchToHttp().getRequest() as Request;
    const response = executionContext.switchToHttp().getResponse() as Response
    const mockUser = {
      email: "test@gmail.com",
      id: "something",
      role: Role.ADMIN
    }
    request.user = mockUser
    jwtService.sign = jest.fn().mockReturnValue("createdjwt")
    await controller.login(request, response)
    expect(jwtService.sign).toHaveBeenCalledWith(mockUser, {secret:config.get("JWT_SECRET_KEY")})
    expect(response.cookie).toHaveBeenCalledWith('jwt', "createdjwt", {
      httpOnly: true
    })
  })
});
