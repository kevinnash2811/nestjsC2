import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNotEmpty, IsPositive, IsString, Min, MinLength } from "class-validator";

export class CreateUserDto {
    @ApiProperty({
        default: '6da8eab2-7d37-7a25-4d42-5d23cfd43c6a',
        description: 'Id del usuario CRM'
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(1)
    iduser: string;


    @ApiProperty({
        default: true,
        description: 'Activación true o false'
    })
    @IsBoolean()
    @IsNotEmpty()
    enabled: boolean;

    @ApiProperty({
        default: 3,
        description: 'ipo de busqueda de la lista de usuarios (1: todos las divisiones y areas de mercado, 2:solo division, 3: solo area de mercado)'
    })
    @Min(0)
    @IsPositive()
    type_search: number;
}
