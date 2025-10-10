import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { email, firstName } = await request.json()

    if (!email || !firstName) {
      return NextResponse.json({ error: "Email and first name are required" }, { status: 400 })
    }

    // Log the signup
    console.log("Beta signup received:", {
      email,
      firstName,
      timestamp: new Date().toISOString(),
    })

    // TODO: Send email to info@writeourheart.com
    // You'll need to set up an email service like Resend, SendGrid, or Nodemailer
    // Example with Nodemailer:
    /*
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    })

    await transporter.sendMail({
      from: 'noreply@writeourheart.com',
      to: 'info@writeourheart.com',
      subject: 'New Beta Signup',
      text: `New beta signup:\n\nName: ${firstName}\nEmail: ${email}\nTimestamp: ${new Date().toISOString()}`,
    })
    */

    return NextResponse.json({ success: true, message: "Beta signup received" }, { status: 200 })
  } catch (error) {
    console.error("Error processing beta signup:", error)
    return NextResponse.json({ success: false, message: "Error processing signup" }, { status: 500 })
  }
}
