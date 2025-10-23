import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { HanqReservasService } from './hanqReservas.service';
import { CreateHanqReservasDto, UpdateHanqReservasDto } from './dto'
import { HanqReserva } from './entities/hanqReservas.entity'

@ApiTags('Reservas')
@Controller('Hanq_Reservas')
export class HanqReservasController {
  constructor(private readonly HanqReservasService: HanqReservasService) {}

  @Post()
  @ApiOperation({ summary: 'Creación de Rol del usuario CRM' })
  @ApiResponse({status:201, description:'El Role ha sido creado', type: HanqReserva})
  @ApiResponse({status:400, description:'Bad request'})
  create(@Body() createHanqReservasDto: CreateHanqReservasDto) {
    return this.HanqReservasService.create(createHanqReservasDto);
  }

  @Get()
  findAll() {
    return this.HanqReservasService.findAll();
  }

  @Get(':iduser')
  @ApiOperation({ summary: 'Obtener roles por el ID del usuario' })
  @ApiParam({
    name: 'iduser',
    type: 'string',
    required: true,
    description: 'ID del usuario para obtener sus roles',
    example: '6da8eab2-7d37-7a25-4d42-5d23cfd43c6a',
  })
  findOne(@Param('iduser') iduser: string) {
    return this.HanqReservasService.findOne(iduser);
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
    description: 'Datos del usuario a actualizar',
    type: UpdateHanqReservasDto,
  })
  update(@Param('idUser') idUser: string, @Body() updateHanqReservasDto: UpdateHanqReservasDto) {
    return this.HanqReservasService.update(idUser, updateHanqReservasDto);
  }

  @Delete(':idUser')
  @ApiOperation({ summary: 'Elimina un rol por el ID del usuario' })
  @ApiParam({
    name: 'idUser',
    type: 'string',
    required: true,
    description: 'ID del usuario',
    example: '6da8eab2-7d37-7a25-4d42-5d23cfd43c6a',
  })
  async remove(@Param('idUser') idUser: string) {
    return this.HanqReservasService.remove(idUser);
  }
  
}
