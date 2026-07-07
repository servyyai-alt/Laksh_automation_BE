const nodemailer = require('nodemailer');

let transporterPromise = null;

const getTransporter = async () => {
  // If we already initialized a transporter, return it
  if (transporterPromise) return transporterPromise;

  const isConfigured = process.env.SMTP_USER && process.env.SMTP_PASS;

  if (isConfigured) {
    console.log('Mailer: Using configured SMTP credentials.');
    transporterPromise = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.ethereal.email',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_PORT === '465', // true for 465, false for others
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  } else {
    console.log('Mailer: SMTP credentials not provided. Generating Ethereal test account...');
    try {
      const testAccount = await nodemailer.createTestAccount();
      console.log(`Mailer: Ethereal Test Account Created!`);
      console.log(`User: ${testAccount.user}`);
      console.log(`Pass: ${testAccount.pass}`);

      transporterPromise = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
    } catch (err) {
      console.error('Failed to create Ethereal test account, email sending will be disabled:', err);
      transporterPromise = {
        sendMail: async () => {
          console.log('Mailer: SendMail called but mailer is not active.');
          return { messageId: 'mock-id', mock: true };
        }
      };
    }
  }

  return transporterPromise;
};

const sendEnquiryEmail = async (enquiry) => {
  try {
    const transporter = await getTransporter();
    const receiver = process.env.RECEIVER_EMAIL || 'info@lakshautomations.com';

    const mailOptions = {
      from: `"Laksh Automations Website" <${process.env.SMTP_USER || 'no-reply@lakshautomations.com'}>`,
      to: receiver,
      subject: `New Product Enquiry: ${enquiry.productRequired} from ${enquiry.name}`,
      text: `
        You have received a new enquiry from your website.

        Customer Details:
        -----------------
        Name: ${enquiry.name}
        Mobile: ${enquiry.mobileNumber}
        City: ${enquiry.city}
        Product Required: ${enquiry.productRequired}

        Message:
        -----------------
        ${enquiry.message || 'No additional message provided.'}

        Date: ${new Date(enquiry.createdAt).toLocaleString()}
      `,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e0f2fe; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          <div style="background: linear-gradient(135deg, #0077FF, #00B4D8); color: white; padding: 20px; text-align: center;">
            <h2 style="margin: 0;">Laksh Automations</h2>
            <p style="margin: 5px 0 0 0; font-size: 14px;">New Enquiry Alert</p>
          </div>
          <div style="padding: 20px; background-color: #F4FBFF;">
            <p>Hello Administrator,</p>
            <p>You have received a new enquiry via the Laksh Automations website.</p>
            
            <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
              <tr style="border-bottom: 1px solid #e2e8f0;">
                <td style="padding: 10px 0; font-weight: bold; color: #1e3a8a; width: 35%;">Customer Name:</td>
                <td style="padding: 10px 0; color: #334155;">${enquiry.name}</td>
              </tr>
              <tr style="border-bottom: 1px solid #e2e8f0;">
                <td style="padding: 10px 0; font-weight: bold; color: #1e3a8a;">Mobile Number:</td>
                <td style="padding: 10px 0; color: #334155;">
                  <a href="tel:${enquiry.mobileNumber}" style="color: #0077FF; text-decoration: none;">${enquiry.mobileNumber}</a>
                </td>
              </tr>
              <tr style="border-bottom: 1px solid #e2e8f0;">
                <td style="padding: 10px 0; font-weight: bold; color: #1e3a8a;">City / Location:</td>
                <td style="padding: 10px 0; color: #334155;">${enquiry.city}</td>
              </tr>
              <tr style="border-bottom: 1px solid #e2e8f0;">
                <td style="padding: 10px 0; font-weight: bold; color: #1e3a8a;">Product Needed:</td>
                <td style="padding: 10px 0; color: #334155; font-weight: 500;">${enquiry.productRequired}</td>
              </tr>
            </table>

            <div style="margin-top: 20px; padding: 15px; background-color: white; border-radius: 6px; border-left: 4px solid #0077FF; box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.06);">
              <h4 style="margin: 0 0 8px 0; color: #1e3a8a;">Customer Message:</h4>
              <p style="margin: 0; color: #475569; font-style: italic; white-space: pre-wrap;">${enquiry.message || 'No additional message provided.'}</p>
            </div>
            
            <p style="margin-top: 25px; font-size: 12px; color: #64748b; text-align: center;">
              Submitted on ${new Date(enquiry.createdAt).toLocaleString()}
            </p>
          </div>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`Mailer: Email sent successfully! MessageID: ${info.messageId}`);
    
    // If using Ethereal test account, print preview URL
    if (nodemailer.getTestMessageUrl(info)) {
      console.log(`Mailer: Preview URL: ${nodemailer.getTestMessageUrl(info)}`);
    }
    return info;
  } catch (error) {
    console.error('Mailer: Error sending email: ', error);
    throw error;
  }
};

module.exports = { sendEnquiryEmail };
