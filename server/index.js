// ============================================================
//  index.js — Express REST API for Arceo's Sarap Lugaw House
//
//  Endpoints:
//    GET  /api/menu      → Returns all menu items (from JSON data)
//    GET  /api/branches  → Returns branch/location data
//    POST /api/contact   → Validates and processes contact form
//
//  To run:  npm run dev
//  Env:     Copy .env.example to .env and fill in your values
// ============================================================

import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { body, validationResult } from 'express-validator';
import nodemailer from 'nodemailer';
import { menuItems } from './data/menu.js';
import { branches } from './data/branches.js';

const app = express();
const PORT = process.env.PORT || 4000;

// ── Middleware ────────────────────────────────────────────────
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  methods: ['GET', 'POST'],
}));
app.use(express.json());

// ── Routes ────────────────────────────────────────────────────

// GET /api/menu — Return all menu items, grouped by category
app.get('/api/menu', (req, res) => {
  try {
    // Group items by category for convenience on the frontend
    const grouped = menuItems.reduce((acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    }, {});

    res.json({ success: true, data: { items: menuItems, grouped } });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to load menu.' });
  }
});

// GET /api/branches — Return all branch locations
app.get('/api/branches', (req, res) => {
  try {
    res.json({ success: true, data: branches });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to load branches.' });
  }
});

// POST /api/contact — Validate and handle contact form submission
app.post(
  '/api/contact',
  [
    body('name').trim().notEmpty().withMessage('Name is required.').isLength({ max: 100 }),
    body('email').isEmail().withMessage('A valid email is required.').normalizeEmail(),
    body('message').trim().notEmpty().withMessage('Message is required.').isLength({ max: 2000 }),
  ],
  async (req, res) => {
    // Return validation errors if any
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ success: false, errors: errors.array() });
    }

    const { name, email, message } = req.body;

    console.log(`\n📩 New contact form submission:`);
    console.log(`   Name   : ${name}`);
    console.log(`   Email  : ${email}`);
    console.log(`   Message: ${message}\n`);

    // ── Optional: Send email via Nodemailer ───────────────────
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT) || 587,
          secure: false,
          auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        });

        await transporter.sendMail({
          from: `"Arceo's Lugaw Website" <${process.env.SMTP_USER}>`,
          to: process.env.SMTP_TO,
          subject: `New Contact: ${name}`,
          html: `
            <h2>New Message from Arceo's Lugaw House Website</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong></p>
            <p>${message.replace(/\n/g, '<br>')}</p>
          `,
        });
        console.log('✅ Email sent successfully.');
      } catch (emailErr) {
        console.error('⚠️  Email sending failed (message still logged):', emailErr.message);
      }
    }

    res.json({ success: true, message: 'Thank you! We received your message.' });
  }
);

// ── Health check ──────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: "Arceo's Lugaw House API is running 🍲" });
});

// ── Start server ──────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🍲 Arceo's Sarap Lugaw House API`);
  console.log(`   Running at http://localhost:${PORT}`);
  console.log(`   Endpoints: /api/menu | /api/branches | /api/contact\n`);
});
