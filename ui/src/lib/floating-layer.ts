/**
 * A layer at the end of its host (the body, or the open modal dialog) for what floats over the page, such as a tooltip bubble or a
 * popover panel. It is an absolute box at the start of the document whose transform makes it the
 * containing block of the fixed Radix content, so that content is placed in document coordinates
 * and scrolls with the page on its own, instead of being moved by script after each scroll, where
 * it trails its trigger. In the body no overflow, table cell, card or preview frame clips it; inside a
 * modal `dialog` it shares the browser's top layer, which would cover anything left in the body.
 */
export function createFloatingLayer(host: HTMLElement, zIndex: string): HTMLElement {
  const layer = host.ownerDocument.createElement('div');
  layer.setAttribute('data-floating-layer', '');
  Object.assign(layer.style, {
    position: 'absolute',
    insetBlockStart: '0',
    insetInlineStart: '0',
    transform: 'translateZ(0)',
    zIndex,
  });
  host.append(layer);
  return layer;
}
