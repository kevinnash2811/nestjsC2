import { PartialType } from '@nestjs/mapped-types';
import { CreateAosQuoteDto } from './create-aosQuotes.dto';

export class UpdateAosQuoteDto extends PartialType(CreateAosQuoteDto) {}
