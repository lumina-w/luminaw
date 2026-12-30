import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ComponentTokens, PracticeExample } from '@/foundations/blocks';
import { labelTableCells } from '@/foundations/docs-table-labels';
import { legacyPages, practiceCenteringProblems } from '@tests/docs-rules';

// Vitest leaves CSS out, so the stylesheets the blocks read their token values from come from disk.
vi.mock('@/styles/tokens.css?raw', () => ({
  default: readFileSync('src/styles/tokens.css', 'utf8'),
}));
vi.mock('@/styles/theme.css?raw', () => ({
  default: readFileSync('src/styles/theme.css', 'utf8'),
}));

describe('docs tables', () => {
  it('give ComponentTokens the standard column widths', () => {
    const widths = (componentColumn: boolean) => {
      const { container, unmount } = render(
        <ComponentTokens
          componentColumn={componentColumn}
          rows={[{ part: 'Fill', token: '--w-color-action-primary' }]}
        />,
      );
      const found = [...container.querySelectorAll('col')].map((col) => col.style.width);
      unmount();
      return found;
    };
    expect(widths(false)).toEqual(['18%', '26%', '22%', '17%', '17%']);
    expect(widths(true)).toEqual(['14%', '15%', '22%', '17%', '16%', '16%']);
  });

  it('break code cells only at their separators', () => {
    const { container } = render(
      <ComponentTokens rows={[{ part: 'Fill', token: '--w-color-action-primary-hover' }]} />,
    );
    const codes = [...container.querySelectorAll('td code')];
    expect(codes.length).toBeGreaterThan(0);
    for (const code of codes) expect(code).toHaveAttribute('data-breakable-code');
    expect(codes[0]?.innerHTML).toBe('--w-<wbr>color-<wbr>action-<wbr>primary-<wbr>hover');
  });

  // Owner rule: Do and don't is centered both ways, on every page.
  it("center every Do and don't example", () => {
    const { container } = render(<PracticeExample>Save</PracticeExample>);
    const example = container.querySelector('[data-practice-example]');
    const pages = ['atoms', 'molecules', 'organisms', 'templates'].flatMap((level) =>
      readdirSync(join('src/components', level), { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && !legacyPages.has(`${level}/${entry.name}`))
        .map(({ name }) =>
          readFileSync(join('src/components', level, name, `${name}.mdx`), 'utf8'),
        ),
    );
    for (const docs of pages) expect(practiceCenteringProblems(example, docs)).toEqual([]);
  });

  it("reject a Do and don't example off the center", () => {
    const { container } = render(<div className="mt-2 p-3">Save</div>);
    expect(
      practiceCenteringProblems(
        container.firstElementChild,
        readFileSync('tests/fixtures/off-center-practice.mdx', 'utf8'),
      ),
    ).toEqual([
      'PracticeExample lacks flex',
      'PracticeExample lacks items-center',
      'PracticeExample lacks justify-center',
      'PracticeExample lacks text-center',
      "Do and don't aligns off the center with justify-start",
    ]);
  });

  it('label each foundations table cell with its column for the phone layout', () => {
    document.body.innerHTML = `
      <table><thead><tr><th>Token</th><th><div>Preview<button>Pause animations</button></div></th></tr></thead>
        <tbody>
          <tr><td>a</td><td>b</td></tr>
          <tr><td colspan="2">wide</td></tr>
          <tr><td data-label="Kept">c</td><td>d</td></tr>
        </tbody></table>
      <table><thead><tr><th>Do</th><th>Don't</th></tr></thead>
        <tbody><tr><td><div data-practice-example></div></td><td></td></tr></tbody></table>`;
    labelTableCells(document.body);
    const labels = [...document.querySelectorAll('td')].map((cell) =>
      cell.getAttribute('data-label'),
    );
    expect(labels).toEqual(['Token', 'Preview', null, 'Kept', 'Preview', null, null]);
  });
});
