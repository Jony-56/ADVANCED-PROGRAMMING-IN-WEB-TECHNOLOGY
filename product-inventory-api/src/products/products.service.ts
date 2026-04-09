import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Products } from './entities/products.entity';
import { Repository, ILike } from 'typeorm';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Products)
    private productsRepo: Repository<Products>,
  ) {}

  async create(dto) {
    const product = this.productsRepo.create(dto);
    await this.productsRepo.save(product);

    return { message: 'Product created', data: product };
  }

  async findAll() {
    const data = await this.productsRepo.find({
      order: { createdAt: 'DESC' },
    });

    return { message: 'All products', count: data.length, data };
  }

  async findOne(id: number) {
    const product = await this.productsRepo.findOne({ where: { id } });

    if (!product) throw new NotFoundException(`Product ${id} not found`);

    return { message: 'Product found', data: product };
  }

  async update(id: number, dto) {
    await this.findOne(id);

    await this.productsRepo.update(id, dto);
    const updated = await this.productsRepo.findOne({ where: { id } });

    return { message: 'Product updated', data: updated };
  }

  async replace(id: number, dto) {
    await this.findOne(id);

    const newProduct = { id, ...dto };
    await this.productsRepo.save(newProduct);

    return { message: 'Product replaced', data: newProduct };
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.productsRepo.delete(id);
    return { message: 'Product deleted', id };
  }

  async findByCategory(category: string) {
    const data = await this.productsRepo.find({
      where: { category },
    });

    return { message: 'Category products', count: data.length, data };
  }

  async search(keyword: string) {
    const data = await this.productsRepo.find({
      where: { name: ILike(`%${keyword}%`) },
    });

    return { message: 'Search results', count: data.length, data };
  }

  async toggleActive(id: number) {
    const product = await this.findOne(id);

    product.data.isActive = !product.data.isActive;
    await this.productsRepo.save(product.data);

    return { message: 'Toggled', data: product.data };
  }
}