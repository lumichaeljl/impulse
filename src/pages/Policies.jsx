import PageHeader from '../components/PageHeader';

export default function Policies() {
  return (
    <main>
      <PageHeader title="Program policies">What to expect on attendance, tuition, weather, and make-up lessons</PageHeader>

      <div className="max-w-6xl mx-auto px-5 py-16">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-surface p-6 shadow-sm">
          <p className="text-lg"><strong>New student?</strong> Download and sign the program waiver.</p>
          <a href="/HITA%20Instructions%20for%20Tennis%20Course26.pdf" download className="btn-dark">
            Download waiver
          </a>
        </div>

        <section className="relative border-t border-border py-8 md:min-h-32 md:pl-80">
          <h2 className="mb-3 text-xl font-bold md:absolute md:left-0 md:w-72">1. Attendance Policy</h2>
          <p className="text-gray-700 mb-2">Students are expected to arrive on time for all scheduled lessons. Late arrivals without prior notice will not receive extended lesson time, as this may affect subsequent sessions.</p>
          <p className="text-gray-700 mb-2">If a student is unable to attend a lesson, please notify the coach at least 24 hours in advance so that scheduling adjustments may be considered.</p>
          <p className="text-gray-700 mb-2">For group classes, courts and coaching schedules must be arranged in advance. Therefore, make-up classes are generally not provided without prior notice.</p>
          <p className="text-gray-700">If a lesson is canceled due to coach availability, weather conditions, court issues, or other unavoidable circumstances, a make-up class will be arranged to ensure students receive their training time.</p>
        </section>

        <section className="relative border-t border-border py-8 md:min-h-32 md:pl-80">
          <h2 className="mb-3 text-xl font-bold md:absolute md:left-0 md:w-72">2. Tuition Payment Policy</h2>
          <p className="text-gray-700 mb-2">Tuition must be paid before the start of the next training cycle.</p>
          <p className="text-gray-700 mb-2">For monthly payment students, if payment is more than 1 week overdue, a $20 late fee will be applied.</p>
          <p className="text-gray-700">For pay-per-lesson students, payment must be completed before each lesson begins. Otherwise, the lesson reservation may be canceled until payment is received.</p>
        </section>

        <section className="relative border-t border-border py-8 md:min-h-32 md:pl-80">
          <h2 className="mb-3 text-xl font-bold md:absolute md:left-0 md:w-72">3. Schedule Changes or Withdrawal</h2>
          <p className="text-gray-700">If you need to change or discontinue your current training schedule, please notify the coach at least 1 month in advance so that proper scheduling adjustments can be made.</p>
        </section>

        <section className="relative border-t border-border py-8 md:min-h-32 md:pl-80">
          <h2 className="mb-3 text-xl font-bold md:absolute md:left-0 md:w-72">4. Group Lesson Tuition</h2>
          <p className="text-gray-700">Group lessons are charged monthly based on weekly attendance frequency. If a month contains more than 4 weeks, the additional classes will be included at no extra charge.</p>
        </section>

        <section className="relative border-t border-border py-8 md:min-h-32 md:pl-80">
          <h2 className="mb-3 text-xl font-bold md:absolute md:left-0 md:w-72">5. Trial Lessons</h2>
          <p className="text-gray-700">Trial lessons may be arranged when scheduling permits. Trial lesson fees follow the single lesson rate.</p>
        </section>

        <section className="relative border-t border-border py-8 md:min-h-32 md:pl-80">
          <h2 className="mb-3 text-xl font-bold md:absolute md:left-0 md:w-72">6. Communication</h2>
          <p className="text-gray-700">All official notices and communications must be made in writing, including text message, WeChat, or email.</p>
        </section>

        <section className="relative border-t border-border py-8 md:min-h-32 md:pl-80">
          <h2 className="mb-3 text-xl font-bold md:absolute md:left-0 md:w-72">7. Weather Policy</h2>
          <p className="text-gray-700 mb-2">Outdoor tennis lessons may occasionally be affected by weather conditions such as rain, lightning, extreme heat, or unsafe court conditions.</p>
          <p className="text-gray-700 mb-2">If a lesson must be canceled due to weather or unsafe playing conditions, the coach will notify students as early as possible.</p>
          <p className="text-gray-700 mb-2">Canceled lessons due to weather may be:</p>
          <ul className="list-disc list-inside text-gray-700 mb-2 ml-4">
            <li>Rescheduled as a make-up lesson, or</li>
            <li>Credited toward a future lesson, depending on scheduling availability.</li>
          </ul>
          <p className="text-gray-700">For safety reasons, the coach reserves the final decision regarding weather-related cancellations.</p>
        </section>

        <section className="relative border-t border-border py-8 md:min-h-32 md:pl-80">
          <h2 className="mb-3 text-xl font-bold md:absolute md:left-0 md:w-72">8. Make-Up Lesson Policy</h2>
          <p className="text-gray-700 mb-2">Make-up lessons are offered only when prior notice has been given according to the attendance policy.</p>
          <p className="text-gray-700 mb-2">For group classes:</p>
          <ul className="list-disc list-inside text-gray-700 mb-2 ml-4">
            <li>Make-up lessons are not guaranteed, as they depend on available space in other sessions.</li>
            <li>If a make-up lesson is available, the coach will arrange it at a mutually convenient time.</li>
          </ul>
          <p className="text-gray-700">Missed lessons without 24-hour prior notice are generally not eligible for make-up.</p>
        </section>

        <section className="relative border-t border-border py-8 md:min-h-32 md:pl-80">
          <h2 className="mb-3 text-xl font-bold md:absolute md:left-0 md:w-72">9. Liability Waiver</h2>
          <p className="text-gray-700 mb-2">Participation in tennis training involves physical activity and inherent risks, including but not limited to falls, collisions, and other injuries.</p>
          <p className="text-gray-700 mb-2">By enrolling in the tennis program, the student (or parent/guardian of a minor student) acknowledges these risks and agrees to participate voluntarily.</p>
          <p className="text-gray-700 mb-2">The student and/or parent/guardian agrees to release and hold harmless the coach and training organization from any liability for injuries, accidents, or damages that may occur during training sessions, except in cases of gross negligence.</p>
          <p className="text-gray-700">Students are responsible for ensuring they are physically able to participate in sports activities.</p>
        </section>
      </div>
    </main>
  );
}
