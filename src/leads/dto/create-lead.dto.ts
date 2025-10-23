import { IsString, MinLength, IsOptional, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger/dist';

export class CreateLeadDto {

    @ApiProperty({
        default: 'Leads',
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
        example: {
            access_crm3:false
        },
        description: 'Permisos para las acciones del modulo',
        required:false
    })
    @IsOptional()
    options: object;
    
    @ApiProperty({
        default: {
            delete: false,
            update: false,
            create: true,
            read: true,
            subtab: [
                { label: "Documentos",module: "Documents",enabled: true},
                { label: "Cotizaciones",module:"AOS_Quotes",enabled: true},
                { label: "Campañas",module:"Campaigns",enabled: true},
                { label: "Encuestas Realizadas",module:"bc_survey",enabled: true},
            ],
            panel_subtab:[
                { label: "Actividades",enabled: true },
                { label: "Comentarios",enabled: true },
                { label: "Historial",enabled: true },
            ],
            panel_assigned_users: { enabled:true, search: 1},
            activities:{
                delete: false,
                update: false,
                create: true,
                read: true,
            }
        },
        description: 'Vista detalle del modulo'
    })
    @IsOptional()
    view_detail: object;
    

    @IsOptional()
    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: false,
            read: false
        },
        description: 'Vista de edición del prospecto'
    })
    view_edit: object;
    

    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: false,
            read: false
        },
        description: 'Vista de listado del modulo'
    })
    @IsOptional()
    view_list: object;

    @IsOptional()
    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: true,
            create: true,
            read: true
        },
        description: 'Documentos adjuntos de prospectos'
    })
    tab_documents: object;

    @IsOptional()
    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: true,
            create: true,
            read: true
        },
        description: 'Cotizaciones de prospectos'
    })
    tab_aos_quotes: object;

    @IsOptional()
    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: true,
            create: true,
            read: true
        },
        description: 'Campañas de prospectos'
    })
    tab_campaigns: object;



}
