import { ProjectGroup } from "@/components/ProjectGroup";
import { projectGroups } from "@/lib/projects";

export function Projects() {
  return (
    <div id="work" className="space-y-28 md:space-y-44">
      {projectGroups.map((group) => (
        <ProjectGroup key={group.id} {...group} />
      ))}
    </div>
  );
}
