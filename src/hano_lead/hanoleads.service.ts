import { BadRequestException, Injectable, InternalServerErrorException, HttpException, HttpStatus, NotFoundException } from '@nestjs/common';
import { CreateHanoLeadDto, UpdateHanoLeadDto } from './dto'
import { HanoLead } from './entities/hanolead.entity'
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class HanoLeadsService {
  constructor(

    @InjectModel(HanoLead.name)
    private readonly HanoLeadsModel:Model<HanoLead>
    
  ) {}

  async create(createHanoLeadDto: CreateHanoLeadDto) {
    try {
      const result = await this.HanoLeadsModel.create(createHanoLeadDto)
      return result;
    } catch (error) {
      this.handleExceptions( error );
    }
  }

  findAll() {
    return `This action returns all leads`;
  }

  async findOne(idUser: string) {
    let rol: HanoLead;
    if(idUser){
      rol = await this.HanoLeadsModel.findOne({ iduser: idUser})
    }
    if(!rol) throw new HttpException(`User with id "${idUser}" not found`, HttpStatus.NO_CONTENT);//throw new NotFoundException(`User with id "${idUser}" not found`);   
    return rol;
  }

  async update(idUser: string, updateHanoLeadDto: UpdateHanoLeadDto) {
    const rol = await this.findOne(idUser);
    if(!rol) throw new NotFoundException(`User with id "${idUser}" not found`); 

    try {  
      if(updateHanoLeadDto){
        await rol.updateOne( updateHanoLeadDto );
        return { ...rol.toJSON(), ...updateHanoLeadDto}
      }
    } catch (error) {
      console.log(error);
      this.handleExceptions( error );
    }
  }

  async remove(idUser: string) {
    const { deletedCount } = await this.HanoLeadsModel.deleteOne({ iduser: idUser });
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
