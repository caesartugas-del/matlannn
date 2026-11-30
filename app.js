/* ===================================================================
   MATEMATIKA TINGKAT LANJUT KELAS XII - APPLICATION CONTROLLER (app.js)
   Sistem Pembelajaran: Materi -> Contoh Soal -> Kuis Latihan
   State Management, Audio Synthesizer Elegan, Quiz Engine & Math Engine
   =================================================================== */

// Global State Management
const state = {
  activeTab: 'study', // 'study' | 'quiz' | 'formulas'
  selectedCategory: 'all', // 'all' | 'limit-aljabar' | 'limit-takhingga' | 'limit-trigonometri' | 'turunan-aljabar' | 'turunan-trig-aplikasi'
  searchQuery: '',
  quizMode: 'practice', // 'practice' | 'exam'
  currentQuizIndex: 0,
  userAnswers: new Array(20).fill(null),
  flaggedQuestions: new Set(),
  soundEnabled: true,
  timerInterval: null,
  timeRemaining: 45 * 60, // 45 Menit untuk 20 Soal
  examSubmitted: false,
  audioCtx: null
};

// Web Audio API Synth (Acoustic & Refined Sound - No 8-bit Neon Beeps)
function getAudioContext() {
  if (!state.audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      state.audioCtx = new AudioContext();
    }
  }
  if (state.audioCtx && state.audioCtx.state === 'suspended') {
    state.audioCtx.resume();
  }
  return state.audioCtx;
}

function playSound(type) {
  if (!state.soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'click') {
      // Warm subtle wooden tap
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.04);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.start(now);
      osc.stop(now + 0.04);
    } else if (type === 'correct') {
      // Warm classical harp chord
      const chords = [369.99, 466.16, 554.37, 739.99]; // F#4, A#4, C#5, F#5
      chords.forEach((freq, idx) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, now + idx * 0.05);
        g.gain.setValueAtTime(0.12, now + idx * 0.05);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.4);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(now + idx * 0.05);
        o.stop(now + idx * 0.05 + 0.4);
      });
    } else if (type === 'incorrect') {
      // Warm low cello harmonic
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(146.83, now); // D3
      osc.frequency.exponentialRampToValueAtTime(98.0, now + 0.3); // G2
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'fanfare') {
      // Luxurious coronation harp sequence
      const sequence = [293.66, 369.99, 440.0, 554.37, 739.99, 880.0];
      sequence.forEach((freq, idx) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, now + idx * 0.09);
        g.gain.setValueAtTime(0.16, now + idx * 0.09);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.5);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(now + idx * 0.09);
        o.stop(now + idx * 0.09 + 0.5);
      });
    }
  } catch (e) {
    console.warn('Audio synthesis warning:', e);
  }
}

// Math Formatter: KaTeX with Fallback
function renderMath(element) {
  if (window.renderMathInElement) {
    try {
      window.renderMathInElement(element, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false
      });
    } catch (e) {
      console.warn('KaTeX render warning:', e);
    }
  }
}

// ===================================================================
// TAB 1: STUDY VIEW (MATERI -> CONTOH SOAL -> LATIHAN KUIS)
// ===================================================================
function renderStudyCards() {
  const container = document.getElementById('study-cards-container');
  if (!container) return;

  const query = state.searchQuery.toLowerCase().trim();
  const filtered = KISI_KISI_DATA.filter(item => {
    const matchesCategory = state.selectedCategory === 'all' || item.category === state.selectedCategory;
    if (!matchesCategory) return false;

    if (!query) return true;
    const fullText = (
      item.title + ' ' +
      item.kisi + ' ' +
      item.materi + ' ' +
      item.contohSoal + ' ' +
      item.pembahasan + ' ' +
      item.tipsPenting
    ).toLowerCase();

    return fullText.includes(query);
  });

  const countBadge = document.getElementById('study-count-indicator');
  if (countBadge) {
    countBadge.textContent = `${filtered.length} Materi Ditampilkan`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 3.5rem 1.5rem; background: var(--bg-card); border-radius: var(--radius-xl); border: 1px solid var(--gold-border);">
        <p style="font-size: 1.15rem; color: var(--gold-light); margin-bottom: 0.6rem;">Tidak ditemukan materi yang cocok dengan pencarian "<strong>${state.searchQuery}</strong>"</p>
        <button class="elegant-btn" style="margin: 0 auto;" onclick="resetSearch()">Kembalikan Semua Materi</button>
      </div>
    `;
    return;
  }

  let html = '';
  filtered.forEach(item => {
    html += `
      <article class="topic-card" id="topic-card-${item.id}">
        <!-- Header: Nomor Kisi & Kategori -->
        <div class="topic-header">
          <div class="topic-badges">
            <span class="kisi-num-badge">Kisi-Kisi #${item.id}</span>
            <span class="category-tag-badge">${item.categoryName}</span>
          </div>
          <button class="cta-quiz-btn" onclick="jumpToQuiz(${item.id})" title="Kerjakan soal latihan kuis sejenis nomor ${item.id}">
            <span>🎯 Latihan Kuis Soal #${item.id}</span>
          </button>
        </div>

        <h3 class="topic-title">${item.title}</h3>

        <div class="kisi-descriptor">
          <strong>Indikator Soal:</strong> ${item.kisi}
        </div>

        <!-- 1. BAGIAN MATERI & TEORI DASAR -->
        <div class="section-materi-box">
          <div class="section-label">
            <span>📜</span> 1. Materi & Konsep Dasar
          </div>
          <div class="materi-prose">
            ${item.materi}
          </div>
        </div>

        <!-- RUMUS UTAMA -->
        ${item.rumus ? `
          <div class="formula-golden-card">
            <div class="label">Persamaan & Teorema Kunci</div>
            <div class="math-content">$$ ${item.rumus} $$</div>
          </div>
        ` : ''}

        <!-- 2. BAGIAN CONTOH SOAL & PEMBAHASAN MENDALAM -->
        <div class="example-slate-box">
          <div class="section-label">
            <span>📝</span> 2. Contoh Soal Standar Ujian
          </div>
          <div class="example-question-text">
            ${item.contohSoal}
          </div>

          <button class="accordion-toggle-btn open" onclick="toggleSolution(${item.id})" id="btn-sol-${item.id}">
            <span>🔍 Pembahasan Terperinci Langkah demi Langkah</span>
            <span class="arrow">▲</span>
          </button>
          <div class="accordion-solution-content show" id="sol-content-${item.id}">
            ${item.pembahasan}
          </div>
        </div>

        <!-- TIPS PENTING & JEBAKAN SOAL -->
        ${item.tipsPenting ? `
          <div class="tips-elegant-box">
            <div class="tips-icon">💡</div>
            <div>
              <strong style="color: var(--gold-light);">Catatan Ujian & Trik Cepat:</strong><br>
              ${item.tipsPenting}
            </div>
          </div>
        ` : ''}

        <!-- 3. BAGIAN LATIHAN KUIS (CTA) -->
        <div class="card-cta-footer">
          <button class="cta-quiz-btn" onclick="jumpToQuiz(${item.id})">
            <span>Uji Pemahaman: Kerjakan Soal Kuis #${item.id} ➡️</span>
          </button>
        </div>
      </article>
    `;
  });

  container.innerHTML = html;
  renderMath(container);
}

function toggleSolution(id) {
  playSound('click');
  const content = document.getElementById(`sol-content-${id}`);
  const btn = document.getElementById(`btn-sol-${id}`);
  if (!content || !btn) return;

  const isHidden = !content.classList.contains('show');
  if (isHidden) {
    content.classList.add('show');
    btn.classList.add('open');
    btn.querySelector('.arrow').textContent = '▲';
  } else {
    content.classList.remove('show');
    btn.classList.remove('open');
    btn.querySelector('.arrow').textContent = '▼';
  }
}

function resetSearch() {
  state.searchQuery = '';
  const input = document.getElementById('search-input-field');
  if (input) input.value = '';
  state.selectedCategory = 'all';
  updateCategoryChips();
  renderStudyCards();
}

// ===================================================================
// TAB 2: INTERACTIVE QUIZ ENGINE (20 SOAL SEJENIS)
// ===================================================================
function initQuizTimer() {
  if (state.timerInterval) clearInterval(state.timerInterval);
  state.timeRemaining = 45 * 60; // 45 minutes
  updateTimerDisplay();

  state.timerInterval = setInterval(() => {
    if (state.quizMode === 'exam' && !state.examSubmitted) {
      state.timeRemaining--;
      updateTimerDisplay();

      if (state.timeRemaining <= 0) {
        clearInterval(state.timerInterval);
        alert('⏰ Waktu ujian 45 menit telah selesai! Lembar jawaban Anda akan otomatis dikumpulkan.');
        submitExam();
      }
    }
  }, 1000);
}

function updateTimerDisplay() {
  const timerEl = document.getElementById('quiz-timer-text');
  if (!timerEl) return;

  const m = Math.floor(state.timeRemaining / 60);
  const s = state.timeRemaining % 60;
  timerEl.textContent = `⏱️ ${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function renderQuizQuestion(index) {
  if (index < 0 || index >= QUIZ_QUESTIONS.length) return;
  state.currentQuizIndex = index;

  const q = QUIZ_QUESTIONS[index];
  const kisiRef = KISI_KISI_DATA.find(k => k.id === q.kisiId) || {};

  // Update question header info
  const numEl = document.getElementById('quiz-num-display');
  if (numEl) numEl.textContent = `Soal ${index + 1} dari ${QUIZ_QUESTIONS.length}`;

  const catBadge = document.getElementById('quiz-cat-badge');
  if (catBadge) catBadge.textContent = kisiRef.categoryName || 'Matematika Lanjut';

  const promptEl = document.getElementById('quiz-prompt-text');
  if (promptEl) promptEl.innerHTML = q.question;

  // Options Stack
  const optionsContainer = document.getElementById('quiz-options-wrapper');
  if (optionsContainer) {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const currentAnswer = state.userAnswers[index];
    const isAnswered = currentAnswer !== null;

    let optionsHtml = '';
    q.options.forEach((optText, optIdx) => {
      let optionClass = 'option-select-btn';
      if (currentAnswer === optIdx) {
        optionClass += ' selected';
      }

      // If practice mode & answered, or if exam already submitted, show color
      if ((state.quizMode === 'practice' && isAnswered) || state.examSubmitted) {
        if (optIdx === q.answer) {
          optionClass += ' correct';
        } else if (currentAnswer === optIdx && currentAnswer !== q.answer) {
          optionClass += ' incorrect';
        }
      }

      optionsHtml += `
        <button class="${optionClass}" onclick="handleOptionSelect(${index}, ${optIdx})" ${state.examSubmitted ? 'disabled' : ''}>
          <span class="option-badge-circle">${letters[optIdx]}</span>
          <span class="option-label">${optText}</span>
        </button>
      `;
    });

    optionsContainer.innerHTML = optionsHtml;
  }

  // Hint section
  const hintContainer = document.getElementById('quiz-hint-box');
  if (hintContainer) {
    hintContainer.style.display = 'none';
    hintContainer.innerHTML = `<strong>💡 Petunjuk Pengerjaan:</strong><br>${q.hint}`;
  }

  // Feedback section (Practice Mode or post-exam)
  const feedbackContainer = document.getElementById('quiz-feedback-box');
  if (feedbackContainer) {
    const isAnswered = state.userAnswers[index] !== null;
    if ((state.quizMode === 'practice' && isAnswered) || state.examSubmitted) {
      const isCorrect = state.userAnswers[index] === q.answer;
      feedbackContainer.style.display = 'flex';
      feedbackContainer.className = `quiz-feedback-box ${isCorrect ? 'correct' : 'incorrect'}`;
      feedbackContainer.innerHTML = `
        <div class="feedback-headline">
          <span>${isCorrect ? '✅ Jawaban Benar!' : '❌ Jawaban Kurang Tepat'}</span>
        </div>
        <div class="feedback-details">
          <p><strong>Kunci Jawaban:</strong> Pilihan ${['A','B','C','D','E'][q.answer]}</p>
          <p>${q.explanation}</p>
          <div style="margin-top: 0.8rem;">
            <a href="#topic-card-${q.kisiId}" onclick="switchTab('study'); setTimeout(() => document.getElementById('topic-card-${q.kisiId}')?.scrollIntoView({behavior:'smooth'}), 120);" style="color: var(--gold-light); text-decoration: underline; font-weight: 600; font-size: 0.86rem;">
              📖 Buka Kembali Materi & Contoh Soal Kisi-Kisi #${q.kisiId}
            </a>
          </div>
        </div>
      `;
    } else {
      feedbackContainer.style.display = 'none';
      feedbackContainer.innerHTML = '';
    }
  }

  // Nav buttons state
  const prevBtn = document.getElementById('btn-quiz-prev');
  if (prevBtn) prevBtn.disabled = index === 0;

  const nextBtn = document.getElementById('btn-quiz-next');
  if (nextBtn) nextBtn.disabled = index === QUIZ_QUESTIONS.length - 1;

  // Flag button state
  const flagBtn = document.getElementById('btn-quiz-flag');
  if (flagBtn) {
    const isFlagged = state.flaggedQuestions.has(index);
    if (isFlagged) {
      flagBtn.classList.add('flagged');
      flagBtn.innerHTML = '🚩 Ditandai (Ragu-ragu)';
    } else {
      flagBtn.classList.remove('flagged');
      flagBtn.innerHTML = '🏳️ Tandai Ragu-ragu';
    }
  }

  // Render Sidebar Grid & Header stats
  renderQuizGrid();
  updateQuizHeaderStats();

  // KaTeX formula render on quiz container
  const mainCard = document.getElementById('quiz-main-card');
  if (mainCard) renderMath(mainCard);
}

function handleOptionSelect(questionIndex, optionIndex) {
  if (state.examSubmitted) return;

  const q = QUIZ_QUESTIONS[questionIndex];
  state.userAnswers[questionIndex] = optionIndex;

  if (state.quizMode === 'practice') {
    if (optionIndex === q.answer) {
      playSound('correct');
    } else {
      playSound('incorrect');
    }
  } else {
    playSound('click');
  }

  renderQuizQuestion(questionIndex);
}

function toggleFlag() {
  playSound('click');
  const idx = state.currentQuizIndex;
  if (state.flaggedQuestions.has(idx)) {
    state.flaggedQuestions.delete(idx);
  } else {
    state.flaggedQuestions.add(idx);
  }
  renderQuizQuestion(idx);
}

function toggleHint() {
  playSound('click');
  const hintContainer = document.getElementById('quiz-hint-box');
  if (!hintContainer) return;
  const isHidden = hintContainer.style.display === 'none';
  hintContainer.style.display = isHidden ? 'block' : 'none';
}

function navigateQuiz(delta) {
  playSound('click');
  const nextIdx = state.currentQuizIndex + delta;
  if (nextIdx >= 0 && nextIdx < QUIZ_QUESTIONS.length) {
    renderQuizQuestion(nextIdx);
  }
}

function jumpToQuiz(kisiId) {
  playSound('click');
  const quizIdx = QUIZ_QUESTIONS.findIndex(q => q.kisiId === kisiId);
  if (quizIdx !== -1) {
    switchTab('quiz');
    renderQuizQuestion(quizIdx);
  }
}

function renderQuizGrid() {
  const gridContainer = document.getElementById('nav-numbers-grid');
  if (!gridContainer) return;

  let html = '';
  QUIZ_QUESTIONS.forEach((q, idx) => {
    let classes = 'nav-square-btn';
    const isCurrent = idx === state.currentQuizIndex;
    const isAnswered = state.userAnswers[idx] !== null;
    const isFlagged = state.flaggedQuestions.has(idx);

    if (isCurrent) classes += ' current';
    if (isFlagged) classes += ' flagged';

    if (state.quizMode === 'practice' && isAnswered) {
      const isCorrect = state.userAnswers[idx] === q.answer;
      classes += isCorrect ? ' correct' : ' incorrect';
    } else if (state.examSubmitted && isAnswered) {
      const isCorrect = state.userAnswers[idx] === q.answer;
      classes += isCorrect ? ' correct' : ' incorrect';
    } else if (isAnswered) {
      classes += ' answered';
    }

    html += `
      <button class="${classes}" onclick="navigateToQuestion(${idx})" title="Soal Nomor ${idx + 1}">
        ${idx + 1}
      </button>
    `;
  });

  gridContainer.innerHTML = html;
}

function navigateToQuestion(idx) {
  playSound('click');
  renderQuizQuestion(idx);
}

function updateQuizHeaderStats() {
  const answeredCount = state.userAnswers.filter(a => a !== null).length;
  const counterEl = document.getElementById('quiz-progress-text');
  if (counterEl) {
    counterEl.textContent = `${answeredCount} / ${QUIZ_QUESTIONS.length} Terjawab`;
  }
}

function setQuizMode(mode) {
  playSound('click');
  state.quizMode = mode;
  state.examSubmitted = false;

  document.querySelectorAll('.mode-toggle-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });

  const timerBox = document.getElementById('quiz-timer-box');
  const submitBtn = document.getElementById('quiz-submit-btn');

  if (mode === 'exam') {
    if (timerBox) timerBox.style.display = 'flex';
    if (submitBtn) submitBtn.style.display = 'inline-flex';
    initQuizTimer();
  } else {
    if (timerBox) timerBox.style.display = 'none';
    if (submitBtn) submitBtn.style.display = 'none';
  }

  renderQuizQuestion(state.currentQuizIndex);
}

// Submit and Score Evaluation
function submitExam() {
  state.examSubmitted = true;
  if (state.timerInterval) clearInterval(state.timerInterval);

  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  const categoryStats = {
    'limit-aljabar': { total: 0, correct: 0, name: 'Limit Aljabar (Kisi 1-5)' },
    'limit-takhingga': { total: 0, correct: 0, name: 'Limit di Ketakhinggaan (Kisi 6-8)' },
    'limit-trigonometri': { total: 0, correct: 0, name: 'Limit Trigonometri (Kisi 9-11)' },
    'turunan-aljabar': { total: 0, correct: 0, name: 'Turunan Aljabar & Posisi (Kisi 12-17)' },
    'turunan-trig-aplikasi': { total: 0, correct: 0, name: 'Turunan Trigonometri & Maksimum (Kisi 18-20)' }
  };

  QUIZ_QUESTIONS.forEach((q, idx) => {
    const ans = state.userAnswers[idx];
    const cat = q.category;
    if (categoryStats[cat]) categoryStats[cat].total++;

    if (ans === null) {
      unansweredCount++;
    } else if (ans === q.answer) {
      correctCount++;
      if (categoryStats[cat]) categoryStats[cat].correct++;
    } else {
      incorrectCount++;
    }
  });

  const finalScore = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);

  if (finalScore >= 75) {
    playSound('fanfare');
  } else {
    playSound('correct');
  }

  // Populate Modal
  const scoreNum = document.getElementById('modal-score-val');
  if (scoreNum) scoreNum.textContent = finalScore;

  const titleEl = document.getElementById('modal-grade-title');
  const descEl = document.getElementById('modal-grade-desc');

  if (finalScore >= 90) {
    if (titleEl) titleEl.textContent = '🏆 Istimewa! Sangat Menguasai Kalkulus!';
    if (descEl) descEl.textContent = 'Pemahaman Anda pada materi limit fungsi dan kalkulus diferensial sangat kokoh. Anda siap meraih nilai sempurna!';
  } else if (finalScore >= 75) {
    if (titleEl) titleEl.textContent = '✨ Sangat Baik! Di Atas Standar KKM';
    if (descEl) descEl.textContent = 'Hasil yang memuaskan. Evaluasi beberapa nomor yang keliru pada pembahasan langkah demi langkah untuk menyempurnakan pemahaman.';
  } else if (finalScore >= 60) {
    if (titleEl) titleEl.textContent = '👍 Cukup Baik, Perkuat Penguasaan Rumus';
    if (descEl) descEl.textContent = 'Konsep dasar sudah Anda pahami. Perbanyak latihan pada aturan turunan rantai dan identitas trigonometri.';
  } else {
    if (titleEl) titleEl.textContent = '📖 Perlu Membaca Kembali Materi & Contoh Soal';
    if (descEl) descEl.textContent = 'Jangan berkecil hati. Buka kembali Tab 1 untuk memahami contoh soal langkah demi langkah sebelum mencoba kuis kembali.';
  }

  const metricCorrect = document.getElementById('modal-metric-correct');
  if (metricCorrect) metricCorrect.textContent = correctCount;

  const metricIncorrect = document.getElementById('modal-metric-incorrect');
  if (metricIncorrect) metricIncorrect.textContent = incorrectCount;

  const metricUnanswered = document.getElementById('modal-metric-unanswered');
  if (metricUnanswered) metricUnanswered.textContent = unansweredCount;

  // Breakdown by unit
  const breakdownContainer = document.getElementById('modal-category-breakdown');
  if (breakdownContainer) {
    let breakdownHtml = '';
    Object.values(categoryStats).forEach(st => {
      const pct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
      breakdownHtml += `
        <div style="display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.82rem; margin-bottom: 0.65rem;">
          <div style="display: flex; justify-content: space-between; color: var(--text-secondary);">
            <span>${st.name}</span>
            <strong style="color: var(--gold-light);">${st.correct} / ${st.total} (${pct}%)</strong>
          </div>
          <div style="height: 5px; background: rgba(255,255,255,0.06); border-radius: 9999px; overflow: hidden;">
            <div style="width: ${pct}%; height: 100%; background: linear-gradient(90deg, var(--gold-muted), var(--gold-primary)); border-radius: 9999px;"></div>
          </div>
        </div>
      `;
    });
    breakdownContainer.innerHTML = breakdownHtml;
  }

  // Open modal
  const modal = document.getElementById('score-modal-overlay');
  if (modal) modal.classList.add('open');

  renderQuizQuestion(state.currentQuizIndex);
}

function closeModal() {
  playSound('click');
  const modal = document.getElementById('score-modal-overlay');
  if (modal) modal.classList.remove('open');
}

function resetQuiz() {
  playSound('click');
  state.userAnswers = new Array(20).fill(null);
  state.flaggedQuestions.clear();
  state.examSubmitted = false;
  state.currentQuizIndex = 0;
  closeModal();
  if (state.quizMode === 'exam') {
    initQuizTimer();
  }
  renderQuizQuestion(0);
}

// ===================================================================
// TAB 3: FORMULA CHEAT SHEET (RUMUS & TEOREMA EMAS KALKULUS)
// ===================================================================
function renderFormulaSheet() {
  const container = document.getElementById('formula-sheet-container');
  if (!container) return;

  const sheets = [
    {
      unit: "1. Limit Fungsi Aljabar (Kisi-Kisi 1 - 5)",
      items: [
        { name: "Teorema Eksistensi Limit", formula: "\\lim_{x \\to c} f(x) = L \\iff \\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = L", desc: "Limit ada jika dan hanya jika limit kiri sama dengan limit kanan." },
        { name: "Sifat Pokok Limit", formula: "\\lim [f(x) \\cdot g(x)] = \\lim f(x) \\cdot \\lim g(x), \\quad \\lim \\frac{f(x)}{g(x)} = \\frac{\\lim f(x)}{\\lim g(x)}", desc: "Penyebut tidak boleh sama dengan nol." },
        { name: "Faktorisasi Pembuat Nol", formula: "a^2 - b^2 = (a-b)(a+b), \\quad a^3 - b^3 = (a-b)(a^2+ab+b^2)", desc: "Menghilangkan faktor $(x - c)$ dari bentuk tak tentu 0/0." },
        { name: "Perkalian Sekawan Akar", formula: "(\\sqrt{A} - \\sqrt{B})(\\sqrt{A} + \\sqrt{B}) = A - B", desc: "Merasionalkan pembilang/penyebut yang memuat bentuk akar kuadrat." }
      ]
    },
    {
      unit: "2. Limit di Ketakhinggaan (Kisi-Kisi 6 - 8)",
      items: [
        { name: "Teorema Limit Tak Hingga Dasar", formula: "\\lim_{x \\to \\infty} \\frac{k}{x^n} = 0 \\quad (n > 0)", desc: "Setiap pecahan yang penyebutnya membesar tanpa batas menuju nilai nol." },
        { name: "Rasio Pangkat Tertinggi Rasional", formula: "\\lim_{x \\to \\infty} \\frac{a_n x^n + \\dots}{b_m x^m + \\dots} = \\begin{cases} \\frac{a_n}{b_m}, & n = m \\\\ 0, & n < m \\\\ \\pm\\infty, & n > m \\end{cases}", desc: "Bandingkan derajat tertinggi pembilang ($n$) dan penyebut ($m$)." },
        { name: "Rumus Cepat Selisih Bentuk Akar", formula: "\\lim_{x \\to \\infty} (\\sqrt{ax^2+bx+c} - \\sqrt{ax^2+qx+r}) = \\frac{b - q}{2\\sqrt{a}}", desc: "Berlaku jika koefisien $x^2$ pada kedua bentuk akar identik ($a = p$)." }
      ]
    },
    {
      unit: "3. Limit Fungsi Trigonometri (Kisi-Kisi 9 - 11)",
      items: [
        { name: "Teorema Dasar Limit Trigonometri", formula: "\\lim_{x \\to 0} \\frac{\\sin ax}{bx} = \\frac{a}{b}, \\quad \\lim_{x \\to 0} \\frac{\\tan ax}{bx} = \\frac{a}{b}, \\quad \\lim_{x \\to 0} \\frac{\\sin ax}{\\tan bx} = \\frac{a}{b}", desc: "Hanya berlaku untuk fungsi sinus dan tangen mendekati 0." },
        { name: "Identitas Sudut Rangkap Kosinus", formula: "1 - \\cos(ax) = 2\\sin^2\\left(\\frac{a}{2}x\\right)", desc: "Mengubah kosinus pembuat nol menjadi perkalian sinus." },
        { name: "Limit Trigonometri Tak Hingga", formula: "\\lim_{x \\to \\infty} x \\cdot \\sin\\left(\\frac{a}{x}\\right) = a \\quad (y = 1/x \\to 0)", desc: "Substitusikan pemisalan $y = 1/x$ sehingga limit mendekati 0." }
      ]
    },
    {
      unit: "4. Turunan Fungsi Aljabar & Kinematika (Kisi-Kisi 12 - 17)",
      items: [
        { name: "Kinematika Diferensial", formula: "v(t) = s'(t) = \\frac{ds}{dt}, \\quad a(t) = v'(t) = s''(t)", desc: "Kecepatan sesaat adalah turunan posisi, percepatan adalah turunan kecepatan." },
        { name: "Aturan Pangkat Aljabar", formula: "\\frac{d}{dx}(a x^n) = a \\cdot n \\cdot x^{n-1}", desc: "Turunan dari konstanta $c$ selalu bernilai 0." },
        { name: "Aturan Rantai Fungsi Aljabar", formula: "f(x) = [u(x)]^n \\implies f'(x) = n \\cdot [u(x)]^{n-1} \\cdot u'(x)", desc: "Kalikan turunan fungsi luar dengan turunan fungsi di dalamnya." },
        { name: "Aturan Perkalian (Product Rule)", formula: "(u \\cdot v)' = u' v + u v'", desc: "Ingat tanda operasi penghubungnya adalah penjumlahan (+)." },
        { name: "Aturan Pembagian (Quotient Rule)", formula: "\\left(\\frac{u}{v}\\right)' = \\frac{u' v - u v'}{v^2}", desc: "Pembilang wajib diawali $u'v$. Trik cepat: $\\frac{ad-bc}{(cx+d)^2}$." },
        { name: "Titik Stasioner (Pembuat Nol)", formula: "f'(x) = 0 \\implies x \\text{ adalah titik kritis / stasioner}", desc: "Gradien garis singgung horizontal ($m = 0$)." }
      ]
    },
    {
      unit: "5. Turunan Trigonometri & Aplikasi Nilai Ekstrem (Kisi-Kisi 18 - 20)",
      items: [
        { name: "Turunan Dasar Trigonometri", formula: "(\\sin x)' = \\cos x, \\quad (\\cos x)' = -\\sin x, \\quad (\\tan x)' = \\sec^2 x", desc: "Fungsi berawalan 'C' (cos, cot, csc) turunannya bernilai negatif." },
        { name: "Aturan Rantai Trigonometri", formula: "\\frac{d}{dx}[\\sin^n(v(x))] = n \\cdot \\sin^{n-1}(v(x)) \\cdot \\cos(v(x)) \\cdot v'(x)", desc: "Aturan 3 lapis: Pangkat luar, fungsi trigonometri, dan sudut dalam." },
        { name: "Tinggi Maksimum (Optimasi Ekstrem)", formula: "h'(t) = 0 \\implies t_{maks}, \\quad h_{maks} = h(t_{maks})", desc: "Kecepatan vertikal nol pada titik tertinggi lintasan." }
      ]
    }
  ];

  let html = '';
  sheets.forEach(sheet => {
    html += `
      <div class="gold-table-card">
        <h3><span>⚡</span> ${sheet.unit}</h3>
        <table class="elegant-math-table">
          <thead>
            <tr>
              <th style="width: 25%;">Konsep / Teorema</th>
              <th style="width: 42%;">Rumus / Persamaan</th>
              <th style="width: 33%;">Catatan Fisis & Matematis</th>
            </tr>
          </thead>
          <tbody>
            ${sheet.items.map(it => `
              <tr>
                <td><strong style="color: #ffffff;">${it.name}</strong></td>
                <td><div style="font-size: 1.05rem;">$$ ${it.formula} $$</div></td>
                <td style="color: var(--text-muted); font-size: 0.88rem;">${it.desc}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  });

  container.innerHTML = html;
  renderMath(container);
}

// ===================================================================
// GLOBAL CONTROLS & EVENT LISTENERS
// ===================================================================
function switchTab(tabId) {
  playSound('click');
  state.activeTab = tabId;

  document.querySelectorAll('.nav-pill-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });

  const studyView = document.getElementById('view-study');
  const quizView = document.getElementById('view-quiz');
  const formulaView = document.getElementById('view-formulas');
  const filterBar = document.getElementById('study-filter-bar');

  if (studyView) studyView.style.display = tabId === 'study' ? 'block' : 'none';
  if (quizView) quizView.style.display = tabId === 'quiz' ? 'block' : 'none';
  if (formulaView) formulaView.style.display = tabId === 'formulas' ? 'block' : 'none';
  if (filterBar) filterBar.style.display = tabId === 'study' ? 'flex' : 'none';

  if (tabId === 'study') {
    renderStudyCards();
  } else if (tabId === 'quiz') {
    renderQuizQuestion(state.currentQuizIndex);
  } else if (tabId === 'formulas') {
    renderFormulaSheet();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateCategoryChips() {
  document.querySelectorAll('.category-chip').forEach(chip => {
    chip.classList.toggle('active', chip.dataset.cat === state.selectedCategory);
  });
}

function setCategoryFilter(cat) {
  playSound('click');
  state.selectedCategory = cat;
  updateCategoryChips();
  renderStudyCards();
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  playSound('click');
  const soundBtn = document.getElementById('btn-sound-toggle');
  if (soundBtn) {
    soundBtn.textContent = state.soundEnabled ? '🔔' : '🔕';
    soundBtn.title = state.soundEnabled ? 'Efek Suara Aktif' : 'Efek Suara Dimatikan';
  }
}

// DOM Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search-input-field');
  if (searchInput) {
    let debounce;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        state.searchQuery = e.target.value;
        renderStudyCards();
      }, 180);
    });
  }

  // Initial Renders
  renderStudyCards();
  renderQuizQuestion(0);
  renderFormulaSheet();
});
