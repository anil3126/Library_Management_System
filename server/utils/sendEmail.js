import { BrevoClient } from "@getbrevo/brevo";

const brevo = new BrevoClient({
    apiKey: process.env.BREVO_API_KEY,
});

export const sendEmail = async ({ email, subject, message }) => {
    try {
        const response =
            await brevo.transactionalEmails.sendTransacEmail({
                sender: {
                    name: "Bookworm Library",
                    email: process.env.BREVO_SENDER_EMAIL,
                },
                to: [{ email }],
                subject,
                htmlContent: message,
            });

        console.log("Email sent:", response.messageId);
        return response;

    } catch (error) {
        console.error("Brevo error:", error);
        throw error;
    }
};