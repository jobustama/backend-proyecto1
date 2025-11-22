import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';


@Injectable()
export class CategoriesService {
  constructor (private prisma : PrismaService){}

  create(userId: number, data : CreateCategoryDto){
    return this.prisma.category.create({
      data:{
        ...data,
        userId,
      },
    });
  }

  findAll(userId:number) {
    return this.prisma.category.findMany({
      where:{userId},
      orderBy :{createdAt: 'desc'},
    });
  }


  findOne(id: number, userId :number) {
    return this.prisma.category.findFirst({
      where:{id,userId}
    });
  }

  update(id: number, userId :number , data : UpdateCategoryDto) {
    return this.prisma.category.updateMany({
      where:{id, userId},
      data,
    });
  }

  remove(id: number, userId:number) {
    return this.prisma.category.deleteMany({
    where:{id,userId},
    });
  }
}
