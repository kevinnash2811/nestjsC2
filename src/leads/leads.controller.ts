import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LeadsService } from './leads.service';
import { CreateLeadDto, UpdateLeadDto } from './dto'
import { Lead } from './entities/lead.entity'

@ApiTags('Prospectos')
@Controller('leads')
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Post()
  @ApiOperation({ summary: 'Creación de Rol del usuario CRM' })
  @ApiResponse({status:201, description:'El Role ha sido creado', type: Lead})
  @ApiResponse({status:400, description:'Bad request'})
  create(@Body() createLeadDto: CreateLeadDto) {
    return this.leadsService.create(createLeadDto);
  }

  @Get()
  findAll() {
    return this.leadsService.findAll();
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
    return this.leadsService.findOne(iduser);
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
    type: UpdateLeadDto,
  })
  update(@Param('idUser') idUser: string, @Body() updateLeadDto: UpdateLeadDto) {
    return this.leadsService.update(idUser, updateLeadDto);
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
    return this.leadsService.remove(idUser);
  }
  
}
