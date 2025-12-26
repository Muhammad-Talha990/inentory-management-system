import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { User } from '../../users/schemas/user.schema';
import { Product } from '../../products/schemas/product.schema';

export type SaleDocument = Sale & Document;

@Schema()
export class SaleItem {
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Product', required: true })
    product: Product;

    @Prop({ required: true })
    quantity: number;

    @Prop({ required: true })
    price: number; // Unit price at time of sale
}

@Schema({ timestamps: true })
export class Sale {
    @Prop({ type: [SaleItem], required: true })
    items: SaleItem[];

    @Prop({ required: true })
    totalAmount: number;

    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
    soldBy: User;
}

export const SaleSchema = SchemaFactory.createForClass(Sale);
