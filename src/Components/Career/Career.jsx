import { NavLink } from "react-router";

const Career = () => {
  return (
    <div className="min-h-screen bg-base-200 px-4 py-10 flex justify-center">
      <div className="max-w-4xl w-full bg-base-100 shadow-xl rounded-2xl p-6 md:p-10">

        {/* Header */}
        <h1 className="text-3xl md:text-4xl font-bold text-center text-secondary">
          Join Dragon News Careers 🚀
        </h1>

        <p className="text-center text-accent mt-4">
          Build your future with us. We are looking for passionate developers,
          journalists, and designers to join our growing team.
        </p>

        {/* Job Cards */}
        <div className="grid md:grid-cols-2 gap-5 mt-8">

          <div className="p-5 border rounded-lg bg-base-200">
            <h2 className="text-xl font-semibold">Frontend Developer</h2>
            <p className="text-accent mt-2 text-sm">
              React, Tailwind, DaisyUI experience required.
            </p>
            <button className="btn btn-secondary btn-sm mt-4">
              Apply Now
            </button>
          </div>

          <div className="p-5 border rounded-lg bg-base-200">
            <h2 className="text-xl font-semibold">Content Writer</h2>
            <p className="text-accent mt-2 text-sm">
              Write engaging and news-worthy articles.
            </p>
            <button className="btn btn-secondary btn-sm mt-4">
              Apply Now
            </button>
          </div>

          <div className="p-5 border rounded-lg bg-base-200">
            <h2 className="text-xl font-semibold">UI/UX Designer</h2>
            <p className="text-accent mt-2 text-sm">
              Design modern and user-friendly interfaces.
            </p>
            <button className="btn btn-secondary btn-sm mt-4">
              Apply Now
            </button>
          </div>

          <div className="p-5 border rounded-lg bg-base-200">
            <h2 className="text-xl font-semibold">Backend Developer</h2>
            <p className="text-accent mt-2 text-sm">
              Node.js, Express, MongoDB knowledge preferred.
            </p>
            <button className="btn btn-secondary btn-sm mt-4">
              Apply Now
            </button>
          </div>

        </div>

        {/* Footer */}
        <div className="text-center mt-10">
          <p className="text-accent mb-4">
            Want to know more about us?
          </p>

          <NavLink to="/about" className="btn btn-outline btn-secondary">
            Learn About Us
          </NavLink>
        </div>

      </div>
    </div>
  );
};

export default Career;