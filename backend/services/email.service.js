// const sendMail = require('../utils/mail');

// const sendWelcomeEmail = async (email, name) => {
//   await sendMail({
//     to: email,
//     subject: 'Welcome!',
//     html: `<h1>Welcome ${name}!</h1><p>Thank you for registering.</p>`,
//   });
// };

// const sendVerificationEmail = async (email, token) => {
//   const link = `${process.env.FRONTEND_URL}/verify-email?token=${token}`;
//   await sendMail({
//     to: email,
//     subject: 'Verify Email',
//     html: `<p>Click <a href="${link}">here</a> to verify your email.</p>`,
//   });
// };

// module.exports = { sendWelcomeEmail, sendVerificationEmail };


const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendVerificationEmail = async (email, token) => {
  const verificationUrl =
    `http://localhost:5000/api/auth/verify-email?token=${token}`;

  await transporter.sendMail({
    from: process.env.EMAIL_USER,

    to: email,

    subject: "Verify your Email",

    html: `
        <h2>Email Verification</h2>

        <p>Click below</p>

        <a href="${verificationUrl}">
            Verify Email
        </a>
        `,
  });
};

const sendResetPasswordEmail = async (email, token) => {
  const resetUrl =
    `http://localhost:5173/reset-password?token=${token}`;

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Reset Password",
    html: `
            <h2>Password Reset</h2>
            <p>Click the button below to reset your password.</p>
            <a href="${resetUrl}">
                Reset Password
            </a>
 `
  });
};

module.exports = {
  sendVerificationEmail, sendResetPasswordEmail
};