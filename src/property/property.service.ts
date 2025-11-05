// यहाँ हम NestJS के लिए ज़रूरी चीज़ें import कर रहे हैं
// 'import' keyword: यह keyword दूसरे modules से classes, functions, या variables को import करने के लिए use होता है। इससे हम बाहरी code को अपने file में use कर सकते हैं।
// 'from' keyword: यह बताता है कि import कौन से file या module से हो रहा है।
import { Injectable, NotFoundException } from '@nestjs/common'; // 'Injectable' को @nestjs/common से import कर रहे हैं। यह decorator है जो class को injectable बनाता है।
import { Property } from '../entities/property.entity'; // Property entity को import कर रहे हैं, जो database में property का representation है।
import { Repository } from 'typeorm'; // TypeORM का Repository class import कर रहे हैं, जो database operations के लिए है।
import { InjectRepository } from '@nestjs/typeorm'; // यह decorator repository को inject करने के लिए है।
import { CreatePropertyDto } from './dto/createProperty.dto';
import { UpdatePropertyDto } from './dto/updateProperty.dto';

// '@Injectable()' decorator: यह एक TypeScript decorator है जो NestJS को बताता है कि यह class एक service है और इसे dependency injection के माध्यम से दूसरे components में inject किया जा सकता है।
// इसका use इसलिए किया गया है क्योंकि NestJS में services को injectable होना चाहिए ताकि controllers या दूसरे services उन्हें use कर सकें।
// इससे क्या होता है: यह class को NestJS के DI (Dependency Injection) container में register करता है, जिससे इसे automatically inject किया जा सकता है।
@Injectable()
export class PropertyService {
  // 'export' keyword: यह keyword class को export करता है, जिससे इसे दूसरे files में import किया जा सकता है।
  // 'class' keyword: यह keyword एक class define करने के लिए है। Class एक blueprint है जो objects create करने के लिए use होती है।
  // PropertyService class जो property से related operations handle करती है
  constructor(
    // 'constructor' keyword: यह एक special method है जो class के object create होने पर automatically call होती है। यह initialization के लिए use होती है।
    @InjectRepository(Property) private propertyRepo: Repository<Property>, // '@InjectRepository' decorator: यह NestJS/TypeORM decorator है जो repository को inject करता है।
    // 'private' keyword: यह access modifier है जो बताता है कि यह property सिर्फ इस class के अंदर ही access हो सकती है, बाहर से नहीं।
    // इसका use इसलिए किया गया है क्योंकि repository को encapsulate करना चाहते हैं, ताकि बाहर से directly access न हो सके।
    // इससे क्या होता है: यह property को class के बाहर से hide करता है, encapsulation provide करता है।
  ) {}

  async findAll() {
    return await this.propertyRepo.find();
  } // 'async' keyword: यह keyword बताता है कि यह function asynchronous है, यानी यह promises या await के साथ काम कर सकती है।
  // इसका use इसलिए किया गया है क्योंकि database operations asynchronous होते हैं, जैसे कि data fetch करना।
  // इससे क्या होता है: यह function को asynchronous बनाता है, जिससे non-blocking code लिखा जा सकता है।

  async findOne(id: number) {
    const property = await this.propertyRepo.findOne({
      where: {
        id,
      },
    });

    if (!property) throw new NotFoundException();

    return property;
  } // यह method एक single property को ID के आधार पर fetch करने के लिए है, अभी empty है

  async create(dto: CreatePropertyDto) {
    return await this.propertyRepo.save(dto);
  } // यह method नया property create करने के लिए है, अभी empty है

  async update(id: number, dto: UpdatePropertyDto) {
    return await this.propertyRepo.update(
      {
        id,
      },
      dto,
    );
  } // यह method existing property को update करने के लिए है, अभी empty है

  async delete(id: number) {
    return await this.propertyRepo.delete({ id });
  }
}
