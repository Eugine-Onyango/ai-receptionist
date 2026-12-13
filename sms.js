// Sprint 11: Automatic Kenyan SMS via Africa's Talking (Zero extra npm packages — uses Node 24 native fetch)

function getSmsConfig() {
  const username = (process.env.AT_USERNAME || '').trim();
  const apiKey = (process.env.AT_API_KEY || '').trim();
  const senderId = (process.env.AT_SENDER_ID || '').trim();
  if (!username || !apiKey) return null;
  const isSandbox = username.toLowerCase() === 'sandbox';
  return {
    username,
    apiKey,
    senderId,
    isSandbox,
    endpoint: isSandbox
      ? 'https://api.sandbox.africastalking.com/version1/messaging'
      : 'https://api.africastalking.com/version1/messaging'
  };
}

function getSmsMode() {
  const cfg = getSmsConfig();
  if (!cfg) return 'preview-only';
  return cfg.isSandbox ? 'africastalking-sandbox' : 'africastalking-live';
}

// Convert Kenyan numbers like "0722 418 902" or "0110 555 111" into "+254722418902"
function normalizeKenyanPhone(phone) {
  const raw = String(phone || '').trim();
  if (!raw) return null;
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10 && (digits.startsWith('07') || digits.startsWith('01'))) {
    return `+254${digits.slice(1)}`;
  }
  if (digits.length === 12 && digits.startsWith('254')) {
    return `+${digits}`;
  }
  if (raw.startsWith('+') && digits.length >= 10 && digits.length <= 15) {
    return `+${digits}`;
  }
  return null;
}

async function sendAutoSms(phone, message) {
  const cfg = getSmsConfig();
  const formattedTo = normalizeKenyanPhone(phone);

  if (!cfg) {
    return {
      status: 'preview-only',
      mode: 'preview-only',
      to: formattedTo || phone || 'Not provided',
      note: 'Add AT_USERNAME & AT_API_KEY in .env / Vercel to auto-send real Kenyan SMS.'
    };
  }

  if (!formattedTo) {
    return {
      status: 'skipped',
      mode: getSmsMode(),
      to: phone || 'Not provided',
      note: 'Caller did not provide a valid phone number for SMS delivery.'
    };
  }

  try {
    const params = new URLSearchParams();
    params.set('username', cfg.username);
    params.set('to', formattedTo);
    params.set('message', String(message || '').slice(0, 480));
    if (cfg.senderId) {
      params.set('from', cfg.senderId);
    }

    const res = await fetch(cfg.endpoint, {
      method: 'POST',
      headers: {
        apiKey: cfg.apiKey,
        Accept: 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: params.toString()
    });

    const text = await res.text();
    let json = null;
    try { json = JSON.parse(text); } catch { /* ignore */ }

    if (!res.ok) {
      return {
        status: 'failed',
        mode: getSmsMode(),
        to: formattedTo,
        error: json?.SMSMessageData?.Message || text.slice(0, 140) || `HTTP ${res.status}`
      };
    }

    const recipient = json?.SMSMessageData?.Recipients?.[0];
    return {
      status: 'sent',
      mode: getSmsMode(),
      to: formattedTo,
      cost: recipient?.cost || '',
      messageId: recipient?.messageId || '',
      note: cfg.isSandbox
        ? `Sent to Africa's Talking Sandbox Simulator (${formattedTo})`
        : `SMS delivered via Africa's Talking to ${formattedTo}`
    };
  } catch (err) {
    return {
      status: 'failed',
      mode: getSmsMode(),
      to: formattedTo,
      error: err.message || 'Network error contacting Africa\'s Talking'
    };
  }
}

module.exports = {
  getSmsMode,
  normalizeKenyanPhone,
  sendAutoSms
};
