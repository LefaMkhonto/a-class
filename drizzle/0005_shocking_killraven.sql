ALTER TABLE "classes" RENAME COLUMN "completed_lessons" TO "price_override";--> statement-breakpoint
ALTER TABLE "payments_made" RENAME COLUMN "completed_lessons" TO "hours_confirmed";--> statement-breakpoint
ALTER TABLE "recieved_pay" RENAME COLUMN "number_of_lessons_booked" TO "price_per_hour";--> statement-breakpoint
ALTER TABLE "student_lesson_membership" RENAME COLUMN "number_of_lessons_booked" TO "special_case";--> statement-breakpoint
ALTER TABLE "student_lesson_membership" RENAME COLUMN "number_of_lessons_comp" TO "price_override";--> statement-breakpoint
ALTER TABLE "classes" ADD COLUMN "special_case" text DEFAULT '';--> statement-breakpoint
ALTER TABLE "classes" ADD COLUMN "tutor_hourly_rate_override" integer;--> statement-breakpoint
ALTER TABLE "classes" ADD COLUMN "duration_in_hours" integer DEFAULT 1;--> statement-breakpoint
ALTER TABLE "classes" ADD COLUMN "hours_completed" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "payments_made" ADD COLUMN "tutor_rate_used" integer DEFAULT 75 NOT NULL;--> statement-breakpoint
ALTER TABLE "payments_made" ADD COLUMN "total_tutor_payout" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "recieved_pay" ADD COLUMN "student_rate_used" integer DEFAULT 125 NOT NULL;--> statement-breakpoint
ALTER TABLE "recieved_pay" ADD COLUMN "tutor_rate_used" integer DEFAULT 75 NOT NULL;--> statement-breakpoint
ALTER TABLE "recieved_pay" ADD COLUMN "hours_confirmed" integer DEFAULT 1 NOT NULL;--> statement-breakpoint
ALTER TABLE "recieved_pay" ADD COLUMN "total_student_charge" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "recieved_pay" ADD COLUMN "total_tutor_payout" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "recieved_pay" ADD COLUMN "number_of_hours_booked" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "student_lesson_membership" ADD COLUMN "number_of_hours_booked" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "student_lesson_membership" ADD COLUMN "number_of_hours_completed" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "tutors" ADD COLUMN "default_hourly_rate" integer DEFAULT 75 NOT NULL;