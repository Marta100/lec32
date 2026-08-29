import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class Product {
  @Prop({ type: String, required: true })
  name!: string;

  @Prop({ type: String, required: true })
  description!: string;

  @Prop({ type: Number, required: true })
  price!: number;

  @Prop({ type: String, required: true })
  category!: string;

  @Prop({ type: Number, default: 0 })
  stock!: number;

  @Prop({ type: Number, default: 0 })
  rating!: number;

  @Prop({ type: [String], default: [] })
  images!: string[];
}

export const productSchema = SchemaFactory.createForClass(Product);
