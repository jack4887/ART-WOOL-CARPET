import { Order } from '../types';

export interface EmailReceipt {
  messageId: string;
  toEmail: string;
  toName: string;
  subject: string;
  sentAt: string;
  htmlBody: string;
}

export function sendOrderConfirmationEmail(order: Order): EmailReceipt {
  const messageId = `MSG-CONF-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const sentAt = new Date().toISOString();

  const itemsHtml = order.items
    .map(
      (item) => `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">
          <strong>${item.product?.name || 'Carpet Item'}</strong><br/>
          <small style="color: #6b7280;">Size: ${item.selectedSize.label || `${item.selectedSize.widthFeet}x${item.selectedSize.lengthFeet} ft`}</small>
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; text-align: center;">${item.quantity}</td>
        <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; text-align: right;">AED ${item.unitPrice.toLocaleString()}</td>
        <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; text-align: right;">AED ${(item.unitPrice * item.quantity).toLocaleString()}</td>
      </tr>
    `
    )
    .join('');

  const htmlBody = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f9fafb; color: #111827; margin: 0; padding: 20px; }
          .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e5e7eb; padding: 32px; shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
          .header { text-align: center; border-bottom: 2px solid #d97706; padding-bottom: 20px; margin-bottom: 24px; }
          .brand { font-size: 22px; font-weight: bold; color: #78350f; letter-spacing: 1px; }
          .title { font-size: 18px; font-weight: bold; margin-top: 12px; color: #111827; }
          .order-meta { background-color: #fffbe2; border: 1px solid #fef3c7; border-radius: 12px; padding: 16px; margin-bottom: 24px; }
          table { width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 24px; }
          th { background-color: #f3f4f6; text-align: left; padding: 10px; font-size: 12px; text-transform: uppercase; color: #4b5563; }
          .totals { font-size: 14px; line-height: 1.8; text-align: right; }
          .footer { text-align: center; margin-top: 32px; font-size: 12px; color: #9ca3af; border-top: 1px solid #f3f4f6; padding-top: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="brand">ART WOOL CARPET</div>
            <div class="title">Official Order Confirmation</div>
          </div>

          <div class="order-meta">
            <p style="margin: 0 0 8px 0;"><strong>Order Number:</strong> <span style="font-mono; color: #d97706;">${order.orderNumber}</span></p>
            <p style="margin: 0 0 8px 0;"><strong>Customer Name:</strong> ${order.customerName}</p>
            <p style="margin: 0 0 8px 0;"><strong>Delivery Address:</strong> ${order.shippingAddress?.addressLine || 'Dubai Showroom Delivery'}, ${order.shippingAddress?.city || 'Dubai'}, ${order.shippingAddress?.country || 'UAE'}</p>
            <p style="margin: 0 0 8px 0;"><strong>Payment Method:</strong> ${order.paymentMethod}</p>
            <p style="margin: 0;"><strong>Tracking Number:</strong> <span style="font-mono; color: #059669;">${order.trackingNumber}</span></p>
          </div>

          <table>
            <thead>
              <tr>
                <th>Item Description</th>
                <th style="text-align: center;">Qty</th>
                <th style="text-align: right;">Unit Price</th>
                <th style="text-align: right;">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          <div class="totals">
            <p style="margin: 4px 0;">Subtotal: <strong>AED ${order.subtotalAED.toLocaleString()}</strong></p>
            <p style="margin: 4px 0;">Shipping Fee: <strong>AED ${order.shippingFeeAED}</strong></p>
            <p style="margin: 4px 0;">VAT (5%): <strong>AED ${order.taxAED.toLocaleString()}</strong></p>
            <p style="margin: 12px 0 0 0; font-size: 18px; color: #b45309;">
              <strong>Grand Total: AED ${order.totalAED.toLocaleString()}</strong>
            </p>
          </div>

          <div class="footer">
            <p>Thank you for choosing Art Wool Carpet. Your luxury carpet order is being dispatched from our Dubai warehouse.</p>
            <p>Need support? Hotline: 055 407 8652 | Email: info@artwoolcarpet.ae</p>
          </div>
        </div>
      </body>
    </html>
  `;

  const receipt: EmailReceipt = {
    messageId,
    toEmail: order.customerEmail || 'customer@client.ae',
    toName: order.customerName,
    subject: `[Order Confirmation] Your Art Wool Carpet Order #${order.orderNumber}`,
    sentAt,
    htmlBody
  };

  // Mock mail dispatch console log
  console.log(`%c[MOCK MAIL SERVICE] Dispatched email #${messageId} to ${receipt.toEmail}`, 'color: #059669; font-weight: bold;');

  return receipt;
}
