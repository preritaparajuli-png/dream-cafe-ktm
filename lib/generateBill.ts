export interface OrderItem {
  name: string;
  price: number;
  quantity: number;
}

export interface BillData {
  billNo: string;
  customerName: string;
  customerPhone: string;
  orderType: string; // Dine-in, Takeaway, Delivery
  items: OrderItem[];
  subTotal: number;
  discount?: number;
  vatAmount?: number;
  grandTotal: number;
  date: string;
  paymentMethod: string;
}

export const CafeDetails = {
  name: "DREAM CAFE KATHMANDU",
  tagline: "Specialty Coffee & Beverage",
  address: "Main Road, Kathmandu, Nepal",
  phone: "+977 9818840832",
  panVatNo: "123456789", // PAN / VAT No. हाल्ने ठाउँ
};

export function formatWhatsAppMessage(bill: BillData): string {
  const itemDetails = bill.items
    .map((item: OrderItem) => `▪ ${item.name}\n   └ ${item.quantity} x Rs.${item.price} = *Rs.${item.price * item.quantity}*`)
    .join('\n');

  return `==============================
🧾 *TAX INVOICE / RECEIPT*
*${CafeDetails.name}*
_${CafeDetails.tagline}_
==============================
*Bill No:* \`${bill.billNo}\`
*Date:* ${bill.date}
*Order Type:* ${bill.orderType}
*Customer:* ${bill.customerName} (${bill.customerPhone})
----------------------------------------------
*ORDER ITEMS:*
${itemDetails}
----------------------------------------------
*Subtotal:* Rs. ${bill.subTotal}
${bill.discount ? `*Discount:* -Rs. ${bill.discount}\n` : ''}${bill.vatAmount ? `*VAT (13%):* Rs. ${bill.vatAmount}\n` : ''}*GRAND TOTAL:* *Rs. ${bill.grandTotal}*
*Payment:* ${bill.paymentMethod}
----------------------------------------------
*PAN/VAT No:* ${CafeDetails.panVatNo}
_Thank you! Visit Us Again_ ☕
==============================`;
}