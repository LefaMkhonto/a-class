"use server";

import { getXataClient } from "@/src/xata";
import { PayTutorSchema } from "@/validation/pay-tutor";

const xata = getXataClient();

export const payLesson = async (values: any) => {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  const res = await fetch(
    `${baseUrl}/api/database/parents/getClasses?user_id=${values.userID}`
  );
  const data = await res.json();
  if (data.success != true) {
    console.error("Error:", data.error);
  }
  const classes = data.data;

  classes.map(
    async (item: {
      membership: {
        id: string;
        number_of_lessons_booked: number;
        number_of_lessons_comp: number;
        subject: string;
        grade: number;
      };
    }) => {
      const membershipId = item.membership.id;
      const no_lessons = Number(values[membershipId]);

      if (no_lessons > 0) {
        const payment = await xata.db.recieved_pay.create({
          amount: no_lessons * 250, // Assuming 250 is the cost per lesson
          parent: values.userID,
          subject: item.membership.subject,
          grade: item.membership.grade,
          student_name: values.studentName,
          number_of_lessons_booked: no_lessons,
        });

        if (!isNaN(no_lessons)) {
          await xata.db.student_lesson_membership.update(membershipId, {
            number_of_lessons_booked:
              item.membership.number_of_lessons_booked +
              no_lessons -
              item.membership.number_of_lessons_comp,
            number_of_lessons_comp:
              item.membership.number_of_lessons_comp -
              item.membership.number_of_lessons_comp, // Reset comp lessons to zero
          }); //subjtract the number of lessons completed until zero everytime more lesso
        } else {
          console.warn(
            `No valid lesson value found for membership ID: ${membershipId}`
          );
          return { error: "Invalid lesson value" };
        }
      }
    }
  );

  // if (validatedFields.success) {

  //   // const payment = await xata.db.recieved_pay.create({
  //   //   amount: Number(Amount),
  //   //   parent: values.ID,
  //   // });

  //   // const updatedMemberships = await xata.db.student_lesson_membership.update(
  //   //   {}
  //   // );

  return { success: true };
  // } else {
  //   return { error: "Apllication error" };
  // }
};
