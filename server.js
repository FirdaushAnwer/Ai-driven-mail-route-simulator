require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'consignments.json');

// --- EMAIL CONFIGURATION ---
const user = process.env.EMAIL_USER;
const pass = process.env.EMAIL_PASS;

console.log(`[DEBUG] Loading credentials...`);
console.log(`[DEBUG] User: '${user}'`);
console.log(`[DEBUG] Pass Length: ${pass ? pass.length : 0}`);

const transporter = nodemailer.createTransport({
    // Gmail configuration
    host: 'smtp.gmail.com',
    port: 587,
    secure: false, // Use `true` for port 465, `false` for all other ports
    auth: {
        user: user,
        pass: pass
    },
    tls: {
        rejectUnauthorized: false
    }
});

// Verify connection configuration
transporter.verify(function (error, success) {
    if (error) {
        console.error("========================================");
        console.error("[MAIL CONFIG ERROR]");
        console.error(error);
        console.error("========================================");
    } else {
        console.log("[MAIL] Server is ready to take our messages");
    }
});


app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname)); // Serve static files from root

// Helper to read data
function readData() {
    if (!fs.existsSync(DATA_FILE)) {
        return {};
    }
    const data = fs.readFileSync(DATA_FILE);
    return JSON.parse(data);
}

// Helper to write data
function writeData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// POST /api/book - Book a consignment
app.use(bodyParser.json());

app.post('/api/book', (req, res) => {
    const consignment = req.body;

    // Basic validation
    if (!consignment || !consignment.id) {
        return res.status(400).json({ error: 'Invalid consignment data' });
    }

    const data = readData();
    data[consignment.id] = consignment;
    writeData(data);

    console.log(`[BOOK] Consignment ${consignment.id} recorded.`);
    res.json({ success: true, message: 'Consignment booked successfully' });
});

// GET /api/track/:id - Track a consignment
app.get('/api/track/:id', (req, res) => {
    const id = req.params.id;
    const data = readData();
    const consignment = data[id];

    if (consignment) {
        res.json(consignment);
    } else {
        res.status(404).json({ error: 'Consignment not found' });
    }
});

// POST /api/notify-booking 
// Sends an email notification to the Sender and Receiver when a package is booked.
app.post('/api/notify-booking', async (req, res) => {
    const consignment = req.body;

    // Validate request
    if (!consignment || !consignment.id) {
        return res.status(400).json({ error: 'Invalid consignment data provided.' });
    }

    const { id, sender, senderEmail, receiver, receiverEmail, status, eta } = consignment;

    console.log(`[NOTIFY] 📨 Preparing email notification for Consignment #${id}...`);

    // Email Template (HTML)
    const emailHtml = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
            <div style="background-color: #d32f2f; color: white; padding: 20px; text-align: center;">
                <h2 style="margin: 0;">📦 Shipment Update</h2>
            </div>
            <div style="padding: 20px;">
                <p>Hello,</p>
                <p>There is a new update for shipment <strong>${id}</strong>.</p>
                
                <div style="background-color: #f9f9f9; padding: 15px; border-radius: 6px; margin: 20px 0;">
                    <p style="margin: 5px 0;"><strong>Status:</strong> <span style="color: #d32f2f;">${status}</span></p>
                    <p style="margin: 5px 0;"><strong>Estimated Delivery:</strong> ${new Date(eta).toLocaleString('en-US', { weekday: 'long', hour: '2-digit', minute: '2-digit' })}</p>
                </div>

                <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">

                <h3 style="font-size: 16px; margin-bottom: 10px;">Shipment Details</h3>
                <ul style="list-style: none; padding: 0; margin: 0;">
                    <li style="margin-bottom: 8px;"><strong>From:</strong> ${sender}</li>
                    <li style="margin-bottom: 8px;"><strong>To:</strong> ${receiver}</li>
                </ul>

                <div style="text-align: center; margin-top: 30px;">
                    <a href="#" style="background-color: #d32f2f; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">Track Package</a>
                </div>
            </div>
            <div style="background-color: #f5f5f5; padding: 15px; text-align: center; font-size: 12px; color: #666;">
                &copy; 2025 India Post Dynamic Simulator. All rights reserved.
            </div>
        </div>
    `;

    const commonSubject = `Update for Consignment ${id}`;
    const mailOptions = {
        from: `"India Post Updates" <${process.env.EMAIL_USER}>`,
        html: emailHtml
    };

    // 1. Send to Sender
    if (senderEmail) {
        try {
            await transporter.sendMail({
                ...mailOptions,
                to: senderEmail,
                subject: `Sent: ${commonSubject}`
            });
            console.log(`[MAIL] ✅ Confirmation sent to sender: ${senderEmail}`);
        } catch (err) {
            console.error(`[MAIL ERROR] ❌ Failed to send to sender (${senderEmail}): ${err.message}`);
        }
    } else {
        console.log(`[MAIL] ℹ️ No email provided for Sender.`);
    }

    // 2. Send to Receiver
    if (receiverEmail) {
        try {
            await transporter.sendMail({
                ...mailOptions,
                to: receiverEmail,
                subject: `Incoming: ${commonSubject}`
            });
            console.log(`[MAIL] ✅ Notification sent to receiver: ${receiverEmail}`);
        } catch (err) {
            console.error(`[MAIL ERROR] ❌ Failed to send to receiver (${receiverEmail}): ${err.message}`);
        }
    } else {
        console.log(`[MAIL] ℹ️ No email provided for Receiver.`);
    }

    // Respond to the client
    res.json({ success: true, message: 'Email sequence completed.' });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
