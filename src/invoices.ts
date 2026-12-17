export interface Invoice {
  id: string;
  amount: number;
  taxRate: number;
  discount: number;
}

// NOTE: deliberately duplicated block (planted clone) for TP-6682 retest.
export function calculateInvoiceTotal(invoice: Invoice): number {
  const taxable = invoice.amount - invoice.discount;
  const tax = taxable * invoice.taxRate;
  const total = taxable + tax;
  if (total < 0) {
    return 0;
  }
  return Math.round(total * 100) / 100;
}

export function formatInvoiceSummary(invoice: Invoice): string {
  const total = calculateInvoiceTotal(invoice);
  return `Invoice ${invoice.id}: $${total.toFixed(2)}`;
}
