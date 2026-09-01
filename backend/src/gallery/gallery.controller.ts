import { BadRequestException, Body, Controller, Delete, Get, Param, ParseFilePipeBuilder, Patch, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { mkdirSync } from 'fs';
import { randomUUID } from 'crypto';
import { GalleryService } from './gallery.service';
import { CreateGalleryDto, UpdateGalleryDto } from './gallery.dto';
import { Public } from '../common/decorators/public.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';

/** Allowed image types (frontend + backend validation must match). */
const ALLOWED_MIMES = ['image/jpeg', 'image/png', 'image/webp'];
const ALLOWED_EXT = ['.jpg', '.jpeg', '.png', '.webp'];
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 MB

@ApiTags('Gallery')
@Controller('gallery')
export class GalleryController {
  constructor(private service: GalleryService) {}

  @Public()
  @Get()
  @ApiOperation({ summary: 'Gallery items (public)' })
  findAllPublic() {
    return this.service.findAllPublic();
  }

  @Get('admin/all')
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR', 'VIEWER')
  findAllAdmin() {
    return this.service.findAllAdmin();
  }

  @Post('upload')
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR')
  @ApiOperation({ summary: 'Upload a gallery image (admin) → returns persistent URL' })
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: (_req, _file, cb) => {
          const dir = join(process.cwd(), 'uploads', 'gallery');
          mkdirSync(dir, { recursive: true });
          cb(null, dir);
        },
        filename: (_req, file, cb) => {
          // Random filename — never trust the client-provided name
          const ext = extname(file.originalname).toLowerCase();
          cb(null, `${randomUUID()}${ext}`);
        },
      }),
      limits: { fileSize: MAX_IMAGE_SIZE },
    }),
  )
  upload(
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addMaxSizeValidator({ maxSize: MAX_IMAGE_SIZE })
        .build({ errorHttpStatusCode: 400 }),
    )
    file: Express.Multer.File,
  ) {
    // Manual, bullet-proof type check (regex validator was flaky at runtime)
    if (!file) {
      throw new BadRequestException('No file uploaded. Please choose an image file (JPG, JPEG, PNG or WEBP).');
    }
    if (!ALLOWED_MIMES.includes(file.mimetype)) {
      throw new BadRequestException(
        'Invalid file type. Only JPG, JPEG, PNG and WEBP images are allowed.',
      );
    }
    const url = `/uploads/gallery/${file.filename}`;
    return { url };
  }

  @Post()
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR')
  create(@Body() dto: CreateGalleryDto, @CurrentUser('email') actor: string) {
    return this.service.create(dto, actor);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @Roles('ADMIN', 'EDITOR')
  update(@Param('id') id: string, @Body() dto: UpdateGalleryDto, @CurrentUser('email') actor: string) {
    return this.service.update(id, dto, actor);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @Roles('ADMIN')
  remove(@Param('id') id: string, @CurrentUser('email') actor: string) {
    return this.service.remove(id, actor);
  }
}
