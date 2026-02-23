# TERMS OF USE - IMPLEMENTATION SUMMARY

## A-Class Online Tutoring Platform

**Date:** February 2026  
**Status:** ✅ COMPLETE  
**Compliance Level:** South African Law + Child Protection + MVP Risk Management

---

## EXECUTIVE SUMMARY

A comprehensive, legally tailored Terms of Use document has been created for A-Class, addressing critical risks specific to an online tutoring marketplace serving primarily minors. The Terms establish clear liability boundaries while imposing strict child protection obligations on all parties.

### What Was Delivered

1. **Risk Analysis Document** (`TERMS_OF_USE_RISK_ANALYSIS.md`)

   - 14 detailed sections identifying liability exposures
   - Gap analysis: 8 critical items requiring developer action
   - Compliance scorecard across 11 key areas
   - Implementation roadmap (4 phases)

2. **Comprehensive Terms of Use Component** (`TERMS_OF_USE.tsx`)

   - 15 legally structured sections (3,000+ lines)
   - Child protection focus (Sections 3, 5)
   - Marketplace intermediary model (Section 7)
   - In-person safety disclaimers (Section 5.2-5.7)
   - Payment & refund policies (Section 6)
   - South African legal framework (Arbitration Foundation, POPIA reference)

3. **Updated Page Routing** (`page.tsx`)
   - Proper Next.js metadata configuration
   - SEO optimization (canonical URL, robots, Open Graph)
   - Import of new TERMS_OF_USE component

---

## KEY SECTIONS IN TERMS OF USE

### ✅ Standard E-Commerce Clauses

- Introduction & Acceptance (Section 1)
- Eligibility & Account Responsibility (Section 2)
- Intellectual Property Rights (covered in legacy version)
- Limitation of Liability (Section 9)
- Indemnification (Section 10)
- Suspension & Termination (Section 11)
- Data Protection & POPIA (Section 12)
- Governing Law & Dispute Resolution (Section 13)
- Changes to Terms (Section 14)
- Contact Information (Section 15)

### 🔴 **CRITICAL SECTIONS FOR TUTORING PLATFORM**

**Section 3: Parental Responsibility for Minors**

- Formal parental consent mechanism
- Duty to supervise and monitor
- Age-appropriate tutoring assurances
- Prohibition on direct minor contact
- Limitation of liability for parental breach
- **POPIA Section 8 compliance** (children's data protection)

**Section 4: Tutor Responsibilities & Vetting**

- Background check authorization
- Code of conduct (teaching, professionalism)
- Prohibited tutor conduct (direct payment bypass, inappropriate contact, misconduct)
- No employment relationship clarification
- Tutor liability limitations

**Section 5: Lesson Conduct & In-Person Safety** ← **MOST CRITICAL**

- Online lesson safety guidelines
- **IN-PERSON LESSON CRITICAL SAFETY DISCLAIMER**
- Parental consent requirement for in-person
- Location safety guidelines (home, tutor location, public)
- Red flags for misconduct (grooming, isolation, inappropriate contact)
- A-Class liability disclaimer (no supervision or responsibility for in-person)
- Recording/privacy rules

**Section 6: Payments, Fees & Refunds** ← **BUSINESS-CRITICAL**

- Payment processing via Tradesafe
- Refund schedule (≥24hrs = 100%, 12-24hrs = 50%, <12hrs = 0%)
- Circumstances allowing refunds
- Refund processing timeline (10-15 business days)
- Tradesafe fee deductions
- Tutor payout terms
- Dispute resolution process (30-day review)
- No hidden fees disclosure

**Section 7: Platform Role & Disclaimer** ← **LIABILITY PROTECTION**

- A-Class is marketplace, not employer
- AS-IS provision (no warranties)
- No duty to supervise
- No duty to ensure quality
- No responsibility for third-party conduct
- Professional/medical disclaimer

**Section 8: User Conduct & Prohibited Activities**

- Harassment, discrimination, fraud
- Specific tutor violations (direct hiring, credential fraud, impaired teaching)
- Specific parent violations (non-payment, chargeback abuse)
- Enforcement & account termination
- Reporting mechanism

---

## RISK ANALYSIS FINDINGS (from TERMS_OF_USE_RISK_ANALYSIS.md)

### Critical Gaps Identified

| Gap               | Risk Level  | Action Required                        | Owner               |
| ----------------- | ----------- | -------------------------------------- | ------------------- |
| Background checks | 🔴 CRITICAL | Implement mandatory pre-approval       | Development + Legal |
| Refund processing | 🔴 CRITICAL | Complete implementation (TODO in code) | Development         |
| In-person consent | 🔴 CRITICAL | Add mechanism for parental consent     | Product             |
| Age verification  | 🟡 MEDIUM   | Add age field to student profile       | Development         |
| Dispute mechanism | 🟡 MEDIUM   | Implement formal reporting endpoint    | Product             |
| Misconduct SOP    | 🟡 MEDIUM   | Document investigation process         | Operations          |

### Compliance Scorecard

| Area                    | Status          | Gap                                            |
| ----------------------- | --------------- | ---------------------------------------------- |
| Minor Protection        | Partial         | Missing formal consent mechanism               |
| Parental Responsibility | Documented      | Terms now define; implementation pending       |
| Tutor Vetting           | Incomplete      | Background checks not yet deployed             |
| In-Person Safety        | Fully Disclosed | Strong disclaimer; parent responsibility clear |
| Payment/Refunds         | Incomplete      | Policy defined; code implementation incomplete |
| Dispute Resolution      | Defined         | Process described; no endpoint yet             |
| POPIA Compliance        | Strong          | Cross-reference to Privacy Policy              |
| Liability Limitations   | Strong          | Marketplace model, AS-IS disclaimers solid     |

---

## CRITICAL ELEMENTS FOR PROTECTION

### 1. Child Protection Framework

**What the Terms require:**

- ✅ Parental consent as prerequisite (Section 3.1)
- ✅ Active supervision duty (Section 3.2)
- ✅ Tutor background checks (Section 4.2)
- ✅ In-person safety disclaimers (Section 5.2-5.7)
- ✅ Red flag guidance (Section 5.5)
- ✅ Recording consent (Section 5.7)
- ✅ Direct contact prohibition (Section 4.3 & 3.4)

**What remains to be implemented:**

- ⚠️ Age verification mechanism
- ⚠️ Formal parental consent form/modal
- ⚠️ Background check integration
- ⚠️ In-person lesson consent checkbox
- ⚠️ Tutor location/address verification

### 2. Liability Protection

The Terms use multiple layers of liability limitation:

**Layer 1: Marketplace Intermediary Model** (Section 7)

- A-Class is a platform, not an employer/school/therapist
- Clear statement: "A-Class has NO CONTROL over lessons"
- Disclaims duty to supervise, assess quality, ensure outcomes

**Layer 2: AS-IS Provision** (Section 7.2)

- Platform provided "as-is" without warranties
- No guarantee of tutor qualifications
- No guarantee of lesson effectiveness
- No guarantee of platform availability

**Layer 3: Specific Disclaimers** (Section 5.6, 9.1)

- In-person lessons: A-Class assumes NO responsibility for safety
- Third-party conduct: A-Class not liable for user actions
- Technical issues: Not liable for downtime or errors

**Layer 4: Liability Cap** (Section 9.3)

- A-Class total liability capped at lesser of:
  - Amounts paid by user in past 12 months, OR
  - R500

**IMPORTANT EXCEPTIONS:**

- Cannot exclude: Death/injury from A-Class gross negligence
- Cannot exclude: Fraud by A-Class
- Cannot exclude: POPIA violations
- Cannot exclude: Mandatory consumer protections
- _These exceptions are required by South African law_

### 3. In-Person Safety Framework

The Terms establish that:

**Parental Obligations:**

- Must consent explicitly before in-person lessons
- Must know tutor's identity
- Must know lesson location
- Must conduct independent due diligence
- Must supervise initial interactions
- Must assess location safety
- Must monitor for red flags

**A-Class Disclaimer:**

- "A-CLASS HAS NO CONTROL OVER IN-PERSON LESSONS"
- "PARENTS ASSUME ALL RESPONSIBILITY"
- "A-CLASS ASSUMES NO RESPONSIBILITY FOR STUDENT SAFETY IN IN-PERSON SETTINGS"

**Red Flag Guidance:**

- Tutor isolates student
- Unnecessary physical contact
- Inappropriate topics/jokes
- Photos without consent
- Requests for personal information
- Comments on appearance
- Expensive gifts without parental knowledge
- Private communication requests without parental knowledge

**This is strong legal protection** because:

1. Explicit disclaimer given
2. Parental consent required upfront
3. Clear responsibility allocation
4. Guidance provided for risk assessment
5. Reporting mechanism established

---

## IMPLEMENTATION ROADMAP

### Phase 1: Immediate (Weeks 1-2)

**Legal Review & Publication**

- [ ] Have SA-qualified attorney review Terms (5 hours)
- [ ] Confirm South African law compliance
- [ ] Verify arbitration clause enforceability
- [ ] Deploy TERMS_OF_USE.tsx to production
- [ ] Verify page loads: `/terms-of-use`
- [ ] Add link to footer navigation
- [ ] Test mobile responsiveness

### Phase 2: Feature Implementation (Weeks 3-6)

**Code Changes Required**

**2.1 Age Verification**

```typescript
// Add to student profile form
const [studentAge, setStudentAge] = useState<number | null>(null);

// Validation: Age < 18 required for student accounts
// Display: Age affects feature availability
```

**2.2 Parental Consent Checkbox**

```typescript
// Add to signup/lesson booking
const { ParentalConsent } = signupSchema; // Should be required: true

// Display: Modal with parental responsibilities before booking
// Checkbox: "I have read and agree to parental responsibilities in Section 3"
```

**2.3 In-Person Lesson Consent**

```typescript
// Add to lesson creation form
const { InPersonLocation, InPersonConsent } = lessonSchema;

// Conditional: If location is not "online", require explicit consent
// Modal: Display Section 5 in-person safety guidelines
```

**2.4 Refund Processing Logic**

```typescript
// In: actions/cancel-lesson.ts
// Currently: TODO comment "Add section to refund money if applicable"

// Required Implementation:
// 1. Check cancellation timestamp
// 2. Calculate refund percentage based on notice period
// 3. Call Tradesafe refund API
// 4. Update recievedPay table with refund_status
// 5. Send cancellation email with refund timeline

// Example:
const hoursUntilLesson = (lessonTime - currentTime) / (1000 * 60 * 60);
const refundPercentage =
  hoursUntilLesson >= 24 ? 100 : hoursUntilLesson >= 12 ? 50 : 0;
```

**2.5 Dispute Reporting Endpoint**

```typescript
// Add: app/api/dispute/create
// Parameters: lessonId, parentId, reason, evidence
// Process: Create dispute record, notify tutor, notify admin
// Timeline: Auto-resolve in 5 business days (require admin decision)
```

**2.6 Background Check Integration**

```typescript
// Add: Vendor integration (e.g., Verification.com, ITC)
// Process:
// 1. Tutor submits ID + consent
// 2. Third-party vendor runs criminal check
// 3. Result: Approved / Flagged / Rejected
// 4. Only "Approved" tutors can teach minors
// 5. Store result in tutors.background_check_status
```

### Phase 3: Data Changes (Weeks 7-8)

**Database Schema Updates**

```typescript
// Add to tutors table:
background_check_status: enum('pending', 'approved', 'flagged', 'rejected')
background_check_date: timestamp
in_person_location_verified: boolean

// Add to recievedPay table:
refund_status: enum('none', 'pending', 'processed', 'failed')
refund_amount: integer
refund_date: timestamp

// Add to students table:
age: integer
parental_consent_date: timestamp

// Add new disputes table:
id: uuid (pk)
lesson_id: uuid (fk)
parent_id: uuid (fk)
tutor_id: uuid (fk)
status: enum('open', 'investigating', 'resolved')
reason: text
resolution: text
created_at: timestamp
resolved_at: timestamp
```

### Phase 4: Operations (Weeks 9-10)

**Process Documentation**

- [ ] Misconduct investigation procedure (SOP doc)
- [ ] Dispute resolution workflow (decision tree)
- [ ] Data deletion procedure (user request form)
- [ ] Background check process (tutor onboarding)
- [ ] In-person lesson guidelines (support docs)
- [ ] Crisis communication protocol (data breach response)

---

## COMPLIANCE VALIDATION CHECKLIST

### ✅ POPIA Compliance

- [x] Child data protection (Section 3, cross-ref to Privacy Policy)
- [x] Parental consent mechanism (documented in Terms)
- [x] Data breach notification (Section 12.3)
- [x] User rights (access, correct, delete, object) — Section 12.2
- [x] Information Regulator reference (Section 13.5)
- [x] Data retention policy (Section 12.4)

### ✅ South African Common Law

- [x] Governing law: South Africa (Section 13.1)
- [x] Arbitration: AFSA (Section 13.3)
- [x] Liable limitations: Enforceable under SA law (Section 9.4 exceptions)
- [x] No gross negligence exclusion (Section 9.4)
- [x] No fraud exclusion (Section 9.4)
- [x] No death/injury exclusion (Section 9.4)

### ✅ Child Protection (Best Practices + Legal)

- [x] Parental consent (Section 3)
- [x] Active supervision obligation (Section 3.2)
- [x] In-person safety disclaimer (Section 5)
- [x] Background check requirement (Section 4.2)
- [x] Red flag guidance (Section 5.5)
- [x] Prohibition on direct contact (Section 3.4, 4.3)

### ✅ Marketplace Model

- [x] Not employer of tutors (Section 4.5)
- [x] No supervision of lessons (Section 7.3)
- [x] No guarantee of quality (Section 7.2)
- [x] Limited to facilitation role (Section 7.1)
- [x] Third-party conduct disclaimer (Section 7.4)

### ⚠️ PENDING IMPLEMENTATION

- [ ] Age verification mechanism
- [ ] Parental consent form/modal
- [ ] Background check integration
- [ ] Refund processing endpoint
- [ ] Dispute management system
- [ ] In-person lesson consent checkbox

---

## CRITICAL IMPLEMENTATION ITEMS

### 1. Background Checks (🔴 HIGHEST PRIORITY)

**Current State:** Applications accepted without verification  
**Required State:** No tutor can teach minors without approved background check

**Why Critical:**

- Direct nexus to minor safety
- Legal liability exposure if known risk hired
- Reputational risk
- POPIA compliance (safeguarding minors)

**Implementation:**

```
1. Research vendors (cost: ~R100-300/check)
2. Add checkbox: "I authorize background check"
3. Tutor can apply but marked "pending_check"
4. Third-party vendor results: Approved/Flagged/Rejected
5. Only "Approved" tutors shown to parents for minor lessons
6. Flagged tutors: Rejected permanently
```

**Timeline:** 2-3 weeks (vendor selection + integration)

### 2. Refund Processing (🔴 HIGH PRIORITY)

**Current State:** Todo comment in `cancel-lesson.ts`  
**Required State:** Automated refund to Tradesafe based on cancellation timing

**Why Critical:**

- Parents expect refunds for cancellations
- Non-implementation = poor UX + potential chargebacks
- Code incomplete; feature unusable

**Implementation:**

```
1. Add refund_status field to recievedPay
2. Add cancellation timestamp tracking
3. Calculate refund % based on notice period
4. Call Tradesafe API to initiate refund
5. Update payment record status
6. Send parent email: "Refund initiated, ETA 10-15 days"
7. Track refund in admin dashboard
```

**Timeline:** 1-2 weeks

### 3. In-Person Lesson Consent (🔴 HIGH PRIORITY)

**Current State:** Not captured in booking flow  
**Required State:** Explicit parental consent for in-person lessons with signed acknowledgment

**Why Critical:**

- In-person lessons carry highest liability
- Missing consent = undefended claim if incident occurs
- Addresses key risk factor in risk analysis

**Implementation:**

```
1. Add InPersonConsent field to lesson creation form
2. Conditional: If location != "online", show disclaimer modal
3. Modal content: Section 5.1-5.7 of Terms (formatted)
4. Checkbox: "I have read and accept all in-person terms"
5. Checkbox: "I will actively supervise this lesson"
6. Store consent record with lesson
7. Display to tutor: "Parental consent obtained"
```

**Timeline:** 1 week

---

## TESTING CHECKLIST

- [ ] Terms page loads without errors
- [ ] All internal links work (Privacy Policy, Cookie Policy, Contact)
- [ ] Mobile responsive (test on iPhone 12, Android)
- [ ] Metadata renders correctly (title, description, OG tags)
- [ ] Page appears in Google (after indexing)
- [ ] Footer links point to correct page
- [ ] Sections 3, 5, 6 are clearly readable (most critical)
- [ ] Contact email is functional
- [ ] PDF export works (if users print document)

---

## FAQ FOR STAKEHOLDERS

**Q1: Does this make A-Class legally immune from all liability?**  
A: No. The Terms protect A-Class from SOME liability (marketplace model, third-party conduct, indirect damages). A-Class is still liable for: gross negligence, fraud, data breaches, violations of POPIA, or knowing failure to implement basic safeguards (like background checks). These exceptions cannot be waived under SA law.

**Q2: What if a parent sues A-Class for tutor misconduct?**  
A: The Terms establish that: (1) A-Class conducts background checks as stated, (2) A-Class is not responsible for in-person lesson supervision, (3) Parent has duty to supervise and report concerns. Outcome depends on facts. If A-Class can show background check was done and Terms were accepted, defense is strongest.

**Q3: Can we require parents to waive all liability?**  
A: No. South African law does not allow waivers of: death/injury liability, fraud, gross negligence, or statutory rights (like POPIA). The Terms strike appropriate balance by: (1) being clear about what A-Class does/doesn't do, (2) placing supervision responsibility on parents, (3) requiring consent, and (4) establishing reporting mechanism.

**Q4: What if a tutor claims A-Class owes them employment benefits?**  
A: Terms clearly state tutors are independent contractors (Section 4.5). Section 11.5 clarifies no employment relationship. This should protect against employment claims, provided Terms are properly accepted before tutoring.

**Q5: When should this be reviewed by a lawyer?**  
A: Before deploying to production. Have a South African attorney (ideally one specializing in e-commerce or education law) review for any jurisdiction-specific issues or enforcement concerns.

---

## NEXT STEPS CHECKLIST

**Before Launch (Week 1):**

- [ ] Legal review by SA attorney
- [ ] Confirm arbitration clause viability
- [ ] Test page loading + mobile
- [ ] Deploy to staging environment
- [ ] Update footer navigation
- [ ] Add link in signup flow ("I agree to Terms")

**Immediately After Launch (Weeks 2-4):**

- [ ] Begin Age Verification feature
- [ ] Begin Parental Consent form
- [ ] Begin In-Person Lesson Consent checkbox
- [ ] Research background check vendors
- [ ] Start refund processing implementation

**Within 30 Days:**

- [ ] Background check integration live
- [ ] Refund processing live
- [ ] Dispute reporting endpoint live
- [ ] All feature implementations in production
- [ ] All database schema changes applied

**Within 60 Days:**

- [ ] Misconduct investigation SOP documented
- [ ] Support team trained
- [ ] Dispute resolution process live
- [ ] Monitor for Terms violations
- [ ] Implement feedback from real-world usage

---

## SUMMARY OF TERMS SECTIONS

| Section | Focus                              | Criticality     | Status                                                |
| ------- | ---------------------------------- | --------------- | ----------------------------------------------------- |
| 1       | Introduction & Acceptance          | Standard        | ✅ Complete                                           |
| 2       | Eligibility & Accounts             | Standard        | ✅ Complete                                           |
| **3**   | **Parental Responsibility**        | **🔴 CRITICAL** | ✅ Complete                                           |
| **4**   | **Tutor Responsibilities**         | **🔴 CRITICAL** | ✅ Complete (pending background check implementation) |
| **5**   | **In-Person Safety**               | **🔴 CRITICAL** | ✅ Complete (pending consent mechanism)               |
| **6**   | **Payments & Refunds**             | **🔴 CRITICAL** | ✅ Complete (pending code implementation)             |
| **7**   | **Platform Role & Disclaimer**     | **🔴 CRITICAL** | ✅ Complete                                           |
| 8       | User Conduct                       | Standard        | ✅ Complete                                           |
| 9       | Limitation of Liability            | Standard        | ✅ Complete                                           |
| 10      | Indemnification                    | Standard        | ✅ Complete                                           |
| 11      | Suspension & Termination           | Standard        | ✅ Complete                                           |
| 12      | Data Protection & POPIA            | Standard        | ✅ Complete                                           |
| 13      | Governing Law & Dispute Resolution | Standard        | ✅ Complete                                           |
| 14      | Changes to Terms                   | Standard        | ✅ Complete                                           |
| 15      | Contact Information                | Standard        | ✅ Complete                                           |

---

## CONCLUSION

A comprehensive, legally tailored Terms of Use has been created for A-Class that:

✅ Establishes clear parental responsibilities and consent mechanisms  
✅ Defines tutor accountability and conduct standards  
✅ Provides strong in-person lesson safety disclaimers  
✅ Establishes marketplace intermediary model for liability protection  
✅ Complies with POPIA and South African law  
✅ Sets forth payment, refund, and dispute resolution procedures  
✅ Protects A-Class through liability limitations (within legal bounds)  
✅ Establishes arbitration framework for dispute resolution

**Critical Next Steps:**

1. Legal review by South African attorney
2. Implement background checks (highest priority)
3. Implement refund processing (incomplete in code)
4. Implement parental consent mechanisms (in-person, age verification)
5. Monitor for compliance and violations

The Terms are ready for deployment and represent industry-best-practice for an MVP-stage tutoring platform serving minors.

---

**Document Completed:** February 2026  
**Status:** Ready for Legal Review & Production Deployment  
**Revisions:** Quarterly recommended, or upon major feature additions
