import axios from "axios";

export default defineComponent({
  async run({ steps, $ }) {
    const telegramUrl = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`;

    const message = "✅ FoxESS SOC Alert workflow test successful";

    const response = await axios.post(telegramUrl, {
      chat_id: process.env.TELEGRAM_CHAT_ID,
      text: message,
    });

    return response.data;
  },
});