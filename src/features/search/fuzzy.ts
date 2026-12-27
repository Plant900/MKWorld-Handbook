/**
 * YOUR TASK: the fuzzy matcher behind quick search.
 *
 * `fuzzyScore("broshills", "Mario Bros. Circuit → Desert Hills")` should
 * say "yes, that matches, and here's how well". The palette calls it for
 * every course and route name, drops the `null`s, and shows the highest
 * scores first. You don't need to touch the palette.
 *
 * Rules, in the order the tests check them (fuzzy.test.ts):
 *
 * 1. Matching. The query matches if its letters appear in the text in the
 *    same order, not necessarily next to each other ("dkp" matches
 *    "DK Pass"; "pkd" doesn't). This is called a *subsequence*.
 *    - Ignore upper/lower case.
 *    - Ignore spaces in the query ("dk pass" and "dkpass" both match).
 *    - An empty query matches everything with a score of 0.
 *
 * 2. Scoring. Return a number: higher = better match. The exact numbers are
 *    up to you; the tests only compare scores. A better match:
 *    - has matched letters next to each other ("pass" in "DK Pass" beats
 *      letters scattered across "Peach Beach Salty Speedway");
 *    - has matched letters at the start of words ("dp" → "DK Pass" beats
 *      "Deep Lake", where the p is mid-word);
 *    - starts earlier in the text ("mario" → "Mario Circuit" beats
 *      "SNES Mario Circuit 1");
 *    - leaves fewer letters of the text unmatched ("desert hills" →
 *      "Desert Hills" beats "Desert Hills 2").
 *
 * Start with rule 1 and get those tests passing before thinking about
 * scores. A plain loop with two indexes (one in the query, one in the text)
 * is all rule 1 needs.
 *
 * The placeholder below (a plain substring check) is only there so the
 * palette works while you build this. Replace it.
 *
 * @returns a score (higher is better), or `null` if the query doesn't match
 */
export function fuzzyScore(query: string, text: string): number | null {
  return text.toLowerCase().includes(query.toLowerCase()) ? 0 : null;
}

// export function fuzzyScore(query: string, text: string): number | null {
//   return text.toLowerCase().includes(query.toLowerCase()) ? 0 : null;
// }
