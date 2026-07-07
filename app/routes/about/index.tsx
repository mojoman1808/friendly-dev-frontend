import React from 'react';

const AboutPage = () => {
  return (
    <div className="mx-auto max-w-5xl bg-gray-900 px-6 py-16 text-center">
      {/* Intro */}
      <div className="mb-12 flex flex-col items-center gap-10 md:flex-row md:items-start md:justify-between">
        <img
          src="/images/guenter.jpg"
          alt="profile"
          className="h-40 w-40 rounded-full border-4 border-blue-500 object-cover shadow-md"
        />
        <div>
          <h1 className="mb-2 text-3xl font-bold text-white">
            Hi, I'm Günter 👋🏼
          </h1>
          <p className="text lg text-gray-300">
            I'm a passionate web developer and content creator who loves
            building modern digital experiences.
          </p>
        </div>
      </div>
      {/*Bio Section*/}
      <div className="mt-12 mb-12">
        <h2 className="mb-4 text-2xl font-semibold text-white">My Mission</h2>
        <p className="leading-relaxed text-gray-300">
          I really enjoy programming, learning about new technologies, trying
          them out, and always staying up to date. My goal is to be a
          professional web developer who understands and masters all the
          technical and creative challenges of today’s web development. As a
          passionate front-end developer with extensive experience in , and
          modern UI design, I’m eager to work on exciting web projects and
          continuously learn new technologies. I have a keen sense of user
          experience and design.
        </p>
      </div>
      {/*Tech Stack*/}
      <h2 className="mb-4 text-2xl font-semibold text-white">🚀 Tech I Use</h2>
      <ul className="flex flex-wrap justify-center gap-4 text-sm text-gray-300">
        {[
          'React',
          'TypeScript',
          'NodeJS',
          'TailwindCss',
          'NextJS',
          'HTML5',
          'CSS3',
          'SCSS',
          'Postgre/MySQL',
        ].map((tech) => (
          <li key={tech} className="rounded-md bg-gray-700 px-3 py-1">
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AboutPage;
