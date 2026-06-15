import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ImagesModule } from './images/images.module';

@Module({
  imports: [
    // Connect to MongoDB — the database is named "imageapp"
    MongooseModule.forRoot('mongodb://localhost:27017/imageapp'),

    // Our images feature
    ImagesModule,
  ],
})
export class AppModule {}