export default function aboutPage() {
  return (
    <main>
      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4 fade-in-up">About QsInfinity</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in-up delay-100">We are inspired by the journey
            of learning and are dedicated to finding solutions that keep the engine of learning going on
            forever.</p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="fade-in-up">
              <span className="text-blue-600 font-semibold uppercase">Our Mission</span>
              <h2 className="text-4xl font-extrabold text-gray-900 mt-2 mb-6">Inspired by the Journey of Learning
              </h2>
              <div className="space-y-5 text-lg text-gray-600">
                <p>Every day, a child steps out on a journey of learning, of discovery, of exploration, of
                  creation. A journey that spans almost two decades of building the overall academic and
                  holistic foundation of every child.</p>
                <p>The education ecosystem in fact shoulders the responsibility of building the future
                  foundation of a nation. This journey is what inspires us, what keeps us awake to find
                  solutions that will keep the engine of learning going on forever, adapting and changing
                  with the times.</p>
                <p className="font-semibold text-gray-800">**QsInfinity** is our AI-powered integrated platform,
                  built from this inspiration, for the end-to-end management of this education ecosystem.
                </p>
              </div>
            </div>
            <div className="fade-in-up delay-100">
              <div className="bg-gray-200 rounded-2xl shadow-xl w-full h-96 flex items-center justify-center">
                <span className="text-gray-500 text-lg"></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-blue-700 text-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="fade-in-up">
              <span className="text-blue-200 font-semibold uppercase">Recognized for Excellence</span>
              <h2 className="text-4xl font-extrabold mt-2 mb-6">Economic Times TechEDU India Awards 2025</h2>
              <p className="text-lg text-blue-100">
                We are honored to be the proud tech partner for DPS E-City Bengaluru, winner of the **Gold
                Category Award for Excellence in School Management Software Integration** at the National
                Level.
              </p>
              <p className="text-lg text-blue-100 mt-4">
                This award highlights our commitment to deep, seamless integration and our role in advancing
                education technology in India.
              </p>
            </div>
            <div className="fade-in-up delay-100 flex items-center justify-center">
              <div
                className="bg-white bg-opacity-10 rounded-2xl shadow-xl w-full h-72 md:h-80 flex items-center justify-center">
                <span className="text-blue-100 text-lg">

                  [Image of Award or Logo]
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold uppercase">Our Edge</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mt-2 mb-4 fade-in-up">The QsInfinity Advantage</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto fade-in-up delay-100">We have worked at the heart
              of the education ecosystem, gaining a deep understanding of its challenges. This experience
              shapes our advantage.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div
              className="bg-gray-50 p-8 rounded-xl shadow-lg fade-in-up delay-100 transform hover:-translate-y-2 transition-transform duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Deep Functionality</h3>
              <p className="text-gray-600">One of the most comprehensive solution suites, covering everything from
                admissions and academics to fees, transport, and alumni relations.</p>
            </div>
            <div
              className="bg-gray-50 p-8 rounded-xl shadow-lg fade-in-up delay-200 transform hover:-translate-y-2 transition-transform duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Tutor-Enabled AI Integration</h3>
              <p className="text-gray-600">We go beyond automation. Our platform uses AI to support students and
                empower teachers with actionable insights and personalized learning paths.</p>
            </div>
            <div
              className="bg-gray-50 p-8 rounded-xl shadow-lg fade-in-up delay-300 transform hover:-translate-y-2 transition-transform duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Intuitive & User-Friendly Design</h3>
              <p className="text-gray-600">Dedicated, easy-to-use apps for every stakeholder (Admin, Teacher,
                Student, Parent) ensure easy adoption and high engagement.</p>
            </div>
            <div
              className="bg-gray-50 p-8 rounded-xl shadow-lg fade-in-up delay-100 transform hover:-translate-y-2 transition-transform duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Continuous Innovation</h3>
              <p className="text-gray-600">With continuous enhancement, upgrading to QsInfinity is a strategic
                choice for forward-looking institutions who want to stay ahead.</p>
            </div>
            <div
              className="bg-gray-50 p-8 rounded-xl shadow-lg fade-in-up delay-200 transform hover:-translate-y-2 transition-transform duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Secure, Scalable & Customizable</h3>
              <p className="text-gray-600">A robust and secure platform that grows with you and can be customized
                to fit the unique needs of your institution.</p>
            </div>
            <div
              className="bg-gray-50 p-8 rounded-xl shadow-lg fade-in-up delay-300 transform hover:-translate-y-2 transition-transform duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Dedicated Support System</h3>
              <p className="text-gray-600">We provide full customization, in-depth technical training, ongoing
                maintenance, and prompt upgrade support.</p>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
