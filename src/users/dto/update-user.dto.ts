import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';
import { IsBoolean, IsNotEmpty, IsPositive, IsString, Min, MinLength } from 'class-validator';

export class UpdateUserDto extends PartialType(CreateUserDto) {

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
