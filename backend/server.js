//NODEMAILER CODE:

// import express from "express";
// import cors from "cors";
// import nodemailer from "nodemailer";
// import dotenv from "dotenv";
// import { Resend } from "resend";

// dotenv.config();

// console.log("EMAIL_USER:", process.env.EMAIL_USER ? "SET" : "MISSING");
// console.log("EMAIL_PASS:", process.env.EMAIL_PASS ? "SET" : "MISSING");
// console.log("RESEND_API_KEY:", process.env.RESEND_API_KEY ? "SET" : "MISSING");
// console.log("FROM_EMAIL:", process.env.FROM_EMAIL ? "SET" : "MISSING");
// console.log("TO_EMAIL:", process.env.TO_EMAIL ? "SET" : "MISSING");


// const app = express();
// const PORT = process.env.PORT || 5000;
// const resend = new Resend(process.env.RESEND_API_KEY);
// app.use(cors());
// app.use(express.json());

// app.post("/api/contact", async (req, res) => {
//   const { name, email, message } = req.body;

//   try {
//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS
//       }
//     });

//   await transporter.sendMail({
//     from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
//     to: process.env.EMAIL_USER,
//     subject: `Portfolio Contact: ${name}`,
//     text: `
//       New contact message from portfolio:

//       Name: ${name}
//       Email: ${email}
//       Message:
//       ${message}
//     `
//   });
//   await resend.emails.send({
//     from: process.env.FROM_EMAIL,
//     to: process.env.TO_EMAIL,
//     subject: `Portfolio Contact: ${name}`,
//     text: `
//   Name: ${name}
//   Email: ${email}

//   Message:
//   ${message}
//   `
//   });

//     res.status(200).json({ success: true });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// app.get("/", (req, res) => {
//   res.send("Backend running");
// });

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

//RESEND CODE

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Resend } from "resend";

dotenv.config();

console.log("RESEND_API_KEY:", process.env.RESEND_API_KEY ? "SET" : "MISSING");

const app = express();
const PORT = process.env.PORT || 5000;
const resend = new Resend(process.env.RESEND_API_KEY);

app.use(cors());
app.use(express.json());

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    await resend.emails.send({
      from: process.env.FROM_EMAIL,
      to: process.env.TO_EMAIL,
      subject: `Portfolio Contact: ${name}`,
      text: `
Name: ${name}
Email: ${email}

Message:
${message}
      `
    });

    res.status(200).json({ success: true });
  } catch (err) {
    console.error("Resend error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get("/", (req, res) => {
  res.send("Backend running");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
