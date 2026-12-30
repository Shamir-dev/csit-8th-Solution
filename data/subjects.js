import { getSubjects } from "@/lib/cms";

// Subjects, syllabus and details now live in content/subjects/*.json (edited through /admin).
export const subjects = getSubjects();

export const years = [
  { id: "model", label: "Model set" },
<<<<<<< HEAD
  ...["2082", "2081", "2080", "2079", "2078", "2076", "2075"].map((y) => ({ id: y, label: `${y} paper` })),
=======
  ...["2082", "2081", "2080", "2079", "2078", "2075"].map((y) => ({ id: y, label: `${y} paper` })),
>>>>>>> origin/main
];
