// Preloaded "background" and upcoming bills.  They are submitted through the
// same public scheduling API as user bills, so the opening scene is produced
// by the real dispatcher (after a short warm-up).

export const WARMUP_START = "07:56:00";
export const SIM_START = "08:00:00";

export const BACKGROUND_BILL = {
  title: "早班在港预置作业（系统）",
  source: "系统预置",
  ships: [
    { id: "SHIP-01", name: "苏徐货 1028", alias: "1号船", arrive: "07:56:55", tons: 1500, coalType: "动力煤", berth: "B5" },
    { id: "SHIP-02", name: "苏徐货 1166", alias: "2号船", arrive: "07:57:15", tons: 1200, coalType: "精煤", berth: "B6" },
    { id: "SHIP-03", name: "苏徐货 1208", alias: "3号船", arrive: "07:57:35", tons: 900, coalType: "动力煤", berth: "B8" },
    { id: "SHIP-04", name: "苏徐货 1316", alias: "4号船", arrive: "07:57:55", tons: 1100, coalType: "气肥煤", berth: "B7" },
    { id: "SHIP-05", name: "苏徐货 0668", alias: "5号船", arrive: "07:58:15", tons: 800, coalType: "无烟煤", berth: "B9" },
  ],
  trucks: [
    { id: "TRK-01", plate: "苏C·A668", arrive: "07:57:10", tons: 35, coalType: "动力煤" },
    { id: "TRK-02", plate: "苏C·B236", arrive: "07:57:35", tons: 35, coalType: "精煤" },
    { id: "TRK-03", plate: "苏C·C901", arrive: "07:57:55", tons: 35, coalType: "动力煤" },
    { id: "TRK-04", plate: "苏C·D315", arrive: "07:58:15", tons: 35, coalType: "气肥煤" },
    { id: "TRK-05", plate: "苏C·E720", arrive: "07:58:35", tons: 35, coalType: "无烟煤" },
    { id: "TRK-06", plate: "苏C·F118", arrive: "07:58:55", tons: 35, coalType: "动力煤" },
    { id: "TRK-07", plate: "苏C·G512", arrive: "07:59:15", tons: 35, coalType: "精煤" },
    { id: "TRK-08", plate: "苏C·H803", arrive: "07:59:35", tons: 35, coalType: "动力煤" },
  ],
  trains: [
    { id: "TRN-01", arrive: "07:58:30", tons: 1200, coalType: "精煤", target: "Y4" },
  ],
};

export const UPCOMING_BILL = {
  title: "08:00 后续作业（系统预置）",
  source: "系统预置",
  ships: [
    { id: "SHIP-06", name: "苏徐货 1377", alias: "6号船", arrive: "08:01:10", tons: 1000, coalType: "动力煤", berth: "B4" },
    { id: "SHIP-07", name: "邳州货 2066", alias: "7号船", arrive: "08:02:20", tons: 800, coalType: "精煤", berth: "B3" },
  ],
  trucks: [
    { id: "TRK-09", plate: "苏C·J206", arrive: "08:00:15", tons: 35, coalType: "动力煤" },
    { id: "TRK-10", plate: "苏C·K517", arrive: "08:00:35", tons: 35, coalType: "精煤" },
    { id: "TRK-11", plate: "苏C·L882", arrive: "08:00:55", tons: 35, coalType: "气肥煤" },
    { id: "TRK-12", plate: "苏C·M035", arrive: "08:01:25", tons: 35, coalType: "动力煤" },
    { id: "TRK-13", plate: "苏C·N641", arrive: "08:02:05", tons: 35, coalType: "无烟煤" },
    { id: "TRK-14", plate: "苏C·P904", arrive: "08:03:10", tons: 35, coalType: "动力煤" },
  ],
  trains: [
    { id: "TRN-02", arrive: "08:04:00", tons: 1000, coalType: "动力煤", target: "Y7" },
  ],
};

export const SAMPLE_USER_BILL = {
  title: "临时追加作业",
  source: "用户账单",
  ships: [
    { id: "SHIP-08", name: "苏徐货 1518", alias: "8号船", arrive: "08:02:40", tons: 1000, coalType: "动力煤" },
  ],
  trucks: [
    { id: "TRK-15", plate: "苏C·Q318", arrive: "08:01:05", tons: 35, coalType: "动力煤" },
    { id: "TRK-16", plate: "苏C·R772", arrive: "08:01:50", tons: 35, coalType: "精煤" },
    { id: "TRK-17", plate: "苏C·S640", arrive: "08:02:30", tons: 35, coalType: "气肥煤" },
  ],
  trains: [],
};

export const SAMPLE_BILL_TEXT = JSON.stringify(SAMPLE_USER_BILL, null, 2);

// Fictional bill used for the "AI 全权调度" demo. All three transport modes
// are present; DeepSeek Flash chooses berths for ships and target yards for
// every truck/train, then the deterministic engine validates & schedules it.
export const SAMPLE_AI_BILL = {
  title: "12月23日 夜间补量计划（演示虚构）",
  source: "调度中心·AI 全权调度演示",
  ships: [
    { id: "SHIP-21", name: "苏徐货 2108", alias: "9号船", arrive: "08:03:10", tons: 1200, coalType: "动力煤" },
    { id: "SHIP-22", name: "苏徐货 2116", alias: "10号船", arrive: "08:04:20", tons: 900, coalType: "精煤" },
    { id: "SHIP-23", name: "邳州货 2126", alias: "11号船", arrive: "08:06:00", tons: 800, coalType: "气肥煤" },
  ],
  trucks: [
    { id: "TRK-31", plate: "苏C·X101", arrive: "08:03:30", tons: 35, coalType: "动力煤" },
    { id: "TRK-32", plate: "苏C·X102", arrive: "08:04:00", tons: 35, coalType: "精煤" },
    { id: "TRK-33", plate: "苏C·X103", arrive: "08:04:40", tons: 35, coalType: "精煤" },
    { id: "TRK-34", plate: "苏C·X104", arrive: "08:05:20", tons: 35, coalType: "气肥煤" },
    { id: "TRK-35", plate: "苏C·X105", arrive: "08:06:40", tons: 35, coalType: "无烟煤" },
    { id: "TRK-36", plate: "苏C·X106", arrive: "08:07:20", tons: 35, coalType: "动力煤" },
  ],
  trains: [
    { id: "TRN-03", arrive: "08:05:40", tons: 1000, coalType: "精煤" },
    { id: "TRN-04", arrive: "08:09:30", tons: 1200, coalType: "动力煤" },
  ],
};

export const SAMPLE_AI_BILL_TEXT = JSON.stringify(SAMPLE_AI_BILL, null, 2);

export const DEMO_CHAT_HINTS = [
  "把 Y3 的煤给 2 号船",
  "3号船晚到 5 分钟",
  "暂停 1 号船装船",
  "恢复 1 号船装船",
  "再加一辆车，08:01:30 到，35 吨动力煤",
];
