import { BUSINESS_INFO } from '../data/business';
import { MENU_ITEMS, type MenuItem } from '../data/menu';

interface OrderLine {
  key: string;
  itemId: string;
  name: string;
  unitPrice: number;
  unitLabel: string;
  pricingMode: MenuItem['pricingMode'];
  qty: number;
  variantLabel?: string;
  choicesSummary?: string;
}

const STORAGE_KEY = 'quarena_encomenda_v1';
const itemMap = new Map<string, MenuItem>(MENU_ITEMS.map((i) => [i.id, i]));

function normalizeText(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function formatBRL(val: number): string {
  return `R$ ${val.toFixed(2).replace('.', ',')}`;
}

function formatQty(qty: number, mode: MenuItem['pricingMode'], unitLabel: string): string {
  if (mode === 'kg') {
    if (qty < 1) return `${Math.round(qty * 1000)} g`;
    return `${qty.toFixed(1).replace('.0', '').replace('.', ',')} Kg`;
  }
  if (mode === 'feast') {
    return `${qty} ${qty === 1 ? 'ceia' : 'ceias'}`;
  }
  if (mode === 'hundred') {
    return `${qty} ${qty === 1 ? 'cento' : 'centos'}`;
  }
  if (mode === 'pack') {
    return `${qty} ${qty === 1 ? 'pacote' : 'pacotes'}`;
  }
  if (mode === 'volume') {
    return `${qty} un (${unitLabel})`;
  }
  return `${qty} un`;
}

function stepSizeFor(mode: MenuItem['pricingMode']): number {
  return mode === 'kg' ? 0.5 : 1;
}

function loadOrder(): OrderLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((l) => l && typeof l.itemId === 'string' && typeof l.qty === 'number' && l.qty > 0);
  } catch {
    return [];
  }
}

let orderLines: OrderLine[] = loadOrder();

function saveOrder(): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orderLines));
  } catch {
    // Ignore storage quota errors
  }
}

function buildLineKey(itemId: string, variantId?: string, choices?: Record<string, string>): string {
  const choicePart = choices
    ? Object.entries(choices)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => `${k}:${v}`)
        .join('|')
    : '';
  return `${itemId}__${variantId || ''}__${choicePart}`;
}

function addOrMergeItem(
  itemId: string,
  qtyToAdd: number,
  variantId?: string,
  choices?: Record<string, string>
): void {
  const item = itemMap.get(itemId);
  if (!item) return;

  let unitPrice = item.basePrice;
  let unitLabel = item.unitLabel;
  let variantLabel: string | undefined;

  if (item.variants && item.variants.length > 0) {
    const chosenVar = item.variants.find((v) => v.id === variantId) || item.variants[0];
    unitPrice = chosenVar.price;
    variantLabel = chosenVar.label;
    if (chosenVar.unitOverride) unitLabel = chosenVar.unitOverride;
  }

  let choicesSummary: string | undefined;
  if (choices && Object.keys(choices).length > 0) {
    choicesSummary = Object.entries(choices)
      .map(([choiceId, val]) => {
        const group = item.choices?.find((c) => c.id === choiceId);
        return group ? `${group.label}: ${val}` : val;
      })
      .join(' · ');
  }

  const key = buildLineKey(itemId, variantId, choices);
  const existing = orderLines.find((l) => l.key === key);
  if (existing) {
    existing.qty = Math.round((existing.qty + qtyToAdd) * 100) / 100;
  } else {
    orderLines.push({
      key,
      itemId,
      name: item.name,
      unitPrice,
      unitLabel,
      pricingMode: item.pricingMode,
      qty: qtyToAdd,
      variantLabel,
      choicesSummary,
    });
  }

  saveOrder();
  renderOrderState();
}

function adjustLineByKey(key: string, deltaSteps: number): void {
  const idx = orderLines.findIndex((l) => l.key === key);
  if (idx === -1) return;
  const line = orderLines[idx];
  const step = stepSizeFor(line.pricingMode);
  const nextQty = Math.round((line.qty + deltaSteps * step) * 100) / 100;
  if (nextQty <= 0) {
    orderLines.splice(idx, 1);
  } else {
    line.qty = nextQty;
  }
  saveOrder();
  renderOrderState();
}

function getSubtotal(): number {
  return orderLines.reduce((acc, line) => acc + line.unitPrice * line.qty, 0);
}

function renderOrderState(): void {
  const count = orderLines.length;
  const subtotalText = formatBRL(getSubtotal());

  // Header & sticky badges
  document.querySelectorAll<HTMLElement>('[data-order-count]').forEach((el) => {
    el.textContent = String(count);
  });
  document.querySelectorAll<HTMLElement>('[data-order-subtotal]').forEach((el) => {
    el.textContent = subtotalText;
  });

  const stickyBar = document.getElementById('sticky-order-bar');
  if (stickyBar) {
    stickyBar.hidden = count === 0;
  }

  // Group quantities by itemId for row state inversion
  const qtyByItem = new Map<string, number>();
  for (const line of orderLines) {
    qtyByItem.set(line.itemId, Math.round(((qtyByItem.get(line.itemId) || 0) + line.qty) * 100) / 100);
  }

  // 1. Update Menu Ledger rows
  document.querySelectorAll<HTMLElement>('[data-dish-row]').forEach((row) => {
    const itemId = row.dataset.dishRow || '';
    const item = itemMap.get(itemId);
    const totalQty = qtyByItem.get(itemId) || 0;
    const isSelected = totalQty > 0;

    if (isSelected) {
      row.setAttribute('data-selected', 'true');
    } else {
      row.removeAttribute('data-selected');
    }

    const badge = row.querySelector<HTMLElement>('[data-dish-selected-badge]');
    if (badge && item) {
      if (isSelected) {
        badge.hidden = false;
        badge.textContent = `Na lista: ${formatQty(totalQty, item.pricingMode, item.unitLabel)}`;
      } else {
        badge.hidden = true;
      }
    }

    // Direct (unconfigured) item stepper toggle
    const directAddBtn = row.querySelector<HTMLElement>(`[data-direct-add="${itemId}"]`);
    const directStepper = row.querySelector<HTMLElement>(`[data-direct-stepper="${itemId}"]`);
    const stepQtyEl = row.querySelector<HTMLElement>(`[data-step-qty="${itemId}"]`);
    if (directAddBtn && directStepper && item) {
      directAddBtn.hidden = isSelected;
      directStepper.hidden = !isSelected;
      if (stepQtyEl && isSelected) {
        stepQtyEl.textContent = formatQty(totalQty, item.pricingMode, item.unitLabel);
      }
    }
  });

  // 2. Update Hero Quick-Board rows
  document.querySelectorAll<HTMLElement>('[data-quick-item-row]').forEach((row) => {
    const itemId = row.dataset.quickItemRow || '';
    const totalQty = qtyByItem.get(itemId) || 0;
    const isSelected = totalQty > 0;
    if (isSelected) {
      row.setAttribute('data-selected', 'true');
    } else {
      row.removeAttribute('data-selected');
    }
    const labelEl = row.querySelector<HTMLElement>('[data-quick-btn-label]');
    const item = itemMap.get(itemId);
    if (labelEl && item) {
      labelEl.textContent = isSelected
        ? `Na lista (${formatQty(totalQty, item.pricingMode, item.unitLabel)})`
        : 'Incluir';
    }
  });

  // 3. Update Holiday Feast cards
  document.querySelectorAll<HTMLElement>('[data-feast-card]').forEach((card) => {
    const feastId = card.dataset.feastCard || '';
    const totalQty = qtyByItem.get(feastId) || 0;
    const isSelected = totalQty > 0;
    if (isSelected) {
      card.setAttribute('data-selected', 'true');
    } else {
      card.removeAttribute('data-selected');
    }
    const btnText = card.querySelector<HTMLElement>('[data-feast-btn-text]');
    const item = itemMap.get(feastId);
    if (btnText && item) {
      btnText.textContent = isSelected
        ? `${item.name} na lista (${totalQty}) · Adicionar outra`
        : `Incluir ${item.name} na Encomenda`;
    }
  });

  // 4. Render Drawer List
  const emptyEl = document.getElementById('drawer-empty-state');
  const filledEl = document.getElementById('drawer-filled-content');
  const listEl = document.getElementById('drawer-items-list');
  const totalValueEl = document.getElementById('drawer-total-value');

  if (emptyEl && filledEl) {
    emptyEl.hidden = count > 0;
    filledEl.hidden = count === 0;
  }
  if (totalValueEl) {
    totalValueEl.textContent = subtotalText;
  }

  if (listEl) {
    listEl.innerHTML = '';
    for (const line of orderLines) {
      const li = document.createElement('li');
      li.className = 'drawer-line-item';

      const infoDiv = document.createElement('div');
      const titleStrong = document.createElement('div');
      titleStrong.className = 'drawer-line-title';
      titleStrong.textContent = line.variantLabel
        ? `${line.name} (${line.variantLabel})`
        : line.name;
      infoDiv.appendChild(titleStrong);

      const metaParts: string[] = [];
      if (line.choicesSummary) metaParts.push(line.choicesSummary);
      metaParts.push(`${formatBRL(line.unitPrice)} / ${line.unitLabel}`);
      const metaSpan = document.createElement('span');
      metaSpan.className = 'drawer-line-meta';
      metaSpan.textContent = metaParts.join(' · ');
      infoDiv.appendChild(metaSpan);

      const controlsDiv = document.createElement('div');
      controlsDiv.className = 'drawer-line-controls';

      const lineSubtotal = document.createElement('span');
      lineSubtotal.className = 'drawer-line-subtotal';
      lineSubtotal.textContent = formatBRL(line.unitPrice * line.qty);
      controlsDiv.appendChild(lineSubtotal);

      const stepper = document.createElement('div');
      stepper.className = 'drawer-stepper';

      const minusBtn = document.createElement('button');
      minusBtn.type = 'button';
      minusBtn.className = 'drawer-step-btn';
      minusBtn.textContent = '−';
      minusBtn.setAttribute('aria-label', `Diminuir ${line.name}`);
      minusBtn.addEventListener('click', () => adjustLineByKey(line.key, -1));

      const qtySpan = document.createElement('span');
      qtySpan.className = 'drawer-step-qty';
      qtySpan.textContent = formatQty(line.qty, line.pricingMode, line.unitLabel);

      const plusBtn = document.createElement('button');
      plusBtn.type = 'button';
      plusBtn.className = 'drawer-step-btn';
      plusBtn.textContent = '+';
      plusBtn.setAttribute('aria-label', `Aumentar ${line.name}`);
      plusBtn.addEventListener('click', () => adjustLineByKey(line.key, 1));

      stepper.append(minusBtn, qtySpan, plusBtn);
      controlsDiv.appendChild(stepper);

      li.append(infoDiv, controlsDiv);
      listEl.appendChild(li);
    }
  }
}

function buildWhatsAppMessage(): string {
  const occasion =
    (document.getElementById('order-occasion') as HTMLSelectElement | null)?.value ||
    'Encomenda';
  const fulfillment =
    (document.getElementById('order-fulfillment') as HTMLSelectElement | null)?.value ||
    'Retirar no balcão (Vila Zelina)';
  const customerName =
    (document.getElementById('order-customer-name') as HTMLInputElement | null)?.value.trim() ||
    '';
  const notes =
    (document.getElementById('order-notes') as HTMLTextAreaElement | null)?.value.trim() || '';

  const lines: string[] = [];
  lines.push('*Olá, Rotisserie Quarena!* Gostaria de confirmar a seguinte encomenda:');
  if (customerName) {
    lines.push(`*Cliente:* ${customerName}`);
  }
  lines.push(`*Ocasião:* ${occasion}`);
  lines.push(`*Modalidade:* ${fulfillment}`);
  lines.push('');
  lines.push('*Itens do pedido:*');

  for (const line of orderLines) {
    const qtyLabel = formatQty(line.qty, line.pricingMode, line.unitLabel);
    const varPart = line.variantLabel ? ` (${line.variantLabel})` : '';
    const choicePart = line.choicesSummary ? ` — ${line.choicesSummary}` : '';
    const lineValue = formatBRL(line.unitPrice * line.qty);
    lines.push(`- ${qtyLabel} de *${line.name}*${varPart}${choicePart} (${lineValue})`);
  }

  lines.push('');
  lines.push(`*Subtotal estimado:* ${formatBRL(getSubtotal())}`);
  lines.push('_(Itens por quilo sujeitos ao ajuste final na pesagem da balança)_');

  if (notes) {
    lines.push('');
    lines.push(`*Observações:* ${notes}`);
  }

  return lines.join('\n');
}

function openDrawer(): void {
  const drawer = document.getElementById('order-drawer');
  const backdrop = document.getElementById('order-drawer-backdrop');
  if (!drawer || !backdrop) return;
  backdrop.hidden = false;
  drawer.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('order-drawer-close')?.focus();
}

function closeDrawer(): void {
  const drawer = document.getElementById('order-drawer');
  const backdrop = document.getElementById('order-drawer-backdrop');
  if (!drawer || !backdrop) return;
  backdrop.hidden = true;
  drawer.hidden = true;
  document.body.style.overflow = '';
}

function updateLiveStoreStatus(): void {
  const roots = Array.from(document.querySelectorAll<HTMLElement>('[data-live-status-root]'));
  const texts = Array.from(document.querySelectorAll<HTMLElement>('[data-live-status-text]'));
  if (roots.length === 0 || texts.length === 0) return;

  const setStatus = (isOpen: boolean, msg: string) => {
    roots.forEach((el) => el.setAttribute('data-open', isOpen ? 'true' : 'false'));
    texts.forEach((el) => {
      el.textContent = msg;
    });
  };

  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Sao_Paulo',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value || '';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value || '0');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value || '0');
    const minsNow = hour * 60 + minute;

    const mapDay: Record<string, { open: number | null; close: number | null; label: string }> = {
      Mon: { open: null, close: null, label: 'Fechado hoje (Seg) · Abre Ter às 09h30' },
      Tue: { open: 9 * 60 + 30, close: 19 * 60, label: 'Terça' },
      Wed: { open: 9 * 60 + 30, close: 19 * 60, label: 'Quarta' },
      Thu: { open: 9 * 60 + 30, close: 19 * 60, label: 'Quinta' },
      Fri: { open: 9 * 60 + 30, close: 19 * 60, label: 'Sexta' },
      Sat: { open: 8 * 60, close: 19 * 60, label: 'Sábado · Feijoada' },
      Sun: { open: 8 * 60, close: 15 * 60, label: 'Domingo' },
    };

    const today = mapDay[weekday];
    if (!today || today.open === null || today.close === null) {
      setStatus(false, 'Fechado hoje · Abre Ter às 09h30');
      return;
    }

    if (minsNow >= today.open && minsNow < today.close) {
      const closeH = String(Math.floor(today.close / 60)).padStart(2, '0');
      const closeM = String(today.close % 60).padStart(2, '0');
      setStatus(true, `Aberto agora na Vila Zelina · até ${closeH}h${closeM === '00' ? '' : closeM}`);
    } else if (minsNow < today.open) {
      const openH = String(Math.floor(today.open / 60)).padStart(2, '0');
      const openM = String(today.open % 60).padStart(2, '0');
      setStatus(false, `Abre hoje às ${openH}h${openM === '00' ? '' : openM}`);
    } else {
      setStatus(
        false,
        weekday === 'Sun' ? 'Encerrado · Abre Ter às 09h30' : 'Encerrado hoje · Encomende p/ amanhã'
      );
    }
  } catch {
    // Keep static fallback text
  }
}

function initMenuFilters(): void {
  const searchInput = document.getElementById('menu-search-input') as HTMLInputElement | null;
  const clearBtn = document.getElementById('menu-search-clear');
  const resetBtn = document.getElementById('menu-reset-filters');
  const resultsCountEl = document.getElementById('menu-results-count');
  const emptyStateEl = document.getElementById('menu-empty-state');
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter-cat]'));
  const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-category-section]'));
  const rows = Array.from(document.querySelectorAll<HTMLElement>('[data-dish-row]'));

  let activeCat = 'all';
  let query = '';

  function applyFilters(): void {
    const normQuery = normalizeText(query);
    if (clearBtn) clearBtn.hidden = normQuery.length === 0;

    let visibleCount = 0;

    for (const row of rows) {
      const rowCat = row.dataset.dishCat || '';
      const haystack = normalizeText(row.dataset.searchText || '');
      const catMatch = activeCat === 'all' || rowCat === activeCat;
      const textMatch = !normQuery || haystack.includes(normQuery);
      const show = catMatch && textMatch;
      row.hidden = !show;
      if (show) visibleCount += 1;
    }

    for (const sec of sections) {
      const secId = sec.dataset.categorySection || '';
      const anyVisibleInSec = rows.some((r) => r.dataset.dishCat === secId && !r.hidden);
      sec.hidden = !anyVisibleInSec;
    }

    if (resultsCountEl) {
      resultsCountEl.textContent =
        visibleCount === rows.length
          ? `Exibindo todos os ${rows.length} itens`
          : `${visibleCount} ${visibleCount === 1 ? 'item encontrado' : 'itens encontrados'}`;
    }

    if (emptyStateEl) {
      emptyStateEl.hidden = visibleCount > 0;
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCat = tab.dataset.filterCat || 'all';
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      applyFilters();
    });
  });

  searchInput?.addEventListener('input', () => {
    query = searchInput.value;
    applyFilters();
  });

  clearBtn?.addEventListener('click', () => {
    if (searchInput) {
      searchInput.value = '';
      query = '';
      applyFilters();
      searchInput.focus();
    }
  });

  resetBtn?.addEventListener('click', () => {
    activeCat = 'all';
    query = '';
    if (searchInput) searchInput.value = '';
    tabs.forEach((t) => {
      const isAll = t.dataset.filterCat === 'all';
      t.classList.toggle('is-active', isAll);
      t.setAttribute('aria-selected', isAll ? 'true' : 'false');
    });
    applyFilters();
  });

  // Support jumping to a specific category even if another tab was active
  document.querySelectorAll<HTMLElement>('[data-jump-category]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetCat = link.dataset.jumpCategory || 'all';
      const matchingTab = tabs.find((t) => t.dataset.filterCat === targetCat);
      if (matchingTab) matchingTab.click();
    });
  });

  // Support jumping from Lithuanian Heritage shelf straight to an item and opening its options
  document.querySelectorAll<HTMLElement>('[data-focus-menu-item]').forEach((link) => {
    link.addEventListener('click', () => {
      const itemId = link.dataset.focusMenuItem || '';
      if (activeCat !== 'all' && activeCat !== 'comidas-tipicas') {
        const allTab = tabs.find((t) => t.dataset.filterCat === 'all');
        allTab?.click();
      }
      if (query && searchInput) {
        searchInput.value = '';
        query = '';
        applyFilters();
      }
      setTimeout(() => {
        const configPanel = document.getElementById(`config-${itemId}`);
        const toggleBtn = document.querySelector<HTMLButtonElement>(`[data-toggle-config="${itemId}"]`);
        if (configPanel && configPanel.hidden && toggleBtn) {
          toggleBtn.click();
        }
      }, 150);
    });
  });
}

function initInteractions(): void {
  // Hero quick-add buttons
  document.querySelectorAll<HTMLButtonElement>('[data-quick-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const itemId = btn.dataset.quickAdd || '';
      const variantId = btn.dataset.variantId || undefined;
      const qty = Number(btn.dataset.qty || '1');
      let choices: Record<string, string> | undefined;
      if (btn.dataset.choices) {
        try {
          choices = JSON.parse(btn.dataset.choices);
        } catch {
          choices = undefined;
        }
      }
      addOrMergeItem(itemId, qty, variantId, choices);
    });
  });

  // Holiday Feast forms
  document.querySelectorAll<HTMLFormElement>('[data-feast-form]').forEach((form) => {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const feastId = form.dataset.feastForm || '';
      const data = new FormData(form);
      const choices: Record<string, string> = {};
      for (const [k, v] of data.entries()) {
        choices[k] = String(v);
      }
      addOrMergeItem(feastId, 1, undefined, choices);
      openDrawer();
    });
  });

  // Direct add buttons in Menu Ledger
  document.querySelectorAll<HTMLButtonElement>('[data-direct-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const itemId = btn.dataset.directAdd || '';
      addOrMergeItem(itemId, 1);
    });
  });

  // Direct inline steppers in Menu Ledger
  document.querySelectorAll<HTMLButtonElement>('[data-step-item]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const itemId = btn.dataset.stepItem || '';
      const delta = Number(btn.dataset.stepDelta || '0');
      const key = buildLineKey(itemId);
      adjustLineByKey(key, delta);
    });
  });

  // Config panel toggles in Menu Ledger
  document.querySelectorAll<HTMLButtonElement>('[data-toggle-config]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const itemId = btn.dataset.toggleConfig || '';
      const panel = document.getElementById(`config-${itemId}`);
      if (!panel) return;
      const willOpen = panel.hidden;
      panel.hidden = !willOpen;
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-cancel-config]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const itemId = btn.dataset.cancelConfig || '';
      const panel = document.getElementById(`config-${itemId}`);
      const toggleBtn = document.querySelector<HTMLButtonElement>(`[data-toggle-config="${itemId}"]`);
      if (panel) panel.hidden = true;
      toggleBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Config form submission in Menu Ledger
  document.querySelectorAll<HTMLFormElement>('[data-config-form]').forEach((form) => {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const itemId = form.dataset.configForm || '';
      const data = new FormData(form);
      let variantId: string | undefined;
      let qty = 1;
      const choices: Record<string, string> = {};

      for (const [k, v] of data.entries()) {
        if (k === '__variant') variantId = String(v);
        else if (k === '__qty') qty = Number(v);
        else choices[k] = String(v);
      }

      addOrMergeItem(
        itemId,
        qty,
        variantId,
        Object.keys(choices).length > 0 ? choices : undefined
      );

      form.hidden = true;
      const toggleBtn = document.querySelector<HTMLButtonElement>(`[data-toggle-config="${itemId}"]`);
      toggleBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Drawer open/close triggers
  document.querySelectorAll<HTMLElement>('[data-open-drawer]').forEach((el) => {
    el.addEventListener('click', openDrawer);
  });
  document.querySelectorAll<HTMLElement>('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', closeDrawer);
  });
  document.getElementById('order-drawer-close')?.addEventListener('click', closeDrawer);
  document.getElementById('order-drawer-backdrop')?.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') closeDrawer();
  });

  document.getElementById('drawer-clear-all')?.addEventListener('click', () => {
    orderLines = [];
    saveOrder();
    renderOrderState();
  });

  // Checkout to WhatsApp
  document.getElementById('whatsapp-checkout-form')?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (orderLines.length === 0) return;
    const msg = buildWhatsAppMessage();
    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  // Copy order text
  document.getElementById('copy-order-summary-btn')?.addEventListener('click', async () => {
    if (orderLines.length === 0) return;
    const msg = buildWhatsAppMessage();
    const label = document.getElementById('copy-order-summary-label');
    try {
      await navigator.clipboard.writeText(msg);
      if (label) {
        label.textContent = 'Resumo copiado! Cole no WhatsApp';
        setTimeout(() => {
          label.textContent = 'Copiar texto do pedido';
        }, 2500);
      }
    } catch {
      // Fallback ignored
    }
  });

  // Copy street address
  document.getElementById('copy-address-btn')?.addEventListener('click', async (ev) => {
    const btn = ev.currentTarget as HTMLButtonElement;
    const addr = btn.dataset.copyText || BUSINESS_INFO.fullAddress;
    const label = document.getElementById('copy-address-label');
    try {
      await navigator.clipboard.writeText(addr);
      if (label) {
        label.textContent = 'Endereço copiado!';
        setTimeout(() => {
          label.textContent = 'Copiar endereço';
        }, 2200);
      }
    } catch {
      // Fallback ignored
    }
  });
}

updateLiveStoreStatus();
initMenuFilters();
initInteractions();
renderOrderState();
