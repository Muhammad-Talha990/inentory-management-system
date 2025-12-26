import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateSaleDto } from './dto/create-sale.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Sale, SaleDocument } from './schemas/sale.schema';
import { Model } from 'mongoose';
import { ProductsService } from '../products/products.service';

@Injectable()
export class SalesService {
    constructor(
        @InjectModel(Sale.name) private saleModel: Model<SaleDocument>,
        private productsService: ProductsService,
    ) { }

    async create(createSaleDto: CreateSaleDto, userId: string): Promise<Sale> {
        const saleItems = [];
        let totalAmount = 0;

        // Validate stock and calculate total
        for (const itemDto of createSaleDto.items) {
            const product = await this.productsService.findOne(itemDto.productId);
            if (product.stock < itemDto.quantity) {
                throw new BadRequestException(
                    `Insufficient stock for product ${product.name}. Available: ${product.stock}`,
                );
            }

            // Deduct stock
            // Note: Ideally use transactions (requires replica set)
            await this.productsService.update(product._id.toString(), {
                stock: product.stock - itemDto.quantity,
            });

            saleItems.push({
                product: product._id,
                quantity: itemDto.quantity,
                price: product.price,
            });
            totalAmount += product.price * itemDto.quantity;
        }

        const createdSale = new this.saleModel({
            items: saleItems,
            totalAmount,
            soldBy: userId,
        });

        return createdSale.save();
    }

    async findAll(): Promise<Sale[]> {
        return this.saleModel.find().populate('items.product').populate('soldBy', 'name email').exec();
    }
}
