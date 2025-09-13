const nodemailer = require("nodemailer");

const donenv = require("dotenv");
const path = require("path");
const { EMAIL, PASSWORD } = process.env;

donenv.config({ path: path.join(__dirname, "../.env") });

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL,
    pass: PASSWORD, 
  },
});

const sendEmail = (to, subject, text) => {
  const mailOptions = {
    from: EMAIL,
    to,
    subject,
    text,
  };


  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error("Error sending email:", error);
    } else {
      console.log("Email sent:", info.response);
    }
  });
};
  module.exports = { sendEmail };
