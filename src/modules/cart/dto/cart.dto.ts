import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from "class-validator";

export class AddToCartDto {
  @ApiProperty({
    example: "64a1f2c8e3b7a900120d9999",
    description: "Product ObjectId",
  })
  @IsString()
  @IsNotEmpty()
  productId!: string;

  @ApiProperty({ example: 1, minimum: 1 })
  @IsInt()
  @Min(1)
  quantity!: number;

  @ApiPropertyOptional({
    example: "M",
    description:
      "Selected size variant. Lines are keyed by productId + size + color — " +
      "the same product in two sizes creates two separate cart lines.",
  })
  @IsOptional()
  @IsString()
  size?: string;

  @ApiPropertyOptional({ example: "Default" })
  @IsOptional()
  @IsString()
  color?: string;
}

export class UpdateLineDto {
  @ApiProperty({ example: "64a1f2c8e3b7a900120d9999" })
  @IsString()
  @IsNotEmpty()
  productId!: string;

  @ApiProperty({ example: 2, description: "Set to 0 to remove the line" })
  @IsInt()
  @Min(0)
  quantity!: number;

  @ApiPropertyOptional({ example: "M" })
  @IsOptional()
  @IsString()
  size?: string;

  @ApiPropertyOptional({ example: "Default" })
  @IsOptional()
  @IsString()
  color?: string;
}

export class RemoveLineDto {
  @ApiProperty({ example: "64a1f2c8e3b7a900120d9999" })
  @IsString()
  @IsNotEmpty()
  productId!: string;

  @ApiPropertyOptional({ example: "M" })
  @IsOptional()
  @IsString()
  size?: string;

  @ApiPropertyOptional({ example: "Default" })
  @IsOptional()
  @IsString()
  color?: string;
}

export class ApplyPromoDto {
  @ApiProperty({ example: "COOL20" })
  @IsString()
  @IsNotEmpty()
  code!: string;
}

export class MergeCartDto {
  @ApiProperty({
    example: "guest-uuid-1234",
    description: "X-Guest-Id header value from the guest session",
  })
  @IsString()
  @IsNotEmpty()
  guestId!: string;
}
