// =====================================================
// INBOXIQ — Interview Session Logic
// =====================================================

(function () {
  'use strict';

  // ── Auth Guard ──
  const raw = sessionStorage.getItem('_iq_auth');
  if (!raw) {
    window.location.href = '../index.html';
    return;
  }
  let authData;
  try {
    authData = JSON.parse(atob(raw));
    // Expire after 90 minutes
    if (Date.now() - authData.ts > 90 * 60 * 1000) {
      sessionStorage.removeItem('_iq_auth');
      window.location.href = '../index.html';
      return;
    }
  } catch (e) {
    window.location.href = '../index.html';
    return;
  }

  // ── State ──
  const totalQ = QUESTIONS.length;
  let currentQ = 0;
  let answers = new Array(totalQ).fill(null);
  let score = 0;
  let timerInterval;
  let secondsLeft = 30 * 60; // 30 minutes

  // ── DOM ──
  const interviewMeta = document.getElementById('interviewMeta');
  const progressFill = document.getElementById('progressFill');
  const progressLabel = document.getElementById('progressLabel');
  const timerDisplay = document.getElementById('timerDisplay');
  const timerBar = document.querySelector('.timer-bar');
  const qNumber = document.getElementById('qNumber');
  const qCategory = document.getElementById('qCategory');
  const qText = document.getElementById('qText');
  const optionsGrid = document.getElementById('optionsGrid');
  const openAnswer = document.getElementById('openAnswer');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const endModal = document.getElementById('endModal');
  const scoreDisplay = document.getElementById('scoreDisplay');
  const endDetails = document.getElementById('endDetails');

  // ── Init ──
  interviewMeta.innerHTML = `<strong style="color:var(--white)">${authData.name}</strong><span style="margin-left:8px;color:var(--charcoal-pale)">${authData.email}</span>`;

  startTimer();
  renderQuestion();

  // ── Timer ──
  function startTimer() {
    timerInterval = setInterval(() => {
      secondsLeft--;
      const m = Math.floor(secondsLeft / 60).toString().padStart(2, '0');
      const s = (secondsLeft % 60).toString().padStart(2, '0');
      timerDisplay.textContent = `${m}:${s}`;
      if (secondsLeft <= 300) timerBar.classList.add('urgent');
      if (secondsLeft <= 0) {
        clearInterval(timerInterval);
        endSession();
      }
    }, 1000);
  }

  // ── Render Question ──
  function renderQuestion() {
    const q = QUESTIONS[currentQ];
    const pct = ((currentQ + 1) / totalQ) * 100;

    progressFill.style.width = pct + '%';
    progressLabel.textContent = `Question ${currentQ + 1} of ${totalQ}`;
    qNumber.textContent = String(currentQ + 1).padStart(2, '0');
    qCategory.textContent = q.category;
    qText.textContent = q.text;

    prevBtn.disabled = currentQ === 0;
    nextBtn.textContent = currentQ === totalQ - 1 ? 'Finish  ' : 'Next  ';
    nextBtn.innerHTML = currentQ === totalQ - 1
      ? 'Finish <i class="fa-solid fa-flag-checkered"></i>'
      : 'Next <i class="fa-solid fa-arrow-right"></i>';

    if (q.type === 'mcq') {
      openAnswer.style.display = 'none';
      optionsGrid.style.display = 'grid';
      const letters = ['A', 'B', 'C', 'D'];
      optionsGrid.innerHTML = q.options.map((opt, i) => {
        const selected = answers[currentQ] === i;
        return `
          <div class="option-item ${selected ? 'selected' : ''}" onclick="selectOption(${i})" data-opt="${i}">
            <div class="option-letter">${letters[i]}</div>
            <div class="option-text">${opt}</div>
          </div>`;
      }).join('');
    } else {
      optionsGrid.style.display = 'none';
      openAnswer.style.display = 'block';
      openAnswer.value = answers[currentQ] || '';
    }
  }

  // ── Select Option ──
  window.selectOption = function (idx) {
    const q = QUESTIONS[currentQ];
    if (q.type !== 'mcq') return;
    answers[currentQ] = idx;
    document.querySelectorAll('.option-item').forEach((el, i) => {
      el.classList.toggle('selected', i === idx);
    });
  };

  // ── Navigation ──
  window.prevQuestion = function () {
    saveOpenAnswer();
    if (currentQ > 0) { currentQ--; renderQuestion(); }
  };

  window.nextQuestion = function () {
    saveOpenAnswer();
    if (currentQ < totalQ - 1) {
      currentQ++;
      renderQuestion();
    } else {
      endSession();
    }
  };

  function saveOpenAnswer() {
    const q = QUESTIONS[currentQ];
    if (q.type === 'open') {
      answers[currentQ] = openAnswer.value.trim() || null;
    }
  }

  // ── End Session ──
  function endSession() {
    clearInterval(timerInterval);
    saveOpenAnswer();

    // Calculate score
    score = 0;
    QUESTIONS.forEach((q, i) => {
      if (q.type === 'mcq' && answers[i] === q.correct) score++;
      if (q.type === 'open' && answers[i] && answers[i].length > 20) score++;
    });

    const pct = Math.round((score / totalQ) * 100);
    const elapsed = 30 * 60 - secondsLeft;
    const mins = Math.floor(elapsed / 60);
    const secs = elapsed % 60;

    scoreDisplay.textContent = `${pct}%`;
    endDetails.innerHTML = `
      <div>Score: <strong>${score} / ${totalQ}</strong></div>
      <div>Time Taken: <strong>${mins}m ${secs}s</strong></div>
      <div>Candidate: <strong>${authData.name}</strong></div>
      <div>Status: <strong style="color:${pct >= 70 ? 'var(--green-mid)' : '#dc2626'}">${pct >= 70 ? 'Passed ✓' : 'Needs Review'}</strong></div>
    `;

    endModal.style.display = 'flex';
    sessionStorage.removeItem('_iq_auth');
  }

})();
