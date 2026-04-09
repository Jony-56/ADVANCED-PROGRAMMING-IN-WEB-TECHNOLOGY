import { Injectable } from '@nestjs/common';

@Injectable()
export class CourseService {

    GetAllCourses(): string {
    return "Get all courses";
  }
  GetCourseById(id: string): string {
    return `Get Course by with id ${id}`;
  }
  CreateCourse(): string {
    return "Create a new course";
  }
  UpdateCourse (id : string) : string{
     return ` Update  Course with id ${id}`;
    
  }
  PatchCourse (id : string) : string{
    return `Patch Course with id ${id}`;
  }

  
  DeleteCourse (id:string) : string{
    return `Delete Course with id ${id}`;
  }

}

