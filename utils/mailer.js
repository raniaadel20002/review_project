const nodemailer = require("nodemailer");


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "yourEmail@gmail.com",
    pass: "yourAppPassword", 
  },
});

const sendEmail = (to, subject, text) => {
  const mailOptions = {
    from: "yourEmail@gmail.com",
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
