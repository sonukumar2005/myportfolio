// Saves your public LeetCode activity to src/data/leetcode.json.
// Runs before `npm run dev` and `npm run build`. If LeetCode can't be reached, the last saved data is kept.
import { writeFile } from "node:fs/promises";

const USERNAME = "Sonu_Kumar_2005";
const query = `query ($username: String!) {
  matchedUser(username: $username) {
    submitStats { acSubmissionNum { difficulty count } }
    userCalendar { submissionCalendar }
  }
}`;

try {
  const response = await fetch("https://leetcode.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json", Referer: `https://leetcode.com/u/${USERNAME}/` },
    body: JSON.stringify({ query, variables: { username: USERNAME } }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const user = (await response.json()).data?.matchedUser;
  if (!user) throw new Error("profile not found or private");
  const data = {
    updated: new Date().toISOString().slice(0, 10),
    solved: user.submitStats.acSubmissionNum.find((s) => s.difficulty === "All")?.count ?? 0,
    calendar: JSON.parse(user.userCalendar.submissionCalendar),
  };
  await writeFile(new URL("../src/data/leetcode.json", import.meta.url), JSON.stringify(data) + "\n");
  console.log(`LeetCode: saved ${data.solved} solved, ${Object.keys(data.calendar).length} active days.`);
} catch (error) {
  console.warn(`LeetCode: could not update (${error.message}). Keeping the saved data.`);
}
