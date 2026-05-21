import axios from "axios";
import crypto from "crypto";

export default defineComponent({
  async run({ steps, $ }) {
    const apiKey = process.env.FOXESS_API_KEY;
    const deviceSn = process.env.FOXESS_DEVICE_SN;

    const baseUrl = "https://www.foxesscloud.com";
    const path = "/op/v0/device/real/query";
    const timestamp = Date.now().toString();

    const signatureText = `${path}\\r\\n${apiKey}\\r\\n${timestamp}`;

    const signature = crypto
      .createHash("md5")
      .update(signatureText, "utf8")
      .digest("hex");

    const response = await axios.post(
      `${baseUrl}${path}`,
      {
        sn: deviceSn,
        variables: [],
      },
      {
        headers: {
          token: apiKey,
          timestamp,
          signature,
          lang: "en",
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0 FoxESS-SOC-Alert-Portfolio",
        },
      }
    );

    const socData = response.data.result[0].datas.find(
      item => item.variable === "SoC_1"
    );

    const soc = Number(socData.value);
    const threshold = Number(process.env.BATTERY_SOC_THRESHOLD);

    if (soc <= threshold) {
    
      const telegramUrl =
        `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`;
    
      const message =
        `⚠️ FoxESS Battery Alert\n\nBattery SOC is currently ${soc}%`;
    
      await axios.post(telegramUrl, {
        chat_id: process.env.TELEGRAM_CHAT_ID,
        text: message,
      });
}

    return {
      soc,
      status: response.status,
      foxess_response: response.data,
      debug: {
        path,
        timestamp,
        signature_length: signature.length,
        device_sn_present: Boolean(deviceSn),
        api_key_present: Boolean(apiKey),
      },
    };
  },
});