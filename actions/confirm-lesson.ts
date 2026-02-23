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
  recievedPay,
  paymentsMade,
} from "@/src/db/schema";
import { eq, and } from "drizzle-orm";

const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

// Hourly billing constants (ZAR)
const STUDENT_HOURLY_RATE = 125;
const TUTOR_HOURLY_RATE = 75;

export const confirmLesson = async (values: any) => {
  const validatedFields = confirmLessonSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  if (validatedFields.success) {
    try {
      const { Students, hoursCompleted } = validatedFields.data;

      // Validate hoursCompleted
      if (!hoursCompleted || hoursCompleted <= 0) {
        return { error: "Invalid hours completed" };
      }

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

      // Get tutor's hourly rate (use override if set, otherwise use default)
      const tutorHourlyRate =
        classInfo.tutor_hourly_rate_override ||
        tutor?.default_hourly_rate ||
        TUTOR_HOURLY_RATE;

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

      // Update class completed hours count
      await db
        .update(classes)
        .set({
          hours_completed: (classInfo.hours_completed || 0) + hoursCompleted,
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

            // Determine student hourly rate for this class
            const studentRateOverride =
              membership.price_override || classInfo.price_override || 0;
            const studentHourlyRate =
              studentRateOverride > 0
                ? studentRateOverride
                : STUDENT_HOURLY_RATE;

            // Calculate charges and payouts for this lesson session
            const totalStudentCharge = hoursCompleted * studentHourlyRate;
            const totalTutorPayout = hoursCompleted * tutorHourlyRate;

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

            // Create payment record for student (received pay)
            await db.insert(recievedPay).values({
              parent_id: student.profile_id,
              subject: classInfo.subject,
              grade: numericGrade,
              student_id: studentId,
              membership_id: membership.id,
              hours_confirmed: hoursCompleted,
              number_of_hours_booked: hoursCompleted,
              price_per_hour: studentHourlyRate,
              student_rate_used: studentHourlyRate,
              total_student_charge: totalStudentCharge,
              total_tutor_payout: totalTutorPayout,
              tutor_rate_used: tutorHourlyRate,
              amount: totalStudentCharge,
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            });

            // Create payment record for tutor (paid)
            if (tutor?.id) {
              await db.insert(paymentsMade).values({
                tutor_id: tutor.id,
                membership_id: membership.id,
                subject: classInfo.subject,
                grade: numericGrade,
                hours_confirmed: hoursCompleted,
                tutor_rate_used: tutorHourlyRate,
                total_tutor_payout: totalTutorPayout,
                amount: totalTutorPayout,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
              });
            }

            // Update membership completed hours
            await db
              .update(studentLessonMembership)
              .set({
                number_of_hours_completed:
                  (membership.number_of_hours_completed || 0) + hoursCompleted,
              })
              .where(eq(studentLessonMembership.id, membership.id))
              .returning();

            const totalBooked = membership.number_of_hours_booked || 0;
            const totalCompleted =
              (membership.number_of_hours_completed || 0) + hoursCompleted;
            const remainingHours = totalBooked - totalCompleted;

            if (student.email_for_lesson) {
              if (remainingHours === 1) {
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

              if (remainingHours === 0) {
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
            hoursCompleted,
          }),
        });
      }

      return {
        success: true,
        hoursConfirmed: hoursCompleted,
        message: `Successfully confirmed lesson for ${hoursCompleted} hour(s)`,
      };
    } catch (error: any) {
      console.error("Error confirming lesson:", error);
      return { error: error.message || "An error occurred" };
    }
  } else {
    return { error: "Application error" };
  }
};
