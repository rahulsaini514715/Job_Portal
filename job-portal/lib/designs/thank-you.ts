export const ThankYouTemplate = `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>Thank You for Applying</title>
  </head>
  <body style="margin:0; padding:0; background-color:#f4f4f5; font-family: Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="padding: 40px 0;">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff; border-radius:12px; overflow:hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.08);">
            
            <tr>
              <td style="background: linear-gradient(135deg, #7c3aed, #9333ea); padding: 30px; text-align:center;">
                <h1 style="color:#ffffff; margin:0; font-size:28px;">Thank You for Applying 💜</h1>
              </td>
            </tr>

            <tr>
              <td style="padding: 30px; color:#333333;">
                <p style="font-size:16px;">Hi <strong>{{name}}</strong>,</p>

                <p style="font-size:16px; line-height:1.6;">
                  Thank you for applying for the position with us. We are excited to learn more about you and your experience.
                </p>

                <p style="font-size:16px; line-height:1.6;">
                  Our team is currently reviewing your application. If your profile matches our requirements, we will reach out to you soon with the next steps.
                </p>

                <div style="margin: 30px 0; text-align:center;">
                  <span style="display:inline-block; padding: 14px 24px; background-color:#7c3aed; color:#ffffff; border-radius:8px; font-size:16px;">
                    Application Received ✔️
                  </span>
                </div>

                <p style="font-size:15px; line-height:1.6; color:#555;">
                  We appreciate your interest and the time you took to apply. Wishing you the best of luck!
                </p>

                <p style="margin-top:30px; font-size:15px;">
                  Best regards,<br />
                  <strong>The Hiring Team</strong>
                </p>
              </td>
            </tr>

            <tr>
              <td style="background-color:#fafafa; padding: 20px; text-align:center; font-size:13px; color:#999;">
                © 2026 Your Company Name. All rights reserved.
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;
