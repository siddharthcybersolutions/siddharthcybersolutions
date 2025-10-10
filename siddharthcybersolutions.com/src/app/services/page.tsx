export default function Services() {
  return (
    <div className="container mx-auto px-6 py-20">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-16">
        Our{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-600">
          Security Services
        </span>
      </h1>

      <div className="space-y-20">
        {/* Security Audit Section */}
        <section id="security-audit" className="scroll-mt-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Security Audit</h2>
              <p className="text-gray-300 mb-6">
                Our comprehensive security audit service provides a thorough
                assessment of your organization&apos;s security posture. We
                identify vulnerabilities, evaluate risks, and provide actionable
                recommendations.
              </p>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-center">
                  <svg
                    className="w-6 h-6 text-cyan-500 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Infrastructure Security Assessment
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-6 h-6 text-cyan-500 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Application Security Review
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-6 h-6 text-cyan-500 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Compliance Gap Analysis
                </li>
              </ul>
            </div>
            <div className="bg-gray-800 p-8 rounded-lg">
              <div className="aspect-w-16 aspect-h-9 flex items-center justify-center">
                <svg
                  className="w-32 h-32 text-cyan-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Penetration Testing Section */}
        <section id="penetration-testing" className="scroll-mt-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="md:order-2">
              <h2 className="text-3xl font-bold mb-6">Penetration Testing</h2>
              <p className="text-gray-300 mb-6">
                Our expert penetration testing team simulates real-world cyber
                attacks to identify vulnerabilities in your systems before
                malicious actors can exploit them.
              </p>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-center">
                  <svg
                    className="w-6 h-6 text-cyan-500 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Network Penetration Testing
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-6 h-6 text-cyan-500 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Web Application Testing
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-6 h-6 text-cyan-500 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Mobile App Security Testing
                </li>
              </ul>
            </div>
            <div className="bg-gray-800 p-8 rounded-lg md:order-1">
              <div className="aspect-w-16 aspect-h-9 flex items-center justify-center">
                <svg
                  className="w-32 h-32 text-cyan-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Incident Response Section */}
        <section id="incident-response" className="scroll-mt-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Incident Response</h2>
              <p className="text-gray-300 mb-6">
                When security incidents occur, our rapid response team is ready
                24/7 to minimize damage, identify the cause, and implement
                solutions to prevent future incidents.
              </p>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-center">
                  <svg
                    className="w-6 h-6 text-cyan-500 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  24/7 Emergency Response
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-6 h-6 text-cyan-500 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Malware Analysis & Removal
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-6 h-6 text-cyan-500 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  System Recovery & Hardening
                </li>
              </ul>
            </div>
            <div className="bg-gray-800 p-8 rounded-lg">
              <div className="aspect-w-16 aspect-h-9 flex items-center justify-center">
                <svg
                  className="w-32 h-32 text-cyan-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Security Training Section */}
        <section id="security-training" className="scroll-mt-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="md:order-2">
              <h2 className="text-3xl font-bold mb-6">Security Training</h2>
              <p className="text-gray-300 mb-6">
                Empower your team with comprehensive security awareness training
                to create a strong first line of defense against cyber threats.
              </p>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-center">
                  <svg
                    className="w-6 h-6 text-cyan-500 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Security Awareness Programs
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-6 h-6 text-cyan-500 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Phishing Simulation Training
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-6 h-6 text-cyan-500 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Compliance Training
                </li>
              </ul>
            </div>
            <div className="bg-gray-800 p-8 rounded-lg md:order-1">
              <div className="aspect-w-16 aspect-h-9 flex items-center justify-center">
                <svg
                  className="w-32 h-32 text-cyan-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
