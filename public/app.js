// Header & Tabs
const brandBadgeEl = document.getElementById('brandBadge');
const clinicNameEl = document.getElementById('clinicName');
const clinicMetaEl = document.getElementById('clinicMeta');
const aiModeBadgeEl = document.getElementById('aiModeBadge');
const bookingCountBadgeEl = document.getElementById('bookingCountBadge');
const urgentCountBadgeEl = document.getElementById('urgentCountBadge');
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

// Call Panel Elements
const callStatusDotEl = document.getElementById('callStatusDot');
const callStatusTextEl = document.getElementById('callStatusText');
const callTimerEl = document.getElementById('callTimer');
const voiceRingEl = document.getElementById('voiceRing');
const avatarLetterEl = document.getElementById('avatarLetter');
const receptionistTitleEl = document.getElementById('receptionistTitle');
const voiceHintEl = document.getElementById('voiceHint');
const callToggleBtn = document.getElementById('callToggleBtn');
const micBtn = document.getElementById('micBtn');
const autoListenToggle = document.getElementById('autoListenToggle');
const speakToggle = document.getElementById('speakToggle');
const micWarningEl = document.getElementById('micWarning');
const transcriptListEl = document.getElementById('transcriptList');
const urgentCallBannerEl = document.getElementById('urgentCallBanner');
const urgentCallDetailsEl = document.getElementById('urgentCallDetails');
const bookingBannerEl = document.getElementById('bookingBanner');
const bookingBannerTitleEl = document.getElementById('bookingBannerTitle');
const bookingDetailsEl = document.getElementById('bookingDetails');
const smsTextEl = document.getElementById('smsText');
const textForm = document.getElementById('textForm');
const textInput = document.getElementById('textInput');
const clearBtn = document.getElementById('clearBtn');

// Dashboard Elements
const statTotalAptsEl = document.getElementById('statTotalApts');
const statConfirmedAptsEl = document.getElementById('statConfirmedApts');
const statTotalCallsEl = document.getElementById('statTotalCalls');
const statOpenSlotsEl = document.getElementById('statOpenSlots');
const urgentAlertsSectionEl = document.getElementById('urgentAlertsSection');
const urgentAlertsListEl = document.getElementById('urgentAlertsList');
const appointmentsTableBodyEl = document.getElementById('appointmentsTableBody');
const callLogsListEl = document.getElementById('callLogsList');
const refreshDashBtn = document.getElementById('refreshDashBtn');

// Settings Elements
const clinicSettingsForm = document.getElementById('clinicSettingsForm');
const setClinicNameEl = document.getElementById('setClinicName');
const setReceptionistNameEl = document.getElementById('setReceptionistName');
const setLocationEl = document.getElementById('setLocation');
const setPhoneEl = document.getElementById('setPhone');
const setHoursEl = document.getElementById('setHours');
const setInsuranceEl = document.getElementById('setInsurance');
const clinicSaveMsgEl = document.getElementById('clinicSaveMsg');
const geminiForm = document.getElementById('geminiForm');
const geminiStatusBoxEl = document.getElementById('geminiStatusBox');
const geminiKeyInputEl = document.getElementById('geminiKeyInput');
const clearGeminiBtn = document.getElementById('clearGeminiBtn');
const geminiSaveMsgEl = document.getElementById('geminiSaveMsg');
const servicesPreviewListEl = document.getElementById('servicesPreviewList');

let clinic = null;
let sessionId = `call-${Date.now()}`;
let callActive = false;
let callStartTime = null;
let timerInterval = null;
let history = [];
let bookedAppointment = null;
let recognition = null;
let isListening = false;
let activeUtterance = null; // Prevent Chrome/Edge from garbage-collecting TTS mid-speech

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

// --- Tab Switching ---
tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-tab');
    tabButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    tabPanels.forEach((p) => p.classList.add('hidden'));
    const panel = document.getElementById(`tab-${target}`);
    if (panel) panel.classList.remove('hidden');
    if (target === 'dashboard' || target === 'settings') {
      loadState();
    }
  });
});

// --- Load Full State ---
async function loadState() {
  try {
    const res = await fetch('/api/state');
    const state = await res.json();
    clinic = state.clinic;

    // Header & Brand
    clinicNameEl.textContent = clinic.name;
    clinicMetaEl.textContent = `${clinic.location} | ${clinic.phone}`;
    const initials = clinic.name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();
    brandBadgeEl.textContent = initials || 'AD';
    avatarLetterEl.textContent = (clinic.receptionistName || 'G')[0].toUpperCase();
    receptionistTitleEl.textContent = `${clinic.receptionistName} — AI Receptionist`;
    if (!callActive) {
      callStatusTextEl.textContent = `Ready to call ${clinic.receptionistName}`;
    }

    if (state.aiMode === 'gemini') {
      aiModeBadgeEl.textContent = 'Gemini AI Live';
      aiModeBadgeEl.className = 'pill pill-live';
      if (geminiStatusBoxEl) geminiStatusBoxEl.classList.remove('hidden');
    } else {
      aiModeBadgeEl.textContent = 'Built-in Smart Mode';
      aiModeBadgeEl.className = 'pill pill-live';
      if (geminiStatusBoxEl) geminiStatusBoxEl.classList.add('hidden');
    }

    renderDashboard(state);
    populateSettings(clinic);
  } catch {
    clinicMetaEl.textContent = 'Could not reach server. Make sure npm start is running.';
  }
}

function renderDashboard(state) {
  const apts = state.appointments || [];
  const logs = state.callLogs || [];
  const alerts = state.urgentAlerts || [];
  const openAlerts = alerts.filter((a) => a.status === 'Open');
  const confirmedCount = apts.filter((a) => a.status === 'Confirmed').length;

  bookingCountBadgeEl.textContent = confirmedCount;
  if (openAlerts.length > 0) {
    urgentCountBadgeEl.textContent = `${openAlerts.length} URGENT`;
    urgentCountBadgeEl.classList.remove('hidden');
  } else {
    urgentCountBadgeEl.classList.add('hidden');
  }

  if (openAlerts.length > 0) {
    urgentAlertsSectionEl.classList.remove('hidden');
    urgentAlertsListEl.innerHTML = '';
    openAlerts.forEach((al) => {
      const item = document.createElement('div');
      item.className = 'urgent-item';
      item.innerHTML = `
        <div>
          <div class="cell-main" style="color:#fca5a5;">${escapeHtml(al.id)} &mdash; ${escapeHtml(al.callerName)} (${escapeHtml(al.phone)})</div>
          <div class="cell-sub" style="color:#e2e8f0;margin-top:4px;">${escapeHtml(al.symptom)}</div>
          <div class="cell-sub">${escapeHtml(new Date(al.createdAt).toLocaleString())}</div>
        </div>
        <button class="btn btn-primary btn-sm" data-resolve-alert="${escapeHtml(al.id)}">Mark Called Back</button>
      `;
      urgentAlertsListEl.appendChild(item);
    });
  } else {
    urgentAlertsSectionEl.classList.add('hidden');
  }
  statTotalAptsEl.textContent = apts.length;
  statConfirmedAptsEl.textContent = confirmedCount;
  statTotalCallsEl.textContent = logs.length;
  statOpenSlotsEl.textContent = state.slots?.tomorrow?.available?.length ?? 0;

  // Appointments table
  appointmentsTableBodyEl.innerHTML = '';
  if (!apts.length) {
    appointmentsTableBodyEl.innerHTML =
      '<tr><td colspan="5" class="empty-state">No appointments booked yet. Call Grace to create one!</td></tr>';
  } else {
    apts.forEach((apt) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div class="cell-main">${escapeHtml(apt.patientName)}</div>
          <div class="cell-sub">${escapeHtml(apt.id)} &bull; ${escapeHtml(apt.phone)}</div>
        </td>
        <td>
          <div class="cell-main">${escapeHtml(apt.service)}</div>
          <div class="cell-sub">${escapeHtml(apt.notes || '')}</div>
        </td>
        <td>
          <div class="cell-main">${escapeHtml(apt.date)}</div>
          <div class="cell-sub">${escapeHtml(apt.time)}</div>
        </td>
        <td><span class="status-badge status-${escapeHtml(apt.status)}">${escapeHtml(apt.status)}</span></td>
        <td>
          <div class="action-row">
            ${apt.status !== 'Completed' ? `<button class="btn btn-secondary btn-xs" data-act="Completed" data-id="${escapeHtml(apt.id)}">Done</button>` : ''}
            ${apt.status !== 'Cancelled' ? `<button class="btn btn-ghost btn-xs" data-act="Cancelled" data-id="${escapeHtml(apt.id)}">Cancel</button>` : ''}
            <button class="btn btn-danger btn-xs" data-act="Delete" data-id="${escapeHtml(apt.id)}">Del</button>
          </div>
        </td>
      `;
      appointmentsTableBodyEl.appendChild(tr);
    });
  }

  // Call logs
  callLogsListEl.innerHTML = '';
  if (!logs.length) {
    callLogsListEl.innerHTML =
      '<div class="empty-state">No completed calls logged yet. Finish a voice call to see the summary and transcript here.</div>';
  } else {
    logs.forEach((log) => {
      const div = document.createElement('div');
      div.className = 'call-log-item';
      const when = new Date(log.timestamp).toLocaleString();
      const transcriptHtml = (log.transcript || [])
        .map(
          (m) =>
            `<div><strong>${escapeHtml(m.role === 'assistant' ? (clinic?.receptionistName || 'Grace') : 'Caller')}:</strong> ${escapeHtml(m.text)}</div>`
        )
        .join('');

      div.innerHTML = `
        <div class="call-log-top">
          <div class="cell-main">${escapeHtml(log.callerName)}</div>
          <span class="status-badge ${log.outcome === 'Appointment Booked' ? 'status-Confirmed' : 'status-Completed'}">${escapeHtml(log.outcome)}</span>
        </div>
        <div class="call-log-summary">${escapeHtml(log.summary)}</div>
        <div class="call-log-meta">${escapeHtml(log.callerPhone)} &bull; ${log.durationSeconds || 0}s &bull; ${escapeHtml(when)}</div>
        ${transcriptHtml ? `<details><summary>View transcript (${log.transcript.length} messages)</summary><div class="mini-transcript">${transcriptHtml}</div></details>` : ''}
      `;
      callLogsListEl.appendChild(div);
    });
  }
}

function populateSettings(c) {
  setClinicNameEl.value = c.name || '';
  setReceptionistNameEl.value = c.receptionistName || '';
  setLocationEl.value = c.location || '';
  setPhoneEl.value = c.phone || '';
  setHoursEl.value = c.hours || '';
  setInsuranceEl.value = c.insurance || '';

  servicesPreviewListEl.innerHTML = '';
  (c.services || []).forEach((s) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${escapeHtml(s.name)} (${escapeHtml(s.duration)})</span><strong>${escapeHtml(s.price)}</strong>`;
    servicesPreviewListEl.appendChild(li);
  });
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// --- Appointment Table Actions ---
appointmentsTableBodyEl.addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-act]');
  if (!btn) return;
  const id = btn.getAttribute('data-id');
  const act = btn.getAttribute('data-act');

  if (act === 'Delete') {
    await fetch(`/api/appointments/${encodeURIComponent(id)}`, { method: 'DELETE' });
  } else {
    await fetch(`/api/appointments/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: act })
    });
  }
  loadState();
});

refreshDashBtn.addEventListener('click', loadState);

urgentAlertsListEl.addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-resolve-alert]');
  if (!btn) return;
  const id = btn.getAttribute('data-resolve-alert');
  await fetch(`/api/alerts/${encodeURIComponent(id)}/resolve`, { method: 'PATCH' });
  loadState();
});

// --- Settings Forms ---
clinicSettingsForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  clinicSaveMsgEl.textContent = 'Saving...';
  const res = await fetch('/api/clinic', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: setClinicNameEl.value.trim(),
      receptionistName: setReceptionistNameEl.value.trim(),
      location: setLocationEl.value.trim(),
      phone: setPhoneEl.value.trim(),
      hours: setHoursEl.value.trim(),
      insurance: setInsuranceEl.value.trim()
    })
  });
  if (res.ok) {
    clinicSaveMsgEl.textContent = 'Saved! Grace will use these details right away.';
    await loadState();
  } else {
    clinicSaveMsgEl.textContent = 'Could not save settings.';
  }
});

geminiForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const key = geminiKeyInputEl.value.trim();
  if (!key) {
    geminiSaveMsgEl.textContent = 'Please paste a Gemini API key first.';
    return;
  }
  const res = await fetch('/api/config/gemini', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ apiKey: key })
  });
  if (res.ok) {
    geminiKeyInputEl.value = '';
    geminiSaveMsgEl.textContent = 'Gemini AI is now LIVE! Try speaking in English, Swahili, or Sheng.';
    await loadState();
  }
});

clearGeminiBtn.addEventListener('click', async () => {
  await fetch('/api/config/gemini', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ apiKey: '' })
  });
  geminiSaveMsgEl.textContent = 'Switched back to Built-in Smart Mode.';
  await loadState();
});

// --- Voice Call Logic (Sprint 4) ---
function setCallState(mode, label) {
  callStatusTextEl.textContent = label;
  callStatusDotEl.className = `dot dot-${mode}`;
  voiceRingEl.className = 'voice-ring';
  if (mode === 'listening') voiceRingEl.classList.add('listening');
  if (mode === 'speaking') voiceRingEl.classList.add('speaking');
}

function updateTimer() {
  if (!callStartTime) return;
  const elapsed = Math.floor((Date.now() - callStartTime) / 1000);
  const mins = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const secs = String(elapsed % 60).padStart(2, '0');
  callTimerEl.textContent = `${mins}:${secs}`;
}

function appendBubble(role, text) {
  const empty = transcriptListEl.querySelector('.empty-state');
  if (empty) empty.remove();

  const div = document.createElement('div');
  div.className = `bubble bubble-${role}`;

  const roleLabel = document.createElement('div');
  roleLabel.className = 'bubble-role';
  roleLabel.textContent = role === 'assistant' ? (clinic?.receptionistName || 'Grace') : 'You';

  const body = document.createElement('div');
  body.textContent = text;

  div.appendChild(roleLabel);
  div.appendChild(body);
  transcriptListEl.appendChild(div);
  transcriptListEl.scrollTop = transcriptListEl.scrollHeight;
}

function pickNaturalVoice() {
  const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
  if (!voices.length) return null;
  // Prefer reliable local OS voices first so Edge/Chrome never silently drop audio on turn 2+
  const localEn = voices.filter((v) => v.localService && v.lang && v.lang.startsWith('en'));
  const preferredLocal =
    localEn.find((v) => /zira|hazel|susan|samantha|aria|jenny|female/i.test(v.name)) ||
    localEn[0];
  if (preferredLocal) return preferredLocal;

  return (
    voices.find((v) => /aria|jenny|zira|samantha|google us english/i.test(v.name)) ||
    voices.find((v) => v.lang && v.lang.startsWith('en')) ||
    voices[0]
  );
}

function speakText(text, onDone) {
  if (!speakToggle.checked || !window.speechSynthesis || !text) {
    if (onDone) onDone();
    return;
  }

  // Make sure microphone is completely released before speaking (fixes Windows/Edge mute bug)
  stopListening();

  let finished = false;
  const finishOnce = () => {
    if (finished) return;
    finished = true;
    activeUtterance = null;
    if (onDone) setTimeout(onDone, 350); // Brief pause before re-opening mic
  };

  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }

  // Wait 200ms after cancel() so Chromium doesn't silently drop the new utterance
  setTimeout(() => {
    const startUtterance = (useDefaultVoice) => {
      const utterance = new SpeechSynthesisUtterance(text);
      activeUtterance = utterance;

      if (!useDefaultVoice) {
        const voice = pickNaturalVoice();
        if (voice) utterance.voice = voice;
      }
      utterance.lang = 'en-US';
      utterance.rate = 1.0;
      utterance.pitch = 1.0;

      let started = false;
      const startGuard = setTimeout(() => {
        if (!started && !finished) {
          if (!useDefaultVoice) {
            // Retry once with browser default voice if the chosen voice stalled
            window.speechSynthesis.cancel();
            setTimeout(() => startUtterance(true), 120);
          } else {
            finishOnce();
          }
        }
      }, 1800);

      utterance.onstart = () => {
        started = true;
        clearTimeout(startGuard);
        setCallState('speaking', `${clinic?.receptionistName || 'Grace'} is speaking...`);
      };

      utterance.onend = () => {
        clearTimeout(startGuard);
        finishOnce();
      };

      utterance.onerror = () => {
        clearTimeout(startGuard);
        if (!useDefaultVoice && !started) {
          setTimeout(() => startUtterance(true), 120);
        } else {
          finishOnce();
        }
      };

      setCallState('speaking', `${clinic?.receptionistName || 'Grace'} is speaking...`);
      try {
        window.speechSynthesis.resume();
        window.speechSynthesis.speak(utterance);
      } catch {
        clearTimeout(startGuard);
        finishOnce();
      }
    };

    startUtterance(false);
  }, 200);
}

function startListening() {
  if (!SpeechRecognition || isListening) return;
  if (window.speechSynthesis) window.speechSynthesis.cancel();

  recognition = new SpeechRecognition();
  recognition.lang = 'en-KE';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    isListening = true;
    micBtn.textContent = 'Listening...';
    setCallState('listening', 'Listening to you...');
    voiceHintEl.textContent = `Speak clearly now — ${clinic?.receptionistName || 'Grace'} is listening.`;
  };

  recognition.onresult = (event) => {
    isListening = false;
    micBtn.textContent = 'Tap to Speak';
    const transcript = event.results[0][0].transcript;
    if (transcript && transcript.trim()) {
      sendCallerMessage(transcript.trim());
    }
  };

  recognition.onerror = (event) => {
    isListening = false;
    micBtn.textContent = 'Tap to Speak';
    if (event.error === 'not-allowed') {
      micWarningEl.textContent = 'Microphone permission was blocked. Allow mic access in your browser address bar, or type below.';
      micWarningEl.classList.remove('hidden');
    } else if (callActive) {
      setCallState('idle', 'Click "Tap to Speak" to continue');
    }
  };

  recognition.onend = () => {
    isListening = false;
    micBtn.textContent = 'Tap to Speak';
  };

  try {
    recognition.start();
  } catch {
    isListening = false;
  }
}

function stopListening() {
  if (recognition) {
    try {
      recognition.onend = null;
      recognition.onerror = null;
      recognition.onresult = null;
      recognition.abort();
    } catch { /* ignore */ }
    recognition = null;
  }
  isListening = false;
  micBtn.textContent = 'Tap to Speak';
}

async function sendCallerMessage(message) {
  stopListening();
  appendBubble('user', message);
  history.push({ role: 'user', text: message });
  setCallState('thinking', `${clinic?.receptionistName || 'Grace'} is checking the clinic diary...`);

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, message, history })
    });
    const data = await res.json();
    const reply = data.reply || 'Sorry, could you repeat that?';

    appendBubble('assistant', reply);
    history.push({ role: 'assistant', text: reply });

    if (data.urgentAlert) {
      urgentCallDetailsEl.textContent =
        `${data.urgentAlert.id} — ${data.urgentAlert.callerName} (${data.urgentAlert.phone}): "${data.urgentAlert.symptom}"`;
      urgentCallBannerEl.classList.remove('hidden');
      loadState();
    }

    if (data.appointment) {
      bookedAppointment = data.appointment;
      if (data.actionType === 'rescheduled') {
        bookingBannerTitleEl.textContent = 'Appointment Rescheduled in Clinic Diary';
      } else if (data.actionType === 'cancelled') {
        bookingBannerTitleEl.textContent = 'Appointment Cancelled in Clinic Diary';
      } else {
        bookingBannerTitleEl.textContent = 'Appointment Saved to Clinic Diary';
      }
      bookingDetailsEl.textContent =
        `${data.appointment.id} — ${data.appointment.patientName} | ${data.appointment.service} on ${data.appointment.date} at ${data.appointment.time}`;
      smsTextEl.textContent = data.smsPreview || '';
      bookingBannerEl.classList.remove('hidden');
      loadState(); // Immediately refresh Clinic Dashboard counts & table!
    }

    speakText(reply, () => {
      if (callActive && autoListenToggle.checked && SpeechRecognition) {
        startListening();
      } else if (callActive) {
        setCallState('idle', 'Your turn — click Tap to Speak');
      } else {
        setCallState('idle', `Ready to call ${clinic?.receptionistName || 'Grace'}`);
      }
    });
  } catch {
    setCallState('idle', 'Connection error');
    appendBubble('assistant', 'Sorry, I lost connection to the clinic server. Please check npm start.');
  }
}

async function startCall() {
  callActive = true;
  sessionId = `call-${Date.now()}`;
  history = [];
  bookedAppointment = null;
  bookingBannerEl.classList.add('hidden');
  urgentCallBannerEl.classList.add('hidden');
  transcriptListEl.innerHTML = '';

  callStartTime = Date.now();
  callTimerEl.textContent = '00:00';
  timerInterval = setInterval(updateTimer, 1000);

  callToggleBtn.textContent = 'End Call';
  callToggleBtn.className = 'btn btn-danger btn-lg';
  micBtn.disabled = !SpeechRecognition;

  const greeting = `Hello, thank you for calling ${clinic?.name || 'Amani Dental Care'}! My name is ${clinic?.receptionistName || 'Grace'}. How can I help you today?`;
  appendBubble('assistant', greeting);
  history.push({ role: 'assistant', text: greeting });

  speakText(greeting, () => {
    if (callActive && autoListenToggle.checked && SpeechRecognition) {
      startListening();
    } else if (callActive) {
      setCallState('idle', 'Connected — click Tap to Speak');
    }
  });
}

async function endCall() {
  callActive = false;
  stopListening();
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  if (timerInterval) clearInterval(timerInterval);

  const durationSeconds = callStartTime ? Math.floor((Date.now() - callStartTime) / 1000) : 0;
  callStartTime = null;

  callToggleBtn.textContent = 'Start Voice Call';
  callToggleBtn.className = 'btn btn-primary btn-lg';
  micBtn.disabled = true;
  setCallState('idle', 'Call ended & saved');
  voiceHintEl.textContent = 'Call saved to Clinic Dashboard! Click "Start Voice Call" to test again.';

  if (history.length > 1) {
    try {
      await fetch('/api/calls', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          callerName: bookedAppointment?.patientName || 'Browser Caller',
          callerPhone: bookedAppointment?.phone || 'Browser Voice',
          outcome: bookedAppointment ? 'Appointment Booked' : 'General Inquiry',
          durationSeconds,
          summary: bookedAppointment
            ? `Booked ${bookedAppointment.service} for ${bookedAppointment.date} at ${bookedAppointment.time}.`
            : 'Caller asked clinic questions.',
          transcript: history
        })
      });
      loadState();
    } catch {
      // ignore logging error
    }
  }
}

callToggleBtn.addEventListener('click', () => {
  if (callActive) endCall();
  else startCall();
});

micBtn.addEventListener('click', () => {
  if (isListening) stopListening();
  else startListening();
});

textForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = textInput.value.trim();
  if (!val) return;
  textInput.value = '';
  sendCallerMessage(val);
});

clearBtn.addEventListener('click', async () => {
  if (callActive) await endCall();
  await fetch('/api/chat/reset', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId })
  });
  sessionId = `call-${Date.now()}`;
  history = [];
  bookedAppointment = null;
  bookingBannerEl.classList.add('hidden');
  urgentCallBannerEl.classList.add('hidden');
  transcriptListEl.innerHTML =
    '<div class="empty-state">Start a voice call (or type below) to test Grace answering clinic questions and booking appointments.</div>';
  setCallState('idle', `Ready to call ${clinic?.receptionistName || 'Grace'}`);
  callTimerEl.textContent = '00:00';
});

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const text = chip.getAttribute('data-text');
    if (text) sendCallerMessage(text);
  });
});

if (!SpeechRecognition) {
  micWarningEl.textContent =
    'Your browser does not support Web Speech microphone listening. Use Microsoft Edge or Google Chrome for voice, or type below!';
  micWarningEl.classList.remove('hidden');
}

if (window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = pickNaturalVoice;
}

loadState();
