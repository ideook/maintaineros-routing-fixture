export function normalizeIssue(issue) {
  return {
    id: String(issue.id),
    title: issue.title.trim(),
    labels: Array.isArray(issue.labels) ? issue.labels : [],
    state: issue.state || "open"
  };
}

export function shouldRetryImport(error) {
  return error && (error.status === 429 || error.status >= 500);
}

