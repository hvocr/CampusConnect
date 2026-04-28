/**
 * Calculate Jaccard similarity between two sets of interests
 * Jaccard similarity = |A ∩ B| / |A ∪ B|
 */
export function calculateJaccardSimilarity(
  interestsA: string[],
  interestsB: string[]
): number {
  if (interestsA.length === 0 && interestsB.length === 0) return 0;
  
  const setA = new Set(interestsA);
  const setB = new Set(interestsB);
  
  const intersection = new Set([...setA].filter(x => setB.has(x)));
  const union = new Set([...setA, ...setB]);
  
  return intersection.size / union.size;
}

export interface MatchedUser {
  id: string;
  name: string | null;
  email: string;
  interests: string[];
  similarity: number;
}

export function findTopMatches(
  currentUserInterests: string[],
  allUsers: Array<{
    id: string;
    name: string | null;
    email: string;
    interests: { interest: string }[];
  }>,
  limit: number = 10
): MatchedUser[] {
  const matches = allUsers.map(user => {
    const userInterests = user.interests.map(i => i.interest);
    const similarity = calculateJaccardSimilarity(currentUserInterests, userInterests);
    
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      interests: userInterests,
      similarity,
    };
  });
  
  // Sort by similarity (descending) and return top N
  return matches
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit);
}
