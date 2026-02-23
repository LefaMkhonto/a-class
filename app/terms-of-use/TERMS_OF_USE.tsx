/**
 * TERMS OF USE FOR A-CLASS TUTORING PLATFORM
 *
 * Jurisdiction: South Africa
 * Effective Date: February 2026
 * Compliance: POPIA, South African Consumer Protection Act, Common Law
 *
 * This component provides comprehensive Terms of Use for an online tutoring marketplace
 * serving minors, with strong focus on parental responsibility, tutor accountability,
 * and in-person lesson safety disclaimers.
 *
 * Key Features:
 * - Parental consent & responsibility for minors (POPIA Section 8)
 * - Marketplace intermediary model (limits A-Class vicarious liability)
 * - In-person lesson safety disclaimers
 * - Payment & refund policies
 * - Non-discrimination & conduct rules
 * - South African arbitration clause
 */

import React from "react";
import Link from "next/link";

export default function TermsOfUseComponent() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-lg p-8 md:p-12">
        {/* Header */}
        <div className="border-b border-gray-300 pb-8 mb-10">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Terms of Use
          </h1>
          <p className="text-lg text-gray-700 mb-4">
            <strong>A-Class Online Tutoring Platform</strong>
          </p>
          <div className="bg-blue-50 border-l-4 border-blue-600 p-4">
            <p className="text-sm text-gray-800 mb-2">
              <strong>Last Updated:</strong> February 2026
              <br />
              <strong>Jurisdiction:</strong> South Africa
              <br />
              <strong>Legal Framework:</strong> POPIA, South African Common Law
            </p>
            <p className="text-sm text-red-700 font-semibold mt-3">
              ⚠️ <strong>IMPORTANT:</strong> Please read these Terms carefully.
              By accessing or using A-Class, you agree to be bound by all terms
              and conditions below. If you do not agree, you must not use the
              Platform.
            </p>
          </div>
        </div>

        {/* Section 1: Introduction & Acceptance */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-blue-100 text-blue-800 rounded-full w-10 h-10 flex items-center justify-center mr-4 text-lg font-bold">
              1
            </span>
            Introduction & Acceptance of Terms
          </h2>
          <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
            <p>
              <strong>A-Class Tutoring</strong> (&quot;we,&quot; &quot;us,&quot;
              &quot;our,&quot; or &quot;A-Class&quot;) operates an online
              tutoring platform (the &quot;Platform&quot;) that connects
              parents/guardians, students, and tutors for educational services.
            </p>
            <p>
              These Terms of Use (&quot;Terms&quot;) constitute a legally
              binding agreement between you and A-Class. By registering,
              accessing, or using the Platform in any way, you represent that:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>You have read and understood these Terms</li>
              <li>You agree to be bound by these Terms</li>
              <li>
                You have the legal right and authority to enter into this
                agreement
              </li>
              <li>You will comply with all applicable laws and regulations</li>
            </ul>
            <p>
              <strong className="text-red-600">
                IF YOU DO NOT AGREE WITH THESE TERMS, YOU MUST NOT USE THE
                PLATFORM AND MUST DISCONTINUE IMMEDIATELY.
              </strong>
            </p>
            <p className="text-sm italic text-gray-600">
              We reserve the right to modify these Terms at any time. Changes
              become effective immediately upon posting. Continued use after
              changes constitutes acceptance. We will attempt to notify you of
              material changes via email.
            </p>
          </div>
        </section>

        {/* Section 2: Eligibility & Account Responsibility */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-blue-100 text-blue-800 rounded-full w-10 h-10 flex items-center justify-center mr-4 text-lg font-bold">
              2
            </span>
            Eligibility & Account Responsibility
          </h2>
          <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
            <h3 className="text-xl font-semibold text-gray-800">
              2.1 Account Eligibility
            </h3>
            <p>To create an account on A-Class, you must be:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Parent/Guardian Account:</strong> 18 years or older AND
                have legal authority to bind minors to this agreement
              </li>
              <li>
                <strong>Tutor Account:</strong> 18 years or older AND agree to
                background verification (if teaching minors)
              </li>
            </ul>
            <p>
              Students cannot create their own accounts. Only parents/guardians
              may create and manage student accounts.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              2.2 Account Information & Accuracy
            </h3>
            <p>You agree to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                Provide accurate, current, and complete information during
                registration
              </li>
              <li>Update your information immediately if it changes</li>
              <li>Maintain the confidentiality of your password</li>
              <li>Not share your account with others</li>
              <li>
                Accept full responsibility for all activities under your account
              </li>
            </ul>
            <p>
              If you provide false or misleading information, we reserve the
              right to suspend or terminate your account immediately without
              refund.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              2.3 Account Security
            </h3>
            <p>
              You are responsible for all activity on your account. A-Class is
              not liable for:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Unauthorized access if you share your password</li>
              <li>
                Losses from compromised accounts (practice good password
                security)
              </li>
              <li>
                Fraudulent transactions if you authorized the person with access
              </li>
            </ul>
            <p>
              Immediately notify us at{" "}
              <a
                href="mailto:support@a-class-tutoring.co.za"
                className="text-blue-600 hover:underline"
              >
                support@a-class-tutoring.co.za
              </a>{" "}
              if you suspect unauthorized account access.
            </p>
          </div>
        </section>

        {/* Section 3: PARENTAL RESPONSIBILITY FOR MINORS */}
        <section className="mb-12 border-2 border-red-200 bg-red-50 p-6 rounded-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-red-100 text-red-800 rounded-full w-10 h-10 flex items-center justify-center mr-4 text-lg font-bold">
              3
            </span>
            Parental Responsibility for Minors (CRITICAL)
          </h2>
          <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
            <div className="bg-yellow-100 border-l-4 border-yellow-600 p-4 mb-4">
              <p className="font-semibold text-yellow-900">
                ⚠️ This section is mandatory under POPIA (Protection of Personal
                Information Act) Section 8 and South African law protecting
                minors.
              </p>
            </div>

            <h3 className="text-xl font-semibold text-gray-800">
              3.1 parental Authority & Consent
            </h3>
            <p>
              <strong>
                By creating a student account, you represent and warrant that:
              </strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                You are the parent, legal guardian, or have express authority to
                bind the student
              </li>
              <li>The student is under 18 years old</li>
              <li>
                You have reviewed and accept these Terms on the student's behalf
              </li>
              <li>
                You have informed the student that tutoring services are
                available through A-Class
              </li>
              <li>
                You consent to collection and use of the student's personal
                information as described in our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-blue-600 hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
            <p>
              A-Class will not directly contact or communicate with the minor
              except through parental/guardian email address.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              3.2 Duty to Supervise & Monitor
            </h3>
            <p>
              <strong>As the parent/guardian, you agree to:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Actively supervise lessons</strong> — especially for
                online and first-time in-person sessions
              </li>
              <li>
                <strong>Review lesson notes</strong> from the tutor to track
                progress
              </li>
              <li>
                <strong>Monitor communications</strong> between tutor and
                student for appropriateness
              </li>
              <li>
                <strong>Verify tutor identity</strong> before first meeting
                (video call recommended)
              </li>
              <li>
                <strong>Report misconduct IMMEDIATELY</strong> if you observe
                anything inappropriate
              </li>
              <li>
                <strong>Maintain regular contact</strong> with your child about
                their tutoring experience
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              3.3 Age-Appropriate Tutoring
            </h3>
            <p>You agree that:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                Lessons will be age-appropriate and designed for the student's
                grade level
              </li>
              <li>
                You will inform the tutor of any special needs, learning
                disabilities, or behavioral concerns
              </li>
              <li>
                You understand that A-Class does not verify tutor subject-matter
                expertise beyond submitted credentials
              </li>
              <li>
                It is your responsibility to assess whether a specific tutor is
                suitable for your child
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              3.4 Prohibition on Direct Contact
            </h3>
            <p>
              <strong>You agree NOT to:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                Give the minor your personal phone number or direct contact
                information
              </li>
              <li>
                Request the student's personal contact details beyond what the
                parent provides
              </li>
              <li>
                Initiate private communication with the minor outside the
                Platform
              </li>
            </ul>
            <p>
              Any direct contact requests (from tutor to student) must be
              approved by the parent and documented on the Platform.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              3.5 Limitation of Liability for Parental Breach
            </h3>
            <p>
              <strong>
                A-Class is NOT responsible for harm resulting from:
              </strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Your failure to supervise lessons</li>
              <li>Your failure to communicate concerns to A-Class</li>
              <li>
                Your choice to allow in-person lessons without proper
                precautions
              </li>
              <li>Educational outcomes or academic performance</li>
            </ul>
            <p>
              <strong>
                If you breach your supervision duties, you agree to indemnify
                A-Class against claims arising from your breach.
              </strong>
            </p>
          </div>
        </section>

        {/* Section 4: TUTOR RESPONSIBILITIES & VETTING */}
        <section className="mb-12 border-2 border-orange-200 bg-orange-50 p-6 rounded-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-orange-100 text-orange-800 rounded-full w-10 h-10 flex items-center justify-center mr-4 text-lg font-bold">
              4
            </span>
            Tutor Responsibilities & Vetting
          </h2>
          <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
            <h3 className="text-xl font-semibold text-gray-800">
              4.1 Tutor Application & Verification
            </h3>
            <p>To become a tutor on A-Class, you must:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Be at least 18 years old</li>
              <li>
                Submit accurate educational credentials (matric results, degree
                certificates)
              </li>
              <li>Submit proof of identity verification</li>
              <li>
                Consent to background checks (if teaching minors) — see section
                4.2
              </li>
              <li>Provide accurate banking information for payouts</li>
              <li>Agree to this Terms of Use</li>
            </ul>
            <p>
              <strong>
                A-Class reserves the right to reject any tutor application
                without providing reasons.
              </strong>
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              4.2 Background Checks & Safety Verification
            </h3>
            <p>
              <strong>If you are applying to tutor students under 18:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>You authorize A-Class to conduct criminal record checks</li>
              <li>
                You authorize verification of educational credentials with
                issuing institutions
              </li>
              <li>
                You represent that you have no criminal conviction for violence,
                sexual offenses, or crimes against children
              </li>
              <li>Any false information disqualifies you permanently</li>
            </ul>
            <p>
              <strong className="text-red-700">IMPORTANT:</strong> A-Class
              background checks are for risk mitigation only. They do not
              guarantee safety or suitability. Parents remain responsible for
              assessing tutor appropriateness.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              4.3 Tutor Code of Conduct
            </h3>
            <p>
              <strong>As a tutor, you agree to:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Teach honestly & competently</strong> — only in
                subjects/grades you are qualified for
              </li>
              <li>
                <strong>Be punctual</strong> — start lessons on time and give
                proper notice for cancellations (≥24 hours preferred)
              </li>
              <li>
                <strong>Maintain professionalism</strong> — appropriate
                language, attire, and boundaries
              </li>
              <li>
                <strong>Respect student privacy</strong> — do not share student
                information with third parties
              </li>
              <li>
                <strong>Avoid conflicts of interest</strong> — do not solicit
                direct payments or attempt to hire students outside A-Class
              </li>
              <li>
                <strong>Report concerns</strong> — if you notice child
                protection concerns, report immediately to A-Class
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              4.4 Prohibited Tutor Conduct
            </h3>
            <p>
              <strong>Tutors must NOT:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Request direct payment outside Tradesafe (fee evasion)</li>
              <li>
                Communicate with student outside the Platform without parental
                consent
              </li>
              <li>
                Collect personal information beyond academic needs (address,
                phone, social media)
              </li>
              <li>Engage in harassment, threats, or inappropriate conduct</li>
              <li>
                Use lesson time for unrelated purposes (personal employment
                recruiting, sales pitches)
              </li>
              <li>Engage in sexual or romantic conduct with students</li>
              <li>
                Arrive at student's home under the influence of alcohol or drugs
              </li>
              <li>Use lessons as pretext for unsupervised access to minors</li>
            </ul>
            <p>
              <strong>
                Violation of these rules results in immediate account
                termination and forfeiture of pending earnings.
              </strong>
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              4.5 No Employment Relationship
            </h3>
            <p>
              <strong>Important Legal Clarification:</strong> Tutors are{" "}
              <strong>independent contractors</strong>, not A-Class employees.
              You:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                Are responsible for your own tax, insurance, and regulatory
                compliance
              </li>
              <li>Set your own rates (within A-Class pay structure)</li>
              <li>Control your own schedule and lesson methods</li>
              <li>
                Are not entitled to employee benefits, leave, or protections
              </li>
            </ul>
            <p>
              This is strictly a platform-facilitation arrangement. A-Class is
              not your employer.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              4.6 Limitation of Liability (Tutors)
            </h3>
            <p>
              <strong>Tutors acknowledge that:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                A-Class does not supervise your teaching or lesson quality
              </li>
              <li>
                A-Class does not guarantee student engagement, progress, or
                academic success
              </li>
              <li>
                You are solely responsible for your professional conduct and
                lesson delivery
              </li>
              <li>
                Parents' ability to rate and review you is the primary quality
                control mechanism
              </li>
              <li>Repeated poor reviews may result in account suspension</li>
            </ul>
          </div>
        </section>

        {/* Section 5: LESSON CONDUCT & IN-PERSON SAFETY */}
        <section className="mb-12 border-2 border-purple-200 bg-purple-50 p-6 rounded-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-purple-100 text-purple-800 rounded-full w-10 h-10 flex items-center justify-center mr-4 text-lg font-bold">
              5
            </span>
            Lesson Conduct & In-Person Safety (CRITICAL)
          </h2>
          <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
            <h3 className="text-xl font-semibold text-gray-800">
              5.1 Online Lesson Safety
            </h3>
            <p>For online lessons via video call:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                Parents should ensure appropriate lesson environment (quiet
                space, minimal distractions)
              </li>
              <li>Parent should remain nearby during early lessons</li>
              <li>
                Record lessons if using third-party video platform (notify
                parent & tutor)
              </li>
              <li>
                Report immediately if tutor requests inappropriate interaction
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              5.2 IN-PERSON LESSONS — CRITICAL SAFETY DISCLAIMER
            </h3>
            <div className="bg-red-100 border-2 border-red-600 p-4 my-4 rounded">
              <p className="font-bold text-red-900 text-lg mb-2">
                ⚠️ IMPORTANT SAFETY NOTICE
              </p>
              <p className="text-red-800 mb-4">
                <strong>
                  A-CLASS HAS NO CONTROL OVER IN-PERSON LESSONS AND ASSUMES NO
                  RESPONSIBILITY FOR STUDENT SAFETY IN IN-PERSON SETTINGS.
                </strong>
              </p>
              <p className="text-red-800">
                In-person lessons occur entirely outside A-Class's supervision.
                Parents assume all responsibility for assessing safety and
                appropriateness.
              </p>
            </div>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              5.3 parental Consent for In-Person Lessons
            </h3>
            <p>
              <strong>Before allowing any in-person lesson, you MUST:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                Explicitly consent on the Platform (required during booking)
              </li>
              <li>
                Know the tutor's identity (video introduction recommended)
              </li>
              <li>
                Know the lesson location (home, tuition center, public location)
              </li>
              <li>
                Have done independent due diligence on the tutor (social media,
                references)
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              5.4 Lesson Location Safety Guidelines
            </h3>
            <p>
              <strong>OPTION 1: Student's Home</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Parent should be present in the home</li>
              <li>Lesson should be in common area, not student's bedroom</li>
              <li>Parent should check in on the student regularly</li>
              <li>Parent should introduce themselves to tutor</li>
              <li>
                Consider virtual introduction (video call) before first meeting
              </li>
            </ul>

            <p className="mt-4">
              <strong>OPTION 2: Tutor's Home/Location</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                Parent must visit location and assess safety before lessons
                begin
              </li>
              <li>
                Location should be clean and appropriate for educational
                purposes
              </li>
              <li>Prefer locations with outside foot traffic (not isolated)</li>
              <li>Parent should have opportunity to pick child up/drop off</li>
              <li>
                Parent should ask about presence of other people in the home
              </li>
              <li>
                <strong>RED FLAGS:</strong> Tutor insists on locked door,
                discourages parental visits, limits direct contact
              </li>
            </ul>

            <p className="mt-4">
              <strong>
                OPTION 3: Public Location (Tuition Center, Library, Café)
              </strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Safest option</li>
              <li>
                Prefer locations with staff present and other people around
              </li>
              <li>If at café, parent can sit nearby</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              5.5 Tutor Conduct During In-Person Lessons
            </h3>
            <p>
              <strong>Parents should be alert for these RED FLAGS:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Tutor isolates student from parental supervision</li>
              <li>
                Tutor requests physical contact (massage, hugs) that seems
                unnecessary
              </li>
              <li>Tutor discusses inappropriate topics or jokes</li>
              <li>Tutor takes photos/videos without parental consent</li>
              <li>
                Tutor requests student's social media, phone number, or personal
                info
              </li>
              <li>Tutor comments on student's appearance/body</li>
              <li>Tutor gives expensive gifts without parental knowledge</li>
              <li>
                Tutor requests private communication (WhatsApp, calls) without
                parental awareness
              </li>
            </ul>

            <p className="mt-4 font-bold text-red-700">
              <strong>
                IF YOU NOTICE ANY OF THESE SIGNS, IMMEDIATELY CANCEL THE LESSON
                AND REPORT TO A-CLASS AT{" "}
                <a
                  href="mailto:support@a-class-tutoring.co.za"
                  className="underline"
                >
                  support@a-class-tutoring.co.za
                </a>
              </strong>
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              5.6 A-Class Liability Disclaimer (In-Person)
            </h3>
            <p>
              <strong>BY AUTHORIZING IN-PERSON LESSONS, YOU AGREE THAT:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                A-Class has NO CONTROL over in-person lesson environments or
                interactions
              </li>
              <li>
                A-Class is NOT responsible for tutor conduct during in-person
                lessons
              </li>
              <li>A-Class is NOT responsible for safety of lesson locations</li>
              <li>
                A-Class is NOT responsible for student safety, injury, theft, or
                harm during in-person lessons
              </li>
              <li>
                YOU (the parent) assume ALL RISK and responsibility for
                in-person interaction safety
              </li>
              <li>
                You have obligation to conduct independent due diligence on
                tutor appropriateness
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              5.7 Recording Lessons & Privacy
            </h3>
            <p>
              <strong>For lessons involving minors:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                Recording (audio/video) requires explicit consent from ALL
                parties (parent, tutor, student)
              </li>
              <li>Do NOT record without notifying participants</li>
              <li>
                Do NOT share recordings with third parties without consent
              </li>
              <li>Do NOT post recordings to social media</li>
              <li>
                Violating recording rules may result in account suspension and
                legal action
              </li>
            </ul>
          </div>
        </section>

        {/* Section 6: PAYMENTS, FEES & REFUNDS */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-blue-100 text-blue-800 rounded-full w-10 h-10 flex items-center justify-center mr-4 text-lg font-bold">
              6
            </span>
            Payments, Fees & Refunds
          </h2>
          <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
            <h3 className="text-xl font-semibold text-gray-800">
              6.1 Payment Processing
            </h3>
            <p>
              <strong>Payment Terms:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Parents pay via Tradesafe (secure payment gateway)</li>
              <li>Payment is due before or on the lesson date</li>
              <li>Tutor is not paid until lesson is confirmed as completed</li>
              <li>
                Tutor receives approximately 60% of payment; A-Class retains
                ~40% as platform fee
              </li>
              <li>All prices displayed in South African Rand (ZAR)</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              6.2 REFUND POLICY
            </h3>
            <p>
              <strong>Cancellation Refund Schedule:</strong>
            </p>
            <div className="bg-gray-100 p-4 rounded border border-gray-300 mt-2">
              <table className="w-full text-sm">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="text-left p-2 border">Notice Period</th>
                    <th className="text-left p-2 border">Refund Status</th>
                    <th className="text-left p-2 border">Details</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-2 border">≥24 hours before</td>
                    <td className="p-2 border text-green-700 font-bold">
                      100% Refund
                    </td>
                    <td className="p-2 border">
                      Full refund to original payment method
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-2 border">12-24 hours</td>
                    <td className="p-2 border text-yellow-700 font-bold">
                      50% Refund
                    </td>
                    <td className="p-2 border">
                      50% refunded; 50% retained as cancellation fee
                    </td>
                  </tr>
                  <tr>
                    <td className="p-2 border">&lt;12 hours / no-show</td>
                    <td className="p-2 border text-red-700 font-bold">
                      No Refund
                    </td>
                    <td className="p-2 border">
                      Non-refundable; payment forfeited
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              6.3 Circumstances Allowing Refunds
            </h3>
            <p>
              <strong>100% Refund Issued If:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Parent cancels with ≥24 hours notice</li>
              <li>
                Student becomes ill (requires notification before lesson time)
              </li>
              <li>
                Tutor abandons lesson/no-shows (tutor also forfeits payout)
              </li>
              <li>
                Lesson cannot proceed due to technical issues (for online
                lessons)
              </li>
              <li>
                Agreed-upon rescheduling between parent and tutor (no refund;
                lesson moved to new date)
              </li>
            </ul>

            <p className="mt-4">
              <strong>NO Refund Issued If:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Parent cancels with &lt;12 hours notice</li>
              <li>Student simply doesn't want to attend</li>
              <li>
                Student is dissatisfied with lesson quality (use dispute
                resolution instead)
              </li>
              <li>
                Student claims they didn't authorize the booking (responsibility
                on parent)
              </li>
              <li>
                Parent initially forgets about scheduled lesson but cancels
                after
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              6.4 Refund Processing Timeline
            </h3>
            <p>
              <strong>Refund Process:</strong>
            </p>
            <ol className="list-decimal list-inside space-y-2 ml-4">
              <li>
                A-Class submits refund request to Tradesafe within 3 business
                days of approved cancellation
              </li>
              <li>
                Tradesafe processes reversal (typically 5-7 business days)
              </li>
              <li>
                Parent's bank processes the credit (additional 2-5 business
                days)
              </li>
              <li>
                <strong>Total timeline:</strong> 10-15 business days from
                cancellation approval
              </li>
            </ol>
            <p className="text-sm italic mt-2">
              Note: A-Class cannot accelerate bank processing times. Delays
              beyond 15 days should be discussed with your bank.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              6.5 Tradesafe Fees & Payment Deductions
            </h3>
            <p>
              <strong>Important:</strong> Tradesafe charges transaction fees
              (typically 2-3% + fixed amount). These fees are:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Deducted from parent's payment amount</li>
              <li>NOT refunded even if lesson is later canceled</li>
              <li>Shared cost between parent and tutor</li>
            </ul>

            <p className="mt-4">
              <strong>Example:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Parent pays: R100 for lesson</li>
              <li>Tradesafe fee: -R3</li>
              <li>Amount to A-Class/Tutor: R97</li>
              <li>Tutor receives: ~R58 (60% of R97)</li>
              <li>A-Class retains: ~R39 (40% of R97)</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              6.6 Tutor Payouts & Payment Schedule
            </h3>
            <p>
              <strong>Tutor Payout Terms:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Tutors are paid only for confirmed, completed lessons</li>
              <li>Tutor must confirm lesson completion within 24 hours</li>
              <li>
                Payments are subject to Tutor Responsibility standards (Section
                4)
              </li>
              <li>
                Payouts typically occur weekly or monthly (depending on tutor
                tier)
              </li>
              <li>
                Tutor must maintain valid banking information for payouts to
                process
              </li>
              <li>
                Tutors with pending disputes/investigations do not receive
                payments until resolved
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              6.7 Dispute Resolution for Payment Disputes
            </h3>
            <p>
              <strong>
                If a parent disputes a charge (refund request), the process is:
              </strong>
            </p>
            <ol className="list-decimal list-inside space-y-2 ml-4">
              <li>
                Parent submits dispute request within 30 days of lesson date
              </li>
              <li>
                A-Class reviews evidence: lesson confirmation email, tutor
                notes, payment record
              </li>
              <li>A-Class contacts tutor for their account of lesson</li>
              <li>Decision made within 5 business days</li>
              <li>
                If parent wins dispute: Full refund issued to Tradesafe
                (processed within 3 days)
              </li>
              <li>If tutor wins dispute: No refund; tutor payment stands</li>
              <li>If inconclusive: May offer 50% refund as compromise</li>
            </ol>

            <p className="text-sm italic mt-4">
              <strong>Note:</strong> Disputing with your bank (chargeback)
              instead of using this process may result in account suspension.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              6.8 No Hidden Fees
            </h3>
            <p>
              A-Class is transparent about fees. The parent price displayed is
              the total cost. No additional fees will be charged beyond the
              displayed price (except Tradesafe's standard payment gateway fees,
              which are disclosed).
            </p>
          </div>
        </section>

        {/* Section 7: Platform Role & Disclaimer */}
        <section className="mb-12 border-2 border-green-200 bg-green-50 p-6 rounded-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-green-100 text-green-800 rounded-full w-10 h-10 flex items-center justify-center mr-4 text-lg font-bold">
              7
            </span>
            Platform Role & Disclaimer (MARKETPLACE CLAUSE)
          </h2>
          <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
            <h3 className="text-xl font-semibold text-gray-800">
              7.1 A-Class is a Marketplace, Not an Employer
            </h3>
            <p>
              <strong>Critical Legal Clarification:</strong>
            </p>
            <p>
              A-Class is a{" "}
              <strong>platform that facilitates connections</strong> between
              parents and tutors. We are NOT:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>An educational institution</li>
              <li>
                An employer of tutors (tutors are independent contractors)
              </li>
              <li>Responsible for lesson quality or academic outcomes</li>
              <li>
                Responsible for tutor conduct or credentials beyond initial
                vetting
              </li>
              <li>Responsible for supervising in-person lessons</li>
              <li>Liable for disputes between parents and tutors</li>
            </ul>
            <p>
              <strong>A-Class's role is limited to:</strong> Providing a
              platform for communication, processing payments via Tradesafe, and
              handling misconduct reports.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              7.2 AS-IS Provision of Platform
            </h3>
            <p>
              <strong>
                THE PLATFORM IS PROVIDED ON AN "AS-IS" AND "AS-AVAILABLE" BASIS.
              </strong>
            </p>
            <p>A-Class makes NO warranties or guarantees regarding:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Tutor qualifications, expertise, or suitability</li>
              <li>Lesson quality, effectiveness, or educational outcomes</li>
              <li>Tutor professionalism or appropriateness of conduct</li>
              <li>
                Availability or performance of the Platform (technical systems)
              </li>
              <li>Accuracy of tutor profiles or submitted credentials</li>
              <li>Safety of students during in-person lessons</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              7.3 No Duty to Supervise
            </h3>
            <p>
              <strong>A-Class explicitly disclaims:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Duty to supervise lessons:</strong> We do not monitor
                lesson content or delivery
              </li>
              <li>
                <strong>Duty to ensure quality:</strong> We do not assess
                academic standards or teaching methods
              </li>
              <li>
                <strong>Duty to ensure safety:</strong> We do not control
                in-person lesson environments
              </li>
              <li>
                <strong>Duty of care over minors:</strong> Parents remain solely
                responsible for minor supervision
              </li>
              <li>
                <strong>Duty to carry out background checks:</strong> Initial
                checks are for risk mitigation only, not guarantees
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              7.4 Third-Party Conduct
            </h3>
            <p>A-Class is NOT responsible for:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Tutor misconduct, harassment, or inappropriate behavior</li>
              <li>Parent non-payment or disputes</li>
              <li>Student lack of engagement or poor academic performance</li>
              <li>
                Technical issues with internet connection or video platforms
                (not A-Class systems)
              </li>
              <li>Tradesafe payment processing delays or issues</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              7.5 Professional & Medical Disclaimer
            </h3>
            <p>
              <strong>Important:</strong> A-Class does NOT provide:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Medical or psychological advice (tutoring only)</li>
              <li>Diagnosis or treatment of learning disabilities</li>
              <li>Therapy or counseling</li>
              <li>
                Career or educational planning beyond subject-specific tutoring
              </li>
            </ul>
            <p>
              If a student has special needs, parents must inform the tutor in
              advance and may need to consult specialists.
            </p>
          </div>
        </section>

        {/* Section 8: USER CONDUCT & PROHIBITED ACTIVITIES */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-blue-100 text-blue-800 rounded-full w-10 h-10 flex items-center justify-center mr-4 text-lg font-bold">
              8
            </span>
            User Conduct & Prohibited Activities
          </h2>
          <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
            <h3 className="text-xl font-semibold text-gray-800">
              8.1 Code of Conduct
            </h3>
            <p>
              All users (parents, students, tutors) agree to treat each other
              with respect and professionalism.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              8.2 PROHIBITED ACTIVITIES — ALL USERS
            </h3>
            <p>
              <strong>You agree NOT to:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Harassment or threats:</strong> Do not send abusive,
                threatening, or harassing messages
              </li>
              <li>
                <strong>Discrimination:</strong> Do not discriminate based on
                race, religion, gender, sexual orientation, disability, or
                nationality
              </li>
              <li>
                <strong>Fraud:</strong> Do not create fake accounts,
                misrepresent identity, or commit payment fraud
              </li>
              <li>
                <strong>Illegal activity:</strong> Do not use Platform for
                illegal purposes (money laundering, drug trafficking, etc.)
              </li>
              <li>
                <strong>Spam or scams:</strong> Do not send unsolicited offers,
                pyramid schemes, or phishing attempts
              </li>
              <li>
                <strong>Sexual content:</strong> Do not share sexually explicit,
                pornographic, or inappropriate content
              </li>
              <li>
                <strong>Hacking/unauthorized access:</strong> Do not attempt to
                hack accounts, networks, or data systems
              </li>
              <li>
                <strong>Copyright infringement:</strong> Do not upload
                copyrighted materials without permission
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              8.3 PROHIBITED ACTIVITIES — TUTORS
            </h3>
            <p>
              <strong>Additionally, tutors agree NOT to:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Direct hiring:</strong> Do not solicit students for
                direct employment and lessons outside Tradesafe
              </li>
              <li>
                <strong>Contact outside Platform:</strong> Do not initiate
                direct communication (WhatsApp, calls, email) without parental
                consent
              </li>
              <li>
                <strong>Credential fraud:</strong> Do not submit forged degrees,
                certificates, or documents
              </li>
              <li>
                <strong>Teaching while impaired:</strong> Do not attend lessons
                under the influence of alcohol or drugs
              </li>
              <li>
                <strong>Inappropriate contact:</strong> Do not request personal
                information beyond academic needs
              </li>
              <li>
                <strong>Grade inflation:</strong> Do not make unrealistic
                promises of guaranteed grades or results
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              8.4 PROHIBITED ACTIVITIES — PARENTS
            </h3>
            <p>
              <strong>Additionally, parents agree NOT to:</strong>{" "}
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Non-payment:</strong> Do not book lessons with intent
                not to pay
              </li>
              <li>
                <strong>Chargeback abuse:</strong> Do not dispute legitimate
                charges with your bank without attempting A-Class dispute
                resolution first
              </li>
              <li>
                <strong>Tutor harassment:</strong> Do not harass, threaten, or
                abuse tutors
              </li>
              <li>
                <strong>Credential verification bypass:</strong> Do not hire
                tutors directly to avoid paying A-Class fees (this violates
                exclusivity terms)
              </li>
              <li>
                <strong>Misuse of refunds:</strong> Do not request refunds for
                lessons that occurred as scheduled
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              8.5 Enforcement & Account Termination
            </h3>
            <p>
              <strong>If you violate these rules, A-Class may:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Send written warning</li>
              <li>Suspend account (temporary) for investigation</li>
              <li>Terminate account permanently (for serious breaches)</li>
              <li>Forfeit balance of paid funds (non-refundable)</li>
              <li>Report to law enforcement (for criminal activity)</li>
              <li>Block user from creating new accounts</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              8.6 Reporting Violations
            </h3>
            <p>To report user misconduct:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                Email:{" "}
                <a
                  href="mailto:support@a-class-tutoring.co.za"
                  className="text-blue-600 hover:underline"
                >
                  support@a-class-tutoring.co.za
                </a>
              </li>
              <li>
                Include: Offending user's profile, specific violation, evidence
                (messages, screenshots)
              </li>
              <li>
                A-Class reviews within 5 business days and takes action if
                substantiated
              </li>
            </ul>
          </div>
        </section>

        {/* Section 9: LIMITATION OF LIABILITY */}
        <section className="mb-12 bg-gray-900 text-white p-6 rounded-lg">
          <h2 className="text-3xl font-bold mb-4 flex items-center">
            <span className="bg-yellow-400 text-gray-900 rounded-full w-10 h-10 flex items-center justify-center mr-4 text-lg font-bold">
              9
            </span>
            Limitation of Liability (CRITICAL)
          </h2>
          <div className="ml-14 space-y-4 text-gray-100 leading-relaxed">
            <p className="font-bold text-xl mb-4">
              A-CLASS'S LIABILITY IS SEVERELY LIMITED UNDER THESE TERMS.
            </p>

            <h3 className="text-xl font-semibold text-white">
              9.1 Exclusions & Disclaimers
            </h3>
            <p>
              <strong>A-CLASS MAKES NO WARRANTIES:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                The Platform is provided "as-is" without warranties of any kind
              </li>
              <li>
                We do NOT warrant merchantability, fitness for purpose, or
                non-infringement
              </li>
              <li>
                We do NOT warrant uninterrupted service, error-free operation,
                or security
              </li>
              <li>
                We do NOT warrant tutor suitability, qualifications, or conduct
              </li>
              <li>
                We do NOT warrant educational outcomes or academic success
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-white mt-6">
              9.2 Exclusion of Liability for Indirect Damages
            </h3>
            <p>
              <strong>A-CLASS IS NOT LIABLE FOR:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Lost profits or revenue</li>
              <li>Lost wages or income</li>
              <li>Loss of data or corrupted files</li>
              <li>Emotional distress or psychological harm</li>
              <li>Punitive or exemplary damages</li>
              <li>Any indirect, incidental, or consequential damages</li>
            </ul>
            <p className="mt-3 font-semibold">
              This applies even if A-Class was advised of the possibility of
              such damages.
            </p>

            <h3 className="text-xl font-semibold text-white mt-6">
              9.3 CAP ON LIABILITY
            </h3>
            <p className="text-lg font-bold text-yellow-300">
              A-CLASS'S TOTAL LIABILITY FOR ALL CLAIMS IS LIMITED TO THE LESSER
              OF:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
              <li>
                (a) The amount paid by user to A-Class in the 12 months prior to
                claim, OR
              </li>
              <li>(b) R500 (five hundred South African Rand)</li>
            </ul>

            <p className="mt-4">
              This limitation applies to all claims, regardless of legal theory
              (breach of contract, negligence, fraud, etc.).
            </p>

            <h3 className="text-xl font-semibold text-white mt-6">
              9.4 Exceptions to Limitations
            </h3>
            <p>
              <strong className="text-yellow-300">IMPORTANT EXCEPTIONS:</strong>{" "}
              A-Class does NOT exclude liability for:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Death or bodily injury caused by A-Class negligence</li>
              <li>Fraud or willful misconduct by A-Class</li>
              <li>
                Gross negligence by A-Class (e.g., knowingly employing dangerous
                individual)
              </li>
              <li>Violations of mandatory consumer protection laws</li>
              <li>POPIA data breaches caused by A-Class negligence</li>
            </ul>
            <p className="mt-3">
              These exceptions cannot be excluded under South African law.
            </p>
          </div>
        </section>

        {/* Section 10: INDEMNIFICATION */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-blue-100 text-blue-800 rounded-full w-10 h-10 flex items-center justify-center mr-4 text-lg font-bold">
              10
            </span>
            Indemnification
          </h2>
          <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
            <p>
              <strong>
                You agree to indemnify (defend and hold harmless) A-Class
                against any claims, losses, damages, or expenses (including
                attorney's fees) arising from:
              </strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Your use of the Platform</li>
              <li>Your breach of these Terms</li>
              <li>Your violation of applicable laws</li>
              <li>
                Your infringement of third-party intellectual property rights
              </li>
              <li>Your conduct toward other users</li>
              <li>Your failure to supervise a minor's use of the Platform</li>
              <li>
                Disputes between you and other users (parent-tutor,
                tutor-parent)
              </li>
              <li>Claims arising from in-person lessons</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              Tutor Indemnification
            </h3>
            <p>Tutors additionally indemnify A-Class against claims that:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Submitted credentials are forged or inaccurate</li>
              <li>Teaching methods infringe copyrights or patents</li>
              <li>
                Tutor's conduct violates laws (harassment, fraud, inappropriate
                contact with minors)
              </li>
            </ul>
          </div>
        </section>

        {/* Section 11: SUSPENSION & TERMINATION */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-blue-100 text-blue-800 rounded-full w-10 h-10 flex items-center justify-center mr-4 text-lg font-bold">
              11
            </span>
            Suspension & Termination
          </h2>
          <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
            <h3 className="text-xl font-semibold text-gray-800">
              11.1 A-Class Right to Terminate
            </h3>
            <p>
              A-Class may suspend or terminate your account at any time, with or
              without cause, at our sole discretion.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              11.2 Grounds for Immediate Termination
            </h3>
            <p>
              <strong>
                Without notice, A-Class may immediately terminate accounts for:
              </strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                Safety risks (threats to minors, harassment, sexual misconduct)
              </li>
              <li>Fraud or payment fraud</li>
              <li>Credential forgery</li>
              <li>Illegal activity</li>
              <li>Repeated policy violations after warning</li>
              <li>Violation of child protection standards</li>
              <li>Multiple credible misconduct complaints</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              11.3 Grounds for Suspension (30-Day Review)
            </h3>
            <p>
              <strong>
                A-Class may suspend accounts for 30 days while investigating:
              </strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Unresolved payment/refund disputes</li>
              <li>Complaints of misconduct (awaiting investigation)</li>
              <li>Suspicious activity</li>
            </ul>
            <p>
              After 30-day investigation, account will be terminated or
              reinstated.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              11.4 Appeal Process
            </h3>
            <p>
              <strong>
                If your account is terminated, you may appeal within 14 days by
                emailing:
              </strong>{" "}
              <a
                href="mailto:support@a-class-tutoring.co.za"
                className="text-blue-600 hover:underline"
              >
                support@a-class-tutoring.co.za
              </a>
            </p>
            <p>
              A-Class will review your appeal and provide a decision within 5
              business days. Decisions are final and binding.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              11.5 Consequences of Termination
            </h3>
            <p>
              <strong>Upon termination:</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>You lose access to all Platform features</li>
              <li>Pending lessons are canceled</li>
              <li>
                Pending payments may be forfeited (if termination is for
                misconduct)
              </li>
              <li>Past payments are still honored (if lesson was completed)</li>
              <li>You are banned from creating new accounts</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              11.6 Data Deletion on Termination
            </h3>
            <p>
              Upon account termination (except for legal retention periods):
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Account profile and personal data deleted within 30 days</li>
              <li>
                Lesson history retained for 5 years (tax/audit compliance)
              </li>
              <li>
                Payment records retained for 5 years (South African tax law)
              </li>
              <li>
                User may request full data export before deletion (within 30
                days)
              </li>
            </ul>
          </div>
        </section>

        {/* Section 12: DATA PROTECTION & POPIA COMPLIANCE */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-blue-100 text-blue-800 rounded-full w-10 h-10 flex items-center justify-center mr-4 text-lg font-bold">
              12
            </span>
            Data Protection & POPIA Compliance
          </h2>
          <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
            <h3 className="text-xl font-semibold text-gray-800">
              12.1 POPIA Compliance
            </h3>
            <p>
              A-Class processes personal information in compliance with the{" "}
              <strong>
                Protection of Personal Information Act No. 4 of 2013 (POPIA)
              </strong>
              . For full details, please see our{" "}
              <Link
                href="/privacy-policy"
                className="text-blue-600 hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              12.2 Your Privacy Rights
            </h3>
            <p>Under POPIA, you have the right to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Access:</strong> Request a copy of your personal
                information
              </li>
              <li>
                <strong>Correct:</strong> Request correction of inaccurate data
              </li>
              <li>
                <strong>Delete:</strong> Request deletion of your account and
                associated data
              </li>
              <li>
                <strong>Object:</strong> Object to processing for certain
                purposes
              </li>
              <li>
                <strong>Complain:</strong> Lodge a complaint with the
                Information Regulator
              </li>
            </ul>

            <p className="mt-4">
              To exercise these rights, email:{" "}
              <a
                href="mailto:support@a-class-tutoring.co.za"
                className="text-blue-600 hover:underline"
              >
                support@a-class-tutoring.co.za
              </a>
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              12.3 Data Breach Notification
            </h3>
            <p>
              If A-Class experiences a data breach that affects your personal
              information and causes serious harm, we will:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Notify you within 30 days of discovering the breach</li>
              <li>Provide details of what data was compromised</li>
              <li>
                Describe steps you should take (password reset, credit
                monitoring, etc.)
              </li>
              <li>
                Notify the South African Information Regulator (if required by
                law)
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              12.4 Data Retention
            </h3>
            <p>A-Class retains personal data as follows:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Active accounts:</strong> Data retained while account is
                active
              </li>
              <li>
                <strong>Terminated accounts:</strong> Data deleted within 30
                days (except:)
              </li>
              <li>
                <strong>Payment records:</strong> Retained for 5 years
                (tax/audit compliance)
              </li>
              <li>
                <strong>Lesson history:</strong> Retained for 5 years
                (record-keeping)
              </li>
              <li>
                <strong>Legal holds:</strong> Data may be retained if litigation
                or investigation pending
              </li>
            </ul>
          </div>
        </section>

        {/* Section 13: GOVERNING LAW & DISPUTE RESOLUTION */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-blue-100 text-blue-800 rounded-full w-10 h-10 flex items-center justify-center mr-4 text-lg font-bold">
              13
            </span>
            Governing Law & Dispute Resolution
          </h2>
          <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
            <h3 className="text-xl font-semibold text-gray-800">
              13.1 Governing Law
            </h3>
            <p>
              These Terms are governed by and construed in accordance with the
              laws of <strong>South Africa</strong>, without regard to conflicts
              of law principles.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              13.2 Informal Dispute Resolution
            </h3>
            <p>
              <strong>
                Before initiating formal legal proceedings, parties agree to
                attempt informal resolution:
              </strong>
            </p>
            <ol className="list-decimal list-inside space-y-2 ml-4">
              <li>
                Send written notice describing the dispute to:{" "}
                <a
                  href="mailto:support@a-class-tutoring.co.za"
                  className="text-blue-600 hover:underline"
                >
                  support@a-class-tutoring.co.za
                </a>
              </li>
              <li>Parties negotiate in good faith for at least 30 days</li>
              <li>If unresolved, either party may proceed to arbitration</li>
            </ol>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              13.3 Binding Arbitration
            </h3>
            <p>
              <strong>
                Any dispute not resolved through informal negotiation shall be
                submitted to binding arbitration:
              </strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Forum:</strong> Arbitration Foundation of Southern
                Africa (AFSA)
              </li>
              <li>
                <strong>Rules:</strong> AFSA Commercial Arbitration Rules
              </li>
              <li>
                <strong>Arbitrators:</strong> 1 arbitrator (single arbitrator
                for claims &lt;R100,000)
              </li>
              <li>
                <strong>Seat:</strong> Johannesburg, Gauteng, South Africa
              </li>
              <li>
                <strong>Language:</strong> English
              </li>
              <li>
                <strong>Cost splitting:</strong> Each party bears own legal
                costs; arbitrator fees split equally
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              13.4 Exceptions to Arbitration
            </h3>
            <p>
              <strong>
                The following disputes are NOT subject to arbitration and may be
                brought in court:
              </strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                Claims for emergency injunctive relief (e.g., to stop illegal
                activity)
              </li>
              <li>Intellectual property disputes (copyright, trademark)</li>
              <li>
                Small claims under R10,000 (may use small claims court at
                claimant's option)
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mt-6">
              13.5 Information Regulator Complaints
            </h3>
            <p>
              For data protection complaints under POPIA, you may lodge a
              complaint with the South African Information Regulator instead of
              pursuing arbitration:
            </p>
            <p className="mt-2">
              <strong>Information Regulator (South Africa)</strong>
              <br />
              Website:{" "}
              <a
                href="https://www.justice.gov.za/inforeg/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                https://www.justice.gov.za/inforeg/
              </a>
              <br />
              Email:{" "}
              <a
                href="mailto:inforeg@justice.gov.za"
                className="text-blue-600 hover:underline"
              >
                inforeg@justice.gov.za
              </a>
              <br />
              Phone: +27 (0)10 023 5200
            </p>
          </div>
        </section>

        {/* Section 14: CHANGES TO TERMS */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-blue-100 text-blue-800 rounded-full w-10 h-10 flex items-center justify-center mr-4 text-lg font-bold">
              14
            </span>
            Changes to Terms
          </h2>
          <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
            <p>
              A-Class may modify these Terms at any time. Material changes will
              be posted with 30 days advance notice (where legally required).
              Continued use of the Platform after changes constitutes
              acceptance.
            </p>
            <p>
              <strong>Last Updated: February 2026</strong>
            </p>
          </div>
        </section>

        {/* Section 15: CONTACT INFORMATION */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-blue-100 text-blue-800 rounded-full w-10 h-10 flex items-center justify-center mr-4 text-lg font-bold">
              15
            </span>
            Contact Information
          </h2>
          <div className="ml-14 space-y-4 text-gray-700 leading-relaxed">
            <p>For questions about these Terms of Use, please contact us:</p>
            <div className="bg-gray-50 border border-gray-300 rounded-lg p-6 space-y-3 mt-4">
              <p>
                <strong>A-Class Tutoring</strong>
              </p>
              <p>
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:support@a-class-tutoring.co.za"
                  className="text-blue-600 hover:underline"
                >
                  support@a-class-tutoring.co.za
                </a>
              </p>
              <p>
                <strong>Website:</strong> www.a-class-tutoring.co.za
              </p>
              <p className="text-sm text-gray-600 italic">
                We aim to respond to all inquiries within 2 business days.
              </p>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <div className="border-t border-gray-300 pt-8 mt-12">
          <p className="text-sm text-gray-600 text-center mb-4">
            These Terms of Use are provided in compliance with South African
            law, including the Constitution of the Republic of South Africa and
            the Protection of Personal Information Act.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link
              href="/privacy-policy"
              className="text-blue-600 hover:underline"
            >
              Privacy Policy
            </Link>
            <span className="text-gray-400">•</span>
            <Link
              href="/cookie-policy"
              className="text-blue-600 hover:underline"
            >
              Cookie Policy
            </Link>
            <span className="text-gray-400">•</span>
            <Link href="/" className="text-blue-600 hover:underline">
              Return to Homepage
            </Link>
          </div>
          <p className="text-xs text-gray-500 text-center mt-6">
            Last Updated: February 2026
            <br />
            Version 1.0 (Effective February 2026)
            <br />
            These Terms supersede all previous versions.
          </p>
        </div>
      </div>
    </div>
  );
}
