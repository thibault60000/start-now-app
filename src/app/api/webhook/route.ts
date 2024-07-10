import crypto from "node:crypto";
import { processWebhookEvent, storeWebhookEvent } from "@/lib/lemonsqueezy";
import { webhookHasMeta } from "@/lib/typeguards";

// Define the POST request handler function
export async function POST(request: Request) {
  // Check if the environment variable for webhook secret is set
  if (!process.env.LEMONSQUEEZY_WEBHOOK_SECRET) {
    return new Response("Lemon Squeezy Webhook Secret not set in .env", {
      status: 500,
    });
  }

  // Extract the raw body content of the request
  const rawBody = await request.text();
  const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET;

  // Calculate HMAC digest using SHA-256 algorithm and provided secret
  const hmac = crypto.createHmac("sha256", secret);
  const digest = Buffer.from(hmac.update(rawBody).digest("hex"), "utf8");

  // Extract and decode the signature from request headers
  const signature = Buffer.from(
    request.headers.get("X-Signature") ?? "",
    "utf8",
  );

  // Compare the calculated digest with the provided signature to verify authenticity
  if (!crypto.timingSafeEqual(digest, signature)) {
    return new Response("Invalid signature", { status: 400 });
  }

  // Parse the raw body into JSON data
  const data = JSON.parse(rawBody) as unknown;

  // Type guard to ensure the parsed data has a 'meta' property
  if (webhookHasMeta(data)) {
    // Store the webhook event and retrieve its ID
    const webhookEventId = await storeWebhookEvent(data.meta.event_name, data);

    // Process the webhook event asynchronously
    void processWebhookEvent(webhookEventId);

    // Respond with a success message
    return new Response("OK", { status: 200 });
  }

  // Respond with an error message if the data structure is invalid
  return new Response("Data invalid", { status: 400 });
}
