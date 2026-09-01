import { Injectable, NotFoundException } from '@nestjs/common';
import { existsSync, unlinkSync } from 'fs';
import { join } from 'path';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityLogService } from '../admin/activity-log.service';
import { CreateGalleryDto, UpdateGalleryDto } from './gallery.dto';

@Injectable()
export class GalleryService {
  constructor(private prisma: PrismaService, private log: ActivityLogService) {}

  async findAllPublic() {
    return this.prisma.galleryItem.findMany({ where: { isActive: true }, orderBy: { sortOrder: 'asc' } });
  }

  async findAllAdmin() {
    return this.prisma.galleryItem.findMany({ orderBy: { sortOrder: 'asc' } });
  }

  async create(dto: CreateGalleryDto, actor: string) {
    const g = await this.prisma.galleryItem.create({ data: dto });
    await this.log.record(actor, 'CREATE', 'Gallery', g.id, { title: g.title });
    return g;
  }

  async update(id: string, dto: UpdateGalleryDto, actor: string) {
    const existing = await this.prisma.galleryItem.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Gallery item not found');
    const g = await this.prisma.galleryItem.update({ where: { id }, data: dto });
    await this.log.record(actor, 'UPDATE', 'Gallery', id, { changes: dto });
    return g;
  }

  async remove(id: string, actor: string) {
    const existing = await this.prisma.galleryItem.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Gallery item not found');
    await this.prisma.galleryItem.delete({ where: { id } });
    this.deleteStoredFile(existing.imageUrl);
    await this.log.record(actor, 'DELETE', 'Gallery', id);
    return { message: 'Gallery item deleted' };
  }

  /** Delete the stored upload file when safe — never delete shared/seed images. */
  private deleteStoredFile(imageUrl: string | null) {
    if (!imageUrl || !imageUrl.startsWith('/uploads/gallery/')) return; // seed/static images untouched
    const filename = imageUrl.split('/').pop();
    if (!filename) return;
    const filePath = join(process.cwd(), 'uploads', 'gallery', filename);
    if (existsSync(filePath)) {
      try {
        unlinkSync(filePath);
      } catch {
        // storage cleanup failure must never break the delete
      }
    }
  }
}
