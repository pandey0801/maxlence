const sendMail = require('../utils/mail');

const sendWelcomeEmail = async (email, name) => {
  await sendMail({
    to: email,
    subject: 'Welcome!',
    html: `<h1>Welcome ${name}!</h1><p>Thank you for registering.</p>`,
  });
};

const sendVerificationEmail = async (email, token) => {
  const link = `${process.env.FRONTEND_URL}/verify-email?token=${token}`;
  await sendMail({
    to: email,
    subject: 'Verify Email',
    html: `<p>Click <a href="${link}">here</a> to verify your email.</p>`,
  });
};

module.exports = { sendWelcomeEmail, sendVerificationEmail };
