import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.SMTP_MAIL,
        pass: process.env.SMTP_PASSWORD,
    },
});

export const sendEmail = async ({ email, subject, message }) => {
    try {
        const info = await transporter.sendMail({
            from: {
                name: "Bookworm Library",
                address: process.env.SMTP_MAIL,
            },
            to: email,
            subject: subject,
            html: message,
        });

        console.log("Email sent:", info.messageId);

        return info;

    } catch (error) {
        console.error("Email error:", error);
        throw new Error(error.message || "Failed to send email");
    }
};