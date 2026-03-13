import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthentificationService } from '../authentification.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { type Request } from 'express';


function cookieExtractor (req: Request) {
  const jwtToken = req.cookies['jwt'] 
  if(!jwtToken){
    throw new UnauthorizedException("Token not provided.");
  }
  return jwtToken
}

@Injectable()
export class JWTStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthentificationService, private configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        cookieExtractor
      ]),
      secretOrKey: configService.get("JWT_SECRET_KEY"),
      secretOrKeyProvider: ()=>{return null}
    });
  }

  async validate(token: string): Promise<any> {
    const authentifiedUser = await this.authService.whoami({jwtToken: token});
    if (!authentifiedUser) {
      throw new UnauthorizedException();
    }
    return authentifiedUser;
  }
}