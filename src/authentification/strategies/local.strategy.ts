import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthentificationService } from '../authentification.service';
import { ConfigModule } from '@nestjs/config';
import { AuthentifiedUserDto } from '../dto/authentified-user.dto';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthentificationService) {
    super({
        usernameField: 'email'
    });
  }

  async validate(email: string, password: string): Promise<AuthentifiedUserDto> {
    const user = await this.authService.verifyUser({
        email: email,
        password: password
    });
    if (!user) {
      throw new UnauthorizedException();
    }
    return {
      email: user.email,
      id: user.id,
      role: user.role
    };
  }
}