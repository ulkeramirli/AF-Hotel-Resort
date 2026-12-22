import { transporter } from "./mail";

export async function sendMail(to: string, subject: string, html: string) {
  if (!process.env.MAIL_USER || !process.env.MAIL_PASSWORD) {
    const otpMatch = html.match(/\b(\d{6})\b/);
    const otp = otpMatch ? otpMatch[1] : "N/A";
    console.log(`[mail mock] to=${to} subject="${subject}" otp=${otp}`);
    return;
  }

  try {
    await transporter.sendMail({
      from: `"AF Hotel & Aqua Park" <${process.env.MAIL_USER}>`,
      to,
      subject,
      html,
    });
  } catch (error: any) {
    console.error("Email send error:", error.message);

    if (process.env.NODE_ENV === "development") {
      const otpMatch = html.match(/\b(\d{6})\b/);
      const otp = otpMatch ? otpMatch[1] : "N/A";
      console.log(`[mail dev fallback] to=${to} otp=${otp}`);
    } else {
      throw error;
    }
  }
}
