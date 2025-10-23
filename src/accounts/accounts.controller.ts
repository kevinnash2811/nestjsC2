import { ApiTags, ApiResponse, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AccountsService } from './accounts.service';
import { CreateAccountDto, UpdateAccountDto} from './dto/index';
import { Account } from './entities/account.entity';

@ApiTags('Cuentas')
@Controller('accounts')
export class AccountsController {

  constructor(private readonly accountsService: AccountsService) {}

  @Get('prueba')
  prueba(@Body() body:string) {
    return this.accountsService.pruebaService(body);
  }

  @Post()
  @ApiOperation({ summary: 'Creación de Rol del usuario CRM' })
  @ApiResponse({status:201, description:'El Role ha sido creado', type: Account})
  @ApiResponse({status:400, description:'Bad request'})
  create(@Body() createAccountDto: CreateAccountDto) {
    return this.accountsService.create(createAccountDto);
  }


  @Get()
  findAll() {
    return this.accountsService.findAll();
  }


  @Get(':iduser')
  @ApiOperation({ summary: 'Obtener roles por el ID del usuario' })
  @ApiParam({
    name: 'iduser',
    type: 'string',
    required: true,
    description: 'ID del usuario para obtener sus roles',
    example: 'e53d41d6-3f4f-2cfc-198a-555f644444ba92d4457',
  })
  findOne(@Param('iduser') iduser: string) {
    return this.accountsService.findOne(iduser);
  }


  @Patch(':idUser')
  @ApiOperation({ summary: 'Actualiza el rol del usuario por el ID del usuario' })
  @ApiParam({
    name: 'idUser',
    type: 'string',
    required: true,
    description: 'ID del usuario',
    example: 'e53d41d6-3f4f-2cfc-198a-555f644444ba92d4457',
  })
  @ApiBody({ 
    description: 'Datos del usuario a actualizar',
    type: UpdateAccountDto,
  })
  update(@Param('idUser' ) idUser: string, @Body() updateAccountDto: UpdateAccountDto) {
    return this.accountsService.update(idUser, updateAccountDto);
  }


  @Delete(':idUser')
  @ApiOperation({ summary: 'Elimina un rol por el ID del usuario' })
  @ApiParam({
    name: 'idUser',
    type: 'string',
    required: true,
    description: 'ID del usuario',
    example: 'e53d41d6-3f4f-2cfc-198a-555f644444ba92d4457',
  })
  remove(@Param('idUser') idUser: string) {
    return this.accountsService.remove(idUser);
  }
}
