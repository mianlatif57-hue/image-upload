import {
  Controller,
  Post,
  Get,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ImagesService } from './images.service';

@Controller('images') // all routes here start with /images
export class ImagesController {
  constructor(private imagesService: ImagesService) {}

  // POST /images/upload
  // FileInterceptor('image') tells Multer to look for a field named "image" in the form
  @Post('upload')
  @UseInterceptors(FileInterceptor('image', {
    limits: { fileSize: 5 * 1024 * 1024 }, // max 5MB
  }))
  async uploadImage(@UploadedFile() file: Express.Multer.File) {
    // file is the uploaded image — Multer puts it here automatically
    const saved = await this.imagesService.saveImage(file);

    // Return a clean response (not the full Base64 to keep it light)
    return {
      message: 'Image uploaded successfully',
      id: saved._id,
      filename: saved.filename,
    };
  }

    @Get()
  // GET /images
  async getAllImages() {
    const images = await this.imagesService.getAllImages();

    // Build a data URL so the browser can render the image directly
    // Format: "data:image/png;base64,<the base64 string>"
    return images.map((img) => ({
      id: img._id,
      filename: img.filename,
      createdAt: img['createdAt'],
      src: `data:${img.mimetype};base64,${img.data}`, // ← this is what <img src="..."> uses
    }));
  }
}