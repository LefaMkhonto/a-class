# TERMS OF USE - RISK ANALYSIS & COMPLIANCE AUDIT

## A-Class Online Tutoring Platform

**Audit Date:** February 2026  
**Jurisdiction:** South Africa  
**Analysis Scope:** Platform liability exposure, user protection mechanisms, legal compliance requirements  
**Platform Stage:** MVP (Minimum Viable Product)

---

## EXECUTIVE SUMMARY

A-Class operates as an online tutoring marketplace facilitating connections between parents/guardians, students (primarily minors), and tutors. The business model involves real-world risks inherent to educational marketplaces, particularly those serving minors. This risk analysis identifies key liability exposures and provides recommendations for comprehensive Terms of Use protections.

**Critical Risk Factors:**

🔴 **HIGH:** Minor protection and parental consent mechanisms  
🔴 **HIGH:** Tutor vetting and background check gaps  
🔴 **HIGH:** In-person lesson safety disclaimers required  
🟡 **MEDIUM:** Payment disputes and refund procedures not fully implemented  
🟡 **MEDIUM:** Content liability for user-uploaded documents  
🟡 **MEDIUM:** Tutor misconduct reporting and response procedures  
🟢 **LOW:** Platform liability limitation strategy (AS-IS marketplace model suitable)

---

## 1. PLATFORM LIABILITY EXPOSURE

### 1.1 Marketplace Intermediary Model

**A-Class Position:** Platform facilitates connections but does NOT:

- Directly employ tutors (independent contractor relationship)
- Guarantee tutor qualifications or background checks
- Directly control lesson content or curriculum
- Directly supervise in-person lessons
- Act as educational institution with institutional liability

**Legal Strategy:** A-Class operates as an **intermediary platform**, similar to Uber or Airbnb, which limits vicarious liability for user actions.

**Applicable Law:** South African common law principles of non-delict (tortious interference) and contractual limitation of liability principles.

### 1.2 Tutor Vetting Risk

**Current State:**  
✓ Tutor application form exists  
✓ PDF matric results uploaded  
? Background checks NOT mentioned in codebase  
? Criminal record verification NOT implemented  
? Qualifications verification NOT implemented  
? References checking NOT implemented

**Risk Exposure:**

| Scenario                                         | Likelihood | Impact       | Mitigation                                               |
| ------------------------------------------------ | ---------- | ------------ | -------------------------------------------------------- |
| Unqualified tutor teaches poorly                 | High       | Medium       | Disclose "AS-IS" basis; no guarantee of expertise        |
| Tutor with disciplinary history harasses student | Medium     | **CRITICAL** | Background checks required + insurance + Terms exclusion |
| Tutor misrepresents credentials                  | Medium     | Medium       | Verification process + liability waiver                  |
| Parent disputes lesson quality                   | High       | Low          | Refund policy; no quality guarantee                      |

**Recommendation:**

- ⚠️ **CRITICAL:** Implement mandatory background checks for all tutors before approval
- ⚠️ **TO IMPLEMENT:** Qualification verification process (contact varsity/school for degree validation)
- **TERM:** Clear disclaimer: "A-Class does not guarantee tutor qualifications or suitability"

### 1.3 Tutor Misconduct Risk

**Current State:**  
✓ Platform suspension/termination capability exists in code  
? No formal misconduct reporting mechanism documented  
? No investigation procedure documented  
? No communication protocol with affected parties

**Risk Exposure:**

| Risk                  | Description                                      | Current Mitigation           | Required Action                                               |
| --------------------- | ------------------------------------------------ | ---------------------------- | ------------------------------------------------------------- |
| Harassment            | Abusive messages to students or parents          | Account termination possible | Add formal reporting channel in Terms                         |
| Inappropriate conduct | Sexual misconduct, grooming behavior             | None documented              | Add background check requirement; define "serious misconduct" |
| Financial fraud       | Requesting direct payments; unauthorized charges | Tradesafe gateway mitigates  | Prohibit direct payments in Terms                             |
| Impersonation         | Using false identity to access platform          | Account verification missing | Require ID verification for tutors                            |

**Recommendation:**

- Define "serious misconduct" including harassment, fraud, inappropriate conduct
- Implement formal reporting mechanism (email, in-app form)
- Establish investigation timeline (e.g., "within 5 business days")
- Right to terminate without refund if misconduct confirmed
- Notification to affected parties if safety risk identified

### 1.4 In-Person Lesson Safety

**Current State:**  
✓ Platform supports both online and in-person lessons (schema shows no restriction)  
? NO explicit safety protocol documented  
? NO parental consent for in-person lessons documented  
? NO location/supervision requirements documented  
? NO stranger danger warnings documented

**Critical Risk Exposure:**

**Scenario 1: In-Person Lesson at Student's Home**

- Parent allows unknown tutor into home
- Potential for misconduct or theft
- Platform has NO visibility/control
- Student is minor with limited judgment

**Scenario 2: In-Person Lesson at Tutor's Location**

- Parent unaware of tutor's living situation
- Potential isolation of minor
- Potential for exploitation
- No background check of environment

**Scenario 3: Public Location Lessons**

- Safest but still requires parental awareness
- Parent must consent to specific location
- No Platform verification of suitability

**Risk Level:** 🔴 **CRITICAL** — In-person lessons with minors create HIGH liability exposure

**Recommendation:**

- **MANDATORY:** Explicit parental consent required for IN-PERSON lessons
- **MANDATORY:** Detailed in-person safety disclaimer in Terms
- **STRONGLY RECOMMENDED:** Background check for tutors conducting in-person lessons with minors
- **REQUIRED IN TERMS:** Statement that Platform is NOT responsible for safety of in-person interactions
- **RECOMMENDED:** Require tutors to provide home address/location; allow parent to view before accepting
- **RECOMMENDED:** Suggest parent introduce self to tutor; observe first lesson; have solo lessons only after trust established

---

## 2. MINOR-RELATED RISKS & POPIA COMPLIANCE

### 2.1 Data Protection for Minors (POPIA Section 8)

**Current State:**  
✓ Privacy Policy addresses minor data protection  
✓ Only parents/guardians can create student accounts  
✓ Email notifications sent to parent, not student  
? Age verification NOT documented  
? Parental consent mechanism NOT documented in legal terms

**POPIA Section 8 Requirements:**

- Parental consent required for minors (persons under 18)
- Processing must be in best interests of child
- Minimal data collection from minors
- No direct marketing to minors

**Compliance Status:**  
✅ **PARTIAL** — Privacy Policy covers; Terms must formalize

**Required in Terms:**

- Explicit statement: "Students must be under parental/guardian supervision"
- Parental consent as condition of use
- Data protection commitment specific to minors
- No direct contact with student for marketing without parental approval

### 2.2 Parental Responsibility for Minors

**Current State:**  
✓ Parent creates student account  
✓ Parent controls lesson enrollment  
✓ Parent receives payment notifications  
? Parent responsibility NOT formally defined  
? Parent duty to supervise NOT articulated

**Risks:**

- Parent may not actively supervise lessons
- Parent may be unaware of tutor's conduct
- Student may be vulnerable to exploitation
- Parent may dispute charges if unaware of lessons

**Required in Terms:**

- Parent represents they have authority to bind student
- Parent commits to supervising lessons (especially in-person)
- Parent responsible for monitoring student's progress and tutor conduct
- Parent obligated to report misconduct immediately
- Parent understands Terms of Use and Privacy Policy implications for minor

### 2.3 Age-Appropriate Protections

**Current State:**  
❌ NO age verification mechanism documented  
❌ NO terms describing minor protections

**Recommendation:**

- Add age field to student profile (verify with parent email)
- Define "student" as "any learner under 18 years old"
- Require parental email for all student accounts
- Explicit Terms language about minor protection

---

## 3. PAYMENT DISPUTES & REFUND RISK

### 3.1 Current Payment Flow (from Schema Analysis)

```
Parent pays via Tradesafe
    ↓
"recievedPay" table stores transaction
    ↓
Lesson confirmed by tutor
    ↓
"paymentsMade" table records tutor payout
    ↓
Tutor receives ~60% (example rate: student pays 125/hr, tutor gets 75/hr)
```

**Key Table Fields:**

- `recievedPay`: amount, price_per_hour, student_rate_used, tutor_rate_used, total_student_charge, total_tutor_payout, tradesafe_transaction_token
- `paymentsMade`: tutor_id, amount, hours_confirmed, tradesafe_transaction_token

### 3.2 Refund & Cancellation Current State

**Identified in Code:**
✓ `cancel-lesson.ts` exists — removes student from class  
⚠️ **TODO FOUND:** `// TODO: Add section to refund money if applicable`  
❌ **NOT IMPLEMENTED:** Refund logic  
❌ **NOT IMPLEMENTED:** Dispute resolution procedure  
❓ **UNCLEAR:** When refunds issued (before/after Tradesafe deduction)  
❓ **UNCLEAR:** Refund timeframe  
❓ **UNCLEAR:** Circumstances allowing refund (parent change of mind vs. tutor no-show)

### 3.3 Refund Risk Scenarios

| Scenario                           | Current Logic                            | Risk                                                     | Required Policy                                          |
| ---------------------------------- | ---------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| Parent cancels 24hrs before lesson | Membership deleted; no refund logic      | Money taken but no lesson provided                       | Define "cancellation window" (e.g., 24hrs = full refund) |
| Student sick day of lesson         | Membership deleted; no refund logic      | Parent loses payment even though lesson couldn't proceed | Right to reschedule within X days OR refund              |
| Tutor no-shows                     | Membership remains until manual deletion | Parent has lesson blocked but paid                       | Automatic refund + tutor suspended                       |
| Tutor cancels lesson               | Parent unaware; payment taken            | Parent loses money + tutor doesn't teach                 | Automatic notification + refund within X days            |
| Parent disputes charge             | Manual intervention required             | No documented dispute process                            | Formal dispute procedure required                        |

### 3.4 Refund Policy Recommendations

**Missing Implementation:**

```typescript
// REQUIRED: Implement refund logic in cancel-lesson.ts
// REQUIRED: Add refund_status to recievedPay table
// REQUIRED: Add dispute mechanism
```

**Recommended Policy Framework:**

**Cancellation Refund Schedule:**

- ≥24 hours before lesson: 100% refund
- 12-24 hours before: 50% refund
- <12 hours before: No refund (non-refundable)

**No-Show Scenarios:**

- Tutor no-shows: Automatic 100% refund + tutor account review
- Student no-shows (excused): Refund or reschedule within 7 days
- Student no-shows (unexcused): No refund

**Dispute Resolution:**

- Parent submits dispute within 30 days of lesson
- A-Class reviews evidence (lesson confirmation, tutor notes)
- Decision made within 5 business days
- If tutor error: Full refund; if parent error: No refund

**Refund Timeline:**

- Initial refund issued to Tradesafe within 3 business days
- Parent receives refund in bank account within 5-10 business days (bank dependent)
- Tradesafe processes reversals; A-Class cannot accelerate

### 3.5 Tradesafe Considerations

**Current State:**

- Tradesafe token stored in `profiles.tradesafe_token`
- Transaction tokens stored in `recievedPay.tradesafe_transaction_token`
- Tradesafe handles payment gateway + escrow

**Tradesafe Role:**

- Processes parent payment
- Escrows funds (typically 7 days)
- Releases to tutor after lesson completion
- Handles refund/reversal requests

**Terms Impact:**

- A-Class cannot control Tradesafe refund timeline
- Must disclose that refunds processed via Tradesafe (5-10 business days)
- Tradesafe fees may reduce available refund amount
- Tradesafe's terms apply to financial transactions (separate from A-Class Terms)

---

## 4. CONTENT LIABILITY RISK

### 4.1 User-Uploaded Content

**Current State:**  
✓ Tutors upload matric results (PDF files)  
✓ Files stored in Supabase Storage  
✓ `become-tutor.ts` handles uploads

**Risks:**

- Forged documents (fake matric results)
- Copyrighted educational materials uploaded
- Personal data in documents (student records, third-party info)
- Malware/executable files disguised as PDFs

**Recommendations:**

- Add Terms clause: "You represent documents are authentic"
- Add Terms clause: "You indemnify A-Class for forged documents"
- Add security: File type validation (PDFs only for matric results)
- Add Terms: "A-Class may reject suspicious documents"

### 4.2 Messaging & Communications

**Current State:**  
✓ Email notifications implemented (via Resend)  
✓ Lesson confirmation emails  
? **Unclear:** Are there direct messaging between parent/tutor? (Not evident in schema)

**If messaging exists:**

- Terms must prohibit harassment, threats, inappropriate content
- A-Class not liable for content in direct messages
- Right to remove/block abusive communications
- Reporting mechanism for inappropriate messages

**Recommendation:** Add Terms clause about acceptable communication conduct even if not currently implemented (for future expansion).

---

## 5. INTELLECTUAL PROPERTY & CURRICULUM RISK

### 5.1 Educational Content Ownership

**Current State:**  
? Not clear whether tutors need to provide lesson plans/materials  
? Not clear if tutors can use copyrighted textbooks during lessons

**Risks:**

- Tutor uses copyrighted exam papers without license
- A-Class platform includes guidance/curriculum that parent disputes
- Tutor claims Platform stole lesson plans
- Student creates derivative works based on tutor's teaching

**Recommendations:**

**In Terms:**

- "Tutors own their teaching methods and materials"
- "A-Class owns Platform and its content (website, UI, algorithms)"
- "Tutors grant A-Class limited license to use material for platform operation only"
- "Parents' access limited to personal, non-commercial use"

---

## 6. LIMITATION OF LIABILITY STRATEGY

### 6.1 Applicable South African Law

**Legal Framework:**

- South African common law recognizes freedom of contract
- Liability waivers enforceable IF:
  - Clearly communicated
  - Reasonable and not unconscionable
  - Don't exempt from gross negligence or willful misconduct
  - Don't exempt from statutory obligations

**Can A-Class Exclude Liability For:**
✅ YES: Indirect/consequential damages (lost profits, lost wages)  
✅ YES: Third-party user conduct (tutor misconduct not caused by A-Class)  
✅ YES: Technical failures/downtime (AS-IS availability)  
✅ YES: Market/commercial risks (tutor quality, refund disputes)  
❌ NO: Gross negligence (e.g., knowingly employing tutor with criminal record)  
❌ NO: Violations of law (e.g., POPIA data breaches)  
❌ NO: Physical harm to children (though can disclaim duty to supervise)

### 6.2 Recommended Liability Limitation Clauses

**Platform Disclaimer (AS-IS Model):**
"A-Class provides the Platform on an 'as-is' basis without warranties regarding tutor qualifications, lesson quality, or outcomes. We do not guarantee tutors will teach effectively or meet academic objectives."

**Third-Party Conduct:**
"A-Class is not responsible for tutor misconduct, harassment, or negligent teaching. Users choose to engage with tutors at their own risk. We provide tools to report and block inappropriate users."

**In-Person Lesson Disclaimer:**
"For in-person lessons, A-Class provides no supervision and assumes no responsibility for student safety. Parents must verify tutor identity, supervise initial interactions, and immediately report any concerning behavior."

**Limitation Cap:**
"A-Class's total liability for any claim is limited to refund of amounts paid for the specific lesson in dispute."

### 6.3 Insurance Considerations

**Recommended Insurance Types:**

- **Professional Liability:** Covers data breaches, policy failures (~R50-100k limit)
- **General Liability:** Covers bodily injury claims (~R2-5M limit)
- **Cyber Liability:** Covers hacking, data theft (~R500k-1M limit)
- **Employment Practices:** If A-Class staff employed (not tutors who are contractors)

**IMPORTANT:** Insurance may NOT cover certain excluded risks. Verify with broker before finalizing Terms.

---

## 7. USER CONDUCT & PROHIBITED ACTIVITIES

### 7.1 Specific Risks for Tutoring Platform

**Parent-Related Risks:**

- Non-payment or disputed charges
- Harassment of tutors
- Misuse of platform (e.g., "scouting" tutors to hire directly)
- Abuse of refund system

**Tutor-Related Risks:**

- Direct solicitation of students outside platform (bypass fees)
- Teaching unqualified students (e.g., university content to primary school student)
- Charging additional fees direct to parent (Tradesafe bypass)
- Reusing same tutor token for multiple accounts
- Grade inflation or unrealistic promises

**Student-Related Risks:**

- Impersonation (sibling logs in as student)
- Abuse of tutor (harassment, racist remarks)
- Recording lessons without consent (privacy violation)
- Discussing sensitive information unrelated to academics

### 7.2 Recommended Prohibited Activities for Terms

**Financial Fraud:**

- Requesting direct payment outside Tradesafe
- Creating duplicate accounts to double-dip on refunds
- Disputing charges without legitimate cause
- Charging without providing service

**Misconduct:**

- Harassment, threatening, or abusive behavior
- Sexual harassment or inappropriate advances
- Recording lessons without consent
- Sharing student/tutor contact info with third parties
- Impersonation or misrepresentation of identity/qualifications

**Platform Abuse:**

- Automated access or scraping of tutors' profiles
- Creating accounts to hire tutors directly (bypass A-Class)
- Posting spam, scams, or irrelevant content
- Attempting to hack or interfere with Platform

**Child Safety:**

- Inappropriate contact with minors (for tutors)
- Grooming behavior or inappropriate requests
- Soliciting personal info beyond academic needs

---

## 8. SUSPENSION & TERMINATION RISK

### 8.1 A-Class Termination Rights

**Current State:**  
✓ Code shows termination is possible  
? No documented criteria or timeline  
? No documented notice/appeal process

**Risks:**

- Arbitrary termination could expose A-Class to wrongful termination claim
- Lack of notice could be seen as unconscionable
- No appeal process = fairness issue for tutor

**South African Legal Standard:**

- Termination must be reasonable (not arbitrary)
- Employer must give notice OR payment in lieu (for employment contract)
- For services platform, can be more restrictive but must be clear in advance
- Should have appeal process for fairness

**Recommended Termination Policy:**

**Immediate Termination (No Refund) for:**

- Serious misconduct (harassment, fraud, safety risk)
- Illegal activity
- Violation of child safety terms
- Multiple confirmed policy breaches

**Suspension (30-day review) for:**

- Unres unresolved disputes
- Repeated policy violations
- Quality complaints (for tutors)

**Notice Required For:**

- General misconduct
- Repeated minor violations
- Inactivity (e.g., "accounts inactive for 1 year will be terminated with 30 days notice")

**Appeal Rights:**

- User can appeal within 14 days
- A-Class reviews appeal and provides decision within 5 business days
- User can request explanation of decision

### 8.2 Tutor Payment on Termination

**Current State:**  
❓ UNCLEAR: What happens to earned but unpaid amounts if tutor is terminated?  
❓ UNCLEAR: What happens to pending Tradesafe transactions?

**Scenario:**
Tutor is terminated for misconduct. Tutor has:

- Lesson confirmed 3 days ago (payment in Tradesafe escrow, not yet released)
- Unconfirmed lesson from 2 weeks ago (no payment record)
- Pending payout of R500 (should be paid next week)

**Recommendation:**

- Tutor receives payment for confirmed completed lessons
- Tutor loses payment for unconfirmed lessons
- Pending refunds processed as normal
- Clear Terms statement: "Termination for serious misconduct forfeits future earnings; past payments still honored"

---

## 9. DATA BREACH & SECURITY RISK

### 9.1 Current Security Posture

**From Privacy Policy & Cookie Audit:**
✅ httpOnly authentication cookies  
✅ HTTPS enforced  
✅ Supabase database with encryption  
✅ No client-side storage (XSS resistant)  
? No documented response plan for data breach  
? No documented breach notification timeline  
? No crisis communication protocol

**Personal Data at Risk:**

- Parent names, emails, phone numbers
- Student names, school info, subjects
- Tutor qualifications, bank details (for payouts)
- Payment information (Tradesafe handles, not A-Class)
- Lesson history

### 9.2 POPIA Breach Notification (Section 22)

**Requirement:**

- Must notify Information Regulator if breach causes/is likely to cause serious harm
- Notification within 30 days of becoming aware
- Must notify affected data subjects if breach materially affects them

**Recommended in Terms:**

- Commitment to POPIA compliance
- Notification timeline (30 days)
- What A-Class will communicate in breach notice
- Right for user to request details of breach

### 9.3 Data Deletion & Account Termination

**Current State:**  
✓ Account deletion capability (likely via Supabase Auth)  
? NO documented data retention timeline  
? NO documented deletion procedure  
? NO documented backup deletion policy

**POPIA Requirement:**

- Data must be deleted when no longer needed for purpose
- User has right to delete their account
- Must comply with legal hold requirements (e.g., tax records for 5 years)

**Recommended Policy:**

- User can request account deletion anytime
- A-Class deletes within 30 days (except legally required retentions)
- Payment records retained for 5 years (tax/accounting compliance)
- Backup copies deleted within 90 days
- User notified of data deletion completion

---

## 10. DISPUTE RESOLUTION CONSIDERATIONS

### 10.1 South African Consumer Context

**Applicable Law:**

- National Credit Act (for credit transactions, not tutoring fees)
- Consumer Protection Act (general protections)
- POPIA (data protection)
- Common law contract/tort principles

**Jurisdictional Considerations:**

- Existing Terms specify South Africa / Johannesburg arbitration
- Arbitration Foundation of Southern Africa (AFSA) Commercial Rules
- Reasonable for B2C and B2B transactions

### 10.2 Minor Dispute Special Considerations

**Issue:** If student is minor and dispute arises, who does A-Class communicate with?

- Always the parent/guardian
- Parent has legal authority to settle disputes on minor's behalf
- A-Class should never communicate dispute directly to minor

**Recommendation:**

- "For users who are minors: disputes must be brought by parent/guardian only"
- "A-Class will communicate with parental contact, not student"

### 10.3 Payment Processor Disputes

**If Parent Disputes Charge with Bank/Tradesafe:**

- Bank may issue chargeback (~30-90 day process)
- Tradesafe typically sides with A-Class if transaction properly authorized
- A-Class should have evidence: lesson confirmation, tutor notes, payment record
- May need to dispute chargebacks with evidence

**Recommendation:**

- Retain lesson confirmation records
- Tutor notes about lesson duration (admin verification)
- Screenshots of tutor confirmation

---

## 11. CRITICAL ITEMS REQUIRING DEVELOPER CONFIRMATION

| Item | Current Status | Required Action | Owner |
|------||---|----------|
| Background checks for tutors | NOT FOUND in codebase | Implement mandatory pre-approval checks | Development + Legal |
| Refund processing logic | Exists but incomplete (TODO comment) | Complete implementation with Tradesafe refund handling | Development |
| In-person lesson consent | Not documented | Add parental consent mechanism/form | Product + Legal |
| Age verification | Not documented | Add age field to student profile; require parent email | Development |
| Dispute reporting mechanism | Not found | Implement email/form for reporting misconduct | Product |
| Misconduct investigation process | Not documented | Document and implement SOP | Operations |
| Data deletion procedure | Not documented | Implement account deletion endpoint + retention policy | Development |
| Messaging/Direct contact | Unclear if implemented | Clarify current PM capabilities; add Terms if exists | Product |
| Payment disputes workflow | Not found | Implement formal dispute submission + review process | Operations + Development |
| Tutor verification documents | Only matric results; no ID | Add ID verification + degree verification process | Product |

---

## 12. RECOMMENDED SECTION-BY-SECTION TERMS STRUCTURE

For comprehensive Terms of Use document (provided separately):

1. **Introduction & Acceptance**
2. **Eligibility & Account Responsibility**
3. **Parental Responsibility for Minors** ← NEW & CRITICAL
4. **Tutor Responsibilities & Vetting** ← NEW & CRITICAL
5. **Lesson Conduct & Safety** ← NEW & CRITICAL (esp. in-person)
6. **Payments, Fees & Refunds** ← EXPANDED with implementation details
7. **Cancellations & Rescheduling** ← NEW
8. **Platform Role & Disclaimer** ← CRITICAL (intermediary model)
9. **User Conduct & Prohibited Activities** ← EXPANDED for tutoring risks
10. **Intellectual Property**
11. **Limitation of Liability** ← CRITICAL (AS-IS model)
12. **Indemnification** ← CRITICAL
13. **Suspension & Termination** ← EXPANDED with fairness provisions
14. **Data Protection & POPIA Compliance** ← Cross-reference to Privacy Policy
15. **Miscellaneous** (governing law, amendments, severability, contact)

---

## 13. COMPLIANCE SCORECARD

| Area                     | Current                   | Required                                             | Gap      | Priority  |
| ------------------------ | ------------------------- | ---------------------------------------------------- | -------- | --------- |
| **Minor Protection**     | Partial (Privacy Policy)  | Formal Terms clauses                                 | Medium   | 🔴 HIGH   |
| **Parental Consent**     | Manual process            | Documented consent mechanism                         | High     | 🔴 HIGH   |
| **Tutor Vetting**        | Application only          | Background checks required                           | High     | 🔴 HIGH   |
| **In-Person Safety**     | No explicit policy        | Detailed disclaimer + parental consent               | Critical | 🔴 HIGH   |
| **Refund Policy**        | Code incomplete (TODO)    | Full implementation + Terms clause                   | Critical | 🔴 HIGH   |
| **Dispute Resolution**   | Arbitration clause exists | Add payment dispute process                          | Medium   | 🟡 MEDIUM |
| **Misconduct Reporting** | No formal mechanism       | Email/form reporting + investigation SOP             | Medium   | 🟡 MEDIUM |
| **Content Liability**    | Generic IP clause         | Specific tutor content disclaimer                    | Low      | 🟢 LOW    |
| **Termination Rights**   | Technical capability      | Fair termination policy + appeal rights              | Medium   | 🟡 MEDIUM |
| **Data Deletion**        | Possible via Auth         | Documented process + retention policy                | Medium   | 🟡 MEDIUM |
| **POPIA Compliance**     | Privacy Policy complete   | Cross-reference in Terms; breach notification clause | Low      | 🟢 LOW    |

---

## 14. NEXT STEPS FOR IMPLEMENTATION

### Phase 1 (Weeks 1-2): CRITICAL UPDATES

- [ ] Review and confirm tutor vetting requirements with management
- [ ] Plan background check integration (vendor selection, cost)
- [ ] Draft in-person lesson consent form
- [ ] Draft comprehensive Terms of Use with all sections

### Phase 2 (Weeks 3-4): CODE IMPLEMENTATION

- [ ] Implement refund logic in `cancel-lesson.ts`
- [ ] Add age field to student profile
- [ ] Implement misconduct reporting endpoint
- [ ] Add parental consent mechanism

### Phase 3 (Weeks 5-6): LEGAL & PROCESS

- [ ] Legal review of Terms by qualified SA attorney
- [ ] Update Privacy Policy cross-references
- [ ] Document misconduct investigation procedure
- [ ] Document data deletion procedure
- [ ] Implement Terms acceptance in signup flow

### Phase 4 (Ongoing): OPERATIONS

- [ ] Train support team on misconduct handling
- [ ] Implement dispute tracking system
- [ ] Monitor for Terms violations
- [ ] Annual Terms review and update

---

**Risk Analysis Completed By:** Compliance Audit System  
**Date:** February 2026  
**Confidence Level:** HIGH (Analysis based on codebase review + schema audit)  
**Next Review:** Upon major feature additions (messaging, file sharing, video platform, etc.)

---

## Appendix A: South African Legal References

1. **Protection of Personal Information Act No. 4 of 2013 (POPIA)**

   - Section 8: Processing of personal information of children
   - Section 22: Notification of security compromises
   - Section 6(1)(b): Lawfulness of processing (contractual necessity)

2. **Consumer Protection Act No. 68 of 2008**

   - General consumer protections (applies to tutoring services)
   - Risk allocation between supplier (A-Class) and consumer (parent/tutor)

3. **Common Law Principles**

   - Delict (tort) and negligence liability
   - Unconscionable contract clauses (enforceability limits)
   - Freedom of contract with good faith obligations

4. **Applicable Case Law**

   - South African liability limitation clauses must be clear and reasonable
   - Gross negligence and willful misconduct cannot be excluded
   - Electronic signatures valid under common law

5. **Private International Law**
   - Parties can choose governing law (South Africa specified)
   - Arbitration valid and enforceable in South Africa
   - Jurisdiction clause enforceable for South African businesses
