export default function contactPage() {
  return (
    <main>
      <section className="bg-white pt-24 pb-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4 fade-in-up">Get In Touch</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto fade-in-up delay-100">We'd love to hear from you.
            Schedule a demo, ask a question, or just say hello.</p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden lg:grid lg:grid-cols-12">

            <div
              className="bg-gradient-to-b from-blue-600 to-purple-700 text-white p-8 md:p-12 lg:col-span-5 fade-in-up">
              <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
              <p className="text-lg text-blue-100 mb-10">Our team is available to answer your questions and help
                you find the perfect solution for your institution.</p>
              <div className="space-y-8">
                <div className="flex items-start">
                  <svg className="w-7 h-7 mr-4 flex-shrink-0 mt-1" xmlns="http://www.w3.org/2000/svg"
                    fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-1.49 1.49c-1.97-1.106-3.657-2.793-4.763-4.763l1.49-1.49a.75.75 0 0 0 .417-1.173L6.837 3.602a.75.75 0 0 0-1.09-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                  </svg>
                  <div>
                    <h3 className="text-xl font-semibold">Phone</h3>
                    <p className="text-blue-100 text-lg">+91 83404 60297</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg className="w-7 h-7 mr-4 flex-shrink-0 mt-1" xmlns="http://www.w3.org/2000/svg"
                    fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                  </svg>
                  <div>
                    <h3 className="text-xl font-semibold">Email</h3>
                    <p className="text-blue-100 text-lg">panditprogrammer@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg className="w-7 h-7 mr-4 flex-shrink-0 mt-1" xmlns="http://www.w3.org/2000/svg"
                    fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round"
                      d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                  </svg>
                  <div>
                    <h3 className="text-xl font-semibold">Address</h3>
                    <p className="text-blue-100 text-lg">Ara, Bihar, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12 lg:col-span-7 fade-in-up delay-200">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Schedule a Demo</h2>
              <form action="#" method="POST">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">Full Name</label>
                    <input type="text" id="name" name="name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required />
                  </div>
                  <div>
                    <label htmlFor="institution" className="block text-gray-700 font-semibold mb-2">Institution
                      Name</label>
                    <input type="text" id="institution" name="institution"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">Email
                      Address</label>
                    <input type="email" id="email" name="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">Phone
                      Number</label>
                    <input type="tel" id="phone" name="phone"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required />
                  </div>
                </div>
                <div className="mb-6">
                  <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">Message</label>
                  <textarea id="message" name="message" rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Tell us about your institution's needs..."></textarea>
                </div>
                <div>
                  <button type="submit"
                    className="w-full bg-blue-600 text-white font-bold py-4 px-8 rounded-lg text-lg hover:bg-blue-700 transition duration-300 transform hover:scale-105">
                    Request Demo
                  </button>
                </div>
              </form>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
