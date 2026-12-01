import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schema/user.schema';
import { isValidObjectId, Model } from 'mongoose';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async create(createUserDto: CreateUserDto) {
    console.log("here");
    const exsisitingUser = await this.userModel.findOne({ email: createUserDto.email });
    console.log(exsisitingUser);
    if (exsisitingUser) throw new BadRequestException("User already exists");

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const createUser = await this.userModel.create({
      ...createUserDto,
      password: hashedPassword,
    });

    return createUser;
  }

  findAll() {
    return this.userModel.find().populate('posts');
  }

  async findOne(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException("invalid mongo (id)");
    const findUser = await this.userModel.findById(id).populate('posts');
    if (!findUser) throw new NotFoundException("user not found");
    return findUser;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    if (!isValidObjectId(id)) throw new BadRequestException("invalid mongo (id)");

    if (updateUserDto.password) {
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    const updateUser = await this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true });
    if (!updateUser) throw new NotFoundException();

    return updateUser;
  }

  async findOneByEmail(email: string) {
    const user = await this.userModel.findOne({ email: email }).select("+password");
    return user;
  }

  async remove(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException("invalid mongo (id)");
    const deleteUser = await this.userModel.findByIdAndDelete(id);
    if (!deleteUser) throw new NotFoundException("user not found");
    return deleteUser;
  }

  
  async addPost(userId: string, postId: any) {
    return this.userModel.findByIdAndUpdate(userId, {
      $push: { posts: postId }
    });
  }
}