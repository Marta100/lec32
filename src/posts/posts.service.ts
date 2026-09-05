import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Post, PostDocument } from './schema/post.schema';
import { CreatePostDto } from './dto/create-post.dto';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class PostsService {
  constructor(
    @InjectModel(Post.name) private postsModel: Model<PostDocument>,
    private readonly usersService: UsersService,
  ) {}

  async create(userId: string, createPostDto: CreatePostDto) {
    const newPost = await this.postsModel.create({
      ...createPostDto,
      user: new Types.ObjectId(userId),
    });

    await this.usersService.addPost(userId, (newPost as any)._id);

    return newPost;
  }
}