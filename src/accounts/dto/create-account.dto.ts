import { IsString, MinLength, IsOptional, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger/dist';
export class CreateAccountDto {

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

    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: false,
            read: false
        },
        description: 'Permisos acceso a la pestaña de documentos'
    })
    @IsOptional()
    tab_documents: object;

    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: false,
            read: false
        },
        description: 'Permisos de acceso a la pestaña de contactos'
    })
    @IsOptional()
    tab_contacts: object;

    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: false,
            read: false
        },
        description: 'Permisos de acceso a la pestaña de oportunidades'
    })
    @IsOptional()
    tab_opportunities: object;

    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: false,
            read: false
        },
        description: 'Permisos de acceso a la pestaña de cotizaciones'
    })
    @IsOptional()
    tab_aos_quotes: object;

    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: false,
            read: false
        },
        description: 'Permisos de acceso a la pestaña de campañas'
    })
    @IsOptional()
    tab_campaigns: object;

    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: false,
            read: false
        },
        description: 'Permisos de acceso a la pestaña de reservas'
    })
    @IsOptional()
    tab_hanq_reservas: object;

    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: false,
            read: false
        },
        description: 'Permisos de acceso a la pestaña de entregas'
    })
    @IsOptional()
    tab_hane_entregas: object;

    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: false,
            read: false
        },
        description: 'Permisos de acceso a la pestaña de quejas'
    })
    @IsOptional()
    tab_hant_quejas: object;

    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: false,
            read: false
        },
        description: 'Permisos de acceso a la pestaña de leads'
    })
    @IsOptional()
    tab_hano_lead: object;

   

}
