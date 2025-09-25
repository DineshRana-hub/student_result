// services/resultService.ts
export async function createResultsMock(payload: any[]) {
  // in real app post to /api/results
  console.log("createResultsMock payload", payload);
  await new Promise((r) => setTimeout(r, 400));
  // return success
  return { ok: true, created: payload.length };
}
