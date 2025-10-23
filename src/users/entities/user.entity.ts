
import { Prop, Schema, SchemaFactory  } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Document } from 'mongoose';

@Schema()
export class User extends Document {

    @ApiProperty({ 
        example: '6da8eab2-7d37-7a25-4d42-5d23cfd43c6a',
        description: 'Id del usuario del sistema CRM 4',
        required:true
     })
    @Prop({ unique: true, index: true })
    iduser:  string;


    @ApiProperty({ 
        example: 'true',
        description: 'Activación true o false',
        required:true
    })
    @Prop({ index: true })
    enabled:  boolean;


    @ApiProperty({ 
        example: '2',
        description: 'Tipo de busqueda de la lista de usuarios (1: todos las divisiones y areas de mercado, 2:solo division, 3: solo area de mercado)',
        required:true
    })
    @Prop({ index: true })
    type_search:  number;

}

export const asignerUsersSchema = SchemaFactory.createForClass(User)
