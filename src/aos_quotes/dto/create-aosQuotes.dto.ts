import { IsString, MinLength, IsOptional, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger/dist';
export class CreateAosQuoteDto {

    @ApiProperty({
        default: 'AOS_Quotes',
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
                { label: "Contrato",module: "AOS_Contracts",enabled: true },
                { label: "Factura",module:"AOS_Invoices",enabled: true },
                { label: "Proyecto",module:"Project",enabled: true },
                { label: "Orden Compra",module:"HANI_OrdenCompra",enabled: true },
                { label: "Documentos",module:"Documents",enabled: true }
            ],
            panel_subtab:[
                { label: "Productos",enabled: true },
                { label: "Comentarios",enabled: true },
                { label: "Historial",enabled: true }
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
        description: 'Vista de listado del modulo'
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

    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: true,
            read: true
        },
        description: 'Permisos de acceso a la pestaña de contratos'
    })
    @IsOptional()
    tab_aos_contracts: object;

    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: true,
            read: true
        },
        description: 'Permisos de acceso a la pestaña de facturas'
    })
    @IsOptional()
    tab_aos_invoices: object;

    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: true,
            read: true
        },
        description: 'Permisos acceso a la pestaña de projectos'
    })
    @IsOptional()
    tab_project: object;

    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: true,
            read: true
        },
        description: 'Permisos de acceso a la pestaña de oportunidades'
    })
    @IsOptional()
    tab_hani_ordencompra: object;

    @ApiProperty({
        type: Object,
        default: {
            delete: false,
            update: false,
            create: true,
            read: true
        },
        description: 'Permisos acceso a la pestaña de documentos'
    })
    @IsOptional()
    tab_documents: object;

}
