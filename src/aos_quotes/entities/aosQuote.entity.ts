import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger/dist';
@Schema()
export class AosQuote extends Document {

    @ApiProperty({ 
        example: 'AOS_Quotes',
        description: 'Nombre del módulo',
        required:true
     })
    @Prop({ index: true })
    module:  string;

    @ApiProperty({ 
        example: '6da8eab2-7d37-7a25-4d42-5d23cfd43c6a',
        description: 'Id del usuario del sistema CRM 4',
        required:true
     })
    @Prop({ unique: true, index: true })
    iduser:  string;

    @ApiProperty({ 
        example: '03',
        description: 'Código de la división',
        required:true
     })
    @Prop({ index: true })
    iddivision_c:  string;

    @ApiProperty({ 
        example: '03 Automotriz',
        description: 'Nombre de la división'
     })
    @Prop({ index: true })
    division:      string;

    @ApiProperty({ 
        example: '03_01',
        description: 'Área de mercado',
        required:true
     })
    @Prop({ index: true })
    amercado_c:    string;

    @ApiProperty({ 
        example: '01 Unidades Nuevas',
        description: 'Nombre del área de mercado'
     })
    @Prop({ index: true })
    amercado:      string;
    
    @ApiProperty({
      example: {
          access_crm3:false
      },
      description: 'Permisos para las acciones del modulo',
      required:false
  })
  
  @Prop({ type: Object })
  options: Record<string, any>;
    @ApiProperty({
        example: {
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
        description: 'Permisos de acceso a la vista de detalle',
        required:false
    })
    @Prop({ type: Object })
    view_detail: Record<string, any>;
    
    
    @ApiProperty({ 
        example: {
            delete: false,
            update: false,
            create: true,
            read: true
        },
        description: 'Permisos de acceso a la vista de creación',
        required:false
    })
    @Prop({ type: Object })
    view_edit: Record<string, any>;

    @ApiProperty({
        example: {
            delete: false,
            update: false,
            create: true,
            read: true
        },
        description: 'Permisos de acceso al listado de cotizaciones',
        required:true
    })
    @Prop({ type: Object })
    view_list: Record<string, any>;

    @ApiProperty({
        example: {
            delete: false,
            update: false,
            create: true,
            read: true
        },
        description: 'Permisos acceso a la pestaña de contratos',
        required:true
    })
    @Prop({ type: Object })
    tab_aos_contracts: Record<string, any>;
    
    @ApiProperty({
        example: {
            delete: false,
            update: false,
            create: true,
            read: true
        },
        description: 'Permisos acceso a la pestaña de facturas',
        required:true
    })
    @Prop({ type: Object })
    tab_aos_invoices: Record<string, any>;
    
    @ApiProperty({
        example: {
            delete: false,
            update: false,
            create: true,
            read: true
        },
        description: 'Permisos acceso a la pestaña de proyectos',
        required:true
    })
    @Prop({ type: Object })
    tab_project: Record<string, any>;
    
    @ApiProperty({
        example: {
            delete: false,
            update: false,
            create: true,
            read: true
        },
        description: 'Permisos acceso a la pestaña de Ordenes de compras',
        required:true
    })
    @Prop({ type: Object })
    tab_hani_ordencompra: Record<string, any>;

    @ApiProperty({
        example: {
            delete: false,
            update: false,
            create: true,
            read: true
        },
        description: 'Permisos acceso a la pestaña de documentos',
        required:true
    })
    @Prop({ type: Object })
    tab_documents: Record<string, any>;


}

export const RolesSchema = SchemaFactory.createForClass(AosQuote)
