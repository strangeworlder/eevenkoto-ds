import {
  resolveToastAria,
  type ToastIntent,
} from '@eevenkoto/core';

const TOAST_INTENTS: ToastIntent[] = ['neutral', 'info', 'success', 'caution', 'critical', 'admin'];
const toastTimers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();

export interface ShowToastOptions {
  text?: string;
  intent?: ToastIntent;
  durationMs?: number;
}

/**
 * Show a rendered `.eevenkoto-toast` element, optionally updating its text, intent, and auto-hide timer.
 */
export function showToast(el: HTMLElement | null | undefined, options: ShowToastOptions = {}): void {
  if (!el) return;

  const existingTimer = toastTimers.get(el);
  if (existingTimer !== undefined) {
    clearTimeout(existingTimer);
    toastTimers.delete(el);
  }

  if (options.text !== undefined) {
    const textEl = el.querySelector<HTMLElement>('.eevenkoto-toast__text');
    if (textEl) {
      textEl.textContent = options.text;
    } else {
      el.textContent = options.text;
    }
  }

  if (options.intent) {
    for (const intent of TOAST_INTENTS) {
      el.classList.toggle(`eevenkoto-toast--${intent}`, intent === options.intent);
    }
    const aria = resolveToastAria(options.intent);
    el.setAttribute('role', aria.role);
    el.setAttribute('aria-live', aria.ariaLive);
  }

  el.hidden = false;
  el.classList.remove('eevenkoto-toast--hidden');
  el.classList.add('eevenkoto-toast--visible');

  if (options.durationMs && options.durationMs > 0) {
    const timer = setTimeout(() => {
      hideToast(el);
    }, options.durationMs);
    toastTimers.set(el, timer);
  }
}

/**
 * Hide a rendered `.eevenkoto-toast` element and cancel any pending auto-hide timer.
 */
export function hideToast(el: HTMLElement | null | undefined): void {
  if (!el) return;

  const existingTimer = toastTimers.get(el);
  if (existingTimer !== undefined) {
    clearTimeout(existingTimer);
    toastTimers.delete(el);
  }

  el.classList.remove('eevenkoto-toast--visible');
  el.classList.add('eevenkoto-toast--hidden');
}

export interface SyncChipGroupState {
  /** Selected value (`single` mode) or values (`multiple` mode). */
  value?: string | string[] | null;
  /** Option values that should be marked disabled (`disabled` / `aria-disabled`). */
  disabledValues?: Iterable<string>;
}

/**
 * Synchronize selection and disabled state across chips inside a `.eevenkoto-chip-group`.
 */
export function syncChipGroup(
  el: HTMLElement | null | undefined,
  state: SyncChipGroupState,
): void {
  if (!el) return;

  const mode = el.getAttribute('data-selection-mode') ?? 'single';
  const selectedSet = new Set(
    Array.isArray(state.value)
      ? state.value
      : state.value !== undefined && state.value !== null
        ? [state.value]
        : [],
  );
  const disabledSet = new Set(state.disabledValues ?? []);

  const chips = el.querySelectorAll<HTMLElement>('.eevenkoto-chip[data-value]');
  chips.forEach((chip) => {
    const val = chip.getAttribute('data-value') ?? '';
    const isSelected = mode !== 'action' && selectedSet.has(val);
    const isDisabled = disabledSet.has(val);

    chip.classList.toggle('eevenkoto-chip--selected', isSelected);
    if (mode === 'action') {
      chip.removeAttribute('aria-pressed');
    } else if (isSelected) {
      chip.setAttribute('aria-pressed', 'true');
    } else {
      chip.removeAttribute('aria-pressed');
    }

    if (chip instanceof HTMLButtonElement) {
      chip.disabled = isDisabled;
    } else if (isDisabled) {
      chip.setAttribute('aria-disabled', 'true');
    } else {
      chip.removeAttribute('aria-disabled');
    }
  });
}

export interface SyncStepperState {
  value: number;
  min?: number;
  max?: number;
  disabled?: boolean;
}

/**
 * Synchronize displayed value and decrease/increase button disabled states on a `.eevenkoto-stepper`.
 */
export function syncStepper(el: HTMLElement | null | undefined, state: SyncStepperState): void {
  if (!el) return;

  const min = state.min ?? 0;
  const isDisabled = Boolean(state.disabled);

  el.classList.toggle('eevenkoto-stepper--disabled', isDisabled);
  if (isDisabled) {
    el.setAttribute('aria-disabled', 'true');
  } else {
    el.removeAttribute('aria-disabled');
  }

  const valueEl = el.querySelector<HTMLElement>('.eevenkoto-stepper__value');
  if (valueEl) {
    valueEl.textContent = String(state.value);
  }

  const decBtn = el.querySelector<HTMLButtonElement>('[data-role="stepper-btn"][data-dir="-1"]');
  if (decBtn) {
    decBtn.disabled = isDisabled || state.value <= min;
  }

  const incBtn = el.querySelector<HTMLButtonElement>('[data-role="stepper-btn"][data-dir="1"]');
  if (incBtn) {
    incBtn.disabled = isDisabled || (state.max !== undefined && state.value >= state.max);
  }
}

/**
 * Update the secondary description text inside a `Radio` or `Checkbox` choice control.
 */
export function updateChoiceDescription(
  inputOrWrapperEl: Element | null | undefined,
  text: string,
): void {
  if (!inputOrWrapperEl) return;

  const wrapper = inputOrWrapperEl.closest('.eevenkoto-radio, .eevenkoto-checkbox') ?? inputOrWrapperEl;
  const isCheckbox = wrapper.classList.contains('eevenkoto-checkbox');
  const descClass = isCheckbox ? 'eevenkoto-checkbox__description' : 'eevenkoto-radio__description';
  const contentClass = isCheckbox ? 'eevenkoto-checkbox__content' : 'eevenkoto-radio__content';

  let descEl = wrapper.querySelector<HTMLElement>(`.${descClass}`);
  if (!text) {
    descEl?.remove();
    return;
  }

  if (!descEl) {
    const contentEl = wrapper.querySelector<HTMLElement>(`.${contentClass}`);
    if (!contentEl) return;
    descEl = wrapper.ownerDocument.createElement('span');
    descEl.className = descClass;
    contentEl.appendChild(descEl);
  }
  descEl.textContent = text;
}

export interface SyncMapStageState {
  /** Stage width in px (optional; omits property update when undefined). */
  width?: number | string;
  /** Stage height in px (optional; omits property update when undefined). */
  height?: number | string;
  /** Horizontal stage translation (number → px, or CSS length). */
  x: number | string;
  /** Vertical stage translation (number → px, or CSS length). */
  y: number | string;
  /** Current zoom scale factor (> 0). Automatically sets `--eevenkoto-map-stage-inv-scale`. */
  scale: number;
}

const toPx = (value: number | string): string => (typeof value === 'number' ? `${value}px` : value);

/**
 * Synchronize canonical `--eevenkoto-map-stage-*` transform and inverse-scale custom properties
 * on a `.eevenkoto-map-explorer__stage` element.
 */
export function syncMapStage(el: HTMLElement | null | undefined, state: SyncMapStageState): void {
  if (!el) return;

  if (state.width !== undefined) {
    el.style.setProperty('--eevenkoto-map-stage-width', toPx(state.width));
  }
  if (state.height !== undefined) {
    el.style.setProperty('--eevenkoto-map-stage-height', toPx(state.height));
  }
  el.style.setProperty('--eevenkoto-map-stage-x', toPx(state.x));
  el.style.setProperty('--eevenkoto-map-stage-y', toPx(state.y));

  const safeScale = Number.isFinite(state.scale) && state.scale > 0 ? state.scale : 1;
  el.style.setProperty('--eevenkoto-map-stage-scale', String(safeScale));
  el.style.setProperty('--eevenkoto-map-stage-inv-scale', String(1 / safeScale));
}

export interface SyncMapScaleBarState {
  /** Width of the graphical lithograph bar in px (or CSS length). */
  widthPx: number | string;
  /** Formatted distance label (e.g. `'250 m'`, `'1 km'`). */
  label: string;
}

/**
 * Synchronize width and formatted distance label on a `.eevenkoto-map-explorer__scale` container.
 */
export function syncMapScaleBar(
  scaleEl: HTMLElement | null | undefined,
  state: SyncMapScaleBarState,
): void {
  if (!scaleEl) return;

  const barEl = scaleEl.classList.contains('eevenkoto-map-explorer__scale-bar')
    ? scaleEl
    : scaleEl.querySelector<HTMLElement>('.eevenkoto-map-explorer__scale-bar');
  if (barEl) {
    barEl.style.setProperty('--eevenkoto-map-scale-bar-width', toPx(state.widthPx));
  }

  const labelEl = scaleEl.querySelector<HTMLElement>('.eevenkoto-map-explorer__scale-label');
  if (labelEl) {
    labelEl.textContent = state.label;
  }
}

export interface SyncMapPinState {
  active: boolean;
  /** Optional collision-free label plaque direction (`data-label-dir`). */
  labelDirection?: 'top' | 'right' | 'bottom' | 'left';
  /** Optional semantic zoom tiering priority (`data-priority`). */
  priority?: 'primary' | 'secondary';
}

/**
 * Synchronize selected/active ARIA, data, label direction, priority, and modifier class state on a `.eevenkoto-map-pin`.
 */
export function syncMapPin(el: HTMLElement | null | undefined, state: SyncMapPinState): void {
  if (!el) return;

  const isActive = Boolean(state.active);
  el.classList.toggle('eevenkoto-map-pin--active', isActive);
  if (el.tagName === 'BUTTON' || el.hasAttribute('aria-pressed')) {
    el.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  }
  el.setAttribute('data-active', isActive ? 'true' : 'false');
  if (state.labelDirection !== undefined) {
    el.setAttribute('data-label-dir', state.labelDirection);
  }
  if (state.priority !== undefined) {
    el.setAttribute('data-priority', state.priority);
  }
}

export interface SyncMapFloatingTriggerState {
  visible: boolean;
  activeLabel?: string;
  activeName?: string;
}

/**
 * Synchronize visibility and active-region text on a `.eevenkoto-map-rail` floating plate or trigger.
 */
export function syncMapFloatingTrigger(
  el: HTMLElement | null | undefined,
  state: SyncMapFloatingTriggerState,
): void {
  if (!el) return;

  const root = el.closest<HTMLElement>('.eevenkoto-map-rail') ?? el;
  const isVisible = Boolean(state.visible);
  root.classList.toggle('eevenkoto-map-rail--visible', isVisible);
  root.setAttribute('data-visible', isVisible ? 'true' : 'false');

  const trigger = el.classList.contains('eevenkoto-map-rail__trigger')
    ? el
    : root.querySelector<HTMLElement>('.eevenkoto-map-rail__trigger');
  if (trigger) {
    trigger.setAttribute('data-visible', isVisible ? 'true' : 'false');
  }

  if (state.activeLabel !== undefined) {
    root.querySelectorAll<HTMLElement>('.eevenkoto-map-rail__active-label').forEach((node) => {
      node.textContent = state.activeLabel ?? '';
    });
  }
  if (state.activeName !== undefined) {
    root.querySelectorAll<HTMLElement>('.eevenkoto-map-rail__active-name').forEach((node) => {
      node.textContent = state.activeName ?? '';
    });
  }
}
