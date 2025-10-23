import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsersService }  from './users.service';
import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags }       from '@nestjs/swagger';
import { User } from './entities/user.entity';
import { CreateUserDto, UpdateUserDto} from './dto'

@ApiTags('Usuarios')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Creación de Rol usuarios asignados CRM' })
  @ApiResponse({status:201, description:'El Role ha sido creado', type: User})
  @ApiResponse({status:400, description:'Bad request'})
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':iduser')
  @ApiOperation({ summary: 'Obtiene el ROL de usuarios asignados por el ID del usuario' })
  @ApiParam({
    name: 'iduser',
    type: 'string',
    required: true,
    description: 'ID del usuario para obtener su rol de userassigner',
    example: '6da8eab2-7d37-7a25-4d42-5d23cfd43c6a',
  })
  findOne(@Param('iduser') iduser: string) {
    return this.usersService.findOne(iduser);
  }

  @Patch(':idUser')
  @ApiOperation({ summary: 'Actualiza el rol del usuario por el ID del usuario' })
  @ApiParam({
    name: 'idUser',
    type: 'string',
    required: true,
    description: 'ID del usuario',
    example: '6da8eab2-7d37-7a25-4d42-5d23cfd43c6a',
  })
  @ApiBody({ 
    description: 'Datos a actualizar del rol de usuarios asignados',
    type: UpdateUserDto,
  })
  update(@Param('idUser') idUser: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(idUser, updateUserDto);
  }

  @Delete(':idUser')
  @ApiOperation({ summary: 'Elimina un rol de usuarios asignados por el ID del usuario' })
  @ApiParam({
    name: 'idUser',
    type: 'string',
    required: true,
    description: 'ID del usuario',
    example: '6da8eab2-7d37-7a25-4d42-5d23cfd43c6a',
  })
  remove(@Param('idUser') idUser: string) {
    return this.usersService.remove(idUser);
  }
}
