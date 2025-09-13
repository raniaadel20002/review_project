const { sendEmail } = require("../utils/mailer");

const orders = [{ id: 1 }, { id: 2 }, { id: 3 }];

const addReview = (req, res) => {
  const { orderId, email, stars, description } = req.body;

  if (!orderId || !email || !stars || !description) {
    return res.status(400).json({ message: "all fields are required"});
  }

  const order = orders.find((o) => o.id === orderId);
  if (!order) {
    return res.status(404).json({ message: "order not found" });
  }

  if (stars < 1 || stars > 5) {
    return res.status(400).json({ message: "stars must be between 1 and 5" });
  }

  let  message;

  if (stars === 1 || stars === 2) {
    message = `إحنا متضايقين من تقييمك (${stars} نجوم).\nوصفك: ${description}\nإن شاء الله نحاول نحسن الخدمة.`;
  } else if (stars === 3) {
    message = `شكراً على تقييمك (${stars} نجوم).\nوصفك: ${description}\nهنسعى لتحسين الخدمة.`;
  } else if (stars === 4 || stars === 5) {
    message = `شكراً لتقييمك (${stars} نجوم).\nوصفك: ${description}\nتابعنا لأحدث العروض 🌟.`;
  }

  sendEmail(email , message);

  res.status(200).json({
    message: "✅ تم استلام الريفيو وبعتنا الإيميل",
    sentTo: email,
    stars,
    description,
  });
};

module.exports = { addReview };
