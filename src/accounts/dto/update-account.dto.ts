import { PartialType } from '@nestjs/mapped-types';
import { CreateAccountDto } from './create-account.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength, IsNotEmpty, IsOptional } from 'class-validator';

export class UpdateAccountDto extends PartialType(CreateAccountDto) {
    @ApiProperty({
        default: 'Accounts',
        description: 'Nombre del modulo CRM'
    })
    @IsString()
    @MinLength(1)
    module: string;
    
    @ApiProperty({
        default: 'e53d41d6-3f4f-2cfc-198a-5f6ba92d4457',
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
                { label: "Documentos",module: "Documents",enabled: true },
                { label: "Contactos",module:"Contacts",enabled: true },
                { label: "Oportunidades",module:"Opportunities",enabled: true },
                { label: "Cotizaciones",module:"AOS_Quotes",enabled: true },
                { label: "Campañas",module:"Campaigns",enabled: true },
                { label: "Reservas",module:"HANQ_Reservas",enabled: true },
                { label: "Entregas",module:"HANE_Entregas",enabled: true },
                { label: "Quejas",module:"HANT_Quejas",enabled: true }
            ],
            panel_subtab:[
                { label: "Comentarios",enabled: true },
                { label: "Miembro de",enabled: true },
                { label: "Historial",enabled: true },
                { label: "Actividades",enabled: true }
            ],
            panel_assigned_users: { enabled:true, search: 1},
            activities:{
                delete: false,
                update: false,
                create: true,
                read: true,
            }
        },
        description: 'Vista detaller del modulo'
    })
    @IsOptional()
    view_detail: object;

    @IsOptional()
    view_edit: object;

    @ApiProperty({
        default: {
            delete: true,
            update: true,
            create: true,
            read: true
        },
        description: 'Vista listado del modulo'
    })
    view_list: object;
}
