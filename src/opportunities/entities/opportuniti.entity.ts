import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger/dist';
@Schema()
export class Opportunitie extends Document {

    @ApiProperty({ 
        example: 'Opportunities',
        description: 'Nombre del módulo',
        required:true
     })
    @Prop({ index: true })
    module:  string;

    @ApiProperty({ 
        example: 'e53d41d6-3f4f-2cfc-198a-5f6ba92d4457',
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
                { label: "Documentos",module: "Documents",enabled: true },
                { label: "Cotizaciones",module:"AOS_Quotes",enabled: true },
                { label: "Contactos",module:"Contacts",enabled: true },
                { label: "Reservas",module:"HANQ_Reservas",enabled: true },
                { label: "Entregas",module:"HANE_Entregas",enabled: true },
                { label: "Encuestas",module:"bc_survey",enabled: true },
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
        description: 'Permisos de acceso al listado de oportunidades',
        required:true
    })
    @Prop({ type: Object })
    view_list: Record<string, any>;

    @ApiProperty({
        example: {
            delete: false,
            update: true,
            create: true,
            read: true
        },
        description: 'Permisos acceso a la pestaña de documentos',
        required:true
    })
    @Prop({ type: Object })
    tab_documents: Record<string, any>;

    @ApiProperty({
        example: {
            delete: false,
            update: true,
            create: true,
            read: true
        },
        description: 'Permisos de acceso a la pestaña de cotizaciones',
        required:true
    })
    @Prop({ type: Object })
    tab_aos_quotes: Record<string, any>;
    
    @ApiProperty({
        example: {
            delete: false,
            update: true,
            create: true,
            read: true
        },
        description: 'Permisos de acceso a la pestaña de contactos',
        required:true
    })
    @Prop({ type: Object })
    tab_contacts: Record<string, any>;

    @ApiProperty({
        example: {
            delete: false,
            update: true,
            create: true,
            read: true
        },
        description: 'Permisos de acceso a la pestaña de reservas',
        required:true
    })
    @Prop({ type: Object })
    tab_hanq_reservas: Record<string, any>;

    @ApiProperty({
        example: {
            delete: false,
            update: true,
            create: true,
            read: true
        },
        description: 'Permisos de acceso a la pestaña de entregas',
        required:true
    })
    @Prop({ type: Object })
    tab_hane_entregas: Record<string, any>;

    @ApiProperty({
        example: {
            delete: false,
            update: true,
            create: true,
            read: true
        },
        description: 'Permisos de acceso a la pestaña de encuestas',
        required:true
    })
    @Prop({ type: Object })
    tab_bc_survey: Record<string, any>;

    

    
    

}

export const RolesSchema = SchemaFactory.createForClass(Opportunitie)
