import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

/*
 * Every component carries one status (design system standard, section 7), as a Storybook tag
 * on its stories: `experimental`, `beta`, `stable` or `deprecated`. The tag is the record;
 * a component moves up only when it meets every criterion of the next status.
 */
const statuses = ['experimental', 'beta', 'stable', 'deprecated'];

const root = resolve(__dirname, '..');

const storyFiles = (directory: string): string[] =>
  readdirSync(resolve(root, directory), { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return storyFiles(path);
    return entry.name.endsWith('.stories.tsx') ? [path] : [];
  });

describe('component status', () => {
  const files = storyFiles('src/components');

  it('finds the stories', () => {
    expect(files.length).toBeGreaterThan(100);
  });

  it('tags every component with exactly one status', () => {
    for (const file of files) {
      const source = readFileSync(resolve(root, file), 'utf8');
      const meta = source.slice(
        source.indexOf('const meta = '),
        source.indexOf('export default meta'),
      );
      const tags = [...(meta.match(/tags: \[([^\]]*)\]/)?.[1] ?? '').matchAll(/'([^']+)'/g)].map(
        (match) => match[1]!,
      );
      expect(
        tags.filter((tag) => statuses.includes(tag)),
        `${file} needs one of ${statuses.join(', ')}`,
      ).toHaveLength(1);
    }
  });
});
