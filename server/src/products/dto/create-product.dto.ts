import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ProductCategory } from '../schemas/product.schema';
import { Type } from 'class-transformer';

export class CreateProductDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsEnum(ProductCategory)
    category: ProductCategory;

    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    price: number;

    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    costPrice: number;

    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    stock: number;

    @IsNotEmpty()
    @IsString()
    unit: string;

    @IsOptional()
    @IsString()
    supplier?: string;

    @IsOptional()
    @Type(() => Date)
    expiryDate?: Date;

    @IsOptional()
    @IsNumber()
    minStockAlert?: number;
}
