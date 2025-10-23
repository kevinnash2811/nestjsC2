import { BadRequestException, Injectable, InternalServerErrorException, HttpException, HttpStatus, NotFoundException } from '@nestjs/common';
import { CreateLeadDto, UpdateLeadDto } from './dto'
import { Lead } from './entities/lead.entity'
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class LeadsService {
  constructor(

    @InjectModel(Lead.name)
    private readonly LeadsModel:Model<Lead>
    
  ) {}

  async create(createLeadDto: CreateLeadDto) {
    try {
      const result = await this.LeadsModel.create(createLeadDto)
      return result;
    } catch (error) {
      this.handleExceptions( error );
    }
  }

  findAll() {
    return `This action returns all leads`;
  }

  async findOne(idUser: string) {
    let rol: Lead;
    if(idUser){
      rol = await this.LeadsModel.findOne({ iduser: idUser})
    }
    if(!rol) throw new HttpException(`User with id "${idUser}" not found`, HttpStatus.NO_CONTENT);//throw new NotFoundException(`User with id "${idUser}" not found`);   
    return rol;
  }

  async update(idUser: string, updateLeadDto: UpdateLeadDto) {
    const rol = await this.findOne(idUser);
    if(!rol) throw new NotFoundException(`User with id "${idUser}" not found`); 

    try {  
      if(updateLeadDto){
        await rol.updateOne( updateLeadDto );
        return { ...rol.toJSON(), ...updateLeadDto}
      }
    } catch (error) {
      console.log(error);
      this.handleExceptions( error );
    }
  }

  async remove(idUser: string) {
    const { deletedCount } = await this.LeadsModel.deleteOne({ iduser: idUser });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Rol with idUser "${ idUser }" not found`);

    return;
  }

  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`El rol existe en la BD ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`No puede crear el rol - Revisa los logs`);
  }
}
