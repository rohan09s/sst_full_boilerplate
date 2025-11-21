export const calculateRanking = (lead) => {
  let score = 0;
  if (lead.budget && lead.budget > 50000) score += 20;
  if (lead.category === "Construction") score += 10;
  if (lead.location === "Mumbai") score += 5;
  return score;
};
