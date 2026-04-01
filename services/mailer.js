const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS,
  },
});

const sendDrugAnnouncementEmail = async ({ to, doctorName, drug }) => {
  const dashboardLink = `${process.env.APP_BASE_URL || 'http://localhost:5000'}/index.html`;

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden">
      <div style="background:#0f766e;color:#fff;padding:16px">
        <h2 style="margin:0">PharmaPulse AI - New Drug Alert</h2>
      </div>
      <div style="padding:16px;color:#111827">
        <p>Dear Dr. ${doctorName},</p>
        <p>A new drug matching your specialization has been added by an MR.</p>
        <ul>
          <li><strong>Name:</strong> ${drug.name}</li>
          <li><strong>Description:</strong> ${drug.description}</li>
          <li><strong>Category:</strong> ${drug.category}</li>
          <li><strong>Target Specialization:</strong> ${drug.targetSpecialization}</li>
        </ul>
        <p>Please login to your dashboard to review and provide feedback.</p>
        <a href="${dashboardLink}" style="display:inline-block;background:#0f766e;color:#fff;padding:10px 14px;text-decoration:none;border-radius:6px">Open PharmaPulse AI</a>
      </div>
    </div>
  `;

  return transporter.sendMail({
    from: `PharmaPulse AI <${process.env.EMAIL}>`,
    to,
    subject: `New Drug Added: ${drug.name}`,
    html,
  });
};

module.exports = { sendDrugAnnouncementEmail, transporter };
