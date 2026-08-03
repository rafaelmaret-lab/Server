const express = require("express");
const stripe = require("stripe")("DEIN_SECRET_KEY");

const app = express();
app.use(express.json());

app.post("/pay", async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: [{
      price_data: {
        currency: "chf",
        product_data: {
          name: "Square",
        },
        unit_amount: 100,
      },
      quantity: 1,
    }],
    success_url: "https://your-site.netlify.app",
    cancel_url: "https://your-site.netlify.app",
  });

  res.json({ url: session.url });
});

app.listen(3000, () => console.log("Server running"));
