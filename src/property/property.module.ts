// यहाँ हम NestJS के लिए ज़रूरी चीज़ें import कर रहे हैं
// 'import' keyword: यह keyword दूसरे modules से classes, functions, या variables को import करने के लिए use होता है। इससे हम बाहरी code को अपने file में use कर सकते हैं।
// 'from' keyword: यह बताता है कि import कौन से file या module से हो रहा है।
import { Module, ValidationPipe } from '@nestjs/common'; // 'Module' और 'ValidationPipe' को @nestjs/common से import कर रहे हैं। Module decorator है, ValidationPipe data validation के लिए है।
import { PropertyController } from './property.controller'; // PropertyController को local file से import कर रहे हैं।
import { APP_PIPE } from '@nestjs/core'; // APP_PIPE token को import कर रहे हैं, जो global pipe set करने के लिए है।
import { PropertyService } from './property.service'; // PropertyService को local file से import कर रहे हैं।
import { TypeOrmModule } from '@nestjs/typeorm'; // TypeOrmModule को import कर रहे हैं, जो TypeORM integration के लिए है।
import { Property } from 'src/entities/property.entity'; // Property entity को import कर रहे हैं।

// '@Module()' decorator: यह एक TypeScript decorator है जो NestJS को बताता है कि यह class एक module है। Module NestJS application का building block है।
// इसका use इसलिए किया गया है क्योंकि NestJS में सब कुछ modules के अंदर organize होता है। यह controllers, providers, imports आदि को define करता है।
// इससे क्या होता है: यह class को NestJS module के रूप में register करता है, जिससे इसे main app module में import किया जा सकता है।
@Module({
  // 'Module' decorator का use यहाँ module configuration define करने के लिए है।
  imports: [TypeOrmModule.forFeature([Property])], // 'imports' array: यहाँ दूसरे modules को import कर रहे हैं। TypeOrmModule.forFeature([Property]) Property entity के लिए repository provide करता है।
  // इसका use इसलिए किया गया है क्योंकि Property entity को database operations के लिए चाहिए।
  // इससे क्या होता है: यह Property entity के लिए TypeORM repository को available बनाता है।
  controllers: [PropertyController], // 'controllers' array: यहाँ controllers list कर रहे हैं। PropertyController को include किया गया है।
  // इसका use इसलिए किया गया है क्योंकि controllers routes handle करते हैं।
  // इससे क्या होता है: यह controllers को module में register करता है, जिससे उनकी routes active हो जाती हैं।
  providers: [
    // 'providers' array: यहाँ services या providers list कर रहे हैं। यहाँ PropertyService और एक custom provider है।
    {
      provide: APP_PIPE, // 'provide' keyword: यह token define करता है जिसे inject करना है। APP_PIPE global pipe के लिए है।
      // useClass: ValidationPipe, // commented out, useClass का use class को provider के रूप में use करने के लिए होता है।
      useValue: new ValidationPipe({
        // 'useValue' keyword: यह direct value provide करने के लिए है। यहाँ ValidationPipe का instance create कर रहे हैं।
        whitelist: true, // whitelist: true का मतलब है कि सिर्फ defined properties allow होंगी।
        forbidNonWhitelisted: true, // forbidNonWhitelisted: true का मतलब है कि extra properties error throw करेंगी।
        transform: true, // transform: true का मतलब है कि data को automatically transform करें।
        transformOptions: {
          // transformOptions: transformation के options define करते हैं।
          enableImplicitConversion: true, // enableImplicitConversion: true का मतलब है कि implicit type conversion allow हो।
        },
      }),
      // इसका use इसलिए किया गया है क्योंकि global validation pipe set करना चाहते हैं, जो सभी requests पर apply हो।
      // इससे क्या होता है: यह ValidationPipe को global pipe के रूप में set करता है, जिससे सभी incoming data validate और transform होती है।
    },
    PropertyService, // PropertyService को providers में add कर रहे हैं।
    // इसका use इसलिए किया गया है क्योंकि service को dependency injection के लिए available होना चाहिए।
    // इससे क्या होता है: यह PropertyService को module के DI container में register करता है।
  ],
})
export class PropertyModule {} // 'export' keyword: यह keyword class को export करता है, जिससे इसे दूसरे files में import किया जा सकता है।
// 'class' keyword: यह keyword एक class define करने के लिए है। Class एक blueprint है जो objects create करने के लिए use होती है।
