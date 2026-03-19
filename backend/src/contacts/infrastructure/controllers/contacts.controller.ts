import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  HttpCode,
  HttpStatus,
  Inject,
  NotFoundException,
} from '@nestjs/common';
import {
  type IContactsService,
  CONTACTS_SERVICE,
} from '../../domain/ports/contacts.service.port';
import { ContactNotFoundError } from '../../domain/errors/contact-not-found.error';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { Contact } from '../../domain/entities/contact.entity';

@Controller('contacts')
export class ContactsController {
  constructor(
    @Inject(CONTACTS_SERVICE)
    private readonly service: IContactsService,
  ) {}

  @Get()
  findAll(): Contact[] {
    return this.service.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: string): Contact {
    try {
      return this.service.findById(id);
    } catch (e) {
      throw this.toHttpError(e);
    }
  }

  @Post()
  create(@Body() dto: CreateContactDto): Contact {
    return this.service.create(dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateContactDto): Contact {
    try {
      return this.service.update(id, dto);
    } catch (e) {
      throw this.toHttpError(e);
    }
  }

  @Patch(':id/favorite')
  toggleFavorite(@Param('id') id: string): Contact {
    try {
      return this.service.toggleFavorite(id);
    } catch (e) {
      throw this.toHttpError(e);
    }
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id') id: string): void {
    try {
      this.service.delete(id);
    } catch (e) {
      throw this.toHttpError(e);
    }
  }

  private toHttpError(e: unknown): Error {
    if (e instanceof ContactNotFoundError) return new NotFoundException(e.message);
    return e as Error;
  }
}
