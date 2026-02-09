"use server";

import { confirmLessonSchema } from "@/validation/confirm-lesson";
import { db } from "@/src/db";
import {
  classes,
  students,
  tutors,
  profiles,
  studentLessonMembership,
  lessons,
  subjects,
} from "@/src/db/schema";
import { eq, and } from "drizzle-orm";

const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

export const confirmLesson = async (values: any) => {
  const validatedFields = confirmLessonSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  if (validatedFields.success) {
    try {
      const { Students } = validatedFields.data;

      // Get class info
      const classInfo = await db.query.classes.findFirst({
        where: eq(classes.id, values.classID),
      });

      if (!classInfo) {
        return { error: "Class not found!" };
      }

      // Get tutor info once
      const tutor = await db.query.tutors.findFirst({
        where: eq(tutors.id, classInfo.tutor_id),
      });

      const tutorInfo = tutor?.profile_id
        ? await db.query.profiles.findFirst({
            where: eq(profiles.id, tutor.profile_id),
          })
        : null;

      // Fetch all student info once
      const studentInfos = await Promise.all(
        Students.map((studentId: string) =>
          db.query.students.findFirst({
            where: eq(students.id, studentId),
          }),
        ),
      );

      const validStudents = studentInfos.filter(Boolean);
      const studentMap = new Map(
        validStudents.map((student: any) => [student.id, student]),
      );

      // Update class completed_lessons count
      await db
        .update(classes)
        .set({
          completed_lessons: (classInfo.completed_lessons || 0) + 1,
        })
        .where(eq(classes.id, classInfo.id))
        .returning();

      const numericGrade = Number(classInfo.grade);

      // Get subject label once
      let subjectLabel = classInfo.subject;
      if (classInfo.subject) {
        const subject = await db.query.subjects.findFirst({
          where: eq(subjects.id, classInfo.subject),
        });
        subjectLabel = subject?.label || classInfo.subject;
      }

      // Process each student
      await Promise.all(
        Students.map(async (studentId: string) => {
          try {
            // Get student info
            const student = studentMap.get(studentId);

            if (!student) {
              console.warn(`Student with ID ${studentId} not found.`);
              return null;
            }

            // Get membership
            const membership = await db.query.studentLessonMembership.findFirst(
              {
                where: and(
                  eq(studentLessonMembership.student_id, studentId),
                  eq(studentLessonMembership.classes_id, classInfo.id),
                ),
              },
            );

            if (!membership) {
              console.warn(
                `Membership for student ID ${studentId} in class ${classInfo.id} not found.`,
              );
              return null;
            }

            // Create lesson record
            await db
              .insert(lessons)
              .values({
                subject: classInfo.subject || undefined,
                grade: numericGrade,
                student_name: student.student_name || undefined,
                tutor_name: tutorInfo?.name || undefined,
                parent_id: student.profile_id,
                tutor_id: classInfo.tutor_id,
              })
              .returning();

            // Update membership completed lessons
            await db
              .update(studentLessonMembership)
              .set({
                number_of_lessons_comp:
                  (membership.number_of_lessons_comp || 0) + 1,
              })
              .where(eq(studentLessonMembership.id, membership.id))
              .returning();

            const totalBooked = membership.number_of_lessons_booked || 0;
            const totalCompleted = (membership.number_of_lessons_comp || 0) + 1;
            const remainingLessons = totalBooked - totalCompleted;

            if (student.email_for_lesson) {
              if (remainingLessons === 1) {
                await fetch(`${baseUrl}/api/emails/lessonsAlmostComplete`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    email: student.email_for_lesson,
                    studentName: student.student_name || "Student",
                    subject: subjectLabel,
                    tutorName: tutorInfo?.name,
                    grade: numericGrade,
                  }),
                });
              }

              if (remainingLessons === 0) {
                await fetch(`${baseUrl}/api/emails/lessonsComplete`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    email: student.email_for_lesson,
                    studentName: student.student_name || "Student",
                    subject: subjectLabel,
                    tutorName: tutorInfo?.name,
                    grade: numericGrade,
                  }),
                });
              }
            }
          } catch (error) {
            console.error(`Error processing student ${studentId}:`, error);
          }
        }),
      );

      // Send attendance confirmation emails to students
      const studentEmails: string[] = [];
      const studentNames: string[] = [];

      validStudents.forEach((student: any) => {
        if (student.email_for_lesson) {
          studentEmails.push(student.email_for_lesson);
          studentNames.push(student.student_name || "Student");
        }
      });

      if (studentEmails.length > 0) {
        await fetch(`${baseUrl}/api/emails/confirmLesson`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            emails: studentEmails,
            studentNames,
            subject: subjectLabel,
            tutorName: tutorInfo?.name,
          }),
        });
      }

      return { success: true };
    } catch (error: any) {
      console.error("Error confirming lesson:", error);
      return { error: error.message || "An error occurred" };
    }
  } else {
    return { error: "Application error" };
  }
};
