import {
  pgTable,
  text,
  varchar,
  integer,
  boolean,
  timestamp,
  uuid,
  primaryKey,
  unique,
} from "drizzle-orm/pg-core";

// ============================================================
// PROFILES TABLE (syncs with auth.users via trigger)
// ============================================================
export const profiles = pgTable("profiles", {
  id: uuid("id").primaryKey(),
  email: varchar("email", { length: 255 }).unique(),
  tradesafe_token: text("tradesafe_token").default('""'),
  name: text("name"),
  image: text("image"),
  tutor: boolean("tutor").notNull().default(false),
  admin: boolean("admin").notNull().default(false),
  first_time: boolean("first_time").notNull().default(false),
  surname: text("surname"),
  classes: boolean("classes").default(false),
  phone_number: integer("phone_number").unique(),
  created_at: timestamp("created_at", {
    withTimezone: true,
    mode: "string",
  }).defaultNow(),
  updated_at: timestamp("updated_at", {
    withTimezone: true,
    mode: "string",
  }).defaultNow(),
});

// ============================================================
// TUTORS TABLE
// ============================================================
export const tutors = pgTable("tutors", {
  id: uuid("id").defaultRandom().primaryKey(),
  profile_id: uuid("profile_id")
    .notNull()
    .unique()
    .references(() => profiles.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  degree: text("degree"),
  matric_results: text("matric_results"),
  state_of_study: text("state_of_study"),
  subjects: text("subjects").array(),
  varsity: text("varsity"),
  applying: boolean("applying").notNull().default(true),
  last_paid_date: timestamp("last_paid_date", {
    withTimezone: true,
    mode: "string",
  }),
  last_paid_amount: integer("last_paid_amount"),
  created_at: timestamp("created_at", {
    withTimezone: true,
    mode: "string",
  }).defaultNow(),
  updated_at: timestamp("updated_at", {
    withTimezone: true,
    mode: "string",
  }).defaultNow(),
});

// ============================================================
// STUDENTS TABLE
// ============================================================
export const students = pgTable("students", {
  id: uuid("id").defaultRandom().primaryKey(),
  profile_id: uuid("profile_id")
    .notNull()
    .references(() => profiles.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  subjects: text("subjects").array(),
  school: text("school"),
  email_for_lesson: text("email_for_lesson"),
  student_name: text("student_name"),
  start_date: timestamp("start_date", { withTimezone: true, mode: "string" })
    .notNull()
    .defaultNow(),
  pay_date: timestamp("pay_date", { withTimezone: true, mode: "string" })
    .notNull()
    .defaultNow(),
  applying: boolean("applying").notNull().default(true),
  created_at: timestamp("created_at", {
    withTimezone: true,
    mode: "string",
  }).defaultNow(),
  updated_at: timestamp("updated_at", {
    withTimezone: true,
    mode: "string",
  }).defaultNow(),
});

// ============================================================
// REFERENCE TABLES (subjects, varsity, degrees, schools)
// ============================================================
export const subjects = pgTable("subjects", {
  id: uuid("id").defaultRandom().primaryKey(),
  value: text("value").unique(),
  label: text("label"),
});

export const varsity = pgTable("varsity", {
  id: uuid("id").defaultRandom().primaryKey(),
  value: text("value").unique(),
  label: text("label"),
});

export const degrees = pgTable("degrees", {
  id: uuid("id").defaultRandom().primaryKey(),
  value: text("value").unique(),
  label: text("label"),
});

export const schools = pgTable("schools", {
  id: uuid("id").defaultRandom().primaryKey(),
  value: text("value").unique(),
  label: text("label"),
  area: text("area"),
  province: text("province"),
});

// ============================================================
// CLASSES TABLE
// ============================================================
export const classes = pgTable("classes", {
  id: uuid("id").defaultRandom().primaryKey(),
  tutor_id: uuid("tutor_id")
    .notNull()
    .references(() => tutors.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  grade: integer("grade"),
  student_ids: text("student_ids").array(),
  subject: text("subject"),
  pay_date: timestamp("pay_date", { withTimezone: true, mode: "string" })
    .notNull()
    .defaultNow(),
  completed_lessons: integer("completed_lessons").notNull().default(0),
  created_at: timestamp("created_at", {
    withTimezone: true,
    mode: "string",
  }).defaultNow(),
  updated_at: timestamp("updated_at", {
    withTimezone: true,
    mode: "string",
  }).defaultNow(),
});

// ============================================================
// STUDENT-LESSON MEMBERSHIP TABLE
// ============================================================
export const studentLessonMembership = pgTable("student_lesson_membership", {
  id: uuid("id").defaultRandom().primaryKey(),
  student_id: uuid("student_id")
    .notNull()
    .references(() => students.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  tutor_id: uuid("tutor_id")
    .notNull()
    .references(() => tutors.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  classes_id: uuid("classes_id")
    .notNull()
    .references(() => classes.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  number_of_lessons_booked: integer("number_of_lessons_booked")
    .notNull()
    .default(0),
  number_of_lessons_comp: integer("number_of_lessons_comp")
    .notNull()
    .default(0),
  created_at: timestamp("created_at", {
    withTimezone: true,
    mode: "string",
  }).defaultNow(),
  updated_at: timestamp("updated_at", {
    withTimezone: true,
    mode: "string",
  }).defaultNow(),
});

// ============================================================
// LESSONS TABLE
// ============================================================
export const lessons = pgTable("lessons", {
  id: uuid("id").defaultRandom().primaryKey(),
  subject: text("subject"),
  student_name: text("student_name"),
  grade: integer("grade").notNull().default(0),
  tutor_name: text("tutor_name"),
  parent_id: uuid("parent_id")
    .notNull()
    .references(() => profiles.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  tutor_id: uuid("tutor_id").references(() => tutors.id, {
    onDelete: "cascade",
    onUpdate: "cascade",
  }),
  created_at: timestamp("created_at", {
    withTimezone: true,
    mode: "string",
  }).defaultNow(),
  updated_at: timestamp("updated_at", {
    withTimezone: true,
    mode: "string",
  }).defaultNow(),
});

// ============================================================
// RECEIVED PAY TABLE
// ============================================================
export const recievedPay = pgTable("recieved_pay", {
  id: uuid("id").defaultRandom().primaryKey(),
  amount: integer("amount").notNull().default(0),
  parent_id: uuid("parent_id")
    .notNull()
    .references(() => profiles.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  subject: text("subject"),
  tradesafe_transaction_token: text("tradesafe_transaction_token"),
  membership_id: uuid("membership_id").references(
    () => studentLessonMembership.id,
    {
      onDelete: "cascade",
      onUpdate: "cascade",
    },
  ),
  grade: integer("grade").notNull().default(0),
  number_of_lessons_booked: integer("number_of_lessons_booked")
    .notNull()
    .default(0),
  student_id: uuid("student_id").references(() => students.id, {
    onDelete: "cascade",
    onUpdate: "cascade",
  }),
  created_at: timestamp("created_at", {
    withTimezone: true,
    mode: "string",
  }).defaultNow(),
  updated_at: timestamp("updated_at", {
    withTimezone: true,
    mode: "string",
  }).defaultNow(),
});

// ============================================================
// PAYMENTS MADE TABLE (tutor payments)
// ============================================================
export const paymentsMade = pgTable("payments_made", {
  id: uuid("id").defaultRandom().primaryKey(),
  amount: integer("amount").notNull().default(0),
  completed_lessons: integer("completed_lessons").notNull().default(0),
  tradesafe_transaction_token: text("tradesafe_transaction_token"),
  subject: text("subject"),
  grade: integer("grade").notNull().default(11),
  membership_id: uuid("membership_id").references(
    () => studentLessonMembership.id,
    {
      onDelete: "cascade",
      onUpdate: "cascade",
    },
  ),
  tutor_id: uuid("tutor_id")
    .notNull()
    .references(() => tutors.id, {
      onDelete: "cascade",
      onUpdate: "cascade",
    }),
  created_at: timestamp("created_at", {
    withTimezone: true,
    mode: "string",
  }).defaultNow(),
  updated_at: timestamp("updated_at", {
    withTimezone: true,
    mode: "string",
  }).defaultNow(),
});

// ============================================================
// BANKS TABLE
// ============================================================
export const banks = pgTable("banks", {
  id: uuid("id").defaultRandom().primaryKey().notNull(),
  value: text("value").default("").notNull(),
  created_at: timestamp("created_at", { withTimezone: true, mode: "string" })
    .defaultNow()
    .notNull(),
  label: text("label").default("").notNull(),
});
