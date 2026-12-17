export interface Order {
  id: string;
  amount: number;
  taxRate: number;
  discount: number;
}

export function calculateOrderTotal(order: Order): number {
  const taxable = order.amount - order.discount;
  const tax = taxable * order.taxRate;
  const total = taxable + tax;
  if (total < 0) {
    return 0;
  }
  return Math.round(total * 100) / 100;
}

export function formatOrderSummary(order: Order): string {
  const total = calculateOrderTotal(order);
  return `Order ${order.id}: $${total.toFixed(2)}`;
}
