import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, company, email, service, message } = body

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'Name, email, and message are required.' },
        { status: 400 }
      )
    }

    // Create transporter — uses Gmail SMTP via env vars
    // Set SMTP_USER and SMTP_PASS in your .env.local
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false, // true for 465, false for 587
      auth: {
        user: process.env.SMTP_USER,   // your sending Gmail address
        pass: process.env.SMTP_PASS,   // Gmail App Password (not your login password)
      },
    })

    // ── Email to YOU (notification) ──
    const notifyMailOptions = {
      from: `"Balenta Website" <${process.env.SMTP_USER}>`,
      to: 'mojito.suraj@gmail.com',
      replyTo: email,
      subject: `🔔 New Contact Form: ${name}${company ? ` — ${company}` : ''}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8" />
          <style>
            body { font-family: -apple-system, 'Segoe UI', sans-serif; background: #f0f4f8; margin: 0; padding: 20px; }
            .card { background: #ffffff; border-radius: 12px; max-width: 600px; margin: 0 auto; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
            .header { background: linear-gradient(135deg, #0d1f3c 0%, #1a3256 100%); padding: 32px 36px; }
            .logo { font-size: 1.6rem; font-weight: 900; color: #00c9a7; letter-spacing: -1px; }
            .header p { color: rgba(248,250,251,0.65); font-size: 0.82rem; margin: 6px 0 0; }
            .body { padding: 32px 36px; }
            .field { margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid #eef2f7; }
            .field:last-child { border-bottom: none; margin-bottom: 0; }
            .label { font-size: 0.68rem; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #8892a4; margin-bottom: 5px; }
            .value { font-size: 0.95rem; color: #1a202c; font-weight: 500; line-height: 1.6; }
            .message-box { background: #f7fafc; border-left: 3px solid #00c9a7; border-radius: 0 8px 8px 0; padding: 14px 18px; font-size: 0.9rem; color: #2d3748; line-height: 1.72; white-space: pre-wrap; }
            .badge { display: inline-block; background: rgba(0,201,167,0.1); color: #00c9a7; border: 1px solid rgba(0,201,167,0.25); border-radius: 100px; padding: 3px 12px; font-size: 0.72rem; font-weight: 700; }
            .footer { background: #f7fafc; padding: 18px 36px; text-align: center; font-size: 0.72rem; color: #a0aec0; border-top: 1px solid #eef2f7; }
            .reply-btn { display: inline-block; background: linear-gradient(135deg,#00c9a7,#64dfdf); color: #0d1f3c; font-weight: 700; font-size: 0.82rem; padding: 10px 24px; border-radius: 100px; text-decoration: none; margin-top: 20px; }
          </style>
        </head>
        <body>
          <div class="card">
            <div class="header">
              <div class="logo">Balenta</div>
              <p>New consultation request from your website</p>
            </div>
            <div class="body">
              <div class="field">
                <div class="label">Full Name</div>
                <div class="value">${name}</div>
              </div>
              ${company ? `
              <div class="field">
                <div class="label">Company</div>
                <div class="value">${company}</div>
              </div>` : ''}
              <div class="field">
                <div class="label">Email Address</div>
                <div class="value"><a href="mailto:${email}" style="color:#00c9a7">${email}</a></div>
              </div>
              ${service ? `
              <div class="field">
                <div class="label">Service Interested In</div>
                <div class="value"><span class="badge">${service}</span></div>
              </div>` : ''}
              <div class="field">
                <div class="label">Message</div>
                <div class="message-box">${message.replace(/\n/g, '<br/>')}</div>
              </div>
              <div style="text-align:center">
                <a href="mailto:${email}?subject=Re: Your Balenta Consultation Request" class="reply-btn">
                  ↩ Reply to ${name}
                </a>
              </div>
            </div>
            <div class="footer">
              Sent from balenta.com contact form • ${new Date().toLocaleString('en-US', { timeZone: 'America/New_York', dateStyle: 'full', timeStyle: 'short' })} EST
            </div>
          </div>
        </body>
        </html>
      `,
    }

    // ── Auto-reply to the sender ──
    const autoReplyOptions = {
      from: `"Balenta" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `We received your message, ${name.split(' ')[0]}! — Balenta`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8" />
          <style>
            body { font-family: -apple-system, 'Segoe UI', sans-serif; background: #f0f4f8; margin: 0; padding: 20px; }
            .card { background: #ffffff; border-radius: 12px; max-width: 560px; margin: 0 auto; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
            .header { background: linear-gradient(135deg,#0d1f3c,#1a3256); padding: 36px; text-align: center; }
            .logo { font-size: 1.8rem; font-weight: 900; color: #00c9a7; letter-spacing: -1px; }
            .body { padding: 36px; }
            h2 { font-size: 1.35rem; font-weight: 800; color: #1a202c; margin: 0 0 12px; letter-spacing: -0.5px; }
            p { font-size: 0.9rem; color: #4a5568; line-height: 1.78; margin: 0 0 14px; }
            .check { display: flex; align-items: flex-start; gap: 10px; padding: 10px 0; border-bottom: 1px solid #eef2f7; }
            .ck { color: #00c9a7; font-weight: 800; flex-shrink: 0; margin-top: 2px; }
            .check span { font-size: 0.84rem; color: #4a5568; }
            .cta-btn { display: block; background: linear-gradient(135deg,#00c9a7,#64dfdf); color: #0d1f3c; font-weight: 800; font-size: 0.9rem; padding: 14px 28px; border-radius: 100px; text-decoration: none; text-align: center; margin: 28px 0 0; }
            .footer { background: #f7fafc; padding: 18px 36px; text-align: center; font-size: 0.72rem; color: #a0aec0; border-top: 1px solid #eef2f7; }
          </style>
        </head>
        <body>
          <div class="card">
            <div class="header">
              <div class="logo">Balenta</div>
            </div>
            <div class="body">
              <h2>Thanks for reaching out, ${name.split(' ')[0]}! 👋</h2>
              <p>We've received your message and our team will get back to you within <strong>1 business day</strong>.</p>
              <p style="font-size:0.82rem;color:#718096">Here's a summary of what you submitted:</p>
              ${service ? `<div class="check"><span class="ck">✓</span><span><strong>Service:</strong> ${service}</span></div>` : ''}
              ${company ? `<div class="check"><span class="ck">✓</span><span><strong>Company:</strong> ${company}</span></div>` : ''}
              <div class="check"><span class="ck">✓</span><span><strong>Email:</strong> ${email}</span></div>
              <p style="margin-top:22px">While you wait, here's what to expect on our call:</p>
              ${[
                'Quick review of your business model and current tools',
                'Identify where bookkeeping friction exists today',
                'Recommend the right service and pricing tier',
                'Clear next steps — no obligation',
              ].map(s => `<div class="check"><span class="ck">→</span><span>${s}</span></div>`).join('')}
              <a href="https://balenta.com/services" class="cta-btn">Explore Our Services →</a>
            </div>
            <div class="footer">
              © 2026 Balenta | AI-Enhanced Accounting for US Businesses<br/>
              <a href="https://balenta.com/legal/privacy-policy" style="color:#00c9a7">Privacy Policy</a> &nbsp;·&nbsp;
              <a href="https://balenta.com/contact" style="color:#00c9a7">Contact</a>
            </div>
          </div>
        </body>
        </html>
      `,
    }

    // Send both emails
    await transporter.sendMail(notifyMailOptions)
    await transporter.sendMail(autoReplyOptions)

    return NextResponse.json({ success: true, message: 'Email sent successfully.' })
  } catch (error) {
    console.error('Email send error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to send email. Please try again.' },
      { status: 500 }
    )
  }
}
