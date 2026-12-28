/* ==========================================================================
   CodeSkill · Đấu trường C++ — Cấu hình dùng chung (dữ liệu thuần, không logic)
   ========================================================================== */
window.ARENA_CONFIG = {
  version: 1,
  storage: {
    prefixProfile: "codeskill_arena_profile_v1_",
    prefixCpp: "codeskill_cpp_progress_v1_",
    legacyQuizPrefix: "codeskill_quiz_profile_v2_",
    legacyCppPrefix: "codeskill_submissions_v2_",
    backupSuffix: "__legacy_backup",
    sound: "codeskill_arena_sound_v1"
  },

  survival: {
    deckSize: 15,
    lives: 3,
    targetCounts: { "Dễ": 6, "Trung bình": 5, "Khó": 4 },
    timeByDifficulty: { "Dễ": 15, "Trung bình": 20, "Khó": 30 },
    pointsByDifficulty: { "Dễ": 100, "Trung bình": 150, "Khó": 200 },
    speedBonusRatio: 0.2,
    comboBonusPerStep: 0.1,
    comboBonusCap: 0.5,
    warningRatio: 0.4,
    dangerRatio: 0.2,
    autoNextMs: 3000,
    recentLimit: 60
  },

  challenge: {
    order: ["coding", "coding", "debug", "ordering"],
    labels: { coding: "Hoàn thiện code", debug: "Tìm lỗi sai", ordering: "Ghép code" },
    timeByType: { coding: 300, debug: 360, ordering: 420 },
    basePoints: { coding: 100, debug: 150, ordering: 200 },
    bonus: { fastRemainRatio: 0.5, fast: 0.2, noHint: 0.15, firstTry: 0.25 },
    penalty: { perHint: 0.1, maxHintPenalty: 0.3, perWrongAttempt: 0.1, minFactor: 0.4 },
    warningRatio: 0.25,
    dangerRatio: 0.1,
    recentLimit: 30
  },

  battle: {
    durations: [
      { sec: 180, label: "3 phút" },
      { sec: 300, label: "5 phút" },
      { sec: 600, label: "10 phút" }
    ],
    defaultDuration: 300,
    baseSecondsByDifficulty: { "Dễ": 100, "Trung bình": 165, "Khó": 255 },
    bots: {
      "Dễ": { name: "Bot Tân Binh", avatar: "TB", speed: 1.9, speedJitter: 0.25, errorChance: 0.4, fixDelaySec: 22, minFinishSec: 35 },
      "Trung bình": { name: "Bot Chiến Binh", avatar: "CB", speed: 1.25, speedJitter: 0.2, errorChance: 0.25, fixDelaySec: 18, minFinishSec: 30 },
      "Khó": { name: "Bot Cao Thủ", avatar: "CT", speed: 0.8, speedJitter: 0.15, errorChance: 0.12, fixDelaySec: 14, minFinishSec: 25 }
    },
    rewards: {
      win: { xp: 250, arenaPoints: 100, label: "VICTORY! BẠN ĐÃ CHIẾN THẮNG" },
      lose: { xp: 40, arenaPoints: 10, label: "DEFEAT" },
      draw: { xp: 100, arenaPoints: 40, label: "DRAW" }
    },
    warningSec: 30,
    countdownFrom: 3
  },

  ranks: [
    { min: 0, title: "Newbie Coder", label: "Tân binh" },
    { min: 600, title: "Code Explorer", label: "Nhà thám hiểm" },
    { min: 1800, title: "Logic Master", label: "Bậc thầy logic" },
    { min: 4500, title: "Code Warrior", label: "Chiến binh code" },
    { min: 10000, title: "C++ Champion", label: "Quán quân C++" }
  ],

  cpp: {
    xpByDifficulty: { "Dễ": 20, "Trung bình": 35, "Khó": 50 },
    pointsByDifficulty: { "Dễ": 100, "Trung bình": 150, "Khó": 200 },
    verdictLabels: {
      accepted: "Accepted",
      wrong_answer: "Wrong Answer",
      compilation_error: "Compilation Error",
      runtime_error: "Runtime Error",
      time_limit_exceeded: "Time Limit Exceeded",
      memory_limit_exceeded: "Memory Limit Exceeded",
      unavailable: "Máy chấm chưa sẵn sàng",
      error: "Lỗi chấm bài"
    }
  }
};
