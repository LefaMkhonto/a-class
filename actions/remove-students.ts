"use server";

import { getXataClient } from "@/src/xata";
import { removeStudentsSchema } from "@/validation/remove-students";

const xata = getXataClient();

export const removeStudents = async (values: any) => {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const validatedFields = removeStudentsSchema.safeParse(values);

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

    const studentInfos = await Promise.all(
      Students.map(async (studentId: string) => {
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

        if (classInfo.student_ids && Array.isArray(classInfo.student_ids)) {
          const updatedStudents = classInfo.student_ids.filter(
            (id: string) => id !== studentId
          );
          const updateClass = await xata.db.classes.update(values.classID, {
            student_ids: updatedStudents,
          });
        }

        const deleteMembership = await xata.db.student_lesson_membership.delete(
          membership.id
        );
      })
    );

    return { success: true };
  } else {
    return { error: "Apllication error" };
  }
};
