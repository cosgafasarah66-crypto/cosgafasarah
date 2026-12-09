export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "todo-app",
    name: "To-Do App",
    description: "A simple list I built to keep track of daily tasks.",
  },
  {
    slug: "weather-widget",
    name: "Weather Widget",
    description: "A small dashboard that shows the forecast for a chosen city.",
  },
  {
    slug: "recipe-book",
    name: "Recipe Book",
    description: "A collection of my favorite recipes in one place.",
  },
];
