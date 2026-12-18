export async function POST(request) {
    let details;

    try {
        details = await request.json();
    } catch {
        return Response.json(
            { error: "Invalid form data." },
            { status: 400 }
        );
    }

    const { name, email, message } = details ?? {};

    if (
        typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof message !== "string" || !message.trim()
    ) {
        return Response.json(
            { error: "All fields are required." },
            { status: 400 }
        );
    }

    try {
        const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                from: "Uvycodes <onboarding@resend.dev>",
                to: ["Uvofavour43@gmail.com"],
                reply_to: email,
                subject: "New Uvycodes Contact Message",
                text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
            })
        });

        if (!response.ok) {
    console.error("Resend status:", response.status);
    throw new Error("Email request failed.");
}

        return Response.json({ success: true });
    } catch (error) {
    console.error("Contact email error:", error.name, error.message);

    return Response.json(
        { error: "Could not send email." },
        { status: 500 }
    );
}
}