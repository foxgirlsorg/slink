export { default as DataTable } from './data-table.svelte';
export { default as PageSizeSelect } from './page-size-select.svelte';
export { default as ColumnToggle } from './column-toggle.svelte';
export { SortableHeader } from './SortableHeader';
export {
  FlexRender,
  renderComponent,
  renderSnippet,
} from '@tanstack/svelte-table';
export {
  type DataTableFeatures,
  useDataTable,
} from './use-data-table.svelte.js';

/**
 * Meta className for an actions column. Pins it to the right edge of the table's
 * horizontal scroll container. The class is applied to both the header and the body
 * cells (see DataTable), so the sticky cell gets an opaque background that matches the
 * row, including its hover and selected states.
 */
export const stickyActionsColumnClass =
  'sticky right-0 z-10 border-l border-border bg-surface [thead_&]:bg-surface-secondary group-hover/row:bg-surface-secondary group-data-[selected=true]/row:bg-surface-secondary';
