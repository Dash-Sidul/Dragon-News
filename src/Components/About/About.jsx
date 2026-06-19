import { NavLink } from "react-router";

const About = () => {
  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-4">
      <div className="max-w-3xl bg-base-100 shadow-xl rounded-2xl p-8 md:p-12">

        <h1 className="text-3xl md:text-4xl font-bold text-center text-secondary">
          About Dragon News 🐉
        </h1>

        <p className="mt-6 text-accent leading-relaxed text-center">
          Dragon News is a modern news platform built to deliver fast,
          reliable, and categorized news updates. Our goal is to provide
          users with a clean and distraction-free reading experience.
        </p>

        <div className="mt-8 grid md:grid-cols-2 gap-5 text-sm">

          <div className="p-4 border rounded-lg bg-base-200">
            <h2 className="font-semibold text-lg mb-2">🚀 Our Mission</h2>
            <p className="text-accent">
              To deliver real-time news in a simple and user-friendly way
              using modern web technologies.
            </p>
          </div>

          <div className="p-4 border rounded-lg bg-base-200">
            <h2 className="font-semibold text-lg mb-2">⚡ Features</h2>
            <ul className="list-disc ml-5 text-accent space-y-1">
              <li>Category based news filtering</li>
              <li>Private routes with authentication</li>
              <li>Google & GitHub login</li>
              <li>Responsive design</li>
            </ul>
          </div>

        </div>

        <div className="mt-8 text-center">
          <NavLink
            to="/"
            className="btn btn-secondary px-8"
          >
            🔙 Back to Home
          </NavLink>
        </div>

      </div>
    </div>
  );
};

export default About;