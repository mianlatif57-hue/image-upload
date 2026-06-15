import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

// This type combines our class with Mongoose's Document type
export type ImageDocument = Image & Document;

@Schema({ timestamps: true }) // auto-adds createdAt and updatedAt fields
export class Image {
  @Prop({ required: true })
  filename!: string; // original name of the file e.g. "cat.png"

  @Prop({ required: true })
  mimetype!: string; // file type e.g. "image/png" or "image/jpeg"

  @Prop({ required: true })
  data!: string; // the actual image stored as a Base64 string
}

export const ImageSchema = SchemaFactory.createForClass(Image);