# Hourly Billing Model Migration - A-Class Tutoring Platform

## Overview

The platform has been refactored from a lesson-based billing model (R250 per 2-hour lesson) to a strict hourly billing model (R125 per hour) in South African Rands (ZAR).

**Migration Date:** February 11, 2026
**New Billing Model:** 1 Hour = R125 (Students) | R75 (Tutors - Default)

---

## Core Changes

### 1. **Database Schema Updates**

#### Tutors Table

- **Added:** `default_hourly_rate: integer` (default = 75 ZAR)
- Purpose: Store each tutor's default hourly rate

#### Classes Table

- **Added:** `tutor_hourly_rate_override: integer (nullable)`
- **Added:** `duration_in_hours: integer` (default = 1)
- Purpose: Allow per-class tutor rate overrides and track class duration

#### RecievedPay Table (Student Payments)

- **Removed:** `price_per_lesson`, `number_of_lessons_booked`
- **Added:** `price_per_hour: integer` (R125)
- **Added:** `student_rate_used: integer`
- **Added:** `tutor_rate_used: integer`
- **Added:** `hours_confirmed: integer`
- **Added:** `number_of_hours_booked: integer`
- **Added:** `total_student_charge: integer`
- **Added:** `total_tutor_payout: integer` (calculated from confirmed hours)

#### PaymentsMade Table (Tutor Payouts)

- **Removed:** `completed_lessons`
- **Added:** `hours_confirmed: integer`
- **Added:** `tutor_rate_used: integer`
- **Added:** `total_tutor_payout: integer`
- Purpose: Store exact tutor payout based on confirmed hours and rate used

#### StudentLessonMembership Table

- **Renamed:** `number_of_lessons_booked` → `number_of_hours_booked`
- **Renamed:** `number_of_lessons_comp` → `number_of_hours_completed`
- Purpose: Track hours instead of lessons

---

### 2. **Pricing Constants Updated**

#### Before:

- `LESSON_PRICE = 250` (per 2-hour lesson)
- `TUTOR_PAYOUT = 150` (per lesson)

#### After:

```typescript
// Hourly billing model in ZAR
const STUDENT_HOURLY_RATE = 125; // R125 per hour (students pay)
const TUTOR_HOURLY_RATE = 75; // R75 per hour (tutor default rate)
const TUTOR_DEFAULT_HOURLY_RATE = 75; // For admin payouts
```

---

### 3. **Payment Processing Changes**

#### pay-lesson.ts (Parent Payment)

**Old Logic:**

```
parent_payment = lessons_count × R250
```

**New Logic:**

```
parent_payment = hours_booked × hourly_rate (with override support)
```

**Stored in DB:**

- `hours_confirmed`: Actual hours paid for
- `student_rate_used`: The exact rate applied to this payment
- `total_student_charge`: Final charge (hours × rate)
- `tutor_rate_used`: The tutor rate as of payment time
- `total_tutor_payout`: Pre-calculated tutor amount

---

#### confirm-lesson.ts (Lesson Completion)

**New Parameters:**

- `hoursCompleted`: Number of hours completed (default = 1)

**New Behavior:**

1. Accept `hoursCompleted` from form
2. Deduct hours from student membership
3. Create payment records with audited rates:
   - `recievedPay`: Student charge record
   - `paymentsMade`: Tutor payout record (ready for admin processing)
4. Store exact rates used for audit trail

**Tutor Rate Logic:**

```typescript
// Determine tutor hourly rate
const tutorHourlyRate =
  classInfo.tutor_hourly_rate_override || // Class-specific override
  tutor.default_hourly_rate || // Tutor's default rate
  TUTOR_HOURLY_RATE; // System default (R75)
```

---

#### pay-multiple-tutors.ts (Admin Payout)

**Old Logic:**

```
tutor_payout = completed_lessons × R150
```

**New Logic:**

```
tutor_payout = hours_confirmed × tutor_hourly_rate

// Tutor rate determined by:
1. Class-override rate (if set)
2. Tutor's default rate (if set)
3. System default (R75/hour)
```

**Process:**

1. Gather confirmed hours from `paymentsMade` records
2. Determine correct tutor rate (with override logic)
3. Calculate payout: `hours × rate`
4. Transfer via TradeSafe
5. Update payment records with exact amounts and rates

---

### 4. **API Routes Updated**

All payment API routes refactored to use hourly billing:

- `/api/database/parents/getClasses` - Returns `price_per_hour` instead of `price_per_lesson`
- `/api/database/parents/getPaymentsByID` - Includes `hours_confirmed`, `student_rate_used`, `total_student_charge`
- `/api/database/tutors/getPaymentsByID` - Includes `hours_confirmed`, `tutor_rate_used`, `total_tutor_payout`
- `/api/database/payments/paidTutors` - Shows tutor hourly rates and confirmed hours
- `/api/database/payments/receivedPay` - Shows student hourly rates and confirmed hours
- `/api/database/students/getStudentByID` - Uses hourly rate calculations

**Key Changes:**

- All calculations now multiply by hours, not lessons count
- Rates are stored separately from calculations for audit trail
- Tutor overrides checked at payment time, not stored on membership

---

### 5. **UI/Form Updates**

#### PayLessonsFormInner.tsx

- `getPricePerLesson()` → `getPricePerHour()`
- `LESSON_PRICE (250)` → `STUDENT_HOURLY_RATE (125)`
- Labels changed from "Lessons" to "Hours"
- Payment display shows: `R{hourlyRate}/hr × hours = Total`

#### Column Definitions

- **recieved-payments/columns.tsx**: Shows hours confirmed, hourly rates, totals
- **parents/payments/columns.tsx**: Shows hours booked, hourly rates, totals
- Currency displays updated to show "ZAR" explicitly

---

## Migration Steps for Deployment

### 1. Database Migrations Required

```sql
-- Add tutor default hourly rate
ALTER TABLE tutors ADD COLUMN default_hourly_rate INT DEFAULT 75;

-- Add class-level tutor rate override and duration
ALTER TABLE classes ADD COLUMN tutor_hourly_rate_override INT;
ALTER TABLE classes ADD COLUMN duration_in_hours INT DEFAULT 1;

-- Update recievedPay table
ALTER TABLE recieved_pay DROP COLUMN price_per_lesson;
ALTER TABLE recieved_pay DROP COLUMN number_of_lessons_booked;
ALTER TABLE recieved_pay ADD COLUMN price_per_hour INT DEFAULT 125;
ALTER TABLE recieved_pay ADD COLUMN student_rate_used INT DEFAULT 125;
ALTER TABLE recieved_pay ADD COLUMN tutor_rate_used INT DEFAULT 75;
ALTER TABLE recieved_pay ADD COLUMN hours_confirmed INT DEFAULT 1;
ALTER TABLE recieved_pay ADD COLUMN number_of_hours_booked INT DEFAULT 0;
ALTER TABLE recieved_pay ADD COLUMN total_student_charge INT DEFAULT 0;
ALTER TABLE recieved_pay ADD COLUMN total_tutor_payout INT DEFAULT 0;

-- Update paymentsMade table
ALTER TABLE payments_made DROP COLUMN completed_lessons;
ALTER TABLE payments_made ADD COLUMN hours_confirmed INT DEFAULT 1;
ALTER TABLE payments_made ADD COLUMN tutor_rate_used INT DEFAULT 75;
ALTER TABLE payments_made ADD COLUMN total_tutor_payout INT DEFAULT 0;

-- Rename membership columns
ALTER TABLE student_lesson_membership RENAME COLUMN number_of_lessons_booked TO number_of_hours_booked;
ALTER TABLE student_lesson_membership RENAME COLUMN number_of_lessons_comp TO number_of_hours_completed;
```

### 2. Data Migration (if needed for existing records)

For existing payment records, estimated conversions:

- 1 lesson (2 hours) → 2 hours at new rates
- Old payment: 1 × R250 → New: 2 × R125 (same total)
- Old tutor payout: 1 × R150 → New: 2 × R75 (same total)

---

## Testing Checklist

- [ ] Payment creation stores hours and rates correctly
- [ ] Confirm lesson deducts hours from membership
- [ ] Admin payout calculates correct amounts
- [ ] Tutor rate overrides work per class
- [ ] Student price overrides work
- [ ] Payment UI displays hours and hourly rates
- [ ] TradeSafe transfers use correct amounts
- [ ] Email notifications include hour information
- [ ] Payment history shows audited rates and hours

---

## Backward Compatibility

⚠️ **BREAKING CHANGE**: This is not backward compatible with the old lesson-based system.

**Action Required:**

- Migrate all existing data before deploying
- Update any external integrations referring to lesson pricing
- Notify users of new hourly billing structure
- Update documentation and guides (completed ✅)

---

## Rate Override Logic (Priority Order)

### For Student Charge:

1. Membership-level override (`studentLessonMembership.price_override`)
2. Class-level override (`classes.price_override`)
3. System default (R125/hour)

### For Tutor Payout:

1. Class-level override (`classes.tutor_hourly_rate_override`)
2. Tutor-level default (`tutors.default_hourly_rate`)
3. System default (R75/hour)

---

## Currency Specification

All monetary values are in **South African Rands (ZAR)**:

- Student rate: R125/hour
- Tutor default rate: R75/hour
- Transaction fees: R11.50 flat rate + 3.5% method fee
- No USD references remain in the codebase

---

## Future Considerations

1. **Class Duration Handling**: Currently supports variable hours per lesson via `duration_in_hours` on classes table
2. **Rate Changes**: Admin can set per-class tutor overrides for special cases
3. **Bulk Pricing**: Could add support for package rates (e.g., 10+ hours at discounted rate)
4. **Audit Trail**: All rates are stored with each transaction for compliance

---

## Files Modified

### Core Changes:

- `src/db/schema.ts` - Schema definition
- `actions/pay-lesson.ts` - Parent payment processing
- `actions/confirm-lesson.ts` - Lesson confirmation
- `actions/pay-multiple-tutors.ts` - Admin tutor payouts
- `validation/confirm-lesson.ts` - Form validation

### API Routes:

- `app/api/database/parents/getClasses/route.ts`
- `app/api/database/parents/getPaymentsByID/route.ts`
- `app/api/database/tutors/getPaymentsByID/route.ts`
- `app/api/database/payments/paidTutors/route.ts`
- `app/api/database/payments/receivedPay/route.ts`
- `app/api/database/students/getStudentByID/route.ts`

### Components:

- `components/forms/PayLessonsFormInner.tsx`
- `components/forms/PayLessonsForm.tsx`
- `app/tutoring/recieved-payments/columns.tsx`
- `app/parents/payments/columns.tsx`

### Guides (User-Facing):

- `app/tutoring/guide/page.tsx` ✅ Updated with hourly rates
- `app/parents/guide/page.tsx` ✅ Updated with hourly rates

---

## Support & Questions

For questions about the hourly billing model:

1. Review this document for detailed logic
2. Check the audited rates stored in payment records
3. Tutor rates can be verified in admin payout screens
4. Student rates can be verified in payment history

---

**Status:** ✅ MIGRATION COMPLETE
**Last Updated:** February 11, 2026
