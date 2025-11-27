import nodemailer from 'nodemailer'
// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
    service:'gmail',
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: "semikserma@gmail.com",
    pass: "xpsrjmfqykunimox",
  },
});

// Wrap in an async IIFE so we can use await.
(async () => {
  const info = await transporter.sendMail({
    from: '"Maddison Foo Koch" <maddison53@ethereal.email>',
    to: "semikserma@gmail.com",
    subject: "Hello ✔",
    text: "Hello world?", // plain‑text body
    html: "<b>Hello semik</b>", // HTML body
  });

  console.log("Message sent:", info.messageId);
})();
