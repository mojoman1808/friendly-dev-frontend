import type { Project } from '~/types';
import ProjectCard from '~/components/ProjectCard';

type FeaturedProjectsProps = {
  projects: Project[];
  count: number;
};

const FeaturedProjects = ({ projects, count = 4 }: FeaturedProjectsProps) => {
  if (projects.length < 1) return null;

  return (
    <>
      <h2 className="mb-6 text-2xl font-bold text-gray-200">
        ⭐ Featured Projects
      </h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </>
  );
};

export default FeaturedProjects;
