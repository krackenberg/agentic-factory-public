// Public releases are distributed as versioned GitHub release assets.
export const repository = "https://github.com/krackenberg/agentic-factory-public";

export function tarball(version) {
  if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version)) throw Error("Expected a stable release version.");
  return repository + "/releases/download/v" + version + "/agentic-factory-" + version + ".tgz";
}
