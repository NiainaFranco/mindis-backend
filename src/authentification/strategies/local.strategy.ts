import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthentificationService } from '../authentification.service';
import { ConfigModule } from '@nestjs/config';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthentificationService, private configModule: ConfigModule) {
    super();
  }

  async validate(email: string, password: string): Promise<any> {
    const user = await this.authService.verifyUser({
        email: email,
        password: password
    });
    if (!user) {
      throw new UnauthorizedException();
    }
    return user;
  }
}