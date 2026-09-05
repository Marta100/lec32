import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument, Types } from "mongoose";

export type PostDocument = HydratedDocument<Post>;

@Schema({ timestamps: true })
export class Post {
  @Prop({ type: String })
  title!: string;

  @Prop({ type: String })
  content!: string;

  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: "User" })
  user!: Types.ObjectId;
}

export const postsSchema = SchemaFactory.createForClass(Post);