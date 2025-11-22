import { Controller, Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { get } from 'http';

@Controller('expenses')
export class ExpensesController {
    constructor (private readonly expensesService :ExpensesService ){}

    @Post()
    create(@Body() data :any){
        return this.expensesService.create({
            ...data,
            category:{connect:{id:data.categoryId}},
        });
    }

    @Get()
    findAll(){
        return this.expensesService.findAll();
    }
    @Get()
    findOne(@Param('id')id: string){
        return this.expensesService.findOne(+id);
    }
    @Put(':id')
    update(@Param('id')id:string,@Body()data:any){
        return this,this.expensesService.update(+id,data);
    }
    @Delete(':id')
    remove(@Param('id')id:string){
        return this.expensesService.remove(+id);

    }


}
