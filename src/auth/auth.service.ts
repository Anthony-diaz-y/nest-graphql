import { JwtService } from '@nestjs/jwt';
import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { SignupInput, LoginInput } from './dto/inputs';
import { AuthResponse } from './types/auth-response.types';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';
import { UserResponse } from './types/userResponse.args';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  private getJwtToken(userId: string) {
    return this.jwtService.sign({ id: userId });
  }

  async signup(signininput: SignupInput): Promise<AuthResponse> {
    const user = await this.usersService.create(signininput);

    //Jwt -- generrar el token
    const token = this.getJwtToken(user.id);

    return {
      token,
      user,
    };
  }

  async login(LoginInput: LoginInput): Promise<AuthResponse> {
    const { email, password } = LoginInput;
    const user = await this.usersService.findOneByEmail(email);

    //brcypt -- verificar password
    if (!bcrypt.compareSync(password, user.password))
      throw new BadRequestException('Email/Password do not match');

    //Jwt -- generrar el token
    const token = this.getJwtToken(user.id);

    return {
      token,
      user,
    };
  }

  async validateUser(id: string): Promise<UserResponse> {
    const user = await this.usersService.findOneById(id);
    if (!user.isActive) {
      throw new UnauthorizedException('User is inactive, talk with an admin');
    }

    const { password, ...rest } = user;

    return rest;
  }

  revalidateToken(user: User): AuthResponse {
    const token = this.getJwtToken(user.id);

    return {
      token,
      user,
    };
  }
}
