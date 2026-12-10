/**
 * EAS Build post-install hook.
 *
 * Invoked as:
 *   node scripts/eas-build-post-install.mjs <workspace root> <project root>
 *
 * What it is for: the companion to the pre-install hook. EAS Build has just installed the
 * dependencies inside the application directory, but tooling that resolves modules from the
 * monorepo root would find nothing there. This script links the workspace's `node_modules`
 * to the freshly installed project one, so both resolution roots see the same packages. It
 * exits early when the workspace already has a `node_modules`.
 *
 * Status in this repository: not wired up. It is kept as an example of a build-time Node
 * script. It was also never wired up in the workspace it came from — the Expo app's
 * package.json did not declare an `eas-build-post-install` field, so nothing invoked it.
 * This project has a single root package.json, no Expo app and no EAS configuration.
 */
import { symlink, existsSync } from 'fs';
import { join } from 'path';

const [workspaceRoot, projectRoot] = process.argv.slice(2);

if (existsSync(join(workspaceRoot, 'node_modules'))) {
  console.log('Symlink already exists');
  process.exit(0);
}

symlink(join(projectRoot, 'node_modules'), join(workspaceRoot, 'node_modules'), 'dir', (err) => {
  if (err) console.log(err);
  else {
    console.log('Symlink created');
  }
});
