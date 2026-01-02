const nodemailer = require("nodemailer");

exports.sendContactMail = async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    console.log("EMAIL:", process.env.CONTACT_EMAIL);
console.log("PASS EXISTS:", !!process.env.CONTACT_EMAIL_PASSWORD);

    // const transporter = nodemailer.createTransport({
    //   service: "gmail",
    //   auth: {
    //     user: process.env.CONTACT_EMAIL,
    //     pass: process.env.CONTACT_EMAIL_PASSWORD
    //   }
    // });

    const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.CONTACT_EMAIL,
    pass: process.env.CONTACT_EMAIL_PASSWORD
  }
});

    await transporter.sendMail({
      from: `"ThinkPad Contact" <${process.env.CONTACT_EMAIL}>`,
      to: process.env.CONTACT_EMAIL,
      subject: `New Contact: ${subject || "No Subject"}`,
      html: `
        <h3>New Contact Message</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    });

    res.status(200).json({ message: "Message sent successfully" });
  } catch (error) {
  console.error("Email error:", error);
  res.status(500).json({
    message: "Failed to send email",
    error: error.message
  });
}

};
