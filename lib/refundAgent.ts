import { customers } from "../data/customers";

export async function processRefund(orderId: string) {
  const logs: string[] = [];

  logs.push(`Searching for order: ${orderId}`);

  const customer = customers.find(
    (c) => c.orderId.toLowerCase() === orderId.toLowerCase()
  );

  if (!customer) {
    logs.push("Order not found");

    return {
      approved: false,
      reason: "Order not found in CRM database",
      logs,
    };
  }

  logs.push(`Customer found: ${customer.name}`);

  if (!customer.delivered) {
    logs.push("Product not delivered");

    return {
      approved: false,
      reason: "Product has not been delivered",
      logs,
    };
  }

  if (customer.used) {
    logs.push("Product marked as used");

    return {
      approved: false,
      reason: "Used products are not eligible for refunds",
      logs,
    };
  }

  if (
    customer.product.toLowerCase().includes("subscription")
  ) {
    logs.push("Digital product detected");

    return {
      approved: false,
      reason: "Digital products are not refundable",
      logs,
    };
  }

  logs.push("Policy checks passed");
  logs.push("Refund approved");

  return {
    approved: true,
    reason: "Refund approved successfully",
    customer,
    logs,
  };
}