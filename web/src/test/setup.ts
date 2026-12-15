import '@testing-library/jest-dom/vitest';
import { configure } from '@testing-library/react';

// Module pages render many w-ui components; a busy runner needs more than the 1 s default to settle.
configure({ asyncUtilTimeout: 4000 });

// jsdom does not implement modal dialogs; w-ui's Dialog calls showModal() and close().
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute('open');
  };
}

// jsdom has no pointer capture, scrollIntoView or ResizeObserver; the Radix select and the
// popper under the Radix tooltip of @luminaw/ui call them.
if (!Element.prototype.hasPointerCapture) {
  Element.prototype.hasPointerCapture = () => false;
  Element.prototype.setPointerCapture = () => {};
  Element.prototype.releasePointerCapture = () => {};
}
if (!Element.prototype.scrollIntoView) Element.prototype.scrollIntoView = () => {};
if (!('ResizeObserver' in globalThis)) {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}
