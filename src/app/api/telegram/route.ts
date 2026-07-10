import { NextResponse } from "next/server";

// Simple spam detection
const isSpam = (text: string) => {
  const spamWords = ["vulgar"];
  if (text.length < 3) return true;
  return spamWords.some((word) => text.toLowerCase().includes(word));
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders,
  });
}

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN;
    const CHAT_ID = process.env.CHAT_ID;

    if (!TELEGRAM_TOKEN || !CHAT_ID) {
      console.error("❌ Error: TELEGRAM_TOKEN or CHAT_ID is not defined in environment variables");
      return NextResponse.json(
        { success: false, message: "Сервер не настроен (отсутствуют токены)." },
        { status: 500, headers: corsHeaders }
      );
    }

    if (!name || !message) {
      return NextResponse.json(
        { success: false, message: "Имя и сообщение обязательны для заполнения." },
        { status: 400, headers: corsHeaders }
      );
    }

    if (isSpam(message)) {
      return NextResponse.json(
        { success: false, message: "Ваше сообщение не прошло проверку на спам." },
        { status: 400, headers: corsHeaders }
      );
    }

    // Format message
    const formattedEmail = email && email.trim() ? email.trim() : "Не указан";
    const formattedText = `📩 *Новая заявка с сайта:*
👤 *Имя:* ${name.trim()}
📧 *Email:* ${formattedEmail}
📝 *Сообщение:*
${message.trim()}`;

    // Send to Telegram using native fetch
    const url = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: formattedText,
        parse_mode: "Markdown",
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("❌ Telegram API error:", errorData);
      throw new Error("Telegram API responded with error");
    }

    console.log(`✅ Message from ${name} sent to Telegram via Vercel Serverless.`);

    return NextResponse.json(
      {
        success: true,
        message: "Сообщение успешно отправлено!",
      },
      { headers: corsHeaders }
    );
  } catch (error) {
    console.error("❌ Error sending message to Telegram:", error);
    return NextResponse.json(
      { success: false, message: "Ошибка при отправке сообщения. Попробуйте позже." },
      { status: 500, headers: corsHeaders }
    );
  }
}
