import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { firstName, lastName, whatsappPhone, productName, quantity, paymentMethod } = body;

    // Check if SMTP settings are configured
    const isConfigured = 
      process.env.SMTP_HOST && 
      process.env.SMTP_USER && 
      process.env.SMTP_PASS && 
      process.env.NOTIFICATION_EMAIL;

    if (!isConfigured) {
      console.warn("SMTP is not configured. Skipping email notification.");
      return NextResponse.json({ message: "Email skipped (not configured)" }, { status: 200 });
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Email content
    const mailOptions = {
      from: `"NaturelLife Store" <${process.env.SMTP_USER}>`,
      to: process.env.NOTIFICATION_EMAIL,
      subject: `طلب جديد: ${firstName} ${lastName}`,
      html: `
        <div dir="rtl" style="font-family: Arial, sans-serif; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; max-width: 600px; margin: auto;">
          <h2 style="color: #10b981; border-bottom: 2px solid #10b981; padding-bottom: 12px;">طلب جديد من الموقع</h2>
          <p style="font-size: 16px;">لقد تلقيت طلباً جديداً بالمعلومات التالية:</p>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #f1f5f9; font-weight: bold;">الاسم:</td>
              <td style="padding: 8px; border-bottom: 1px solid #f1f5f9;">${firstName} ${lastName}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #f1f5f9; font-weight: bold;">رقم الواتساب:</td>
              <td style="padding: 8px; border-bottom: 1px solid #f1f5f9;" dir="ltr">${whatsappPhone}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #f1f5f9; font-weight: bold;">المنتج:</td>
              <td style="padding: 8px; border-bottom: 1px solid #f1f5f9;">${productName}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #f1f5f9; font-weight: bold;">الكمية:</td>
              <td style="padding: 8px; border-bottom: 1px solid #f1f5f9;">${quantity}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid #f1f5f9; font-weight: bold;">طريقة الدفع:</td>
              <td style="padding: 8px; border-bottom: 1px solid #f1f5f9;">${paymentMethod === 'cod' ? 'الدفع عند الاستلام' : 'تحويل بنكي'}</td>
            </tr>
          </table>
          <p style="margin-top: 24px; font-size: 14px; color: #64748b;">هذا البريد تم إرساله تلقائياً من موقع NaturelLife.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: "Email sent successfully" }, { status: 200 });
  } catch (error) {
    console.error("Failed to send email notification:", error);
    return NextResponse.json({ error: "Failed to send notification" }, { status: 500 });
  }
}
