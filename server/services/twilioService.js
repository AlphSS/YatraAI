const twilio = require('twilio');

/**
 * Normalizes a phone number to E.164 format.
 * Assumes Indian numbers (+91) if no country code is present.
 */
const normalizePhoneNumber = (phone) => {
  if (!phone) return null;

  // Strip all whitespace, dashes, parentheses
  let cleaned = phone.replace(/[\s\-().]/g, '');

  // Already in E.164 format
  if (cleaned.startsWith('+')) return cleaned;

  // Indian 10-digit number without country code
  if (cleaned.length === 10 && /^[6-9]/.test(cleaned)) {
    return `+91${cleaned}`;
  }

  // Prepend + if starts with country code digits (e.g. 91XXXXXXXXXX)
  if (cleaned.length > 10) {
    return `+${cleaned}`;
  }

  return `+${cleaned}`;
};

/**
 * Sends an emergency SOS SMS to all trusted contacts via Twilio.
 */
const sendEmergencySMS = async ({ contacts, userName, latitude, longitude, destination, customMessage }) => {
  if (!contacts || contacts.length === 0) {
    return { success: false, message: 'No trusted contacts found to notify.' };
  }

  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const fromNumber = process.env.TWILIO_FROM_NUMBER;

  // --- Build the SMS message body ---
  let locationText = 'Location coordinates unavailable';
  let mapsLink = '';

  if (latitude && longitude) {
    locationText = `Lat: ${latitude}, Lng: ${longitude}`;
    mapsLink = `\nMap: https://www.google.com/maps?q=${latitude},${longitude}`;
  }

  const smsBody = [
    `🚨 EMERGENCY ALERT from Yatra AI`,
    ``,
    `${userName} triggered an SOS alert.`,
    customMessage ? customMessage : null,
    `Location: ${locationText}${mapsLink}`,
    destination ? `Destination: ${destination}` : null,
    ``,
    `Please contact them immediately or call emergency services (112).`,
    `Sent via Yatra AI Emergency Shield`,
  ]
    .filter((line) => line !== null)
    .join('\n');

  // --- Simulation mode if credentials are missing or placeholder ---
  const isSimulated =
    !sid ||
    !token ||
    !fromNumber ||
    sid.startsWith('your_') ||
    token.startsWith('your_') ||
    sid === 'ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';

  if (isSimulated) {
    console.log('[TwilioService] Running in SIMULATION mode (no real SMS sent).');
    return {
      success: true,
      simulated: true,
      message: `Emergency alert simulated for ${contacts.length} contact(s) [Twilio Simulation Mode]`,
      smsPreview: smsBody,
      results: contacts.map((c) => ({
        contact: c.name,
        phone: c.phoneNumber,
        status: 'simulated_sent',
        sid: 'SIM_' + Math.random().toString(36).substring(2, 10).toUpperCase(),
      })),
      timestamp: new Date().toISOString(),
    };
  }

  // --- Real Twilio SDK send ---
  const client = twilio(sid, token);
  const results = [];

  for (const contact of contacts) {
    const toNumber = normalizePhoneNumber(contact.phoneNumber);

    if (!toNumber) {
      results.push({
        contact: contact.name,
        phone: contact.phoneNumber,
        status: 'failed',
        error: 'Invalid or missing phone number',
      });
      continue;
    }

    try {
      console.log(`[TwilioService] Sending SOS SMS to ${contact.name} at ${toNumber}...`);

      const message = await client.messages.create({
        body: smsBody,
        from: fromNumber,
        to: toNumber,
      });

      // Log full delivery details — "queued"/"sent" means Twilio accepted it,
      // but Indian carriers may still drop it silently (DLT regulation issue).
      console.log(
        `[TwilioService] ✅ API accepted | SID: ${message.sid} | Status: ${message.status} | ErrorCode: ${message.errorCode || 'none'} | ErrorMsg: ${message.errorMessage || 'none'}`
      );

      if (message.errorCode) {
        console.warn(`[TwilioService] ⚠️ Carrier error on ${toNumber}: [${message.errorCode}] ${message.errorMessage}`);
      }

      results.push({
        contact: contact.name,
        phone: toNumber,
        status: message.errorCode ? 'carrier_error' : 'sent',
        sid: message.sid,
        twilioStatus: message.status,
        errorCode: message.errorCode || null,
        errorMessage: message.errorMessage || null,
      });
    } catch (err) {
      const errorCode = err.code || null;

      // Translate common Twilio India/trial error codes into human-readable messages
      let friendlyError;
      if (errorCode === 572006) {
        friendlyError = 'Indian Twilio numbers require DLT-registered SMS templates. Fix: Use a US Twilio number as TWILIO_FROM_NUMBER.';
      } else if (errorCode === 572002) {
        friendlyError = 'Twilio Trial: recipient not verified. Go to console.twilio.com → Verified Caller IDs.';
      } else if (errorCode === 21211) {
        friendlyError = `Invalid phone number format: ${toNumber}. Use E.164 format (e.g. +919876543210).`;
      } else if (errorCode === 21608) {
        friendlyError = 'This number cannot receive SMS.';
      } else if (errorCode === 21614) {
        friendlyError = 'TWILIO_FROM_NUMBER is not a valid SMS-capable Twilio number.';
      } else {
        friendlyError = err.message || 'Unknown Twilio error';
      }

      console.error(`[TwilioService] ❌ Failed to send to ${contact.name}: [${errorCode}] ${friendlyError}`);

      results.push({
        contact: contact.name,
        phone: toNumber,
        status: 'failed',
        error: friendlyError,
        code: errorCode,
      });
    }
  }

  const sentCount = results.filter((r) => r.status === 'sent').length;
  const failedCount = results.filter((r) => r.status === 'failed' || r.status === 'carrier_error').length;

  const allDLT = results.length > 0 && results.every((r) => r.code === 572006);
  const allTrialVerification = results.length > 0 && results.every((r) => r.code === 572002);

  let topLevelMessage;
  if (sentCount > 0) {
    topLevelMessage = `Emergency alert sent to ${sentCount} of ${contacts.length} contact(s).${failedCount > 0 ? ` (${failedCount} failed)` : ''}`;
  } else if (allDLT) {
    topLevelMessage = 'SMS blocked by India DLT regulations. Your Indian Twilio number requires DLT template registration. Quick fix: use a US Twilio number as TWILIO_FROM_NUMBER.';
  } else if (allTrialVerification) {
    topLevelMessage = 'Twilio Trial restriction: add recipient numbers as Verified Caller IDs at console.twilio.com.';
  } else {
    topLevelMessage = `Failed to send emergency alert to all ${contacts.length} contact(s).`;
  }

  return {
    success: sentCount > 0,
    message: topLevelMessage,
    results,
    timestamp: new Date().toISOString(),
  };
};

module.exports = { sendEmergencySMS };
