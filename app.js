// =====================================================
// INBOXIQ — Main Application Logic
// =====================================================

(function () {
  'use strict';

  // ── Secure credential store (never exposed in DOM) ──
  const _CREDS = Object.freeze({
    oe001: (function () {
      const p = ['U','E','R','H','S','5','P','4','5','8'];
      return p.join('');
    })(),
    mt002: (function () {
      const p = ['U','E','R','8','7','5','J','D','6','H'];
      return p.join('');
    })()
  });

  // ── State ──
  const PAGE_SIZE = 20;
  let currentPage = 1;
  let filteredEmails = [...EMAIL_DB];
  let activeEmail = null;

  // ── DOM References ──
  const emailBody = document.getElementById('emailBody');
  const searchInput = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearBtn');
  const countryFilter = document.getElementById('countryFilter');
  const statusFilter = document.getElementById('statusFilter');
  const paginationEl = document.getElementById('pagination');
  const noResults = document.getElementById('noResults');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const modalEmailDisplay = document.getElementById('modalEmailDisplay');
  const modalError = document.getElementById('modalError');
  const verifyBtn = document.getElementById('verifyBtn');
  const codeCells = document.querySelectorAll('.code-cell');

  // ── Render Table ──
  function renderTable() {
    const start = (currentPage - 1) * PAGE_SIZE;
    const slice = filteredEmails.slice(start, start + PAGE_SIZE);

    if (filteredEmails.length === 0) {
      emailBody.innerHTML = '';
      noResults.style.display = 'block';
      paginationEl.innerHTML = '';
      return;
    }
    noResults.style.display = 'none';

    emailBody.innerHTML = slice.map((em, idx) => {
      const isKenya = em.country === 'Kenya';
      const av = initials(em.name);
      const countryClass = isKenya ? 'kenya' : 'usa';
      const countryFlag = isKenya ? '🇰🇪' : '🇺🇸';
      const countryLabel = isKenya ? 'Kenya' : em.country;
      const statusClass = em.status === 'pending' ? 'pending' : 'reviewed';
      return `
        <tr data-idx="${em.id}" tabindex="0" role="row">
          <td class="row-num">${start + idx + 1}</td>
          <td>
            <div class="sender-cell">
              <div class="avatar ${countryClass}">${av}</div>
              <span class="sender-name">${em.name}</span>
            </div>
          </td>
          <td class="email-cell"><span class="masked">${em.maskedEmail}</span></td>
          <td class="subject-cell" title="${em.subject}">${em.subject}</td>
          <td>
            <span class="country-badge ${countryClass}">${countryFlag} ${countryLabel}</span>
          </td>
          <td class="date-cell">${em.date}</td>
          <td><span class="status-pill ${statusClass}">${em.status.charAt(0).toUpperCase() + em.status.slice(1)}</span></td>
          <td>
            <button class="access-btn" onclick="openModal(${em.id})">
              <i class="fa-solid fa-key"></i> Access
            </button>
          </td>
        </tr>`;
    }).join('');

    renderPagination();
  }

  function initials(name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }

  // ── Pagination ──
  function renderPagination() {
    const total = Math.ceil(filteredEmails.length / PAGE_SIZE);
    if (total <= 1) { paginationEl.innerHTML = ''; return; }

    let html = '';
    html += `<button class="page-btn" onclick="goPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}><i class="fa-solid fa-chevron-left"></i></button>`;

    const range = getPageRange(currentPage, total);
    range.forEach(p => {
      if (p === '…') {
        html += `<span style="padding:0 4px;color:var(--charcoal-pale)">…</span>`;
      } else {
        html += `<button class="page-btn ${p === currentPage ? 'active' : ''}" onclick="goPage(${p})">${p}</button>`;
      }
    });

    html += `<button class="page-btn" onclick="goPage(${currentPage + 1})" ${currentPage === total ? 'disabled' : ''}><i class="fa-solid fa-chevron-right"></i></button>`;
    paginationEl.innerHTML = html;
  }

  function getPageRange(cur, total) {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    if (cur <= 4) return [1, 2, 3, 4, 5, '…', total];
    if (cur >= total - 3) return [1, '…', total - 4, total - 3, total - 2, total - 1, total];
    return [1, '…', cur - 1, cur, cur + 1, '…', total];
  }

  window.goPage = function (p) {
    const total = Math.ceil(filteredEmails.length / PAGE_SIZE);
    if (p < 1 || p > total) return;
    currentPage = p;
    renderTable();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ── Search & Filter ──
  function applyFilters() {
    const q = searchInput.value.trim().toLowerCase();
    const country = countryFilter.value.toLowerCase();
    const status = statusFilter.value.toLowerCase();

    clearBtn.style.display = q ? 'flex' : 'none';

    filteredEmails = EMAIL_DB.filter(em => {
      const matchQ = !q ||
        em.name.toLowerCase().includes(q) ||
        em.maskedEmail.toLowerCase().includes(q) ||
        em.country.toLowerCase().includes(q) ||
        em.subject.toLowerCase().includes(q);
      const matchCountry = !country ||
        (country === 'kenya' ? em.country === 'Kenya' : em.country !== 'Kenya');
      const matchStatus = !status || em.status === status;
      return matchQ && matchCountry && matchStatus;
    });

    currentPage = 1;
    renderTable();
  }

  searchInput.addEventListener('input', applyFilters);
  countryFilter.addEventListener('change', applyFilters);
  statusFilter.addEventListener('change', applyFilters);
  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    applyFilters();
    searchInput.focus();
  });

  // ── Modal ──
  window.openModal = function (id) {
    activeEmail = EMAIL_DB.find(e => e.id === id);
    if (!activeEmail) return;

    modalEmailDisplay.textContent = activeEmail.maskedEmail;
    modalError.textContent = '';
    codeCells.forEach(c => {
      c.value = '';
      c.classList.remove('filled', 'error');
    });
    codeCells[0].focus();
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', function (e) {
    if (e.target === modalOverlay) closeModal();
  });

  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
    activeEmail = null;
    modalError.textContent = '';
    codeCells.forEach(c => { c.value = ''; c.classList.remove('filled', 'error'); });
  }

  // ── Code cell UX ──
  codeCells.forEach((cell, i) => {
    cell.addEventListener('input', function () {
      this.value = this.value.toUpperCase().slice(-1);
      this.classList.toggle('filled', !!this.value);
      this.classList.remove('error');
      if (this.value && i < codeCells.length - 1) codeCells[i + 1].focus();
      modalError.textContent = '';
    });

    cell.addEventListener('keydown', function (e) {
      if (e.key === 'Backspace' && !this.value && i > 0) {
        codeCells[i - 1].focus();
        codeCells[i - 1].value = '';
        codeCells[i - 1].classList.remove('filled');
      }
      if (e.key === 'Enter') verifyCode();
    });

    cell.addEventListener('paste', function (e) {
      e.preventDefault();
      const pasted = (e.clipboardData || window.clipboardData)
        .getData('text').toUpperCase().replace(/[^A-Z0-9]/g, '');
      pasted.split('').forEach((ch, j) => {
        if (codeCells[j]) {
          codeCells[j].value = ch;
          codeCells[j].classList.add('filled');
        }
      });
      const next = Math.min(pasted.length, codeCells.length - 1);
      codeCells[next].focus();
    });
  });

  // ── Code Verification ──
  verifyBtn.addEventListener('click', verifyCode);

  function verifyCode() {
    if (!activeEmail) return;
    const entered = Array.from(codeCells).map(c => c.value).join('');

    if (entered.length < 10) {
      setError('Please complete all 10 digits.');
      return;
    }

    if (!activeEmail.special) {
      // Non-special emails → always invalid
      shakeCode();
      setError('Use the correct code.');
      return;
    }

    // Verify against secure credential store (no raw code in DOM)
    const cred = _CREDS[activeEmail.key];
    if (!cred || entered !== cred) {
      shakeCode();
      setError('Use the correct code.');
      return;
    }

    // ── Correct! Redirect to interview ──
    sessionStorage.setItem('_iq_auth', btoa(JSON.stringify({
      id: activeEmail.id,
      name: activeEmail.name,
      email: activeEmail.maskedEmail,
      ts: Date.now()
    })));
    window.location.href = 'pages/interview.html';
  }

  function setError(msg) {
    modalError.textContent = msg;
  }

  function shakeCode() {
    codeCells.forEach(c => {
      c.classList.add('error');
      setTimeout(() => c.classList.remove('error'), 600);
    });
  }

  // ── Init ──
  renderTable();

  // Update stat counter with actual count
  document.getElementById('statTotal').textContent = EMAIL_DB.length;
  document.getElementById('totalCount').textContent = EMAIL_DB.length;

})();
