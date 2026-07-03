export interface Subject {
  id: number;
  name: string;
}

export interface Result {
  id: number;
  rubric: string;
  score: number;
  subject: Subject;
}

export function getRubricVariant(rubric: string) {
  const r = rubric?.toUpperCase();

  if (r === "EE" || r === "ME") return "green";
  if (r === "AE") return "amber";
  if (r === "BE") return "red";

  return "gray";
}

export function getScoreColor(score: number): string {
  if (score >= 75) return "#16a34a";
  if (score >= 50) return "#d97706";
  return "#dc2626";
}

export function average(results: Result[]): number {
  if (!results?.length) return 0;

  const sum = results.reduce((acc, r) => acc + r.score, 0);
  return sum / results.length;
}
