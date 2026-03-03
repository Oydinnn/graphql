import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma.service';
import { UpdateUserInput, UserDto } from './dto/create.user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async getAllUsers() {
    const users = await this.prisma.user.findMany();
    return users;
  }

  async createUser(payload: UserDto) {
    await this.prisma.user.create({
      data: payload,
    });
    return {
      success: true,
      message: 'user created',
    };
  }


  async update(id: number, updateUserInput: UpdateUserInput) {
  return await this.prisma.user.update({
    where: { 
      id
    },
    data: updateUserInput,
  });
}

  

  async deleteUser(id: number) {
    await this.prisma.user.delete({
      where: {
        id,
      },
    });
    return {
      success: true,
      message: 'user deleted',
    };
  }
}
