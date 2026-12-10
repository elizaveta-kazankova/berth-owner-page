/**
 * EAS Build pre-install hook.
 *
 * Invoked as:
 *   node scripts/eas-build-pre-install.mjs <workspace root> <project root>
 *
 * What it is for: EAS Build runs its dependency install inside the application directory
 * rather than at the monorepo root. In a workspace where all dependencies are declared only
 * in the root package.json, that install finds nothing to work with. This script copies
 * `dependencies` and `devDependencies` from the workspace manifest down into the project
 * manifest so the app-level install has the full set.
 *
 * Status in this repository: not wired up. It is kept as an example of a build-time Node
 * script. It was also never wired up in the workspace it came from — the Expo app's
 * package.json did not declare an `eas-build-pre-install` field, so nothing invoked it.
 * This project has a single root package.json, no Expo app and no EAS configuration, so
 * there is no workspace/project split for it to operate on.
 */
import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const [workspaceRoot, projectRoot] = process.argv.slice(2);
if (!workspaceRoot) {
  throw new Error('Missing workspace root');
}
if (!projectRoot) {
  throw new Error('Missing project root');
}
try {
  const workspacePackage = JSON.parse(readFileSync(join(workspaceRoot, 'package.json')).toString());
  const projectPackage = JSON.parse(readFileSync(join(projectRoot, 'package.json')).toString());
  projectPackage.dependencies = workspacePackage.dependencies;
  projectPackage.devDependencies = workspacePackage.devDependencies;
  writeFileSync(join(projectRoot, 'package.json'), JSON.stringify(projectPackage, null, 2));
} catch (e) {
  console.error('Error reading package.json file', e);
}
