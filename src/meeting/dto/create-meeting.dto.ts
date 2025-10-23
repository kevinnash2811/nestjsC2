import { IsString, MinLength, IsOptional, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger/dist';
export class CreateMeetingDto {

    @ApiProperty({
        default: 'Meetings',
        description: 'Nombre del modulo CRM'
    })
    @IsString()
    @MinLength(1)
    module: string;
    
    @ApiProperty({
        default: '6da8eab2-7d37-7a25-4d42-5d23cfd43c6a',
        description: 'Id del usuario CRM'
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(1)
    iduser: string;

    // isInt, isPositive, min 1
    @ApiProperty({
        default: '03',
        description: 'Código de la división'
    })
    @IsString()
    @MinLength(1)
    iddivision_c: string;

    // isInt, isPositive, min 1
    @ApiProperty({
        default: '03 Automotriz',
        description: 'Nombre de la división'
    })
    @IsString()
    @MinLength(1)
    division: string;

    // isString, Minlenth 1
    @ApiProperty({
        default: '03_01',
        description: 'codigo de área de mercado'
    })
    @IsString()
    @MinLength(1)
    amercado_c: string;

    @ApiProperty({
        default: '01 Unidades Nuevas',
        description: 'Nombre del área de mercado'
    })
    @IsString()
    @MinLength(1)
    amercado: string;

    @ApiProperty({
        default: {
            delete: false,
            update: false,
            create: true,
            read: true,
            subtab: [
            ],
            panel_subtab:[
                { label: "Comentarios",enabled: true },
            ],
            panel_assigned_users: { enabled:true, search: 1},
        },
        description: 'Vista detaller del modulo'
    })
    @IsOptional()
    view_detail: object;

    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: true,
            read: true
        },
        description: 'Vista de edición del modulo'
    })
    @IsOptional()
    view_edit: object;

    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: true,
            read: true
        },
        description: 'Vista de listado del modulo'
    })
    @IsOptional()
    view_list: object;

   

}
