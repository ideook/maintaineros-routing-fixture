export function routeIssue(issue) {
  const labels = new Set(issue.labels || []);

  if (labels.has("security") || labels.has("decision-needed")) {
    return "maintainer-review";
  }

  if (labels.has("bounty")) {
    return "bounty-worthy";
  }

  if (labels.has("bug") || labels.has("docs") || labels.has("test")) {
    return "agent-solvable";
  }

  return "needs-triage";
}

