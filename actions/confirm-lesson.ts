"use server";

import { getXataClient } from "@/src/xata";
import { confirmLessonSchema } from "@/validation/confirm-lesson";

const xata = getXataClient();

export const confirmLesson = async (values: any) => {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const validatedFields = confirmLessonSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  if (validatedFields.success) {
    const { Students } = validatedFields.data;
    const classInfo = await xata.db.classes.read(values.classID);

    // Map through Students (array of student ids) and fetch their info

    if (!classInfo) {
      return { error: "Class not found!" };
    }

    const updateClass = await xata.db.classes.update(classInfo.id, {
      completed_lessons: classInfo.completed_lessons + 1, // Increment completed lessons
    });

    const numericGrade = Number(classInfo.grade);

    const studentInfos = await Promise.all(
      Students.map(async (studentId: string) => {
        const student = await xata.db.students.read(studentId);
        if (!student) {
          console.warn(`Student with ID ${studentId} not found.`);
          return null; // Return null for not found students
        }
        const tutor =
          classInfo.tutor && (await xata.db.tutors.read(classInfo.tutor?.id));
        if (!tutor) {
          console.warn(`Tutor with ID ${classInfo.tutor} not found.`);
          return null; // Return null if tutor not found
        }

        const tutorInfo =
          tutor.user && (await xata.db.nextauth_users.read(tutor.user?.id));
        if (!tutorInfo) {
          console.warn(`User with ID ${tutor.user?.id} not found.`);
        }

        const membership = await xata.db.student_lesson_membership
          .filter({
            student: studentId,
            classes: classInfo.id,
          })
          .getFirst();

        if (!membership) {
          console.warn(
            `Membership for student ID ${studentId} in class ${classInfo.id} not found.`
          );
          return null; // Return null if membership not found
        }

        const lesson = await xata.db.lessons.create({
          subject: classInfo.subject,
          grade: numericGrade,
          student_name: student.student_name,
          tutor_name: tutorInfo?.name,
          parent: student.user,
        });

        const updateMemberships =
          await xata.db.student_lesson_membership.update(membership?.id, {
            number_of_lessons_comp: membership?.number_of_lessons_comp + 1, // Increment comp lessons
          });
      })
    );

    return { success: true };
  } else {
    return { error: "Apllication error" };
  }
};
