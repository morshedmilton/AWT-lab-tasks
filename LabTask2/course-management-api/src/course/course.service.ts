import { Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CourseService {
  // show all courses
  getAllCourses() {
    return { message: 'All courses fetched successfully', data: [] };
  }

  // show course based on ID
  getCourseById(id: string) {
    return { message: 'Course fetched successfully', id };
  }

  // create new course
  createCourse(createCourseDto: CreateCourseDto) {
    return { message: 'Course created successfully', data: createCourseDto };
  }

  // course update based on ID
  updateCourse(id: string, updateCourseDto: UpdateCourseDto) {
    return { message: 'Course updated successfully', id, data: updateCourseDto };
  }

  // partially update course
  patchCourse(id: string, updateCourseDto: UpdateCourseDto) {
    const updatedFields = Object.keys(updateCourseDto);
    return { message: 'Course patched successfully', id, updatedFields };
  }

  // delete course
  deleteCourse(id: string) {
    return { message: 'Course deleted successfully', id };
  }

  // upload course material
  uploadCourseMaterial(id: string, file: Express.Multer.File) {
    return {
      message: 'Material uploaded successfully',
      courseId: id,
      filename: file.filename,
      path: file.path,
    };
  }
}
