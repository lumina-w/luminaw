import { Mail } from 'lucide-react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import {
  Checkbox,
  ErrorText,
  HelperText,
  Input,
  Kbd,
  Label,
  Radio,
  Textarea,
  VisuallyHidden,
  Button,
  Icon,
  IconButton,
  Spinner,
  brandFiles,
  brands,
  iconNames,
  Field,
} from '@/.';

describe('Form controls', () => {
  it('links label and input, with required and optional markers', () => {
    render(
      <>
        <Label htmlFor="email" required>
          Email
        </Label>
        <Input id="email" required />
        <Label htmlFor="company" optionalText="Optional">
          Company
        </Label>
        <Input id="company" />
      </>,
    );
    const email = screen.getByRole('textbox', { name: 'Email' });
    expect(email).toHaveAttribute('type', 'text');
    expect(email).not.toHaveAttribute('aria-invalid');
    expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('textbox', { name: 'Company (Optional)' })).toBeInTheDocument();
  });

  it('marks invalid inputs and textareas and announces the error', () => {
    render(
      <>
        <Input aria-describedby="e" aria-label="Email" invalid />
        <Textarea aria-label="Message" invalid />
        <ErrorText id="e">Enter a valid email</ErrorText>
        <HelperText id="h">We reply in one day</HelperText>
      </>,
    );
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('textbox', { name: 'Message' })).toHaveAttribute(
      'aria-invalid',
      'true',
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email');
    expect(screen.getByText('We reply in one day')).toHaveAttribute('id', 'h');
  });

  it('renders a textarea without error by default', () => {
    render(<Textarea aria-label="Notes" />);
    expect(screen.getByRole('textbox', { name: 'Notes' })).not.toHaveAttribute('aria-invalid');
  });

  it('renders checkboxes and radios with their text as name', async () => {
    render(
      <>
        <Checkbox invalid>Accept</Checkbox>
        <Checkbox>News</Checkbox>
        <Radio name="s">Idea</Radio>
      </>,
    );
    const accept = screen.getByRole('checkbox', { name: 'Accept' });
    expect(accept).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('checkbox', { name: 'News' })).not.toHaveAttribute('aria-invalid');
    await userEvent.click(screen.getByText('Idea'));
    expect(screen.getByRole('radio', { name: 'Idea' })).toBeChecked();
  });
});

describe('Utilities', () => {
  it('renders kbd and hidden text', () => {
    render(
      <>
        <Kbd>K</Kbd>
        <VisuallyHidden>Hidden</VisuallyHidden>
      </>,
    );
    expect(screen.getByText('K').tagName).toBe('KBD');
    expect(screen.getByText('Hidden')).toHaveClass('sr-only');
  });
});

describe('Icon', () => {
  it('is an image with a name when labelled', () => {
    render(<Icon label="GitHub" name="logo-github" size="lg" />);
    expect(screen.getByRole('img', { name: 'GitHub' })).toHaveClass('w-icon--lg');
  });

  it('follows the icon naming rules', () => {
    for (const name of iconNames) {
      expect(name, name).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(name, name).not.toMatch(/-(logo|white|blue|black|filled|off)$/);
    }
  });

  it('documents every icon in docs/icons.md', () => {
    const catalog = readFileSync(resolve('docs/icons.md'), 'utf8');
    for (const name of iconNames) expect(catalog, name).toContain(`\`${name}\``);
  });

  it('ships every icon with currentColor only', () => {
    expect(iconNames.length).toBeGreaterThan(0);
    for (const name of iconNames) {
      const markup = renderToStaticMarkup(<Icon name={name} />);
      expect(markup).not.toMatch(/#[0-9a-f]{3,6}"|"white"/i);
    }
  });
});

describe('brand files', () => {
  it('are generated for every brand, and only the published ones', () => {
    expect(readdirSync('src/brands').sort()).toEqual([...brands].sort());
    for (const brand of brands) {
      expect(readdirSync(resolve('src/brands', brand, 'generated')).sort()).toEqual(
        [...brandFiles].sort(),
      );
    }
  });

  it('copy into an app folder with the luminaw-brand bin', () => {
    const destination = mkdtempSync(join(tmpdir(), 'brand-'));
    execFileSync('node', ['scripts/copy-brand.mjs', 'lumina-w', destination]);
    expect(readdirSync(destination).sort()).toEqual([...brandFiles].sort());
    rmSync(destination, { recursive: true });
  });

  it('match what their masters produce', () => {
    expect(() =>
      execFileSync('node', ['scripts/generate-brands.mjs', '--check'], { stdio: 'pipe' }),
    ).not.toThrow();
  }, 60_000);
});

describe('SSR', () => {
  it('renders every atom without browser globals', () => {
    const markup = renderToStaticMarkup(
      <>
        <Button icon={Mail}>Send</Button>
        <IconButton icon="moon" aria-label="Theme" />
        <Spinner label="Loading" />
      </>,
    );
    expect(markup).toContain('data-button');
    expect(markup).toContain('data-icon-button');
  });
});

describe('Field placeholder', () => {
  it('hands the placeholder to the control', () => {
    render(
      <Field label="Email" placeholder="name@luminaw.co">
        {(control) => <input {...control} />}
      </Field>,
    );
    expect(screen.getByLabelText('Email')).toHaveAttribute('placeholder', 'name@luminaw.co');
  });
});
