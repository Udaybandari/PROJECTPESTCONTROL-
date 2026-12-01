
const express = require("express");
const nodemailer = require("nodemailer");

const router = express.Router();

// Gmail transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// POST contact enquiry
router.post("/", async (req, res) => {
  try {
    const { name, phone, email, service, message } = req.body;

    if (!name || !phone || !email || !service || !message) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields.",
      });
    }

    // Send email
    await transporter.sendMail({
      from: `"Trinity Pest Control Website" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      replyTo: email,
      subject: `New Pest Control Enquiry - ${name}`,
      text: `
New Customer Enquiry

Name: ${name}
Phone: ${phone}
Email: ${email}
Service: ${service}

Message:
${message}
      `,
    });

    console.log("Enquiry email sent successfully!");

    return res.status(200).json({
      success: true,
      message: "Your enquiry has been sent successfully!",
    });

  } catch (error) {
    console.error("Email sending error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to send your enquiry. Please try again.",
    });
  }
});

module.exports = router;
