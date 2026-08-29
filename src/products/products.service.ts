import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './schema/product.schema';
import { PinoLogger } from 'nestjs-pino';
import { faker } from '@faker-js/faker';

@Injectable()
export class ProductsService implements OnModuleInit {
  constructor(
    @InjectModel(Product.name) private productModel: Model<Product>,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(ProductsService.name);
  }

  async onModuleInit() {
    try {
      const count = await this.productModel.countDocuments();
      this.logger.info(`Current product count: ${count}`);

      if (count === 0) {
        this.logger.info('Database is empty. Starting 10,000 product seed...');
        await this.seedProducts(10000);
      } else {
        this.logger.info(`Database already contains ${count} products. Seeding skipped.`);
      }
    } catch (error) {
      this.logger.error({ err: error }, 'Error during product seeding');
    }
  }

  async seedProducts(totalCount: number = 10000) {
    const batchSize = 1000;
    let totalInserted = 0;

    for (let i = 0; i < totalCount; i += batchSize) {
      const fakeProducts: any[] = [];
      const currentBatchSize = Math.min(batchSize, totalCount - i);

      for (let j = 0; j < currentBatchSize; j++) {
        fakeProducts.push({
          title: faker.commerce.productName(),
          description: faker.commerce.productDescription(),
          price: parseFloat(faker.commerce.price({ min: 10, max: 1000 })),
          category: faker.commerce.department(),
          stock: faker.number.int({ min: 0, max: 500 }),
        });
      }

      await this.productModel.insertMany(fakeProducts);
      totalInserted += fakeProducts.length;
      this.logger.info(`Seeded ${totalInserted}/${totalCount} products...`);
    }

    this.logger.info({ totalInserted }, 'Product seeding completed!');
  }

  async getCount() {
    const count = await this.productModel.countDocuments();
    return { totalProducts: count };
  }
}