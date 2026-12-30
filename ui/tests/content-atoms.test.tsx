import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CodeBlock, Figure, Logo, brandNames, Meta, Notice, Quote, Stat, Stepper } from '@/.';

describe('Meta', () => {
  it('separates items with hidden markers', () => {
    const { container } = render(
      <Meta
        items={[
          { id: 'date', children: 'May 4' },
          { id: 'time', children: '6 min', icon: 'clock' },
        ]}
      />,
    );
    expect(container.textContent).toBe('May 4  6 min');
    expect(container.querySelectorAll('[data-marker]')).toHaveLength(1);
    expect(container.querySelectorAll('svg')).toHaveLength(1);
  });
});

describe('CodeBlock', () => {
  it('renders captioned code blocks', () => {
    render(
      <>
        <CodeBlock label="bash">pnpm test</CodeBlock>
        <CodeBlock>ls</CodeBlock>
      </>,
    );
    expect(screen.getByText('bash').closest('figure')).toHaveTextContent('pnpm test');
    expect(screen.getByText('ls').closest('pre')).toBeInTheDocument();
  });
});

describe('Quote', () => {
  it('renders the quotation, source and attribution', () => {
    const { container } = render(
      <Quote attribution="Ana" source="https://example.com" variant="pull">
        Less, but better.
      </Quote>,
    );
    expect(container.querySelector('blockquote')).toHaveAttribute('cite', 'https://example.com');
    expect(screen.getByText('Ana').tagName.toLowerCase()).toBe('figcaption');
    expect(container.firstElementChild).toHaveClass('w-quote--pull');
  });

  it('omits the attribution', () => {
    const { container } = render(<Quote>Quote</Quote>);
    expect(container.querySelector('figcaption')).toBeNull();
  });
});

describe('Figure', () => {
  it('renders image, ratio, bar and caption', () => {
    const { container } = render(
      <Figure accentBar alt="Portrait" caption="Fig. 01" ratio="4/5" src="/a.png" />,
    );
    const image = screen.getByRole('img', { name: 'Portrait' });
    expect(image).toHaveAttribute('loading', 'lazy');
    expect(container.querySelector('.w-figure__frame')).toHaveClass(
      'w-figure__frame--4-5',
      'w-figure__frame--bar',
    );
    expect(screen.getByText('Fig. 01').tagName.toLowerCase()).toBe('figcaption');
  });

  it('renders without caption', () => {
    const { container } = render(<Figure alt="" src="/a.png" />);
    expect(container.querySelector('figcaption')).toBeNull();
  });
});

describe('Notice', () => {
  it('announces only danger notices', () => {
    render(
      <>
        <Notice title="Draft saved" tone="success">
          Saved
        </Notice>
        <Notice tone="danger">Payment failed</Notice>
      </>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Payment failed');
    expect(screen.getByText('Draft saved')).toHaveClass('w-notice__title');
  });
});

describe('Stat', () => {
  it('colors the trend by meaning', () => {
    const { container } = render(
      <>
        <Stat label="Clients" note="2025" trend={{ direction: 'up', children: '12%' }} value="40" />
        <Stat
          label="Churn"
          size="lg"
          trend={{ direction: 'down', children: '3%', positive: true }}
          value="2%"
        />
        <Stat label="Cost" size="sm" trend={{ direction: 'down', children: '5%' }} value="9" />
        <Stat label="Plain" value="1" />
      </>,
    );
    const trends = container.querySelectorAll('.w-stat__trend');
    expect(trends[0]).toHaveClass('w-tone--success');
    expect(trends[1]).toHaveClass('w-tone--success');
    expect(trends[2]).toHaveClass('w-tone--danger');
    expect(screen.getByText('2025')).toHaveClass('w-tone--secondary');
  });
});

describe('Stepper', () => {
  it('marks the current step and fills the bar to it', () => {
    render(
      <Stepper
        current={2}
        progressLabel="Step 2 of 3"
        steps={[{ label: 'Company' }, { label: 'Team' }, { label: 'Billing' }]}
      />,
    );
    const steps = screen.getAllByRole('listitem');
    expect(steps).toHaveLength(3);
    expect(steps[0]).toHaveClass('w-stepper__step--done');
    expect(steps[1]).toHaveAttribute('aria-current', 'step');
    expect(steps[2]).toHaveClass('w-stepper__step--ahead');
    expect(screen.getByText('Billing')).toHaveClass('w-tone--secondary');
    const bar = screen.getByRole('progressbar', { name: 'Step 2 of 3' });
    expect(bar).toHaveAttribute('aria-valuenow', String(Math.round((2 / 3) * 100)));
  });

  it('keeps an out-of-range step inside the flow', () => {
    render(
      <Stepper current={9} progressLabel="Done" steps={[{ label: 'One' }, { label: 'Two' }]} />,
    );
    expect(screen.getByText('Two').closest('li')).toHaveAttribute('aria-current', 'step');
  });
});

describe('Logo', () => {
  it('renders the brand wordmark with a decorative mark', () => {
    const { container } = render(<Logo brand="lumina-w" product="Docs" src="/m.png" />);
    expect(container.textContent).toBe(`${brandNames['lumina-w']} Docs`);
    expect(container.querySelector('img')).toHaveAttribute('alt', '');
  });

  it('links home', () => {
    render(<Logo brand="wavival" href="/" size="sm" src="/m.png" />);
    expect(screen.getByRole('link', { name: brandNames.wavival })).toHaveClass('w-logo--sm');
  });
});
