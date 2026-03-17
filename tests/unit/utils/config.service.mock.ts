import { Global, Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Global()
@Module({
    providers: [
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn((key: string)=>{
              switch(key){
                case "JWT_SECRET_KEY": return "jwt secret key";
                case "NODE_ENV": return "TEST";
                case "DATABASE_URL": return "prisma client is mocked anyway";
                case "BCRYPT_SALT": return 10;
              }
            })
          }
        },
    ],
    exports: [ConfigService]
})
export class ConfigServiceMock {

}