import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityLogService } from '../admin/activity-log.service';
import { CreateBlogDto, UpdateBlogDto } from './blogs.dto';

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

@Injectable()
export class BlogsService {
  constructor(private prisma: PrismaService, private log: ActivityLogService) {}

  async findAllPublic(page = 1, limit = 9) {
    const where = { published: true };
    const [items, total] = await Promise.all([
      this.prisma.blogPost.findMany({
        where,
        orderBy: { publishedAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.blogPost.count({ where }),
    ]);
    return { items: items.map((p) => ({ ...p, tags: JSON.parse(p.tags || '[]') })), total, page, limit, pages: Math.ceil(total / limit) };
  }

  async findBySlugPublic(slug: string) {
    const p = await this.prisma.blogPost.findFirst({ where: { slug, published: true } });
    if (!p) throw new NotFoundException('Blog post not found');
    return { ...p, tags: JSON.parse(p.tags || '[]') };
  }

  async findAllAdmin(page = 1, limit = 20, q?: string) {
    const where = q ? { title: { contains: q } } : {};
    const [items, total] = await Promise.all([
      this.prisma.blogPost.findMany({
        where,
        orderBy: { updatedAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.blogPost.count({ where }),
    ]);
    return { items: items.map((p) => ({ ...p, tags: JSON.parse(p.tags || '[]') })), total, page, limit, pages: Math.ceil(total / limit) };
  }

  async create(dto: CreateBlogDto, actor: string) {
    const p = await this.prisma.blogPost.create({
      data: {
        ...dto,
        slug: dto.slug || slugify(dto.title),
        author: dto.author || 'Dr. Meet Naik',
        tags: dto.tags || '[]',
        publishedAt: dto.published ? new Date() : null,
      },
    });
    await this.log.record(actor, 'CREATE', 'Blog', p.id, { title: p.title });
    return { ...p, tags: JSON.parse(p.tags || '[]') };
  }

  async update(id: string, dto: UpdateBlogDto, actor: string) {
    const existing = await this.prisma.blogPost.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Blog post not found');
    const p = await this.prisma.blogPost.update({
      where: { id },
      data: { ...dto, publishedAt: dto.published === true && !existing.publishedAt ? new Date() : existing.publishedAt },
    });
    await this.log.record(actor, 'UPDATE', 'Blog', id, { changes: dto });
    return { ...p, tags: JSON.parse(p.tags || '[]') };
  }

  async remove(id: string, actor: string) {
    const existing = await this.prisma.blogPost.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Blog post not found');
    await this.prisma.blogPost.delete({ where: { id } });
    await this.log.record(actor, 'DELETE', 'Blog', id, { title: existing.title });
    return { message: 'Blog deleted' };
  }
}
