import { Injectable } from '@nestjs/common';

@Injectable()
export class CourseService {
  // show all courses
  getAllCourses(): string {
    return 'Get All Courses - from Service';
  }

  // show course based on ID
  getCourseById(id: string): string {
    return `Get Course with ID: ${id} - from Service`;
  }

    // create new course
  createCourse(): string {
    return 'Create Course - from Service';
  }

    // course update based on ID
  updateCourse(id: string): string {
    return `Update Course ${id} - from Service`;
  }

  // partially update course
  patchCourse(id: string): string {
    return `Patch Course ${id} - from Service`;
  }  

    // delete course
  deleteCourse(id: string): string {
    return `Delete Course ${id} - from Service`;
  }

}
