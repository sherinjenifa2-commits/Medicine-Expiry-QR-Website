<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>MEDI-SCAN 2.0 | Smart Medicine Assistant</title>

    <link rel="stylesheet" href="style.css">

    <script src="https://unpkg.com/html5-qrcode"></script>
</head>

<body>

    <header class="header">
        <h1>💊 MEDI-SCAN 2.0</h1>
        <p id="tagline">Scan Smart. Stay Safe.</p>
    </header>

    <main class="container">

        <section class="welcome">
            <h2 id="welcomeTitle">Welcome to MEDI-SCAN</h2>
            <p id="welcomeText">
                Your Smart Medicine Information Assistant
            </p>
        </section>

        <!-- Language Selection -->
        <section class="language-section">
            <h3 id="languageTitle">Choose Your Language</h3>

            <select id="languageSelect" onchange="changeLanguage()">
                <option value="en">English</option>
                <option value="ta">தமிழ்</option>
                <option value="hi">हिन्दी</option>
            </select>
        </section>

        <!-- Medicine Information -->
        <section class="medicine-card">

            <h2 id="medicineTitle">Medicine Information</h2>

            <h1 id="medicineName">DEMO MEDICINE</h1>

            <div class="info">

                <p>
                    <strong id="mfgLabel">Manufacturing Date:</strong>
                    <span id="mfgDate">01-01-2026</span>
                </p>

                <p>
                    <strong id="expLabel">Expiry Date:</strong>
                    <span id="expDate">01-01-2028</span>
                </p>

                <p>
                    <strong id="batchLabel">Batch Number:</strong>
                    <span id="batchNumber">DEMO123</span>
                </p>

            </div>

            <!-- Expiry Status -->
            <div class="expiry-section">

                <h3 id="expiryTitle">Expiry Status</h3>

                <p id="expiryStatus">
                    Checking expiry date...
                </p>

            </div>

            <!-- Medicine Details -->
            <div class="details">

                <h3 id="usageTitle">Why is this medicine used?</h3>

                <p id="medicineUsage">
                    Sample medicine purpose information.
                    Verify the actual medicine details with its packaging
                    or a qualified healthcare professional.
                </p>

                <h3 id="storageTitle">Storage Instructions</h3>

                <p id="storageInfo">
                    Follow the manufacturer's storage instructions.
                </p>

            </div>

            <!-- Voice Assistant -->
            <div class="voice-section">

                <button id="voiceButton" onclick="speakMedicine()">
                    🔊 Listen to Medicine Information
                </button>

            </div>

        </section>

        <!-- Expiry Reminders -->
        <section class="reminder-section">

            <h2 id="reminderTitle">Expiry Reminders</h2>

            <p id="reminderText">
                Enable reminders before the medicine expires.
            </p>

            <label>
                <input type="checkbox" id="oneMonthReminder">
                <span id="oneMonthText">1 month before expiry</span>
            </label>

            <label>
                <input type="checkbox" id="oneWeekReminder">
                <span id="oneWeekText">1 week before expiry</span>
            </label>

            <button id="reminderButton" onclick="enableReminders()">
                Enable Reminders
            </button>

            <p id="reminderStatus"></p>

        </section>

        <!-- QR Scanner -->
        <section class="qr-section">

            <h2 id="scannerTitle">📷 Scan Medicine QR Code</h2>

            <p id="scannerText">
                Scan your medicine QR code to view its information.
            </p>

            <button id="startScannerButton" onclick="startQRScanner()">
                Start QR Scanner
            </button>

            <div id="qr-reader"
                 style="width:100%; max-width:400px; margin:20px auto;">
            </div>

            <p id="qr-result">Waiting for QR scan...</p>

            <button id="stopScannerButton" onclick="stopQRScanner()">
                Stop Scanner
            </button>

        </section>

    </main>

    <footer class="footer">
        <p>💊 MEDI-SCAN 2.0 | Scan Smart. Stay Safe.</p>
    </footer>

    <script src="script.js"></script>

</body>
</html>
