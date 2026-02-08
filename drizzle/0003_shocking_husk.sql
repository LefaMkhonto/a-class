ALTER TABLE "payments_made" ADD COLUMN "tradesafe_transaction_token" text;--> statement-breakpoint
ALTER TABLE "payments_made" ADD COLUMN "membership_id" uuid;--> statement-breakpoint
ALTER TABLE "recieved_pay" ADD COLUMN "tradesafe_transaction_token" text;--> statement-breakpoint
ALTER TABLE "recieved_pay" ADD COLUMN "membership_id" uuid;--> statement-breakpoint
ALTER TABLE "payments_made" ADD CONSTRAINT "payments_made_membership_id_student_lesson_membership_id_fk" FOREIGN KEY ("membership_id") REFERENCES "public"."student_lesson_membership"("id") ON DELETE cascade ON UPDATE cascade;--> statement-breakpoint
ALTER TABLE "recieved_pay" ADD CONSTRAINT "recieved_pay_membership_id_student_lesson_membership_id_fk" FOREIGN KEY ("membership_id") REFERENCES "public"."student_lesson_membership"("id") ON DELETE cascade ON UPDATE cascade;