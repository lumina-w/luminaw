import type { Meta, StoryObj } from '@storybook/react-vite';
import { colorCatalog, paletteCatalog, textStyleCatalog } from '@/tokens/catalog';

const meta = { title: 'Foundations/Tokens' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

type Mode = 'light' | 'dark';
const modes: Mode[] = ['light', 'dark'];

function Swatch({ name, mode, value }: { name: string; mode: Mode; value: string }) {
  return (
    <div className="grid gap-1">
      <span
        aria-hidden="true"
        className="block h-12 border border-border bg-canvas"
        data-surface={mode}
        style={{
          backgroundImage: `linear-gradient(var(--w-color-${name}), var(--w-color-${name}))`,
        }}
      />
      <span className="font-mono text-caption-sm text-fg-muted">
        {mode}: {value}
      </span>
    </div>
  );
}

/** Each role with its light and dark value, painted on that theme's canvas. */
export const Colors: Story = {
  render: () => (
    <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {colorCatalog.map((role) => (
        <li className="grid gap-3 border border-border bg-surface p-4" key={role.name}>
          <div className="grid grid-cols-2 gap-3">
            {modes.map((mode) => (
              <Swatch key={mode} mode={mode} name={role.name} value={role[mode].css} />
            ))}
          </div>
          <div>
            <p className="font-mono text-caption text-fg">--w-color-{role.name}</p>
            <p className="text-caption text-fg-muted">{role.description}</p>
          </div>
        </li>
      ))}
    </ul>
  ),
};

/** Raw palette. Components never use it directly; it feeds the color roles. */
export const Palette: Story = {
  render: () => (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 xl:grid-cols-6">
      {paletteCatalog.map((entry) => (
        <li className="grid gap-2 text-caption" key={entry.name}>
          <span
            aria-hidden="true"
            className="block h-14 border border-border"
            style={{ background: entry.hex }}
          />
          <span className="font-mono text-fg">
            {entry.name} {entry.hex}
          </span>
          <span className="text-fg-muted">{entry.description}</span>
        </li>
      ))}
    </ul>
  ),
};

/** Every text style with its specification and where it goes. */
export const Typography: Story = {
  render: () => (
    <div className="grid gap-8">
      {textStyleCatalog.map((style) => (
        <section className="grid gap-2 border-b border-border pb-6" key={style.name}>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-mono text-caption text-fg">{style.name}</span>
            <span className="font-mono text-caption-sm text-fg-muted">
              {style.family} {style.weight} · {style.size} · line {style.lineHeight} · tracking{' '}
              {style.letterSpacing}
              {style.textTransform !== 'none' && ` · ${style.textTransform}`}
            </span>
          </div>
          <p className="text-caption text-fg-muted">{style.description}</p>
          <p className={`w-text--${style.name} text-fg`}>
            The quick brown fox jumps over the lazy dog
          </p>
        </section>
      ))}
    </div>
  ),
};
