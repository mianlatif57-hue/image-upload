import 'multer'; // This forces TypeScript to register the global Express namespace

import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Image, ImageDocument } from './image.schema';
import { Express } from 'express';

@Injectable()
export class ImagesService {
  // Inject the Mongoose model so we can talk to MongoDB
  constructor(@InjectModel(Image.name) private imageModel: Model<ImageDocument>) {}

  // Save an uploaded image to MongoDB
  async saveImage(file: Express.Multer.File): Promise<ImageDocument> {
    // file.buffer contains the raw bytes of the uploaded image
    // We convert those bytes to a Base64 string
    const base64Data = file.buffer.toString('base64');

    // Create a new MongoDB document
    const image = new this.imageModel({
      filename: file.originalname,       // e.g. "cat.png"
      mimetype: file.mimetype,           // e.g. "image/png"
      data: base64Data,                  // the Base64 string
    });

    // .save() writes it to MongoDB and returns the saved document
    return image.save();
  }

  // Get all images from MongoDB
  async getAllImages(): Promise<ImageDocument[]> {
    // .find() with no filter returns everything
    // .sort({ createdAt: -1 }) = newest first
    return this.imageModel.find().sort({ createdAt: -1 });
  }
}