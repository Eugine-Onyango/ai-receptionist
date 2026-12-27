// Header & Tabs
const brandBadgeEl = document.getElementById('brandBadge');
const clinicNameEl = document.getElementById('clinicName');
const clinicMetaEl = document.getElementById('clinicMeta');
const aiModeBadgeEl = document.getElementById('aiModeBadge');
const aiModeTextEl = document.getElementById('aiModeText');
const storageBadgeTextEl = document.getElementById('storageBadgeText');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeIconSun = document.getElementById('themeIconSun');
const themeIconMoon = document.getElementById('themeIconMoon');
const themeToggleLabel = document.getElementById('themeToggleLabel');
const staffAuthBtn = document.getElementById('staffAuthBtn');
const staffIconLock = document.getElementById('staffIconLock');
const staffIconUnlock = document.getElementById('staffIconUnlock');
const publicModePillEl = document.getElementById('publicModePill');
const tryAskingLabelEl = document.getElementById('tryAskingLabel');
const settingsSubtabBtns = document.querySelectorAll('.settings-subtab');
const settingsSections = document.querySelectorAll('.settings-section');
const staffOnlyTabs = document.querySelectorAll('.staff-only');
const staffLoginModal = document.getElementById('staffLoginModal');
const staffLoginForm = document.getElementById('staffLoginForm');
const staffPasswordInput = document.getElementById('staffPasswordInput');
const staffLoginErrorEl = document.getElementById('staffLoginError');
const staffLoginCancelBtn = document.getElementById('staffLoginCancelBtn');
const bookingCountBadgeEl = document.getElementById('bookingCountBadge');
const urgentCountBadgeEl = document.getElementById('urgentCountBadge');
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

// Call Panel Elements
const callStatusDotEl = document.getElementById('callStatusDot');
const callStatusTextEl = document.getElementById('callStatusText');
const testAudioBtn = document.getElementById('testAudioBtn');
const callTimerEl = document.getElementById('callTimer');
const voiceRingEl = document.getElementById('voiceRing');
const voiceEqEl = document.getElementById('voiceEq');
const receptionistTitleEl = document.getElementById('receptionistTitle');
const voiceHintEl = document.getElementById('voiceHint');
const callToggleBtn = document.getElementById('callToggleBtn');
const callToggleLabelEl = document.getElementById('callToggleLabel');
const callIconStartEl = document.getElementById('callIconStart');
const callIconEndEl = document.getElementById('callIconEnd');
const micBtn = document.getElementById('micBtn');
const micBtnLabelEl = document.getElementById('micBtnLabel');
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
const smsDeliveryBadgeEl = document.getElementById('smsDeliveryBadge');
const bannerWhatsappBtn = document.getElementById('bannerWhatsappBtn');
const bannerCalendarBtn = document.getElementById('bannerCalendarBtn');
const textForm = document.getElementById('textForm');
const textInput = document.getElementById('textInput');
const clearBtn = document.getElementById('clearBtn');
const callSlotsTodayEl = document.getElementById('callSlotsToday');
const callSlotsTomorrowEl = document.getElementById('callSlotsTomorrow');

// Dashboard Elements
const statTotalAptsEl = document.getElementById('statTotalApts');
const statConfirmedAptsEl = document.getElementById('statConfirmedApts');
const statTotalCallsEl = document.getElementById('statTotalCalls');
const statOpenSlotsEl = document.getElementById('statOpenSlots');
const opsTodayVisitsEl = document.getElementById('opsTodayVisits');
const opsCheckedInEl = document.getElementById('opsCheckedIn');
const opsMonthBookingsEl = document.getElementById('opsMonthBookings');
const opsNoShowRateEl = document.getElementById('opsNoShowRate');
const urgentAlertsSectionEl = document.getElementById('urgentAlertsSection');
const urgentAlertsListEl = document.getElementById('urgentAlertsList');
const appointmentsTableBodyEl = document.getElementById('appointmentsTableBody');
const callLogsListEl = document.getElementById('callLogsList');
const refreshDashBtn = document.getElementById('refreshDashBtn');
const sendRemindersBtn = document.getElementById('sendRemindersBtn');
const exportWorklistBtnEl = document.getElementById('exportWorklistBtn');
const appointmentNotesModalEl = document.getElementById('appointmentNotesModal');
const appointmentNotesFormEl = document.getElementById('appointmentNotesForm');
const appointmentNotesIdEl = document.getElementById('appointmentNotesId');
const appointmentNotesPatientEl = document.getElementById('appointmentNotesPatient');
const appointmentInsuranceInputEl = document.getElementById('appointmentInsuranceInput');
const appointmentNotesInputEl = document.getElementById('appointmentNotesInput');
const appointmentNotesSaveBtnEl = document.getElementById('appointmentNotesSaveBtn');
const appointmentNotesCloseBtnEl = document.getElementById('appointmentNotesCloseBtn');
const appointmentNotesCancelBtnEl = document.getElementById('appointmentNotesCancelBtn');
const boardTodayDateEl = document.getElementById('boardTodayDate');
const boardTomorrowDateEl = document.getElementById('boardTomorrowDate');
const boardTodayGridEl = document.getElementById('boardTodayGrid');
const boardTomorrowGridEl = document.getElementById('boardTomorrowGrid');
const aptSearchInputEl = document.getElementById('aptSearchInput');
const aptFilterGroupEl = document.getElementById('aptFilterGroup');
const toastContainerEl = document.getElementById('toastContainer');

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
const addServiceForm = document.getElementById('addServiceForm');
const newServiceNameEl = document.getElementById('newServiceName');
const newServicePriceEl = document.getElementById('newServicePrice');
const newServiceDurationEl = document.getElementById('newServiceDuration');
const presetSaveMsgEl = document.getElementById('presetSaveMsg');
const webhookCheckSlotsUrlEl = document.getElementById('webhookCheckSlotsUrl');
const webhookBookingUrlEl = document.getElementById('webhookBookingUrl');
const copyWhatsappReplyBtn = document.getElementById('copyWhatsappReplyBtn');
const copyPublicLinkBtn = document.getElementById('copyPublicLinkBtn');
const copyVapiPromptBtn = document.getElementById('copyVapiPromptBtn');
const copyBookingWebhookBtn = document.getElementById('copyBookingWebhookBtn');
const smsModeStatusPillEl = document.getElementById('smsModeStatusPill');
const testSmsForm = document.getElementById('testSmsForm');
const testSmsPhoneInput = document.getElementById('testSmsPhoneInput');

let latestAppointments = [];
let isStaffAuthenticated = false;
let currentStatusFilter = 'All';
let currentSearchQuery = '';
const STANDARD_SLOTS = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];

// --- Sprint 8.3: Sleek Floating Toast Notifications ---
function showToast(message, type = 'success') {
  if (!toastContainerEl || !message) return;
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  let iconSvg = `
    <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>`;
  if (type === 'danger') {
    iconSvg = `
      <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
        <line x1="12" y1="9" x2="12" y2="13"></line>
        <line x1="12" y1="17" x2="12.01" y2="17"></line>
      </svg>`;
  } else if (type === 'info') {
    iconSvg = `
      <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="16" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12.01" y2="8"></line>
      </svg>`;
  }

  toast.innerHTML = `<span class="toast-icon">${iconSvg}</span><span>${escapeHtml(message)}</span>`;
  const dismiss = () => {
    toast.classList.add('toast-leave');
    setTimeout(() => toast.remove(), 220);
  };
  toast.addEventListener('click', dismiss);
  toastContainerEl.appendChild(toast);
  setTimeout(dismiss, 3600);
}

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
const voiceAudio = new Audio(); // Persistent HTML5 audio element unlocked on user tap (works on iOS, Android & Desktop)
voiceAudio.preload = 'auto';
let audioUnlocked = false;

// Tiny 44-byte silent WAV data URI used once during a user click/tap to unlock mobile browser audio autoplay
const SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

function unlockAudioEngine() {
  if (audioUnlocked) return;
  try {
    voiceAudio.src = SILENT_WAV;
    const p = voiceAudio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        voiceAudio.pause();
        voiceAudio.currentTime = 0;
        audioUnlocked = true;
      }).catch(() => {});
    }
  } catch { /* ignore */ }

  // Also prime Web Speech synthesis synchronously inside user gesture for offline fallback
  if (window.speechSynthesis) {
    try {
      const prime = new SpeechSynthesisUtterance('');
      prime.volume = 0;
      window.speechSynthesis.speak(prime);
    } catch { /* ignore */ }
  }
}

function stopAllSpeech() {
  try {
    voiceAudio.onended = null;
    voiceAudio.onerror = null;
    voiceAudio.pause();
    voiceAudio.currentTime = 0;
  } catch { /* ignore */ }

  if (window.speechSynthesis && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
    try {
      window.speechSynthesis.cancel();
    } catch { /* ignore */ }
  }
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

// --- Sprint 8.1: 1-Click Light / Dark Clinical Theme Switcher ---
function applyTheme(theme) {
  const clean = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', clean);
  if (clean === 'light') {
    if (themeIconSun) themeIconSun.classList.add('hidden');
    if (themeIconMoon) themeIconMoon.classList.remove('hidden');
    if (themeToggleLabel) themeToggleLabel.textContent = 'Dark Mode';
  } else {
    if (themeIconSun) themeIconSun.classList.remove('hidden');
    if (themeIconMoon) themeIconMoon.classList.add('hidden');
    if (themeToggleLabel) themeToggleLabel.textContent = 'Clinical Light';
  }
  try {
    localStorage.setItem('amani-theme', clean);
  } catch { /* ignore */ }
}

if (themeToggleBtn) {
  applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');
  themeToggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

function setMicLabel(label) {
  if (micBtnLabelEl) micBtnLabelEl.textContent = label;
  else micBtn.textContent = label;
}

function setCallButtonMode(active) {
  if (active) {
    if (callToggleLabelEl) callToggleLabelEl.textContent = 'End Call';
    if (callIconStartEl) callIconStartEl.classList.add('hidden');
    if (callIconEndEl) callIconEndEl.classList.remove('hidden');
    callToggleBtn.className = 'btn btn-danger btn-lg';
  } else {
    if (callToggleLabelEl) callToggleLabelEl.textContent = 'Start Voice Call';
    if (callIconStartEl) callIconStartEl.classList.remove('hidden');
    if (callIconEndEl) callIconEndEl.classList.add('hidden');
    callToggleBtn.className = 'btn btn-primary btn-lg';
  }
}

// --- Tab Switching ---
function switchTab(target) {
  if ((target === 'dashboard' || target === 'settings') && !isStaffAuthenticated) {
    openStaffModal();
    return;
  }
  tabButtons.forEach((b) => b.classList.remove('active'));
  const activeBtn = document.querySelector(`.tab-btn[data-tab="${target}"]`);
  if (activeBtn) activeBtn.classList.add('active');
  tabPanels.forEach((p) => p.classList.add('hidden'));
  const panel = document.getElementById(`tab-${target}`);
  if (panel) panel.classList.remove('hidden');
  if (target === 'dashboard' || target === 'settings') {
    // Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

loadState();
  }
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-tab');
    switchTab(target);
  });
});

// --- Sprint 14b: Settings 3-Section Sub-Tabs ---
settingsSubtabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const sec = btn.getAttribute('data-settings-section');
    settingsSubtabBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    settingsSections.forEach((panel) => panel.classList.add('hidden'));
    const targetPanel = document.getElementById(`settings-sec-${sec}`);
    if (targetPanel) targetPanel.classList.remove('hidden');
  });
});

// --- Sprint 9: Staff Lock / Login Modal ---
function setStaffUiState(unlocked) {
  isStaffAuthenticated = Boolean(unlocked);
  staffOnlyTabs.forEach((el) => {
    if (isStaffAuthenticated) el.classList.remove('hidden');
    else el.classList.add('hidden');
  });

  if (publicModePillEl) {
    if (isStaffAuthenticated) publicModePillEl.classList.add('hidden');
    else publicModePillEl.classList.remove('hidden');
  }

  if (staffAuthBtn) {
    if (isStaffAuthenticated) {
      staffAuthBtn.classList.add('unlocked');
      staffAuthBtn.title = 'Lock Staff Desk';
      staffAuthBtn.setAttribute('aria-label', 'Lock Staff Desk');
      if (staffIconLock) staffIconLock.classList.add('hidden');
      if (staffIconUnlock) staffIconUnlock.classList.remove('hidden');
    } else {
      staffAuthBtn.classList.remove('unlocked');
      staffAuthBtn.title = 'Staff Login';
      staffAuthBtn.setAttribute('aria-label', 'Staff Login');
      if (staffIconLock) staffIconLock.classList.remove('hidden');
      if (staffIconUnlock) staffIconUnlock.classList.add('hidden');
    }
  }

  if (!isStaffAuthenticated) {
    latestAppointments = [];
    if (appointmentsTableBodyEl) appointmentsTableBodyEl.innerHTML = '';
    if (callLogsListEl) callLogsListEl.innerHTML = '';
    switchTab('call');
  }
}

function openStaffModal() {
  if (!staffLoginModal) return;
  staffLoginErrorEl.classList.add('hidden');
  staffPasswordInput.value = '';
  staffLoginModal.classList.remove('hidden');
  setTimeout(() => staffPasswordInput.focus(), 60);
}

function closeStaffModal() {
  if (!staffLoginModal) return;
  staffLoginModal.classList.add('hidden');
}

if (staffAuthBtn) {
  staffAuthBtn.addEventListener('click', async () => {
    if (isStaffAuthenticated) {
      await fetch('/api/auth/logout', { method: 'POST' });
      setStaffUiState(false);
      showToast('Staff desk locked — back in Public Patient Mode.', 'info');
    } else {
      openStaffModal();
    }
  });
}

if (staffLoginCancelBtn) {
  staffLoginCancelBtn.addEventListener('click', closeStaffModal);
}

if (staffLoginModal) {
  staffLoginModal.addEventListener('click', (e) => {
    if (e.target === staffLoginModal) closeStaffModal();
  });
}

if (staffLoginForm) {
  staffLoginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    staffLoginErrorEl.classList.add('hidden');
    const password = staffPasswordInput.value.trim();
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password })
    });
    if (res.ok) {
      closeStaffModal();
      setStaffUiState(true);
      showToast('Staff desk unlocked! Clinic Dashboard & Settings are open.', 'success');
      await // Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

loadState();
      switchTab('dashboard');
    } else {
      const data = await res.json().catch(() => ({}));
      staffLoginErrorEl.textContent = data.error || 'Incorrect staff password.';
      staffLoginErrorEl.classList.remove('hidden');
      staffPasswordInput.select();
    }
  });
}

// --- Load State (Public for Patients, Full Dashboard for Logged-in Staff) ---
async function loadState() {
  try {
    const pubRes = await fetch('/api/public/state');
    const pub = await pubRes.json();
    clinic = pub.clinic;

    // Header & Brand (Public safe info only)
    clinicNameEl.textContent = clinic.name;
    clinicMetaEl.textContent = `${clinic.location} | ${clinic.phone}`;
    const initials = clinic.name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();
    brandBadgeEl.textContent = initials || 'AD';
    const rName = clinic.receptionistName || 'Grace';
    receptionistTitleEl.textContent = `${rName} — AI Receptionist`;
    if (tryAskingLabelEl) {
      tryAskingLabelEl.textContent = `Try asking ${rName}:`;
    }
    if (!callActive) {
      callStatusTextEl.textContent = `Ready to call ${rName}`;
    }

    if (pub.aiMode === 'gemini') {
      if (aiModeTextEl) aiModeTextEl.textContent = 'Gemini AI Live';
      else aiModeBadgeEl.textContent = 'Gemini AI Live';
      aiModeBadgeEl.className = 'pill pill-live';
      if (geminiStatusBoxEl) geminiStatusBoxEl.classList.remove('hidden');
    } else {
      if (aiModeTextEl) aiModeTextEl.textContent = 'Built-in Smart Mode';
      else aiModeBadgeEl.textContent = 'Built-in Smart Mode';
      aiModeBadgeEl.className = 'pill pill-live';
      if (geminiStatusBoxEl) geminiStatusBoxEl.classList.add('hidden');
    }

    if (storageBadgeTextEl) {
      storageBadgeTextEl.textContent = pub.storageMode === 'supabase' ? 'Supabase Live' : 'Local Diary';
    }

    if (smsModeStatusPillEl) {
      if (pub.smsMode === 'africastalking-live') {
        smsModeStatusPillEl.textContent = 'Africa\'s Talking LIVE';
        smsModeStatusPillEl.className = 'pill pill-live';
      } else if (pub.smsMode === 'africastalking-sandbox') {
        smsModeStatusPillEl.textContent = 'Africa\'s Talking Sandbox';
        smsModeStatusPillEl.className = 'pill pill-sprint';
      } else {
        smsModeStatusPillEl.textContent = 'Preview Mode (Manual WA)';
        smsModeStatusPillEl.className = 'pill pill-neutral';
      }
    }

    renderCallSlotsStrip(pub.slots);
    setStaffUiState(pub.isStaff);

    if (pub.isStaff) {
      const staffRes = await fetch('/api/state');
      if (staffRes.ok) {
        const staffState = await staffRes.json();
        renderDashboard(staffState);
        populateSettings(staffState.clinic);
      }
    }
  } catch {
    clinicMetaEl.textContent = 'Could not reach server. Make sure npm start is running.';
  }
}

function renderCallSlotsStrip(slots) {
  if (!callSlotsTodayEl || !callSlotsTomorrowEl) return;
  const renderPills = (container, dayWord, list) => {
    container.innerHTML = '';
    if (!Array.isArray(list) || list.length === 0) {
      container.innerHTML = '<span class="slot-empty-tag">Fully booked</span>';
      return;
    }
    list.forEach((timeStr) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-mini-pill';
      btn.textContent = timeStr;
      btn.title = `Ask Grace to book ${dayWord} at ${timeStr}`;
      btn.addEventListener('click', () => {
        unlockAudioEngine();
        sendCallerMessage(`I would like to book an appointment ${dayWord} at ${timeStr}`);
      });
      container.appendChild(btn);
    });
  };
  renderPills(callSlotsTodayEl, 'today', slots?.today?.available || []);
  renderPills(callSlotsTomorrowEl, 'tomorrow', slots?.tomorrow?.available || []);
}

function renderDashboard(state) {
  const apts = state.appointments || [];
  latestAppointments = apts;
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
          <div class="cell-main urgent-title">${escapeHtml(al.id)} &mdash; ${escapeHtml(al.callerName)} (${escapeHtml(al.phone)})</div>
          <div class="cell-sub urgent-symptom">${escapeHtml(al.symptom)}</div>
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

  // Sprint 18: Clinic Operations & Monthly ROI Summary
  const todayDate = state.slots?.today?.date || '';
  const currentMonth = todayDate ? todayDate.slice(0, 7) : '';
  const todayVisits = apts.filter((a) => a.date === todayDate && a.status !== 'Cancelled').length;
  const checkedInNow = apts.filter((a) => a.status === 'Checked In').length;
  const monthBookings = currentMonth ? apts.filter((a) => String(a.date || '').startsWith(currentMonth)).length : apts.length;
  const nonCancelled = apts.filter((a) => a.status !== 'Cancelled');
  const noShows = apts.filter((a) => a.status === 'No-Show').length;
  const noShowPct = nonCancelled.length ? Math.round((noShows / nonCancelled.length) * 100) : 0;

  if (opsTodayVisitsEl) opsTodayVisitsEl.textContent = todayVisits;
  if (opsCheckedInEl) opsCheckedInEl.textContent = checkedInNow;
  if (opsMonthBookingsEl) opsMonthBookingsEl.textContent = monthBookings;
  if (opsNoShowRateEl) opsNoShowRateEl.textContent = `${noShowPct}%`;

  // Sprint 8.3: Render Today vs. Tomorrow Visual Day Slot Board
  renderVisualSlotBoard(state.slots, apts);

  // Sprint 8.3: Render Filtered Appointments Table
  renderAppointmentsTable();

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

function renderVisualSlotBoard(slots, apts) {
  if (!boardTodayGridEl || !boardTomorrowGridEl) return;
  const todayDate = slots?.today?.date || '';
  const tomorrowDate = slots?.tomorrow?.date || '';
  if (boardTodayDateEl) boardTodayDateEl.textContent = todayDate;
  if (boardTomorrowDateEl) boardTomorrowDateEl.textContent = tomorrowDate;

  const renderDayGrid = (gridEl, dateStr) => {
    gridEl.innerHTML = '';
    STANDARD_SLOTS.forEach((slotTime) => {
      const bookedApt = (apts || []).find(
        (a) =>
          a.date === dateStr &&
          String(a.time || '').toUpperCase() === slotTime.toUpperCase() &&
          a.status !== 'Cancelled'
      );

      const tile = document.createElement('div');
      if (bookedApt) {
        const firstName = bookedApt.patientName.split(' ')[0];
        tile.className = 'slot-tile slot-tile-booked';
        tile.title = `${bookedApt.patientName} — ${bookedApt.service} (${bookedApt.status})`;
        tile.innerHTML = `
          <span class="slot-tile-time">${escapeHtml(slotTime)}</span>
          <span class="slot-tile-meta">Booked &bull; ${escapeHtml(firstName)}</span>
        `;
      } else {
        tile.className = 'slot-tile slot-tile-open';
        tile.title = `${dateStr} at ${slotTime} is open`;
        tile.innerHTML = `
          <span class="slot-tile-time">${escapeHtml(slotTime)}</span>
          <span class="slot-tile-meta">Open Slot</span>
        `;
      }
      gridEl.appendChild(tile);
    });
  };

  renderDayGrid(boardTodayGridEl, todayDate);
  renderDayGrid(boardTomorrowGridEl, tomorrowDate);
}

function renderAppointmentsTable() {
  if (!appointmentsTableBodyEl) return;
  const q = currentSearchQuery.trim().toLowerCase();

  const filtered = (latestAppointments || []).filter((apt) => {
    if (currentStatusFilter !== 'All' && apt.status !== currentStatusFilter) {
      return false;
    }
    if (!q) return true;
    return (
      String(apt.patientName || '').toLowerCase().includes(q) ||
      String(apt.phone || '').toLowerCase().includes(q) ||
      String(apt.id || '').toLowerCase().includes(q) ||
      String(apt.service || '').toLowerCase().includes(q) ||
      String(apt.insuranceProvider || '').toLowerCase().includes(q) ||
      String(apt.notes || '').toLowerCase().includes(q) ||
      String(apt.date || '').toLowerCase().includes(q)
    );
  });

  appointmentsTableBodyEl.innerHTML = '';
  if (!latestAppointments.length) {
    appointmentsTableBodyEl.innerHTML =
      '<tr><td colspan="7" class="empty-state">No appointments booked yet. Call Grace to create one!</td></tr>';
    return;
  }
  if (!filtered.length) {
    appointmentsTableBodyEl.innerHTML =
      '<tr><td colspan="7" class="empty-state">No matching appointments found for your search or filter.</td></tr>';
    return;
  }

  filtered.forEach((apt) => {
    const tr = document.createElement('tr');
    const reminderCell = apt.reminderSent
      ? `<span class="status-badge status-Completed" title="24-hour reminder SMS sent">Reminded</span>`
      : `<span class="cell-sub" title="Reminder not yet sent">&mdash;</span>`;

    // Primary inline actions: status-advance + WA (always useful)
    // Secondary overflow items: .ics, Cancel, Delete
    const doneBtn = apt.status !== 'Completed'
      ? `<button class="btn btn-secondary btn-xs" data-act="Completed" data-id="${escapeHtml(apt.id)}" title="Mark as completed">Done</button>`
      : '';
    const waHref = escapeHtml(buildWhatsAppLink(apt.phone, buildConfirmMsg(apt)));

    const statusCss = String(apt.status || 'Confirmed').replace(/\s+/g, '-');
    const doctorsList = Array.isArray(clinic?.doctors) ? clinic.doctors : [];
    const doctorOptions = [
      `<option value="">Unassigned Doctor</option>`,
      ...doctorsList.map((d) => {
        const selected = apt.assignedDoctor === d ? ' selected' : '';
        return `<option value="${escapeHtml(d)}"${selected}>${escapeHtml(d)}</option>`;
      })
    ].join('');

    tr.innerHTML = `
      <td>
        <div class="cell-main">${escapeHtml(apt.patientName)}</div>
        <div class="cell-sub">${escapeHtml(apt.id)} &bull; ${escapeHtml(apt.phone)}</div>
      </td>
      <td>
        <div class="cell-main">${escapeHtml(apt.service)}</div>
        <div class="cell-sub">${escapeHtml(apt.notes || '')}</div>
        <select class="doctor-select" data-assign-id="${escapeHtml(apt.id)}" aria-label="Assign doctor">
          ${doctorOptions}
        </select>
      </td>
      <td><span class="insurance-badge">${apt.insuranceProvider ? escapeHtml(apt.insuranceProvider) : '&mdash;'}</span></td>
      <td>
        <div class="cell-main">${escapeHtml(apt.date)}</div>
        <div class="cell-sub">${escapeHtml(apt.time)}</div>
      </td>
      <td><span class="status-badge status-${escapeHtml(statusCss)}">${escapeHtml(apt.status)}</span></td>
      <td>${reminderCell}</td>
      <td>
        <div class="apt-actions">
          ${doneBtn}
          <a class="btn btn-whatsapp btn-xs" href="${waHref}" target="_blank" rel="noopener" title="Send WhatsApp confirmation">
            <svg class="icon icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
            <span>WA</span>
          </a>
          <div class="apt-actions" style="position:relative;">
            <button class="apt-menu-btn" data-menu-id="${escapeHtml(apt.id)}" title="More actions" aria-haspopup="true" aria-expanded="false">&bull;&bull;&bull;</button>
            <div class="apt-menu-dropdown" id="apt-menu-${escapeHtml(apt.id)}">
              ${apt.status === 'Confirmed' ? `
              <button class="apt-menu-item" data-act="Checked In" data-id="${escapeHtml(apt.id)}">
                <svg class="icon icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"></path></svg>
                Check In Patient
              </button>` : ''}
              ${apt.status !== 'No-Show' && apt.status !== 'Completed' ? `
              <button class="apt-menu-item" data-act="No-Show" data-id="${escapeHtml(apt.id)}">
                <svg class="icon icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                Mark No-Show
              </button>` : ''}
              <button class="apt-menu-item" data-act="EditNotesInsurance" data-id="${escapeHtml(apt.id)}">
                <svg class="icon icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"></path></svg>
                Edit Notes &amp; Insurance
              </button>
              <button class="apt-menu-item" data-act="Calendar" data-id="${escapeHtml(apt.id)}">
                <svg class="icon icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                Download .ics
              </button>
              ${apt.status !== 'Cancelled' ? `
              <div class="apt-menu-divider"></div>
              <button class="apt-menu-item apt-menu-item-danger" data-act="Cancelled" data-id="${escapeHtml(apt.id)}">
                <svg class="icon icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
                Cancel
              </button>` : ''}
              <button class="apt-menu-item apt-menu-item-danger" data-act="Delete" data-id="${escapeHtml(apt.id)}">
                <svg class="icon icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path></svg>
                Delete
              </button>
            </div>
          </div>
        </div>
      </td>
    `;
    appointmentsTableBodyEl.appendChild(tr);
  });
}

function openAppointmentNotesModal(appointment) {
  if (!appointmentNotesModalEl || !appointmentNotesFormEl) return;
  appointmentNotesIdEl.value = appointment.id;
  appointmentNotesPatientEl.textContent = `${appointment.patientName} · ${appointment.id}`;
  appointmentInsuranceInputEl.value = appointment.insuranceProvider || '';
  appointmentNotesInputEl.value = appointment.notes || '';
  appointmentNotesModalEl.classList.remove('hidden');
  appointmentInsuranceInputEl.focus();
}

function closeAppointmentNotesModal() {
  if (appointmentNotesModalEl) appointmentNotesModalEl.classList.add('hidden');
}

if (appointmentNotesCloseBtnEl) {
  appointmentNotesCloseBtnEl.addEventListener('click', closeAppointmentNotesModal);
}

if (appointmentNotesCancelBtnEl) {
  appointmentNotesCancelBtnEl.addEventListener('click', closeAppointmentNotesModal);
}

if (appointmentNotesModalEl) {
  appointmentNotesModalEl.addEventListener('click', (e) => {
    if (e.target === appointmentNotesModalEl) closeAppointmentNotesModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !appointmentNotesModalEl.classList.contains('hidden')) {
      closeAppointmentNotesModal();
    }
  });
}

if (appointmentNotesFormEl) {
  appointmentNotesFormEl.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = appointmentNotesIdEl.value;
    appointmentNotesSaveBtnEl.disabled = true;
    try {
      const res = await fetch(`/api/appointments/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          insuranceProvider: appointmentInsuranceInputEl.value,
          notes: appointmentNotesInputEl.value
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(data.error || 'Could not update appointment notes and insurance.', 'danger');
        return;
      }
      closeAppointmentNotesModal();
      showToast(`Notes and insurance updated for ${id}.`, 'success');
      await // Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

loadState();
    } catch {
      showToast('Network error — could not save appointment details.', 'danger');
    } finally {
      appointmentNotesSaveBtnEl.disabled = false;
    }
  });
}

if (aptSearchInputEl) {
  aptSearchInputEl.addEventListener('input', () => {
    currentSearchQuery = aptSearchInputEl.value || '';
    renderAppointmentsTable();
  });
}

// Sprint 18: Handle inline Doctor Assignment changes
if (appointmentsTableBodyEl) {
  appointmentsTableBodyEl.addEventListener('change', async (e) => {
    const sel = e.target.closest('select[data-assign-id]');
    if (!sel) return;
    const id = sel.getAttribute('data-assign-id');
    const assignedDoctor = sel.value;
    const res = await fetch(`/api/appointments/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ assignedDoctor })
    });
    if (res.ok) {
      showToast(assignedDoctor ? `Assigned ${assignedDoctor} to ${id}!` : `Cleared doctor assignment for ${id}.`, 'success');
      // Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

loadState();
    } else {
      showToast('Could not update doctor assignment.', 'danger');
    }
  });
}

if (aptFilterGroupEl) {
  aptFilterGroupEl.addEventListener('click', (e) => {
    const pill = e.target.closest('button[data-status-filter]');
    if (!pill) return;
    currentStatusFilter = pill.getAttribute('data-status-filter') || 'All';
    aptFilterGroupEl.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
    pill.classList.add('active');
    renderAppointmentsTable();
  });
}

function populateSettings(c) {
  setClinicNameEl.value = c.name || '';
  setReceptionistNameEl.value = c.receptionistName || '';
  setLocationEl.value = c.location || '';
  setPhoneEl.value = c.phone || '';
  setHoursEl.value = c.hours || '';
  setInsuranceEl.value = c.insurance || '';

  servicesPreviewListEl.innerHTML = '';
  (c.services || []).forEach((s, idx) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${escapeHtml(s.name)} (${escapeHtml(s.duration)})</span>
      <span style="display:flex;align-items:center;gap:8px;">
        <strong>${escapeHtml(s.price)}</strong>
        <button type="button" class="btn btn-danger btn-xs" data-remove-service="${idx}">Remove</button>
      </span>
    `;
    servicesPreviewListEl.appendChild(li);
  });
}

// --- Sprint 7B: WhatsApp & Calendar (.ics) Helpers ---
function formatKenyanPhoneForWa(phone) {
  let digits = String(phone || '').replace(/\D/g, '');
  if (digits.startsWith('0') && digits.length === 10) {
    digits = '254' + digits.slice(1);
  }
  return digits;
}

function buildConfirmMsg(apt) {
  const cName = clinic?.name || 'Amani Dental Care';
  const cLoc = clinic?.location || '';
  const cPhone = clinic?.phone || '';
  return `Hi ${apt.patientName}, your appointment at ${cName} for ${apt.service} is ${apt.status.toUpperCase()} for ${apt.date} at ${apt.time}. Location: ${cLoc}. Need changes? Call ${cPhone}.`;
}

function buildWhatsAppLink(phone, message) {
  const waNum = formatKenyanPhoneForWa(phone);
  const encoded = encodeURIComponent(message || '');
  return waNum ? `https://wa.me/${waNum}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}

function downloadIcsInvite(apt) {
  if (!apt) return;
  const datePart = String(apt.date || '').replace(/-/g, '') || '20261212';
  const match = String(apt.time || '10:00 AM').match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
  let hour = match ? parseInt(match[1], 10) : 10;
  const mins = match ? match[2] : '00';
  const period = match && match[3] ? match[3].toUpperCase() : 'AM';
  if (period === 'PM' && hour < 12) hour += 12;
  if (period === 'AM' && hour === 12) hour = 0;

  const pad = (n) => String(n).padStart(2, '0');
  const dtStart = `${datePart}T${pad(hour)}${mins}00`;
  const dtEnd = `${datePart}T${pad(Math.min(hour + 1, 23))}${mins}00`;
  const cName = clinic?.name || 'Amani Dental Care';
  const cLoc = clinic?.location || 'Nairobi';

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AI Receptionist//Booking//EN',
    'BEGIN:VEVENT',
    `UID:${apt.id}@ai-receptionist.local`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${apt.service} — ${cName}`,
    `DESCRIPTION:Patient: ${apt.patientName} (${apt.phone})\\nNotes: ${apt.notes || ''}`,
    `LOCATION:${cLoc}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${apt.id || 'appointment'}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// --- Sprint 7B: 1-Click Kenyan Industry Presets ---
const INDUSTRY_PRESETS = {
  dental: {
    name: 'Amani Dental Care',
    receptionistName: 'Grace',
    location: '3rd Floor, Westgate Plaza, Westlands, Nairobi',
    phone: '+254 712 345 678',
    hours: 'Mon-Fri: 8:00 AM - 6:00 PM | Sat: 9:00 AM - 4:00 PM | Sun: Closed',
    insurance: 'SHA, Jubilee, AAR, Britam, CIC, Madison, and APA Insurance',
    doctors: ['Dr. Wanjiku Kamau (Lead Dentist)', 'Dr. Brian Ochieng (Orthodontist)'],
    services: [
      { name: 'Dental Checkup & Consultation', price: 'KES 1,500', duration: '30 mins' },
      { name: 'Teeth Cleaning & Polishing', price: 'KES 3,500', duration: '45 mins' },
      { name: 'Tooth Extraction', price: 'KES 3,000', duration: '30 mins' },
      { name: 'Tooth Filling', price: 'KES 4,500', duration: '45 mins' },
      { name: 'Teeth Whitening', price: 'KES 15,000', duration: '60 mins' },
      { name: 'Braces Consultation', price: 'KES 2,000', duration: '30 mins' },
      { name: 'Emergency Toothache Relief', price: 'KES 2,500', duration: '30 mins' }
    ]
  },
  salon: {
    name: 'Zuri Glow Salon & Barbershop',
    receptionistName: 'Faith',
    location: 'Yaya Centre, Ground Floor, Kilimani, Nairobi',
    phone: '+254 720 555 890',
    hours: 'Tue-Sun: 8:30 AM - 8:00 PM | Mon: Closed',
    insurance: 'M-Pesa Till 542190, Cash, and Visa/Mastercard accepted',
    doctors: ['Faith (Senior Stylist)', 'Kevin (Master Barber)'],
    services: [
      { name: 'Executive Haircut & Beard Trim', price: 'KES 1,000', duration: '45 mins' },
      { name: 'Knotless Braids (Medium)', price: 'KES 3,500', duration: '180 mins' },
      { name: 'Gel Manicure & Pedicure', price: 'KES 2,500', duration: '60 mins' },
      { name: 'Silk Press & Deep Conditioning', price: 'KES 3,000', duration: '90 mins' },
      { name: 'Facial Glow Treatment', price: 'KES 4,000', duration: '60 mins' }
    ]
  },
  garage: {
    name: 'Apex Auto Garage & Diagnostics',
    receptionistName: 'Sam',
    location: 'Enterprise Road, Industrial Area, Nairobi',
    phone: '+254 715 888 234',
    hours: 'Mon-Sat: 7:30 AM - 6:00 PM | Sun: Emergency Breakdown Only',
    insurance: 'Jubilee, Britam, APA, and Directline Motor Insurance approved',
    doctors: ['Eng. Peter Njoroge (Chief Mechanic)', 'Collins Otieno (Auto Electrician)'],
    services: [
      { name: 'Full Vehicle Computer Diagnostics', price: 'KES 2,500', duration: '45 mins' },
      { name: 'Minor Service (Oil & Filters)', price: 'KES 6,500', duration: '60 mins' },
      { name: 'Brake Pad Replacement & Check', price: 'KES 4,500', duration: '60 mins' },
      { name: 'Wheel Alignment & Balancing', price: 'KES 3,000', duration: '45 mins' },
      { name: 'AC Gas Refill & Cooling Service', price: 'KES 5,000', duration: '60 mins' }
    ]
  },
  airbnb: {
    name: 'Lavington Luxury Stays (Airbnb)',
    receptionistName: 'Maya',
    location: 'James Gichuru Road, Lavington, Nairobi',
    phone: '+254 790 222 411',
    hours: '24/7 Self Check-in | Reception Support 7:00 AM - 10:00 PM',
    insurance: 'M-Pesa, Card, and Airbnb/Booking.com Verified Stays',
    doctors: ['Maya (Host Concierge)', 'John (On-site Caretaker)'],
    services: [
      { name: '1-Bedroom Executive Suite (Per Night)', price: 'KES 7,500', duration: '24 hrs' },
      { name: '2-Bedroom Penthouse Suite (Per Night)', price: 'KES 12,000', duration: '24 hrs' },
      { name: 'JKIA Airport Pickup Transfer', price: 'KES 3,500', duration: '45 mins' },
      { name: 'Late Check-out Extension', price: 'KES 2,000', duration: '4 hrs' }
    ]
  }
};

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// --- Appointments Table Actions & Overflow Menu ---

// Close all open dropdown menus
function closeAllAptMenus() {
  document.querySelectorAll('.apt-menu-dropdown.open').forEach((d) => {
    d.classList.remove('open');
    const btn = document.querySelector(`[data-menu-id="${d.id.replace('apt-menu-', '')}"]`);
    if (btn) btn.setAttribute('aria-expanded', 'false');
  });
}

// Close menus when clicking outside any apt-actions area
document.addEventListener('click', (e) => {
  if (!e.target.closest('.apt-actions')) {
    closeAllAptMenus();
  }
});

appointmentsTableBodyEl.addEventListener('click', async (e) => {
  // ••• toggle
  const menuBtn = e.target.closest('.apt-menu-btn');
  if (menuBtn) {
    e.stopPropagation();
    const id = menuBtn.getAttribute('data-menu-id');
    const dropdown = document.getElementById(`apt-menu-${id}`);
    if (!dropdown) return;
    const isOpen = dropdown.classList.contains('open');
    closeAllAptMenus();
    if (!isOpen) {
      dropdown.classList.add('open');
      menuBtn.setAttribute('aria-expanded', 'true');
    }
    return;
  }

  const btn = e.target.closest('button[data-act], a[data-act]');
  if (!btn) return;
  closeAllAptMenus();

  const id = btn.getAttribute('data-id');
  const act = btn.getAttribute('data-act');

  if (act === 'EditNotesInsurance') {
    const appointment = latestAppointments.find((apt) => apt.id === id);
    if (appointment) openAppointmentNotesModal(appointment);
    return;
  }

  if (act === 'Calendar') {
    const apt = latestAppointments.find((a) => a.id === id);
    if (apt) {
      downloadIcsInvite(apt);
      showToast(`Calendar invite (${apt.id}.ics) downloaded!`, 'info');
    }
    return;
  }
  if (act === 'Delete') {
    await fetch(`/api/appointments/${encodeURIComponent(id)}`, { method: 'DELETE' });
    showToast(`Appointment ${id} deleted.`, 'info');
  } else {
    await fetch(`/api/appointments/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: act })
    });
    showToast(`Appointment ${id} marked as ${act}!`, act === 'Cancelled' ? 'info' : 'success');
  }
  // Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

loadState();
});

refreshDashBtn.addEventListener('click', async () => {
  await // Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

loadState();
  showToast('Clinic dashboard refreshed!', 'info');
});

if (exportWorklistBtnEl) {
  exportWorklistBtnEl.addEventListener('click', () => {
    window.location.href = '/api/appointments/export?date=today';
  });
}

if (sendRemindersBtn) {
  sendRemindersBtn.addEventListener('click', async () => {
    sendRemindersBtn.disabled = true;
    sendRemindersBtn.querySelector('span').textContent = 'Sending…';
    try {
      const res = await fetch('/api/reminders/run', { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        const { checked, sent, previewOnly, date } = data;
        if (checked === 0) {
          showToast(`No unreminded appointments found for ${date}.`, 'info');
        } else if (sent > 0) {
          showToast(`Sent ${sent} reminder SMS for ${date}! (${previewOnly} preview-only)`, 'success');
        } else if (previewOnly > 0) {
          showToast(`${previewOnly} reminders queued in preview mode for ${date}. Add AT_USERNAME & AT_API_KEY to send real SMS.`, 'info');
        } else {
          showToast(`Checked ${checked} appointment(s) for ${date} — no SMS sent (check SMS config).`, 'info');
        }
        await // Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

loadState();
      } else {
        showToast(data.error || 'Could not send reminders.', 'danger');
      }
    } catch {
      showToast('Network error — could not reach server.', 'danger');
    } finally {
      sendRemindersBtn.disabled = false;
      sendRemindersBtn.querySelector('span').textContent = "Send Tomorrow's Reminders";
    }
  });
}

urgentAlertsListEl.addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-resolve-alert]');
  if (!btn) return;
  const id = btn.getAttribute('data-resolve-alert');
  await fetch(`/api/alerts/${encodeURIComponent(id)}/resolve`, { method: 'PATCH' });
  showToast(`Emergency alert ${id} marked as called back!`, 'success');
  // Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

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
    clinicSaveMsgEl.textContent = '';
    showToast(`Saved! ${setReceptionistNameEl.value.trim()} is updated for ${setClinicNameEl.value.trim()}.`, 'success');
    await // Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

loadState();
  } else {
    showToast('Could not save clinic settings.', 'danger');
  }
});

geminiForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const key = geminiKeyInputEl.value.trim();
  if (!key) {
    showToast('Please paste a Gemini API key first.', 'info');
    return;
  }
  const res = await fetch('/api/config/gemini', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ apiKey: key })
  });
  if (res.ok) {
    geminiKeyInputEl.value = '';
    geminiSaveMsgEl.textContent = '';
    showToast('Gemini AI is now LIVE! Speak in English, Swahili, or Sheng.', 'success');
    await // Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

loadState();
  }
});

clearGeminiBtn.addEventListener('click', async () => {
  await fetch('/api/config/gemini', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ apiKey: '' })
  });
  geminiSaveMsgEl.textContent = '';
  showToast('Switched to Built-in Smart Mode.', 'info');
  await // Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

loadState();
});

// Add a new service to clinic profile
addServiceForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!clinic) return;
  const addedName = newServiceNameEl.value.trim();
  const updatedServices = [
    ...(clinic.services || []),
    {
      name: addedName,
      price: newServicePriceEl.value.trim(),
      duration: newServiceDurationEl.value.trim() || '30 mins'
    }
  ];
  await fetch('/api/clinic', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ services: updatedServices })
  });
  newServiceNameEl.value = '';
  newServicePriceEl.value = '';
  clinicSaveMsgEl.textContent = '';
  showToast(`Added "${addedName}" to live service list!`, 'success');
  await // Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

loadState();
});

// Remove a service from clinic profile
servicesPreviewListEl.addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-remove-service]');
  if (!btn || !clinic) return;
  const idx = parseInt(btn.getAttribute('data-remove-service'), 10);
  const removed = (clinic.services || [])[idx];
  const updatedServices = (clinic.services || []).filter((_, i) => i !== idx);
  await fetch('/api/clinic', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ services: updatedServices })
  });
  showToast(`Removed "${removed?.name || 'service'}" from list.`, 'info');
  await // Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

loadState();
});

// Apply 1-click Industry Pitch Preset
document.querySelectorAll('button[data-preset]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const key = btn.getAttribute('data-preset');
    const preset = INDUSTRY_PRESETS[key];
    if (!preset) return;
    const res = await fetch('/api/clinic', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(preset)
    });
    if (res.ok) {
      presetSaveMsgEl.textContent = '';
      showToast(`Switched to ${preset.name} (${preset.receptionistName} is ready)!`, 'success');
      await // Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

loadState();
    }
  });
});

bannerCalendarBtn.addEventListener('click', () => {
  if (bookedAppointment) {
    downloadIcsInvite(bookedAppointment);
    showToast(`Calendar invite (${bookedAppointment.id}.ics) downloaded!`, 'info');
  }
});

// --- Sprint 10: Go-Live Kit Copy Helpers ---
const originUrl = window.location.origin;
if (webhookCheckSlotsUrlEl) webhookCheckSlotsUrlEl.textContent = `${originUrl}/api/webhooks/check-slots`;
if (webhookBookingUrlEl) webhookBookingUrlEl.textContent = `${originUrl}/api/webhooks/phone-booking`;

async function copyTextWithToast(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label} copied to clipboard!`, 'success');
  } catch {
    showToast('Could not auto-copy — please copy manually.', 'info');
  }
}

if (copyPublicLinkBtn) {
  copyPublicLinkBtn.addEventListener('click', () => {
    copyTextWithToast(originUrl, 'Public Patient Link');
  });
}

if (copyWhatsappReplyBtn) {
  copyWhatsappReplyBtn.addEventListener('click', () => {
    const cName = clinic?.name || 'Amani Dental Care';
    const rName = clinic?.receptionistName || 'Grace';
    const msg = `Hi! Thanks for messaging ${cName}. Our front desk is currently assisting patients — tap here to speak live with ${rName}, our 24/7 AI Receptionist (prices, hours & instant booking): ${originUrl}`;
    copyTextWithToast(msg, 'WhatsApp Auto-Reply');
  });
}

if (copyBookingWebhookBtn) {
  copyBookingWebhookBtn.addEventListener('click', () => {
    copyTextWithToast(`${originUrl}/api/webhooks/phone-booking`, 'Booking Webhook URL');
  });
}

if (copyVapiPromptBtn) {
  copyVapiPromptBtn.addEventListener('click', () => {
    const c = clinic || {};
    const services = (c.services || []).map((s) => `- ${s.name}: ${s.price} (${s.duration})`).join('\n');
    const prompt = `You are ${c.receptionistName || 'Grace'}, the warm, polite AI phone receptionist for ${c.name || 'Amani Dental Care'}.
Keep replies short (1-2 sentences) and natural. You understand English, Swahili, and Kenyan Sheng.
Location: ${c.location || ''}
Hours: ${c.hours || ''}
Insurance: ${c.insurance || ''}
Services & Prices:\n${services}

Always call the check_slots tool before confirming a time. When offering open times, suggest ONLY 2 slots at a time (e.g., "We have 10 AM or 2 PM — which works better?") and only mention other times if asked. Before calling book_appointment, ALWAYS read back the caller's full name, service, date, time, and phone number and wait for a clear "Yes" confirmation.
STRICT CLINICAL GUARDRAIL: Never diagnose conditions or recommend painkillers, antibiotics, or dosages. If a caller reports facial swelling, fever, uncontrolled bleeding, or trouble breathing/swallowing, immediately advise them to seek urgent emergency care (call 999/112) and offer an urgent clinic callback. Never guess missing prices or reveal anything about other patients.`;
    copyTextWithToast(prompt, 'Vapi / Retell System Prompt');
  });
}

if (testSmsForm) {
  testSmsForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const phone = testSmsPhoneInput.value.trim();
    if (!phone) return;
    const res = await fetch('/api/sms/test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone })
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.delivery?.status === 'sent') {
      showToast(data.delivery.note || `Test SMS sent to ${data.delivery.to}!`, 'success');
      testSmsPhoneInput.value = '';
    } else if (data.delivery?.status === 'preview-only') {
      showToast('Preview Mode: Add AT_USERNAME & AT_API_KEY in Vercel to send real Kenyan SMS.', 'info');
    } else {
      showToast(data.delivery?.error || data.error || 'Could not send test SMS.', 'danger');
    }
  });
}

// --- Voice Call Logic (Sprint 4) ---
function setCallState(mode, label) {
  callStatusTextEl.textContent = label;
  callStatusDotEl.className = `dot dot-${mode}`;
  voiceRingEl.className = 'voice-ring';
  if (mode === 'listening' || mode === 'speaking' || mode === 'thinking') {
    voiceRingEl.classList.add(mode);
  }
  if (voiceEqEl) {
    voiceEqEl.className = `voice-eq ${mode || 'idle'}`;
  }
}

function updateTimer() {
  if (!callStartTime) return;
  const elapsed = Math.floor((Date.now() - callStartTime) / 1000);
  const mins = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const secs = String(elapsed % 60).padStart(2, '0');
  callTimerEl.textContent = `${mins}:${secs}`;
}

function showThinkingBubble() {
  removeThinkingBubble();
  const empty = transcriptListEl.querySelector('.empty-state');
  if (empty) empty.remove();

  const div = document.createElement('div');
  div.id = 'thinkingBubble';
  div.className = 'bubble bubble-assistant';
  const name = escapeHtml(clinic?.receptionistName || 'Grace');
  div.innerHTML = `
    <div class="bubble-role"><span>${name}</span></div>
    <div class="thinking-bubble">
      <div class="thinking-dots"><span></span><span></span><span></span></div>
      <span>${name} is checking the clinic diary...</span>
    </div>
  `;
  transcriptListEl.appendChild(div);
  transcriptListEl.scrollTop = transcriptListEl.scrollHeight;
}

function removeThinkingBubble() {
  const existing = document.getElementById('thinkingBubble');
  if (existing) existing.remove();
}

function appendBubble(role, text) {
  removeThinkingBubble();
  const empty = transcriptListEl.querySelector('.empty-state');
  if (empty) empty.remove();

  const div = document.createElement('div');
  div.className = `bubble bubble-${role}`;

  const roleHeader = document.createElement('div');
  roleHeader.className = 'bubble-role';

  const roleName = document.createElement('span');
  roleName.textContent = role === 'assistant' ? (clinic?.receptionistName || 'Grace') : 'You';
  roleHeader.appendChild(roleName);

  if (role === 'assistant') {
    const replayBtn = document.createElement('button');
    replayBtn.type = 'button';
    replayBtn.className = 'replay-voice-btn';
    replayBtn.title = 'Replay this reply out loud';
    replayBtn.innerHTML = `
      <svg class="icon icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
      </svg>
      <span>Replay</span>
    `;
    replayBtn.addEventListener('click', () => {
      unlockAudioEngine();
      speakText(
        text,
        () => {
          setCallState('idle', callActive ? 'Your turn — click Tap to Speak' : `Ready to call ${clinic?.receptionistName || 'Grace'}`);
        },
        true
      );
    });
    roleHeader.appendChild(replayBtn);
  }

  const body = document.createElement('div');
  body.textContent = text;

  div.appendChild(roleHeader);
  div.appendChild(body);
  transcriptListEl.appendChild(div);
  transcriptListEl.scrollTop = transcriptListEl.scrollHeight;
}

function pickNaturalVoice() {
  const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
  if (!voices.length) return null;
  const localEn = voices.filter((v) => v.localService && v.lang && v.lang.startsWith('en'));
  return (
    localEn.find((v) => /zira|hazel|susan|samantha|aria|jenny|female/i.test(v.name)) ||
    localEn[0] ||
    voices.find((v) => v.lang && v.lang.startsWith('en')) ||
    voices[0]
  );
}

// Offline/Backup Browser Web Speech TTS (fixed: no gesture-breaking delay and no voice.lang mismatch)
function speakWithBrowserFallback(text, finishOnce) {
  if (!window.speechSynthesis) {
    finishOnce();
    return;
  }

  try {
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }
    const utterance = new SpeechSynthesisUtterance(text);
    activeUtterance = utterance;

    const voice = pickNaturalVoice();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang; // Match the exact voice language tag so Windows/Android never stalls!
    } else {
      utterance.lang = 'en-US';
    }
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    // Safety max-duration timer so the call never hangs if a browser drops onend
    const maxWaitMs = Math.max(4000, Math.min(text.length * 95, 22000));
    const safetyTimer = setTimeout(finishOnce, maxWaitMs);

    utterance.onstart = () => {
      setCallState('speaking', `${clinic?.receptionistName || 'Grace'} is speaking...`);
    };
    utterance.onend = () => {
      clearTimeout(safetyTimer);
      finishOnce();
    };
    utterance.onerror = () => {
      clearTimeout(safetyTimer);
      finishOnce();
    };

    setCallState('speaking', `${clinic?.receptionistName || 'Grace'} is speaking...`);
    window.speechSynthesis.resume();
    window.speechSynthesis.speak(utterance);
  } catch {
    finishOnce();
  }
}

// Primary Cross-Device Voice Engine: Streams real MP3 audio via /api/tts (works on Laptop + Phone!), falls back to Web Speech if offline
function speakText(text, onDone, forceSpeak = false) {
  if ((!speakToggle.checked && !forceSpeak) || !text) {
    if (onDone) onDone();
    return;
  }

  // Completely release microphone before playing audio
  stopListening();
  stopAllSpeech();

  let finished = false;
  const finishOnce = () => {
    if (finished) return;
    finished = true;
    activeUtterance = null;
    if (onDone) setTimeout(onDone, 320);
  };

  setCallState('speaking', `${clinic?.receptionistName || 'Grace'} is speaking...`);

  const ttsSrc = `/api/tts?text=${encodeURIComponent(text)}`;
  voiceAudio.src = ttsSrc;
  audioUnlocked = true;

  voiceAudio.onended = () => {
    finishOnce();
  };

  voiceAudio.onerror = () => {
    // Automatic fallback to local browser speechSynthesis if /api/tts is unreachable
    speakWithBrowserFallback(text, finishOnce);
  };

  const playPromise = voiceAudio.play();
  if (playPromise && typeof playPromise.catch === 'function') {
    playPromise.catch(() => {
      speakWithBrowserFallback(text, finishOnce);
    });
  }
}

let speechSilenceTimer = null;
let manualStopListening = false;
let noSpeechRetries = 0;
let capturedSpeech = '';
let isHoldingOrb = false;

function clearSpeechSilenceTimer() {
  if (speechSilenceTimer) {
    clearTimeout(speechSilenceTimer);
    speechSilenceTimer = null;
  }
}

function finalizeCapturedSpeech() {
  clearSpeechSilenceTimer();
  const text = capturedSpeech.trim();
  capturedSpeech = '';
  noSpeechRetries = 0;
  manualStopListening = true;
  stopListening();
  if (text) {
    sendCallerMessage(text);
  } else if (callActive) {
    setCallState('idle', 'Tap to Speak when ready');
  }
}

function startListening({ isRetry = false } = {}) {
  if (!SpeechRecognition || isListening) return;
  if (!isRetry) {
    stopAllSpeech();
    noSpeechRetries = 0;
    capturedSpeech = '';
  }
  manualStopListening = false;
  clearSpeechSilenceTimer();

  recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    isListening = true;
    setMicLabel('Stop & Send');
    setCallState('listening', 'Listening to you...');
    voiceHintEl.textContent = `Take your time — ${clinic?.receptionistName || 'Grace'} is listening.`;
  };

  recognition.onresult = (event) => {
    noSpeechRetries = 0;
    let finalChunk = '';
    let interimChunk = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const piece = event.results[i][0]?.transcript || '';
      if (event.results[i].isFinal) {
        finalChunk += piece + ' ';
      } else {
        interimChunk += piece;
      }
    }
    if (finalChunk) {
      capturedSpeech = `${capturedSpeech} ${finalChunk}`.replace(/\s+/g, ' ').trim();
    }
    const preview = `${capturedSpeech} ${interimChunk}`.trim();
    if (preview) {
      voiceHintEl.textContent = `Hearing: "${preview}"`;
    }

    // Only auto-send after a comfortable 1.6s pause (skip auto-send while holding the orb!)
    clearSpeechSilenceTimer();
    if (capturedSpeech.trim() && !isHoldingOrb) {
      speechSilenceTimer = setTimeout(() => {
        if (capturedSpeech.trim() && !isHoldingOrb) finalizeCapturedSpeech();
      }, 1600);
    }
  };

  recognition.onerror = (event) => {
    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
      manualStopListening = true;
      isListening = false;
      clearSpeechSilenceTimer();
      setMicLabel('Tap to Speak');
      micWarningEl.textContent = 'Microphone permission was blocked. Allow mic access in your browser address bar, or type below.';
      micWarningEl.classList.remove('hidden');
      return;
    }
    if (event.error === 'no-speech' && !manualStopListening && callActive && noSpeechRetries < 3) {
      // Keep waiting silently instead of cutting the user off
      return;
    }
    if (event.error !== 'aborted') {
      isListening = false;
      clearSpeechSilenceTimer();
      setMicLabel('Tap to Speak');
      if (callActive) {
        setCallState('idle', 'Tap to Speak to continue');
      }
    }
  };

  recognition.onend = () => {
    isListening = false;
    clearSpeechSilenceTimer();
    // If the user already spoke something, send it cleanly
    if (capturedSpeech.trim()) {
      const text = capturedSpeech.trim();
      capturedSpeech = '';
      noSpeechRetries = 0;
      setMicLabel('Tap to Speak');
      sendCallerMessage(text);
      return;
    }
    // If the browser timed out before the user spoke, gently keep listening (up to 3 retries)
    if (!manualStopListening && callActive && noSpeechRetries < 3) {
      noSpeechRetries += 1;
      setTimeout(() => {
        if (!manualStopListening && callActive && !isListening) {
          startListening({ isRetry: true });
        }
      }, 180);
      return;
    }
    setMicLabel('Tap to Speak');
    if (callActive && !manualStopListening) {
      setCallState('idle', 'Tap to Speak when ready');
    }
  };

  try {
    recognition.start();
  } catch {
    isListening = false;
    setMicLabel('Tap to Speak');
  }
}

function stopListening() {
  manualStopListening = true;
  clearSpeechSilenceTimer();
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
  setMicLabel('Tap to Speak');
}

async function sendCallerMessage(message) {
  stopListening();
  appendBubble('user', message);
  history.push({ role: 'user', text: message });
  setCallState('thinking', `${clinic?.receptionistName || 'Grace'} is checking the clinic diary...`);
  showThinkingBubble();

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
      showToast('URGENT dental alert sent to dentist on duty!', 'danger');
      // Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

loadState();
    }

    if (data.appointment) {
      bookedAppointment = data.appointment;
      if (data.actionType === 'rescheduled') {
        bookingBannerTitleEl.textContent = 'Appointment Rescheduled in Clinic Diary';
        showToast(`Rescheduled ${data.appointment.patientName} to ${data.appointment.time}!`, 'info');
      } else if (data.actionType === 'cancelled') {
        bookingBannerTitleEl.textContent = 'Appointment Cancelled in Clinic Diary';
        showToast(`Cancelled appointment for ${data.appointment.patientName}.`, 'info');
      } else {
        bookingBannerTitleEl.textContent = 'Appointment Saved to Clinic Diary';
        showToast(`Booking saved for ${data.appointment.patientName} (${data.appointment.time})!`, 'success');
      }
      bookingDetailsEl.textContent =
        `${data.appointment.id} — ${data.appointment.patientName} | ${data.appointment.service} on ${data.appointment.date} at ${data.appointment.time}`;
      const smsMsg = data.smsPreview || buildConfirmMsg(data.appointment);
      smsTextEl.textContent = smsMsg;
      if (smsDeliveryBadgeEl) {
        if (data.smsDelivery?.status === 'sent') {
          smsDeliveryBadgeEl.textContent = `• Auto-SMS Sent to ${data.smsDelivery.to}!`;
        } else {
          smsDeliveryBadgeEl.textContent = '• Preview Mode (click WA or add Africa\'s Talking)';
        }
      }
      if (bannerWhatsappBtn) {
        bannerWhatsappBtn.href = buildWhatsAppLink(data.appointment.phone, smsMsg);
      }
      bookingBannerEl.classList.remove('hidden');
      // Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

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
    removeThinkingBubble();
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

  setCallButtonMode(true);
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
  stopAllSpeech();
  if (timerInterval) clearInterval(timerInterval);

  const durationSeconds = callStartTime ? Math.floor((Date.now() - callStartTime) / 1000) : 0;
  callStartTime = null;

  setCallButtonMode(false);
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
      // Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

loadState();
    } catch {
      // ignore logging error
    }
  }
}

callToggleBtn.addEventListener('click', () => {
  unlockAudioEngine();
  if (callActive) endCall();
  else startCall();
});

if (testAudioBtn) {
  testAudioBtn.addEventListener('click', () => {
    unlockAudioEngine();
    const name = clinic?.receptionistName || 'Grace';
    const cName = clinic?.name || 'Amani Dental Care';
    showToast(`Playing voice check for ${name}...`, 'info');
    speakText(
      `Audio check! Hi there, this is ${name} from ${cName}, and my voice is working loud and clear!`,
      () => {
        setCallState('idle', callActive ? 'Your turn — click Tap to Speak' : `Ready to call ${name}`);
      },
      true
    );
  });
}

micBtn.addEventListener('click', () => {
  unlockAudioEngine();
  if (isListening) finalizeCapturedSpeech();
  else startListening();
});

// Push-to-Talk: Hold the Voice Orb to speak, release to send
if (voiceRing) {
  const beginOrbHold = (e) => {
    if (!SpeechRecognition || (e.type === 'pointerdown' && e.button !== 0)) return;
    e.preventDefault();
    unlockAudioEngine();
    isHoldingOrb = true;
    voiceRing.classList.add('holding');
    if (!isListening) {
      startListening();
    }
    voiceHintEl.textContent = `Keep holding and speak — release to send to ${clinic?.receptionistName || 'Grace'}.`;
  };

  const endOrbHold = () => {
    if (!isHoldingOrb) return;
    isHoldingOrb = false;
    voiceRing.classList.remove('holding');
    // Small 250ms grace delay so the browser finishes the final syllable
    setTimeout(() => {
      if (!isHoldingOrb && isListening) {
        finalizeCapturedSpeech();
      }
    }, 250);
  };

  voiceRing.addEventListener('pointerdown', beginOrbHold);
  window.addEventListener('pointerup', endOrbHold);
  window.addEventListener('pointercancel', endOrbHold);

  // Keyboard support (hold Space or Enter while orb is focused)
  voiceRing.addEventListener('keydown', (e) => {
    if ((e.code === 'Space' || e.code === 'Enter') && !e.repeat) {
      beginOrbHold(e);
    }
  });
  voiceRing.addEventListener('keyup', (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
      endOrbHold();
    }
  });
}

textForm.addEventListener('submit', (e) => {
  e.preventDefault();
  unlockAudioEngine();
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
    unlockAudioEngine();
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

// Client Pitch Tool: Interactive Missed Calls ROI Calculator
(function initRoiCalculator() {
  const missedEl = document.getElementById('roiMissedSlider');
  const convertEl = document.getElementById('roiConvertSlider');
  const visitEl = document.getElementById('roiVisitSlider');
  if (!missedEl || !convertEl || !visitEl) return;

  const missedValEl = document.getElementById('roiMissedVal');
  const convertValEl = document.getElementById('roiConvertVal');
  const visitValEl = document.getElementById('roiVisitVal');
  const lostBookingsEl = document.getElementById('roiLostBookings');
  const monthlyLossEl = document.getElementById('roiMonthlyLoss');
  const annualSavedEl = document.getElementById('roiAnnualSaved');
  const paybackNoteEl = document.getElementById('roiPaybackNote');

  const fmtKes = (n) => `KES ${Math.round(n).toLocaleString('en-KE')}`;

  function updateRoi() {
    const missedPerDay = Number(missedEl.value) || 3;
    const convertPct = Number(convertEl.value) || 65;
    const avgVisit = Number(visitEl.value) || 3500;

    const monthlyVisits = Math.round(missedPerDay * 26 * (convertPct / 100));
    const monthlyLoss = monthlyVisits * avgVisit;
    const annualSaved = monthlyLoss * 12;
    const breakEvenVisits = Math.max(1, Math.ceil(15000 / avgVisit));

    missedValEl.textContent = `${missedPerDay} ${missedPerDay === 1 ? 'call' : 'calls'} / day`;
    convertValEl.textContent = `${convertPct}%`;
    visitValEl.textContent = fmtKes(avgVisit);
    lostBookingsEl.textContent = `${monthlyVisits} visits`;
    monthlyLossEl.textContent = fmtKes(monthlyLoss);
    annualSavedEl.textContent = fmtKes(annualSaved);
    paybackNoteEl.textContent = `Saving just ${breakEvenVisits} ${breakEvenVisits === 1 ? 'booking' : 'bookings'} pays for a KES 15,000/month plan — everything else is pure clinic profit.`;
  }

  missedEl.addEventListener('input', updateRoi);
  convertEl.addEventListener('input', updateRoi);
  visitEl.addEventListener('input', updateRoi);
  updateRoi();
})();

loadState();
