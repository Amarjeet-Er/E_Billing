module.exports = ({ name }) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <title>Welcome to E-Billing</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f4f6f8;font-family:Arial,Helvetica,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td align="center" style="padding:40px 0;">
          <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:8px;overflow:hidden;box-shadow:0 4px 12px rgba(0,0,0,0.1);">
            
            <!-- Header -->
            <tr>
              <td style="background:#0d6efd;padding:20px;text-align:center;color:#ffffff;">
                <h1 style="margin:0;font-size:24px;">E-Billing System</h1>
                <p style="margin:5px 0 0;font-size:14px;">Smart • Secure • Fast</p>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:30px;color:#333333;">
                <h2 style="margin-top:0;">Welcome, ${name}! 🎉</h2>
                <p style="font-size:15px;line-height:1.6;">
                  We're excited to have you on board. Your account has been
                  successfully created and you're now ready to start managing
                  your billing digitally with ease.
                </p>

                <p style="font-size:15px;line-height:1.6;">
                  With <b>E-Billing</b>, you can:
                </p>

                <ul style="font-size:14px;line-height:1.6;padding-left:20px;">
                  <li>Create and manage invoices</li>
                  <li>Track payments in real-time</li>
                  <li>Access reports anytime, anywhere</li>
                </ul>

                <!-- Button -->
                <div style="text-align:center;margin:30px 0;">
                  <a href="#"
                     style="background:#0d6efd;color:#ffffff;text-decoration:none;
                     padding:12px 24px;border-radius:5px;font-size:14px;
                     display:inline-block;">
                    Login to Your Account
                  </a>
                </div>

                <p style="font-size:14px;color:#555;">
                  If you have any questions, feel free to reply to this email or
                  contact our support team.
                </p>

                <p style="font-size:14px;">
                  Regards,<br/>
                  <b>E-Billing Team</b>
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background:#f1f1f1;padding:15px;text-align:center;font-size:12px;color:#777;">
                © ${new Date().getFullYear()} E-Billing. All rights reserved.<br/>
                This is an automated email, please do not reply.
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;
};
