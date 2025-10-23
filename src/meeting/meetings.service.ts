import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException, HttpStatus, HttpException  } from '@nestjs/common';
import { CreateMeetingDto, UpdateMeetingDto} from './dto' 
import { Meeting } from './entities/meeting.entity';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
@Injectable()
export class MeetingsService {

  constructor(

    @InjectModel(Meeting.name)
    private readonly MeetingsModel:Model<Meeting>
    
  ) {}

  async create(createMeetingDto: CreateMeetingDto) {
    try {
      const result = await this.MeetingsModel.create(createMeetingDto)
      return result;
    } catch (error) {
      this.handleExceptions( error );
    }
    
  }

  findAll() {
    return `This action returns all meetings`;
  }

  async findOne(idUser: string) {
    let rol: Meeting;
    if(idUser){
      rol = await this.MeetingsModel.findOne({ iduser: idUser})
    }
    if(!rol) throw new HttpException(`User with id "${idUser}" not found`, HttpStatus.NO_CONTENT);//throw new NotFoundException(`User with id "${idUser}" not found`);   
    return rol;
    
  }

  async update(idUser: string, updateMeetingDto: UpdateMeetingDto) {

    const rol = await this.findOne(idUser);
    if(!rol) throw new NotFoundException(`User with id "${idUser}" not found`); 

    try {  
      if(updateMeetingDto){
        await rol.updateOne( updateMeetingDto );
        return { ...rol.toJSON(), ...updateMeetingDto}
      }
    } catch (error) {
      console.log(error);
      this.handleExceptions( error );
    }
  }

  async remove(idUser: string) {
    const { deletedCount } = await this.MeetingsModel.deleteOne({ iduser: idUser });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Rol with idUser "${ idUser }" not found`);

    return;
    //return `This action removes a #${id} account`;
  }


  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`El rol existe en la BD ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`No puede crear el rol - Revisa los logs`);
  }
}
