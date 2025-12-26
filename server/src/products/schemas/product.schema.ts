import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProductDocument = Product & Document;

export enum ProductCategory {
    FRUIT = 'Fruit',
    VEGETABLE = 'Vegetable',
}

@Schema({ timestamps: true })
export class Product {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true, enum: ProductCategory })
    category: ProductCategory;

    @Prop({ required: true })
    price: number; // Selling price per unit/kg

    @Prop({ required: true })
    costPrice: number; // Purchase price

    @Prop({ required: true, default: 0 })
    stock: number;

    @Prop({ required: true })
    unit: string; // kg, piece, dozen

    @Prop()
    supplier?: string;

    @Prop()
    expiryDate?: Date;

    @Prop({ default: 10 })
    minStockAlert: number;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
