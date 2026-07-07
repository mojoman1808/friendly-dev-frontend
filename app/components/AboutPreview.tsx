import React from 'react';
import { Link } from 'react-router';

const AboutPreview = () => {
  return (
    <section className="mt-12 flex flex-col items-center gap-8 bg-gray-900 p-10 md:flex-row">
      <img
        src="/images/guenter.jpg"
        alt="profile"
        className="h-32 w-32 rounded-full border-4 border-blue-500 object-cover shadow-md"
      />
      <div>
        <h2 className="text-2xl font-bold text-white">👋🏼 About Me</h2>
        <p className="4xl mb-4 text-gray-200">
          I'm Günter - a self-taught developer. I'm very into Web Developing
          since about 6 years.
        </p>
        <Link
          to="/about"
          className="hove:underline inline-block text-sm text-blue-400"
        >
          Learn More About Me
        </Link>
      </div>
    </section>
  );
};

export default AboutPreview;
