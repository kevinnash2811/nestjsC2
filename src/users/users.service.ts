import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException, HttpStatus, HttpException  } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectModel }   from '@nestjs/mongoose';
import { Model }         from 'mongoose';
import { UpdateUserDto } from './dto/update-user.dto';
import { User }          from './entities/user.entity';

@Injectable()
export class UsersService {
  
  constructor(

    @InjectModel(User.name)
    private readonly UserModel:Model<User>
    
  ) {}

  async create(createUserDto: CreateUserDto) {
    try {
      const result = await this.UserModel.create(createUserDto)
      return result;
    } catch (error) {
      this.handleExceptions( error );
    }
  }

  findAll() {
    return `This action returns all users`;
  }

  async findOne(idUser: string) {
    let rol: User;
    if(idUser){
      rol = await this.UserModel.findOne({ iduser: idUser})
    }
    if(!rol) throw new HttpException(`User with id "${idUser}" not found`, HttpStatus.NO_CONTENT);//throw new NotFoundException(`User with id "${idUser}" not found`);   
    return rol;
  }

  async update(idUser: string, updateUserDto: UpdateUserDto) {
    const rol = await this.findOne(idUser);
    if(!rol) throw new NotFoundException(`User with id "${idUser}" not found`); 

    try {  
      if(updateUserDto){
        await rol.updateOne( updateUserDto );
        return { ...rol.toJSON(), ...updateUserDto}
      }
    } catch (error) {
      console.log(error);
      this.handleExceptions( error );
    }
  }

  async remove(idUser: string) {
    const { deletedCount } = await this.UserModel.deleteOne({ iduser: idUser });
    if ( deletedCount === 0 )
      throw new BadRequestException(`Rol with idUser "${ idUser }" not found`);

    return;
  }

  //**FUNCION DE ERRORES */
  private handleExceptions( error: any ) {
    if ( error.code === 11000 ) {
      throw new BadRequestException(`El rol existe en la BD ${ JSON.stringify( error.keyValue ) }`);
    }
    console.log(error);
    throw new InternalServerErrorException(`No puede crear el rol - Revisa los logs`);
  }
}
