export const routeLead = (lead, sellers) => {
  const eligible = sellers.filter(s => (!lead.category || s.category === lead.category) && s.leadCredits > 0 && s.isActive);
  const rank = { gold: 3, silver: 2, free: 1 };
  eligible.sort((a,b) => (rank[b.subscription]||0) - (rank[a.subscription]||0));
  return eligible.slice(0, 5);
};
