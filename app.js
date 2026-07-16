// Logic điều khiển ứng dụng ABP Quiz Game
// Quản lý trạng thái game, giao diện, âm thanh, hiệu ứng pháo hoa và lưu trữ lịch sử rèn luyện.

// ==========================================
// 🔊 MODULE TẠO ÂM THANH (Web Audio API Synthesizer)
// Không cần tải file .mp3 bên ngoài, tự động tổng hợp âm thanh bằng code
// ==========================================
const Sound = {
  ctx: null,
  
  // Khởi tạo AudioContext (chỉ kích hoạt sau tương tác đầu tiên của người dùng)
  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    // Đảm bảo AudioContext không bị treo ở trạng thái suspended (cơ chế bảo mật trình duyệt)
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  },
  
  // Tiếng Click nhẹ khi chọn đáp án
  playClick() {
    try {
      this.init();
      if (!this.ctx) return;
      
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, this.ctx.currentTime); // Tần số cao
      
      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08); // Rút ngắn nhanh
      
      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch (e) {
      console.warn("Lỗi phát âm thanh click:", e);
    }
  },
  
  // Hợp âm chiến thắng vui vẻ (vượt Round hoặc Thắng game)
  playSuccess(isFinal = false) {
    try {
      this.init();
      if (!this.ctx) return;
      
      const now = this.ctx.currentTime;
      const playNote = (freq, delay, duration) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + delay);
        
        gain.gain.setValueAtTime(0.06, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + duration - 0.02);
        
        osc.start(now + delay);
        osc.stop(now + delay + duration);
      };
      
      if (isFinal) {
        // Giai điệu Fanfare chiến thắng hoàng kim: C4, E4, G4, C5, E5, G5, G5, G5, G5, C6!
        playNote(261.63, 0, 0.15);
        playNote(329.63, 0.12, 0.15);
        playNote(392.00, 0.24, 0.15);
        playNote(523.25, 0.36, 0.20);
        playNote(659.25, 0.54, 0.20);
        playNote(783.99, 0.72, 0.40);
        playNote(783.99, 1.15, 0.12);
        playNote(783.99, 1.28, 0.12);
        playNote(783.99, 1.41, 0.12);
        playNote(1046.50, 1.54, 0.90);
      } else {
        // Hợp âm C Major Arpeggio thông thường cho cuối mỗi Round
        playNote(261.63, 0, 0.12);
        playNote(329.63, 0.10, 0.12);
        playNote(392.00, 0.20, 0.12);
        playNote(523.25, 0.30, 0.35);
      }
    } catch (e) {
      console.warn("Lỗi phát âm thanh chiến thắng:", e);
    }
  },
  
  // Tiếng buzz trầm khi trả lời sai (thất bại)
  playFailure() {
    try {
      this.init();
      if (!this.ctx) return;
      
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.type = 'sawtooth'; // Sóng răng cưa tạo cảm giác gắt
      osc.frequency.setValueAtTime(250, this.ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(100, this.ctx.currentTime + 0.35); // Giảm dần cao độ
      
      gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);
      
      osc.start();
      osc.stop(this.ctx.currentTime + 0.35);
    } catch (e) {
      console.warn("Lỗi phát âm thanh thất bại:", e);
    }
  }
};

// ==========================================
// 🎮 TRẠNG THÁI GAME (GAME STATE)
// ==========================================
const state = {
  currentSituation: null,      // Khóa tình huống đang chọn (sales, business,...)
  currentRound: 1,             // Round hiện tại: 1, 2, 3
  currentQuestionIndex: 0,     // Chỉ mục câu hỏi hiện tại trong Round
  currentRoundQuestions: [],   // Danh sách câu hỏi của Round hiện tại đã được xáo trộn
  userAnswers: [],             // Lưu kết quả làm bài của Round hiện tại
  resetCount: 0,               // Số lần bị reset về Round 1
  startTime: null,             // Thời gian bắt đầu chơi để tính tổng thời gian
  lastQuestionIdsByRound: {    // Lưu dãy ID câu hỏi của lần chơi liền trước để đối chiếu tỷ lệ xáo trộn
    1: [],
    2: [],
    3: []
  }
};

// ==========================================
// 📦 ĐỐI TƯỢNG DOM
// ==========================================
const dom = {
  // Screens
  screenSituation: document.getElementById('screen-situation'),
  screenQuiz: document.getElementById('screen-quiz'),
  screenFeedback: document.getElementById('screen-feedback'),
  screenVictory: document.getElementById('screen-victory'),
  
  // Header Elements
  headerStatus: document.getElementById('header-status'),
  btnHome: document.getElementById('btn-home'),
  btnQuit: document.getElementById('btn-quit'),
  currentSituationBadge: document.getElementById('current-situation-badge'),
  
  // Quiz Elements
  situationList: document.getElementById('situation-list'),
  globalProgressFill: document.getElementById('global-progress-fill'),
  currentRoundTitle: document.getElementById('current-round-title'),
  questionCounter: document.getElementById('question-counter'),
  localProgressFill: document.getElementById('local-progress-fill'),
  questionText: document.getElementById('question-text'),
  choiceButtons: document.querySelectorAll('.choice-btn'),
  
  // Feedback Elements
  feedbackResultIcon: document.getElementById('feedback-result-icon'),
  feedbackResultTitle: document.getElementById('feedback-result-title'),
  feedbackResultDesc: document.getElementById('feedback-result-desc'),
  feedbackHistoryList: document.getElementById('feedback-history-list'),
  btnFeedbackAction: document.getElementById('btn-feedback-action'),
  feedbackHeader: document.querySelector('.feedback-header'),
  
  // Victory Elements
  victorySituationName: document.getElementById('victory-situation-name'),
  statTotalCorrect: document.getElementById('stat-total-correct'),
  statResetCount: document.getElementById('stat-reset-count'),
  btnVictoryRestart: document.getElementById('btn-victory-restart'),
  btnVictoryReplay: document.getElementById('btn-victory-replay'),
  
  // Lịch sử rèn luyện
  historyTableBody: document.getElementById('history-table-body'),
  historyTable: document.getElementById('history-table'),
  noHistoryText: document.getElementById('no-history-text'),
  btnClearHistory: document.getElementById('btn-clear-history')
};

// ==========================================
// 🏁 KHỞI ĐỘNG ỨNG DỤNG
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  init();
});

function init() {
  renderSituations();
  renderHistory();
  setupEventListeners();
  showScreen('situation');
}

// Hàm trộn mảng ngẫu nhiên (Fisher-Yates Shuffle)
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Xáo trộn và chuẩn bị câu hỏi cho Vòng (Round) hiện tại với điều kiện khác biệt ít nhất 20% so với lần chơi trước
function prepareRoundQuestions() {
  const situationData = QUIZ_DATA[state.currentSituation];
  const originalQuestions = situationData.rounds[state.currentRound];
  const N = originalQuestions.length;
  const minDiffCount = Math.ceil(N * 0.2); // Yêu cầu khác biệt ít nhất 20% số vị trí

  // Lấy danh sách ID của lần chơi trước cho Round này
  let lastIds = state.lastQuestionIdsByRound[state.currentRound];
  if (!lastIds || lastIds.length === 0) {
    // Nếu chưa có lịch sử (lượt chơi đầu tiên), so sánh với thứ tự gốc
    lastIds = originalQuestions.map(q => q.id);
  }

  let shuffled = [];
  let attempts = 0;
  
  // Thử xáo trộn tối đa 100 lần để tìm dãy thỏa mãn điều kiện
  while (attempts < 100) {
    shuffled = shuffleArray(originalQuestions);
    
    // Đếm số câu hỏi có vị trí thay đổi (khác ID) so với lần trước
    let diffCount = 0;
    for (let i = 0; i < N; i++) {
      if (shuffled[i].id !== lastIds[i]) {
        diffCount++;
      }
    }
    
    // Đạt yêu cầu khác biệt >= 20% (hoặc số câu hỏi quá ít < 2)
    if (diffCount >= minDiffCount || N < 2) {
      break;
    }
    attempts++;
  }

  // Cập nhật lại lịch sử ID của lượt chơi này
  state.lastQuestionIdsByRound[state.currentRound] = shuffled.map(q => q.id);
  state.currentRoundQuestions = shuffled;
}

// 1. Render danh sách các tình huống ở màn hình chọn
function renderSituations() {
  dom.situationList.innerHTML = '';
  
  Object.keys(QUIZ_DATA).forEach(key => {
    const data = QUIZ_DATA[key];
    
    const card = document.createElement('div');
    card.className = 'situation-card ready';
    card.innerHTML = `
      <div class="situation-icon">${data.icon}</div>
      <h3 class="situation-title">${data.title}</h3>
      <p class="situation-desc">${data.description}</p>
      <span class="situation-badge-status">Full 30 câu</span>
    `;
    
    card.addEventListener('click', () => {
      Sound.playClick();
      startQuiz(key);
    });
    
    dom.situationList.appendChild(card);
  });
}

// 2. Chuyển đổi màn hình kèm hiệu ứng mượt mà
function showScreen(screenType) {
  dom.screenSituation.classList.add('hidden');
  dom.screenSituation.classList.remove('active');
  dom.screenQuiz.classList.add('hidden');
  dom.screenQuiz.classList.remove('active');
  dom.screenFeedback.classList.add('hidden');
  dom.screenFeedback.classList.remove('active');
  dom.screenVictory.classList.add('hidden');
  dom.screenVictory.classList.remove('active');
  
  if (screenType === 'situation') {
    dom.screenSituation.classList.remove('hidden');
    setTimeout(() => dom.screenSituation.classList.add('active'), 50);
    dom.headerStatus.classList.add('hidden');
    renderHistory(); // Cập nhật lại lịch sử khi quay lại trang chủ
  } else if (screenType === 'quiz') {
    dom.screenQuiz.classList.remove('hidden');
    setTimeout(() => dom.screenQuiz.classList.add('active'), 50);
    dom.headerStatus.classList.remove('hidden');
  } else if (screenType === 'feedback') {
    dom.screenFeedback.classList.remove('hidden');
    setTimeout(() => dom.screenFeedback.classList.add('active'), 50);
    dom.headerStatus.classList.remove('hidden');
  } else if (screenType === 'victory') {
    dom.screenVictory.classList.remove('hidden');
    setTimeout(() => dom.screenVictory.classList.add('active'), 50);
    dom.headerStatus.classList.add('hidden');
  }
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 3. Khởi lập sự kiện các nút
function setupEventListeners() {
  // Nút về trang chủ từ logo
  dom.btnHome.addEventListener('click', () => {
    Sound.playClick();
    if (state.currentSituation) {
      if (confirm('Bạn có chắc muốn thoát game và mất tiến trình hiện tại không?')) {
        quitQuiz();
      }
    }
  });

  // Nút thoát giữa chừng
  dom.btnQuit.addEventListener('click', () => {
    Sound.playClick();
    if (confirm('Bạn có muốn dừng chơi và quay về màn hình chọn tình huống?')) {
      quitQuiz();
    }
  });

  // Bấm chọn đáp án A, B, P
  dom.choiceButtons.forEach(button => {
    button.addEventListener('click', () => {
      Sound.playClick();
      const choice = button.getAttribute('data-choice');
      handleAnswer(choice);
    });
  });

  // Nút bấm ở màn hình Feedback (Tiếp tục hoặc Quay lại)
  dom.btnFeedbackAction.addEventListener('click', () => {
    Sound.playClick();
    const isRoundPassed = state.userAnswers.every(ans => ans.isCorrect);
    if (isRoundPassed) {
      const questionsData = QUIZ_DATA[state.currentSituation].rounds;
      const nextRoundIndex = state.currentRound + 1;
      
      if (questionsData[nextRoundIndex] && questionsData[nextRoundIndex].length > 0) {
        // Vào round tiếp theo
        state.currentRound = nextRoundIndex;
        state.currentQuestionIndex = 0;
        state.userAnswers = [];
        prepareRoundQuestions(); // Xáo trộn ngẫu nhiên cho Vòng mới
        showScreen('quiz');
        loadQuestion();
      } else {
        // Chiến thắng chung cuộc
        showVictory();
      }
    } else {
      // Bị reset về Round 1
      resetToRound1();
    }
  });

  // Nút chơi lại trên màn hình Victory
  dom.btnVictoryRestart.addEventListener('click', () => {
    Sound.playClick();
    quitQuiz();
  });

  dom.btnVictoryReplay.addEventListener('click', () => {
    Sound.playClick();
    startQuiz(state.currentSituation);
  });

  // Xóa lịch sử rèn luyện
  dom.btnClearHistory.addEventListener('click', () => {
    Sound.playClick();
    if (confirm('Bạn có chắc muốn xóa toàn bộ lịch sử rèn luyện không?')) {
      localStorage.removeItem('abp_quiz_history');
      renderHistory();
    }
  });
}

// 4. Bắt đầu Quiz khi chọn Tình huống
function startQuiz(situationKey) {
  // Nếu chuyển sang tình huống mới, xóa lịch sử xáo trộn câu hỏi cũ
  if (state.currentSituation !== situationKey) {
    state.lastQuestionIdsByRound = { 1: [], 2: [], 3: [] };
  }
  
  state.currentSituation = situationKey;
  state.currentRound = 1;
  state.currentQuestionIndex = 0;
  state.userAnswers = [];
  state.resetCount = 0;
  state.startTime = new Date();
  
  dom.currentSituationBadge.textContent = QUIZ_DATA[situationKey].title;
  
  prepareRoundQuestions(); // Chuẩn bị & xáo trộn câu hỏi
  showScreen('quiz');
  loadQuestion();
}

// 5. Nạp câu hỏi hiện tại lên giao diện
function loadQuestion() {
  const totalQuestions = state.currentRoundQuestions.length;
  const currentQuestion = state.currentRoundQuestions[state.currentQuestionIndex];
  
  let roundName = "";
  switch(state.currentRound) {
    case 1: roundName = "Round 1: Khởi động (Nhận diện)"; break;
    case 2: roundName = "Round 2: Tăng tốc (Phân tích)"; break;
    case 3: roundName = "Round 3: Về đích (Master thực chiến)"; break;
    default: roundName = `Round ${state.currentRound}`;
  }
  dom.currentRoundTitle.textContent = roundName;
  dom.questionCounter.textContent = `Câu hỏi ${state.currentQuestionIndex + 1} / ${totalQuestions}`;
  
  // Cập nhật thanh tiến trình con
  const localPercent = (state.currentQuestionIndex / totalQuestions) * 100;
  dom.localProgressFill.style.width = `${localPercent}%`;
  dom.questionText.textContent = currentQuestion.text;
  
  updateGlobalProgress();
}

// Cập nhật tiến trình tổng quát của 3 rounds
function updateGlobalProgress() {
  let globalPercent = 0;
  if (state.currentRound === 1) {
    globalPercent = 15;
  } else if (state.currentRound === 2) {
    globalPercent = 50;
  } else if (state.currentRound === 3) {
    globalPercent = 85;
  }
  dom.globalProgressFill.style.width = `${globalPercent}%`;
  
  const nodes = ['node-r1', 'node-r2', 'node-r3'];
  nodes.forEach((nodeId, idx) => {
    const nodeEl = document.getElementById(nodeId);
    const roundNum = idx + 1;
    
    nodeEl.classList.remove('active', 'completed');
    
    if (state.currentRound === roundNum) {
      nodeEl.classList.add('active');
    } else if (state.currentRound > roundNum) {
      nodeEl.classList.add('completed');
    }
  });
}

// 6. Xử lý ghi nhận đáp án
function handleAnswer(choice) {
  const currentQuestion = state.currentRoundQuestions[state.currentQuestionIndex];
  
  state.userAnswers.push({
    id: currentQuestion.id,
    text: currentQuestion.text,
    correctAnswer: currentQuestion.answer,
    userAnswer: choice,
    isCorrect: choice === currentQuestion.answer,
    explanation: currentQuestion.explanation
  });
  
  state.currentQuestionIndex++;
  
  if (state.currentQuestionIndex < state.currentRoundQuestions.length) {
    loadQuestion();
  } else {
    evaluateRound();
  }
}

// 7. Đánh giá kết quả của toàn Round và hiển thị Feedback
function evaluateRound() {
  const isRoundPassed = state.userAnswers.every(ans => ans.isCorrect);
  dom.feedbackHeader.classList.remove('passed', 'failed');
  
  if (isRoundPassed) {
    // Vượt qua Round -> Âm thanh success + bắn confetti nhẹ
    Sound.playSuccess();
    triggerConfettiBurst();
    
    dom.feedbackHeader.classList.add('passed');
    dom.feedbackResultIcon.textContent = "🎉";
    dom.feedbackResultTitle.textContent = `Vượt Qua Round ${state.currentRound}!`;
    dom.feedbackResultDesc.textContent = "Xuất sắc! Bạn đã trả lời đúng 100% câu hỏi trong vòng này.";
    
    const nextRoundIndex = state.currentRound + 1;
    const questionsData = QUIZ_DATA[state.currentSituation].rounds;
    const hasNextRound = questionsData[nextRoundIndex] && questionsData[nextRoundIndex].length > 0;
    
    if (hasNextRound) {
      dom.btnFeedbackAction.textContent = `Tiếp tục tiến vào Round ${nextRoundIndex}`;
    } else {
      dom.btnFeedbackAction.textContent = "Xem Thành Tích Chiến Thắng";
    }
  } else {
    // Trả lời sai ít nhất 1 câu -> Âm thanh thất bại
    Sound.playFailure();
    state.resetCount++;
    
    // Lưu lịch sử thất bại vào localStorage
    saveToHistory(false);
    
    dom.feedbackHeader.classList.add('failed');
    dom.feedbackResultIcon.textContent = "❌";
    dom.feedbackResultTitle.textContent = "Thử Thách Thất Bại!";
    dom.feedbackResultDesc.textContent = `Bạn đã trả lời chưa chính xác. Lượt chơi bị reset về đầu Round 1.`;
    
    dom.btnFeedbackAction.textContent = "Bắt đầu lại từ Round 1";
  }
  
  renderFeedbackHistory();
  showScreen('feedback');
}

// 8. Render danh sách câu trả lời chi tiết và giải thích
function renderFeedbackHistory() {
  dom.feedbackHistoryList.innerHTML = '';
  
  state.userAnswers.forEach((ans, index) => {
    const item = document.createElement('div');
    item.className = `history-item ${ans.isCorrect ? 'correct' : 'incorrect'}`;
    
    const getBadgeLabel = (type) => {
      if (type === 'A') return 'A — Hiện trạng (Cái hố)';
      if (type === 'B') return 'B — Đích đến (Tương lai)';
      if (type === 'P') return 'P — Giải pháp (Path)';
      return type;
    };
    
    item.innerHTML = `
      <div class="history-item-header">
        <span class="history-item-number">CÂU HỎI ${index + 1}</span>
        <span class="history-item-status">${ans.isCorrect ? 'Đúng' : 'Sai'}</span>
      </div>
      <p class="history-item-text">${ans.text}</p>
      
      <div class="history-item-choices">
        <div class="history-choice-badge user-selected ${ans.isCorrect ? 'correct-choice' : 'wrong-choice'}">
          <strong>Bạn chọn:</strong> ${getBadgeLabel(ans.userAnswer)}
        </div>
        ${!ans.isCorrect ? `
          <div class="history-choice-badge actual-correct">
            <strong>Đáp án đúng:</strong> ${getBadgeLabel(ans.correctAnswer)}
          </div>
        ` : ''}
      </div>
      
      <div class="history-item-explanation">
        <strong>Giải thích:</strong> ${ans.explanation}
      </div>
    `;
    
    dom.feedbackHistoryList.appendChild(item);
  });
}

// 9. Reset trò chơi về Round 1
function resetToRound1() {
  state.currentRound = 1;
  state.currentQuestionIndex = 0;
  state.userAnswers = [];
  
  prepareRoundQuestions(); // Xóa và xáo trộn lại câu hỏi từ đầu để thử thách lại
  showScreen('quiz');
  loadQuestion();
}

// 10. Hiển thị màn hình Chiến Thắng Chung Cuộc
function showVictory() {
  // Âm thanh chiến thắng hoành tráng (isFinal = true) + Pháo hoa bay rực rỡ
  Sound.playSuccess(true);
  triggerVictoryConfetti();
  
  const situationTitle = QUIZ_DATA[state.currentSituation].title;
  dom.victorySituationName.textContent = situationTitle;
  
  // Tính tổng số câu hỏi
  const situationData = QUIZ_DATA[state.currentSituation];
  let totalQuestions = 0;
  Object.keys(situationData.rounds).forEach(r => {
    totalQuestions += situationData.rounds[r].length;
  });
  
  dom.statTotalCorrect.textContent = `${totalQuestions} / ${totalQuestions}`;
  dom.statResetCount.textContent = state.resetCount;
  dom.globalProgressFill.style.width = "100%";
  document.getElementById('node-r3').classList.add('completed');
  
  // Đánh giá và hiển thị danh hiệu thứ hạng dựa trên số lần reset
  const rankEl = document.getElementById('victory-rank');
  if (rankEl) {
    rankEl.className = "victory-rank"; // Reset classes
    if (state.resetCount === 0) {
      rankEl.textContent = "🏆 BẬC THẦY ABP - BẤT BẠI!";
      rankEl.classList.add('rank-undefeated');
    } else if (state.resetCount <= 2) {
      rankEl.textContent = "🌟 THIÊN TÀI NỖ LỰC!";
      rankEl.classList.add('rank-excellent');
    } else {
      rankEl.textContent = "🔥 CHIẾN BINH KIÊN CƯỜNG!";
      rankEl.classList.add('rank-warrior');
    }
  }
  
  // Lưu lịch sử chiến thắng
  saveToHistory(true);
  
  showScreen('victory');
}

// 11. Quay về trang chủ
function quitQuiz() {
  state.currentSituation = null;
  state.currentRound = 1;
  state.currentQuestionIndex = 0;
  state.userAnswers = [];
  state.resetCount = 0;
  state.startTime = null;
  
  showScreen('situation');
}

// ==========================================
// 🎉 HIỆU ỨNG PHÁO HOA (Confetti Library Triggers)
// ==========================================
function triggerConfettiBurst() {
  if (typeof confetti === 'function') {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 }
    });
  }
}

function triggerVictoryConfetti() {
  if (typeof confetti === 'function') {
    // 1. Bắn pháo hoa lớn liên tục từ 2 góc màn hình trong 8 giây
    const duration = 8 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 35, spread: 360, ticks: 80, zIndex: 1000 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 60 * (timeLeft / duration);
      // Góc trái và góc phải bắn chéo lên
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 200);

    // 2. Mưa pháo hoa giấy rơi nhẹ nhàng từ phía trên
    const end = Date.now() + duration;
    (function frame() {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.2 }
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.2 }
      });
      confetti({
        particleCount: 3,
        angle: 90,
        spread: 90,
        origin: { x: 0.5, y: 0 }
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  }
}

// ==========================================
// 📊 MODULE LƯU TRỮ VÀ RENDERING LỊCH SỬ CHƠI (LocalStorage)
// ==========================================
function saveToHistory(isCompleted) {
  try {
    const history = JSON.parse(localStorage.getItem('abp_quiz_history')) || [];
    const situationTitle = QUIZ_DATA[state.currentSituation].title;
    
    // Tính tổng số câu hỏi đã làm
    let totalQuestions = 0;
    if (isCompleted) {
      // Nếu thắng: đã làm hết cả 30 câu
      const rounds = QUIZ_DATA[state.currentSituation].rounds;
      Object.keys(rounds).forEach(r => totalQuestions += rounds[r].length);
    } else {
      // Nếu bại: đã làm các câu của các round trước + round hiện tại
      const rounds = QUIZ_DATA[state.currentSituation].rounds;
      for (let r = 1; r < state.currentRound; r++) {
        totalQuestions += rounds[r].length;
      }
      totalQuestions += state.userAnswers.length; // Cộng thêm số câu đã trả lời ở round hiện tại
    }

    // Đếm câu trả lời đúng
    let correctCount = 0;
    if (isCompleted) {
      correctCount = totalQuestions; // Thắng tức là đúng 100%
    } else {
      // Đếm trong round hiện tại
      const currentCorrect = state.userAnswers.filter(ans => ans.isCorrect).length;
      // Cộng các round trước (chắc chắn đúng 100% thì mới qua được)
      const rounds = QUIZ_DATA[state.currentSituation].rounds;
      let prevCorrect = 0;
      for (let r = 1; r < state.currentRound; r++) {
        prevCorrect += rounds[r].length;
      }
      correctCount = prevCorrect + currentCorrect;
    }

    const now = new Date();
    const formattedDate = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newRecord = {
      date: formattedDate,
      situation: situationTitle,
      score: `${correctCount}/${totalQuestions}`,
      resets: state.resetCount,
      status: isCompleted ? 'completed' : 'failed',
      statusText: isCompleted ? 'Chiến thắng' : `Thất bại ở R${state.currentRound}`
    };

    history.unshift(newRecord); // Cho lên đầu danh sách
    localStorage.setItem('abp_quiz_history', JSON.stringify(history.slice(0, 20))); // Giới hạn lưu 20 lượt gần nhất
  } catch (e) {
    console.error("Không thể lưu lịch sử vào LocalStorage:", e);
  }
}

function renderHistory() {
  try {
    const history = JSON.parse(localStorage.getItem('abp_quiz_history')) || [];
    dom.historyTableBody.innerHTML = '';

    if (history.length === 0) {
      dom.historyTable.style.display = 'none';
      dom.noHistoryText.style.display = 'block';
      dom.btnClearHistory.style.display = 'none';
    } else {
      dom.historyTable.style.display = 'table';
      dom.noHistoryText.style.display = 'none';
      dom.btnClearHistory.style.display = 'inline-flex';

      history.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${item.date}</td>
          <td><strong>${item.situation}</strong></td>
          <td>${item.score}</td>
          <td>${item.resets}</td>
          <td>
            <span class="history-status-badge ${item.status}">
              ${item.statusText}
            </span>
          </td>
        `;
        dom.historyTableBody.appendChild(row);
      });
    }
  } catch (e) {
    console.error("Lỗi khi render lịch sử:", e);
  }
}
