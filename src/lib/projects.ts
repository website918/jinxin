import { getCollection } from "astro:content";
export async function getPublishedProjects() {
  return (await getCollection("projects", ({ data }) => !data.draft))
    .sort((left, right) => left.data.order - right.data.order);
}
