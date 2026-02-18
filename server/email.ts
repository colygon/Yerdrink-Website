const NOTIFY_EMAIL = "adamswig@gmail.com";

export function sendNotificationEmail(subject: string, body: string) {
  const sendgridKey = process.env.SENDGRID_API_KEY;
  if (!sendgridKey) {
    console.log(`[Email Notification] No SENDGRID_API_KEY set. Would have sent to ${NOTIFY_EMAIL}:`);
    console.log(`  Subject: ${subject}`);
    console.log(`  Body: ${body}`);
    return;
  }

  fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${sendgridKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: NOTIFY_EMAIL }] }],
      from: { email: "notifications@yerdrink.com", name: "Yerdrink Forms" },
      subject: `[Yerdrink] ${subject}`,
      content: [{ type: "text/plain", value: body }],
    }),
  })
    .then((res) => {
      if (!res.ok) {
        res.text().then((t) => console.error("[Email] SendGrid error:", t));
      } else {
        console.log(`[Email] Notification sent: ${subject}`);
      }
    })
    .catch((err) => console.error("[Email] Failed to send:", err));
}
