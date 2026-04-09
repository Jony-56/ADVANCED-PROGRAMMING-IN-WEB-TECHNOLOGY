import { Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { CourseService } from './course.service';


@Controller('course')
export class CourseController {
    constructor( private readonly courseService : CourseService){}

    @Get()
    GetAllCourses () {
        return this.courseService.GetAllCourses();
    }
    @Get(':id')
    GetCourseById (@Param('id') id : string )
    {
        return this.courseService.GetCourseById(id);
    }

    @Post()
    CreateCourse (){
        return this.courseService.CreateCourse();

    }

    @Put(':id')
    UpdateCourse (@Param('id')id : string) {
        return this.courseService.UpdateCourse(id);
    }
    @Patch (':id')
    PatchCourse (@Param('id') id : string){
        return this.courseService.PatchCourse(id);
    }
    @Delete(':id')
    DeleteCourse (@Param('id') id :string){
         return this.courseService.DeleteCourse(id);
    }



}

