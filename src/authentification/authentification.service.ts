import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from "bcrypt";
import { AuthentifiedUserDto} from './dto/authentified-user.dto';
import { Role } from 'generated/prisma/enums';
import { BCRYPT_SALT } from 'src/utils/usefull-variables.util';
import { UserService } from 'src/user/user.service';


@Injectable()
export class AuthentificationService {
  constructor(
    private prisma: PrismaService,
    private userService: UserService
  ) {}

  async verifyUser(args: { email: string; password: string }) {
    const { email, password } = args;
    const user = await this.userService.getUserByEmail(email)
    if (!user) {
      return null;
    }
    console.log(user)
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    return isPasswordCorrect ? user : null;
  }
  async whoami(args: { decodedJwt: AuthentifiedUserDto }) {
    const { decodedJwt } = args;
    const foundUser = await this.prisma.client.user.count({
      where: {
        id: decodedJwt.id,
      },
    });
    return foundUser === 1 ? decodedJwt : null;
  }
  logout() {}
  async register(args: { email: string; password: string; role?: Role }) {
    return await this.userService.createUser(args)
  }
}
