import { getCollection } from 'astro:content';

/** All projects, sorted by their `order` field, then title. */
export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}
