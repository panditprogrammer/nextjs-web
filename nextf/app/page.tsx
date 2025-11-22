import Link from "next/link";

export default function Home() {
  return (

    <main>
      <section className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-6 py-32 md:py-48 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 fade-in-up">AI-Powered School
            Management System</h1>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-3xl mx-auto fade-in-up delay-100">
            The **QsInfinity** integrated platform for end-to-end management of the education ecosystem.
            Connecting Management, Teachers, Parents, and Students on one reliable, secure, and user-friendly
            system.
          </p>
          <div className="fade-in-up delay-200">
            <Link href="/solutions"
              className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg text-lg hover:bg-gray-100 transition duration-300 transform hover:scale-105">View
              Solutions</Link>
            <Link href="/contact-us"
              className="ml-4 border-2 border-white text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-white hover:text-blue-600 transition duration-300">Request
              Demo</Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6 fade-in-up">PROUD TECH
            PARTNER FOR LEADING EDUCATIONAL INSTITUTIONS</h3>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-4">
            <p className="text-lg font-medium text-gray-400 fade-in-up delay-100">DPS Bangalore</p>
            <p className="text-lg font-medium text-gray-400 fade-in-up delay-200">School of India</p>
            <p className="text-lg font-medium text-gray-400 fade-in-up delay-300">SSVM Institutions</p>
            <p className="text-lg font-medium text-gray-400 fade-in-up delay-400">Curious School</p>
            <p className="text-lg font-medium text-gray-400 fade-in-up delay-400">Sri Sri Ravishankar Vidya Mandir
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold uppercase">Why Choose QsInfinity</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mt-2 mb-4 fade-in-up">The QsInfinity Advantage</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto fade-in-up delay-100">A single, comprehensive, and
              integrated solution suite with powerful, AI-integrated, and intuitive design, built for
              forward-looking institutions.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            <div
              className="bg-white p-8 rounded-xl shadow-2xl hover:shadow-blue-200 transition-all duration-300 transform hover:-translate-y-2 fade-in-up delay-100">
              <div
                className="bg-blue-100 text-blue-600 w-14 h-14 rounded-full flex items-center justify-center mb-5">
                <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                  strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75-10.5a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM12 18.75v-7.5" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Deep AI-Powered Functionality</h3>
              <p className="text-gray-600">Deep functionalities for admission, academics, administration, and
                alumni management, enhanced with AI insights.</p>
            </div>
            <div
              className="bg-white p-8 rounded-xl shadow-2xl hover:shadow-blue-200 transition-all duration-300 transform hover:-translate-y-2 fade-in-up delay-200">
              <div
                className="bg-blue-100 text-blue-600 w-14 h-14 rounded-full flex items-center justify-center mb-5">
                <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                  strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M10.5 1.125A2.25 2.25 0 0 1 12.75 3.375h9.75a2.25 2.25 0 0 1 2.25 2.25v13.5a2.25 2.25 0 0 1-2.25 2.25h-9.75a2.25 2.25 0 0 1-2.25-2.25V3.375c0-.621.504-1.125 1.125-1.125H10.5Z M10.5 6h9.75M10.5 12h9.75M10.5 18h9.75M3.75 5.25c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h1.5c.621 0 1.125-.504 1.125-1.125V6.375c0-.621-.504-1.125-1.125-1.125h-1.5Z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Dedicated Stakeholder Apps</h3>
              <p className="text-gray-600">User-friendly and intuitive apps for Management, Teachers, Students,
                and Parents to keep everyone connected.</p>
            </div>
            <div
              className="bg-white p-8 rounded-xl shadow-2xl hover:shadow-blue-200 transition-all duration-300 transform hover:-translate-y-2 fade-in-up delay-300">
              <div
                className="bg-blue-100 text-blue-600 w-14 h-14 rounded-full flex items-center justify-center mb-5">
                <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                  strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.333 9-6.03 9-11.623 0-1.663-.36-3.24-1.004-4.667a11.959 11.959 0 0 1-5.002-2.686m-1.121-1.442A12.015 12.015 0 0 1 12 2.625c1.428 0 2.791.306 4.006.862M12 2.625a12.015 12.015 0 0 0-4.006.862m0 0A11.953 11.953 0 0 1 3 6c0 1.663.36 3.24 1.004 4.667m6.992-9.333A11.953 11.953 0 0 0 21 6c0 1.663-.36 3.24-1.004 4.667M12 2.625c-1.428 0-2.791.306-4.006.862" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Secure & Customizable</h3>
              <p className="text-gray-600">A reliable, secure, and customizable platform that adapts to your
                institution's unique needs. Your data is always safe.</p>
            </div>
            <div
              className="bg-white p-8 rounded-xl shadow-2xl hover:shadow-blue-200 transition-all duration-300 transform hover:-translate-y-2 fade-in-up delay-100">
              <div
                className="bg-blue-100 text-blue-600 w-14 h-14 rounded-full flex items-center justify-center mb-5">
                <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                  strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182.993-.78 2.218-.78 3.211 0L12 9.171" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Affordable & Flexible Price</h3>
              <p className="text-gray-600">Flexible and affordable pricing packages (Prepaid & Postpaid) designed
                to fit any school's budget.</p>
            </div>
            <div
              className="bg-white p-8 rounded-xl shadow-2xl hover:shadow-blue-200 transition-all duration-300 transform hover:-translate-y-2 fade-in-up delay-200">
              <div
                className="bg-blue-100 text-blue-600 w-14 h-14 rounded-full flex items-center justify-center mb-5">
                <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                  strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M4.5 12a7.5 7.5 0 0 0 15 0m-15 0a7.5 7.5 0 1 1 15 0m-15 0H3m18 0h-1.5m-15 0H3m1.5 0H3m1.5 0H3m1.5 0H3m1.5 0H3m1.5 0H3m1.5 0H3m1.5 0H3m1.5 0H3m1.5 0H3m1.5 0H3m1.5 0H3m1.5 0H3" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Easy to Manage Admin</h3>
              <p className="text-gray-600">An intuitive admin panel that simplifies communication and streamlines
                all administrative tasks for all stakeholders.</p>
            </div>
            <div
              className="bg-white p-8 rounded-xl shadow-2xl hover:shadow-blue-200 transition-all duration-300 transform hover:-translate-y-2 fade-in-up delay-300">
              <div
                className="bg-blue-100 text-blue-600 w-14 h-14 rounded-full flex items-center justify-center mb-5">
                <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                  strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-1.49 1.49c-1.97-1.106-3.657-2.793-4.763-4.763l1.49-1.49a.75.75 0 0 0 .417-1.173L6.837 3.602a.75.75 0 0 0-1.09-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">24/7 Prompt Support</h3>
              <p className="text-gray-600">Our dedicated team is always available for training, maintenance, and
                support. Just one call and we are there.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4 fade-in-up">Explore Our Top Features</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto fade-in-up delay-100">Over 20+ robust features for
              a complete educational experience. We've combined deep academic tools with powerful
              administrative Features.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center fade-in-up delay-100">
              <p className="font-semibold text-lg text-gray-800">Student Management</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center fade-in-up delay-100">
              <p className="font-semibold text-lg text-gray-800">Academics Management</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center fade-in-up delay-100">
              <p className="font-semibold text-lg text-gray-800">Teacher Management</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center fade-in-up delay-100">
              <p className="font-semibold text-lg text-gray-800">Fees Management</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center fade-in-up delay-200">
              <p className="font-semibold text-lg text-gray-800">Timetable Management</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center fade-in-up delay-200">
              <p className="font-semibold text-lg text-gray-800">Exam Management</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center fade-in-up delay-200">
              <p className="font-semibold text-lg text-gray-800">Attendance Management</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center fade-in-up delay-200">
              <p className="font-semibold text-lg text-gray-800">Lesson & Assignment Mgt.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center fade-in-up delay-300">
              <p className="font-semibold text-lg text-gray-800">QsInfinity Busfleet</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center fade-in-up delay-300">
              <p className="font-semibold text-lg text-gray-800">QsInfinity Proctor</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center fade-in-up delay-300">
              <p className="font-semibold text-lg text-gray-800">QsInfinity Liveclass</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center fade-in-up delay-300">
              <p className="font-semibold text-lg text-gray-800">Integrated Chat Module</p>
            </div>
          </div>
          <div className="text-center mt-16">
            <Link href="/features"
              className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-blue-700 transition duration-300 transform hover:scale-105 fade-in-up delay-400">
              See All Features
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4 fade-in-up">What our partners say about us
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto fade-in-up delay-100">We are the proud tech
              partner for top institutions.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-2xl transform fade-in-up delay-100">
              <p className="text-gray-600 mb-6">"**QsInfinity** is the lifeline of our campus. Everything runs on
                this single platform. It is user friendly, reliable system where data is secure... The icing
                on the cake is that the **QsInfinity** team is always available for support."</p>
              <div className="flex items-center">
                <div>
                  <h4 className="font-bold text-gray-900">Dr. Manila Carvalho</h4>
                  <p className="text-sm text-gray-500">Principal, DPS Bangalore, East</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-2xl transform fade-in-up delay-200">
              <p className="text-gray-600 mb-6">"**Our platform** is a one stop solution for schools to manage
                student, parent, teacher for the 21st century learner... The way they are able to
                personalize the platform to your needs is commendable."</p>
              <div className="flex items-center">
                <div>
                  <h4 className="font-bold text-gray-900">Anitha Brijesh</h4>
                  <p className="text-sm text-gray-500">Principal, DPS Bangalore South</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-2xl transform fade-in-up delay-300">
              <p className="text-gray-600 mb-6">"It is a highly user-friendly app... From fee payments,
                transportation, and attendance to extracurricular activities and parent communication, it
                simplifies every aspect of institutional operations."</p>
              <div className="flex items-center">
                <div>
                  <h4 className="font-bold text-gray-900">Dr. Manimekalai Mohan</h4>
                  <p className="text-sm text-gray-500">Founder, SSVM Institutions</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-2xl transform fade-in-up delay-100">
              <p className="text-gray-600 mb-6">"As a school management portal, **QsInfinity** is customizable to
                suit the needs of every institution. It is the most intimate mode of communication between
                the school and home as it personalizes student portfolios."</p>
              <div className="flex items-center">
                <div>
                  <h4 className="font-bold text-gray-900">Anupama Ramachandra</h4>
                  <p className="text-sm text-gray-500">Principal, DPS E-City</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-2xl transform fade-in-up delay-200">
              <p className="text-gray-600 mb-6">"As a teacher my work does not end with my class... This is where
                **QsInfinity** took the load off me when it comes to assignments, assessments, notification,
                by seamlessly integrating all the stakeholders."</p>
              <div className="flex items-center">
                <div>
                  <h4 className="font-bold text-gray-900">Manisha</h4>
                  <p className="text-sm text-gray-500">Teacher, DPS Bangalore South</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-2xl transform fade-in-up delay-300">
              <p className="text-gray-600 mb-6">"The main thing I like about **QsInfinity** is the team support.
                Just one call and the team is there to help out and run things smoothly."</p>
              <div className="flex items-center">
                <div>
                  <h4 className="font-bold text-gray-900">Naveen Kumar K</h4>
                  <p className="text-sm text-gray-500">Founder, Curious School</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-6 py-24 text-center">
          <h2 className="text-4xl font-extrabold mb-6 fade-in-up">Transform Your Institution Today</h2>
          <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto fade-in-up delay-100">See why **QsInfinity** is
            the strategic choice for forward-looking education institutions. Schedule a free, no-obligation demo
            with our team.</p>
          <div className="fade-in-up delay-200">
            <Link href="/contact-us"
              className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg text-lg hover:bg-gray-100 transition duration-300 transform hover:scale-105">Request
              a Free Demo</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
