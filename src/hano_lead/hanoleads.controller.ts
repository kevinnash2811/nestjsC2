import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { HanoLeadsService } from './hanoleads.service';
import { CreateHanoLeadDto, UpdateHanoLeadDto } from './dto'
import { HanoLead } from './entities/hanolead.entity'

@ApiTags('Leads')
@Controller('HanoLeads')
export class HanoLeadsController {
  constructor(private readonly hanoLeadsService: HanoLeadsService) {}

  @Post()
  @ApiOperation({ summary: 'Creación de Rol del usuario CRM' })
  @ApiResponse({status:201, description:'El Role ha sido creado', type: HanoLead})
  @ApiResponse({status:400, description:'Bad request'})
  create(@Body() createHanoLeadDto: CreateHanoLeadDto) {
    return this.hanoLeadsService.create(createHanoLeadDto);
  }

  @Get()
  findAll() {
    return this.hanoLeadsService.findAll();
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
    return this.hanoLeadsService.findOne(iduser);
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
    type: UpdateHanoLeadDto,
  })
  update(@Param('idUser') idUser: string, @Body() updateHanoLeadDto: UpdateHanoLeadDto) {
    return this.hanoLeadsService.update(idUser, updateHanoLeadDto);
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
    return this.hanoLeadsService.remove(idUser);
  }
  
}
