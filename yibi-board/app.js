const STORAGE_KEY = yibiBoardTasksKey;
const TASK_FORM_DRAFT_STORAGE_KEY = "time-efficiency-task-form-draft-v1";
const CATEGORY_DEFINITIONS_STORAGE_KEY = "time-efficiency-category-definitions-v1";
const TASK_CATEGORY_SUBCATEGORY_CONFIG_STORAGE_KEY = "time-efficiency-task-category-subcategory-config-v1";
const BOARD_REVISION_KEY = "cloud-revision";
const BOARD_PENDING_KEY = "unsynced-changes";
const BOARD_LAST_WRITE_KEY = "last-cloud-write";
let boardAccount = "";
const boardStorage = {
  getItem(key) { return window.localStorage.getItem(boardStorageKey(key)); },
  setItem(key, value) { window.localStorage.setItem(boardStorageKey(key), value); },
  removeItem(key) { window.localStorage.removeItem(boardStorageKey(key)); }
};

function boardStorageKey(key) {
  return yibiBoardStorageKey(boardAccount, key);
}
const VOICE_EFFECTS_STORAGE_KEY = "time-efficiency-voice-effects-enabled";
const TRASH_RETENTION_MS = 7 * 24 * 60 * 60 * 1000;

const CLOUDBASE_ENV_ID = "jieyou-3gr01mvob9ad92de";
const CLOUDBASE_TASKS_COLLECTION = "life_forest_yibi_board_saves";
const CLOUDBASE_SYNC_DEBOUNCE_MS = 800;
const CODE_RESEND_SECONDS = 60;
const PASSWORD_MIN_LENGTH = 6;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CLOUDBASE_SDK_URLS = [
  "https://static.cloudbase.net/cloudbase-js-sdk/2.28.6/cloudbase.full.js"
];
const AUTH_MODE = {
  CODE: "code",
  PASSWORD: "password",
  SETUP: "setup"
};
const AUTH_MODE_COPY = {
  [AUTH_MODE.CODE]: {
    title: "\u9a8c\u8bc1\u7801\u767b\u5f55",
    description: "\u65e0\u9700\u8bb0\u5fc6\u5bc6\u7801\uff0c\u4f7f\u7528\u90ae\u7bb1\u9a8c\u8bc1\u7801\u5feb\u6377\u767b\u5f55",
    sendText: "\u53d1\u9001\u9a8c\u8bc1\u7801",
    resendText: "\u6ca1\u6709\u6536\u5230\uff1f\u91cd\u65b0\u53d1\u9001",
    submitText: "\u786e\u8ba4\u767b\u5f55",
    footnote: "\u672a\u6ce8\u518c\u7684\u90ae\u7bb1\u5c06\u81ea\u52a8\u521b\u5efa\u8d26\u53f7"
  },
  [AUTH_MODE.PASSWORD]: {
    title: "\u90ae\u7bb1\u5bc6\u7801\u767b\u5f55",
    description: "\u4f7f\u7528\u90ae\u7bb1\u548c\u5bc6\u7801\u76f4\u63a5\u767b\u5f55\uff0c\u4fdd\u6301\u73b0\u6709\u9879\u76ee\u7684\u8f7b\u91cf\u4f53\u9a8c",
    sendText: "",
    resendText: "",
    submitText: "\u767b\u5f55",
    footnote: "\u8fd8\u6ca1\u6709\u8bbe\u7f6e\u5bc6\u7801\uff1f\u5207\u6362\u5230\u201c\u8bbe\u7f6e\u5bc6\u7801\u201d\u5373\u53ef\u5b8c\u6210\u521d\u59cb\u5316\u6216\u91cd\u7f6e"
  },
  [AUTH_MODE.SETUP]: {
    title: "\u8bbe\u7f6e\u5bc6\u7801",
    description: "\u5148\u9a8c\u8bc1\u90ae\u7bb1\uff0c\u518d\u4e3a\u5f53\u524d\u8d26\u53f7\u8bbe\u7f6e\u6216\u91cd\u7f6e\u5bc6\u7801",
    sendText: "\u53d1\u9001\u9a8c\u8bc1\u90ae\u4ef6",
    resendText: "\u6ca1\u6709\u6536\u5230\uff1f\u91cd\u65b0\u53d1\u9001",
    submitText: "\u786e\u8ba4\u8bbe\u7f6e\u5bc6\u7801",
    footnote: "\u5efa\u8bae\u81f3\u5c11\u7528\u9a8c\u8bc1\u7801\u767b\u5f55\u8fc7\u4e00\u6b21\uff0c\u786e\u4fdd\u8be5\u90ae\u7bb1\u5df2\u5728 CloudBase \u4e2d\u5efa\u7acb\u8d26\u53f7"
  }
};

const DAILY_QUOTES = [
  { text: "\u957f\u98ce\u7834\u6d6a\u4f1a\u6709\u65f6\uff0c\u76f4\u6302\u4e91\u5e06\u6d4e\u6ca7\u6d77\u3002", source: "\u674e\u767d\u300a\u884c\u8def\u96be\u300b" },
  { text: "\u4e24\u5cb8\u733f\u58f0\u557c\u4e0d\u4f4f\uff0c\u8f7b\u821f\u5df2\u8fc7\u4e07\u91cd\u5c71\u3002", source: "\u674e\u767d\u300a\u65e9\u53d1\u767d\u5e1d\u57ce\u300b" },
  { text: "\u4f1a\u5f53\u51cc\u7edd\u9876\uff0c\u4e00\u89c8\u4f17\u5c71\u5c0f\u3002", source: "\u675c\u752b\u300a\u671b\u5cb3\u300b" },
  { text: "\u5343\u78e8\u4e07\u51fb\u8fd8\u575a\u52b2\uff0c\u4efb\u5c14\u4e1c\u897f\u5357\u5317\u98ce\u3002", source: "\u90d1\u71ee\u300a\u7af9\u77f3\u300b" },
  { text: "\u8def\u6f2b\u6f2b\u5176\u4fee\u8fdc\u516e\uff0c\u543e\u5c06\u4e0a\u4e0b\u800c\u6c42\u7d22\u3002", source: "\u5c48\u539f\u300a\u79bb\u9a9a\u300b" },
  { text: "\u5929\u884c\u5065\uff0c\u541b\u5b50\u4ee5\u81ea\u5f3a\u4e0d\u606f\u3002", source: "\u300a\u5468\u6613\u300b" },
  { text: "\u5c71\u91cd\u6c34\u590d\u7591\u65e0\u8def\uff0c\u67f3\u6697\u82b1\u660e\u53c8\u4e00\u6751\u3002", source: "\u9646\u6e38\u300a\u6e38\u5c71\u897f\u6751\u300b" },
  { text: "\u83ab\u542c\u7a7f\u6797\u6253\u53f6\u58f0\uff0c\u4f55\u59a8\u541f\u5578\u4e14\u5f90\u884c\u3002", source: "\u82cf\u8f7c\u300a\u5b9a\u98ce\u6ce2\u300b" },
  { text: "\u4e16\u4e0a\u65e0\u96be\u4e8b\uff0c\u53ea\u8981\u80af\u767b\u6500\u3002", source: "\u6bdb\u6cfd\u4e1c" },
  { text: "\u7eb5\u6709\u75be\u98ce\u8d77\uff0c\u4eba\u751f\u4e0d\u8a00\u5f03\u3002", source: "\u4f5a\u540d" }
];

const PRIORITY_MAP = {
  important_urgent: "\uD83D\uDD25 \u91CD\u8981\u4E14\u7D27\u6025",
  important_not_urgent: "\uD83C\uDFAF \u91CD\u8981\u4E0D\u7D27\u6025",
  not_important_urgent: "\u26A1 \u4E0D\u91CD\u8981\u4F46\u7D27\u6025",
  not_important_not_urgent: "\uD83E\uDDCA \u4E0D\u91CD\u8981\u4E5F\u4E0D\u7D27\u6025"
};
const IMPORTANCE_LEVEL_MAP = {
  level1: "1\u7EA7",
  level2: "2\u7EA7",
  level3: "3\u7EA7",
  level4: "4\u7EA7"
};
const IMPORTANCE_LEVEL_MIN_SCORES = { level1: 95, level2: 90, level3: 85, level4: 80 };
const URGENT_LEVEL_MAP = {
  urgent1: "1\u7EA7",
  urgent2: "2\u7EA7",
  urgent3: "3\u7EA7"
};
const DEFAULT_IMPORTANCE_LEVEL = "level2";
const DEFAULT_URGENT_LEVEL = "urgent3";
const MOOD_MAP = {
  excited: "\uD83E\uDD29 \u5174\u594B",
  relaxed: "\uD83D\uDE0C \u8F7B\u677E",
  okay: "\uD83D\uDE42 \u5C1A\u53EF",
  tired: "\uD83D\uDE2B \u75B2\u60EB",
  painful: "\uD83D\uDE16 \u75DB\u82E6"
};
const DEFAULT_MOOD = "";
const EASE_ZONES = [[90, "甜点区"], [80, "舒适区"], [60, "常规区"], [30, "成长区"], [0, "超越区"]];
const PROCESS_MAP = {
  very_smooth: "\uD83D\uDE04 \u975E\u5E38\u987A\u5229",
  fairly_smooth: "\uD83D\uDE42 \u8F83\u4E3A\u987A\u5229",
  normal: "\uD83D\uDE10 \u4E00\u822C",
  fairly_unsmooth: "\uD83D\uDE23 \u8F83\u4E3A\u4E0D\u987A",
  very_unsmooth: "\uD83D\uDE2D \u975E\u5E38\u4E0D\u987A"
};
const DEFAULT_PROCESS = "";
const DEFAULT_OPTIONAL_TAG_MODE = "mood";
const AUTO_URGENT_ESCALATION_DAY_LEVELS = [
  { minDays: 5, level: "urgent1" },
  { minDays: 3, level: "urgent2" },
  { minDays: 1, level: "urgent3" }
];
const DEFAULT_CATEGORY_DEFINITIONS = [
  { key: "work", label: "\uD83D\uDCBC \u5DE5\u4F5C", color: "#ffe51f" },
  { key: "explore", label: "\uD83D\uDEA2 \u63A2\u7D22", color: "#3c79c3" },
  { key: "topic", label: "\uD83D\uDCDA \u8BFE\u9898", color: "#7f5abf" },
  { key: "dev", label: "\uD83D\uDCBB \u5F00\u53D1", color: "#d66b16" },
  { key: "inspiration", label: "\uD83D\uDCA1 \u7075\u611F", color: "#9b5de5" },
  { key: "study", label: "\uD83D\uDCD8 \u5B66\u4E60", color: "#d66b16" },
  { key: "sport", label: "\uD83C\uDFC3 \u8FD0\u52A8", color: "#2f9a72" },
  { key: "relax", label: "\uD83E\uDDD8 \u653E\u677E", color: "#2f9a72" },
  { key: "sleep", label: "\uD83D\uDE34 \u7761\u89C9", color: "#2f9a72" },
  { key: "meal", label: "\uD83C\uDF7D \u7528\u9910", color: "#52e145" },
  { key: "record", label: "\uD83D\uDCDD \u8BB0\u5F55", color: "#8b6f47" },
  { key: "entertainment", label: "\uD83C\uDFAE \u5A31\u4E50", color: "#d94f7f" },
  { key: "other", label: "\uD83E\uDDE9 \u5176\u4ED6", color: "#8c8c8c" }
];
const DEFAULT_CATEGORY_LABEL = "\uD83E\uDDE9 \u672A\u547D\u540D";
const DEFAULT_CATEGORY_COLOR = "#8c8c8c";
const TASK_CATEGORY_DEFAULT_PLANNED_MINUTES = 4 * 60;
const TASK_CATEGORY_PLANNED_MINUTES_BY_KEY = Object.freeze({
  work: 90,
  explore: 120,
  topic: 60,
  study: 120,
  sport: 60,
  dev: 180,
  inspiration: 0,
  record: 60
});
const TASK_CATEGORY_GROUPS = [
  {
    key: "work",
    label: "\u5DE5\u4F5C",
    icon: "\uD83D\uDCBC",
    description: "\u805A\u7126\u4EA4\u4ED8\u3001\u534F\u540C\u4E0E\u7A33\u5B9A\u63A8\u8FDB",
    subcategories: [
      { key: "meeting", label: "\u4F1A\u8BAE", keywords: ["\u4F1A\u8BAE", "\u8BC4\u5BA1", "\u6C47\u62A5", "\u6C9F\u901A"] },
      { key: "coordination", label: "\u534F\u540C", keywords: ["\u5BF9\u63A5", "\u534F\u540C", "\u8DDF\u8FDB", "\u63A8\u8FDB"] },
      { key: "delivery", label: "\u4EA4\u4ED8", keywords: ["\u4EA4\u4ED8", "\u63D0\u4EA4", "\u8F93\u51FA", "\u4E0A\u7EBF"] },
      { key: "review", label: "\u590D\u76D8", keywords: ["\u590D\u76D8", "\u603B\u7ED3", "\u56DE\u987E", "\u6C47\u603B"] },
      { key: "other", label: "\u5176\u4ED6" }
    ]
  },
  {
    key: "explore",
    label: "\u63A2\u7D22",
    icon: "\uD83E\uDDED",
    description: "\u4EE5\u8C03\u7814\u548C\u8BD5\u9A8C\u4E3A\u4E3B\u7684\u65B0\u65B9\u5411\u6478\u7D22",
    subcategories: [
      { key: "research", label: "\u8C03\u7814", keywords: ["\u8C03\u7814", "\u7814\u7A76", "\u68C0\u7D22", "\u8D44\u6599"] },
      { key: "benchmark", label: "\u7ADE\u54C1", keywords: ["\u7ADE\u54C1", "\u5BF9\u6807", "\u53C2\u8003", "\u62C6\u89E3"] },
      { key: "experiment", label: "\u8BD5\u9A8C", keywords: ["\u8BD5\u9A8C", "demo", "proof", "poc", "\u9A8C\u8BC1"] },
      { key: "insight", label: "\u6D1E\u5BDF", keywords: ["\u6D1E\u5BDF", "\u7075\u611F", "\u53D1\u73B0", "\u5077\u5E08"] },
      { key: "other", label: "\u5176\u4ED6" }
    ]
  },
  {
    key: "topic",
    label: "\u8BFE\u9898",
    icon: "\uD83D\uDCD1",
    description: "\u56F4\u7ED5\u4E13\u9898\u8FDB\u884C\u62C6\u89E3\u3001\u5199\u4F5C\u548C\u6DF1\u5EA6\u601D\u8003",
    subcategories: [
      { key: "paper", label: "\u8D44\u6599", keywords: ["\u8D44\u6599", "\u6587\u6863", "\u6587\u732E", "\u8BBA\u6587"] },
      { key: "analysis", label: "\u62C6\u89E3", keywords: ["\u62C6\u89E3", "\u5206\u6790", "\u7ED3\u6784", "\u5927\u7EB2"] },
      { key: "writing", label: "\u5199\u4F5C", keywords: ["\u5199", "\u8349\u7A3F", "\u65B9\u6848", "\u7A3F"] },
      { key: "discussion", label: "\u7814\u8BA8", keywords: ["\u8BA8\u8BBA", "\u7814\u8BA8", "\u8BFE\u9898", "\u4E13\u9898"] },
      { key: "other", label: "\u5176\u4ED6" }
    ]
  },
  {
    key: "dev",
    label: "\u5F00\u53D1",
    icon: "\uD83D\uDCBB",
    description: "\u9762\u5411\u4EA7\u54C1\u6216\u5DE5\u5177\u7684\u8BBE\u8BA1\u3001\u5F00\u53D1\u548C\u4FEE\u590D",
    subcategories: [
      { key: "coding", label: "\u7F16\u7801", keywords: ["\u5F00\u53D1", "\u7F16\u7801", "code", "\u5B9E\u73B0"] },
      { key: "debug", label: "\u8C03\u8BD5", keywords: ["bug", "\u8C03\u8BD5", "\u4FEE\u590D", "\u62A5\u9519"] },
      { key: "refactor", label: "\u91CD\u6784", keywords: ["\u91CD\u6784", "\u4F18\u5316", "\u6574\u7406", "\u62BD\u8C61"] },
      { key: "testing", label: "\u8054\u8C03", keywords: ["\u6D4B\u8BD5", "\u8054\u8C03", "\u9A8C\u6536", "\u53D1\u5E03"] },
      { key: "other", label: "\u5176\u4ED6" }
    ]
  },
  {
    key: "study",
    label: "\u5B66\u4E60",
    icon: "\uD83D\uDCD8",
    description: "\u4EE5\u5438\u6536\u3001\u5185\u5316\u548C\u7EC3\u4E60\u4E3A\u76EE\u6807\u7684\u65F6\u95F4\u6295\u5165",
    subcategories: [
      {
        key: "reading",
        label: "\u9605\u8BFB",
        keywords: ["\u9605\u8BFB", "\u8BFB\u4E66", "\u8BFB", "\u7CBE\u8BFB"],
        details: [
          { key: "hongloumeng", label: "\u7EA2\u697C\u68A6" },
          { key: "one_hundred_years_of_solitude", label: "\u767E\u5E74\u5B64\u72EC" }
        ]
      },
      { key: "english", label: "\u82F1\u8BED", keywords: ["\u82F1\u8BED", "english", "\u5355\u8BCD", "\u53E3\u8BED"] },
      { key: "course", label: "\u8BFE\u7A0B", keywords: ["\u8BFE\u7A0B", "\u4E0A\u8BFE", "\u542C\u8BFE", "\u5B66\u4E60"] },
      { key: "practice", label: "\u7EC3\u4E60", keywords: ["\u7EC3\u4E60", "\u5237\u9898", "\u8BAD\u7EC3", "\u5B9E\u64CD"] },
      { key: "other", label: "\u5176\u4ED6" }
    ]
  },
  {
    key: "sport",
    label: "\u8FD0\u52A8",
    icon: "\uD83C\uDFC3",
    description: "\u4EE5\u4F53\u80FD\u3001\u529B\u91CF\u4E0E\u6062\u590D\u4E3A\u6838\u5FC3\u7684\u8EAB\u4F53\u6295\u5165",
    subcategories: [
      { key: "cardio", label: "\u6709\u6C27", keywords: ["\u8DD1\u6B65", "\u6709\u6C27", "\u5FC3\u80BA", "\u6162\u8DD1", "\u5FEB\u8D70"] },
      { key: "strength", label: "\u529B\u91CF", keywords: ["\u529B\u91CF", "\u589E\u808C", "\u8BAD\u7EC3", "\u4E3E\u94C1", "\u5668\u68B0"] },
      { key: "mobility", label: "\u62C9\u4F38", keywords: ["\u62C9\u4F38", "\u67D4\u97E7", "\u70ED\u8EAB", "\u653E\u677E", "\u6536\u64CD"] },
      { key: "ball", label: "\u7403\u7C7B", keywords: ["\u7403", "\u7BEE\u7403", "\u8DB3\u7403", "\u7F51\u7403", "\u7FBD\u6BDB\u7403"] },
      { key: "other", label: "\u5176\u4ED6" }
    ]
  },
  {
    key: "inspiration",
    label: "\u7075\u611F",
    icon: "\uD83D\uDCA1",
    description: "\u56F4\u7ED5\u6355\u6349\u3001\u53D1\u6563\u4E0E\u6C89\u6DC0\u60F3\u6CD5\u7684\u65F6\u95F4\u6295\u5165",
    subcategories: [
      { key: "capture", label: "\u6355\u6349", keywords: ["\u7075\u611F", "\u60F3\u6CD5", "\u70B9\u5B50", "\u8BB0\u5F55"] },
      { key: "brainstorm", label: "\u53D1\u6563", keywords: ["\u53D1\u6563", "\u8111\u66B4", "\u8054\u60F3", "\u5EF6\u5C55"] },
      { key: "selection", label: "\u9009\u9898", keywords: ["\u9009\u9898", "\u65B9\u5411", "\u4E3B\u9898", "\u547D\u9898"] },
      { key: "organize", label: "\u6574\u7406", keywords: ["\u6574\u7406", "\u5F52\u6863", "\u68B3\u7406", "\u5206\u7C7B"] },
      { key: "other", label: "\u5176\u4ED6" }
    ]
  },
  {
    key: "record",
    label: "\u8BB0\u5F55",
    icon: "\uD83D\uDCDD",
    description: "\u4EE5\u65E5\u5FD7\u3001\u590D\u76D8\u548C\u77E5\u8BC6\u6C89\u6DC0\u4E3A\u4E3B\u7684\u8F93\u5165\u8F93\u51FA",
    subcategories: [
      { key: "journal", label: "\u65E5\u5FD7", keywords: ["\u65E5\u5FD7", "\u8BB0\u5F55", "\u968F\u7B14", "journal"] },
      { key: "review", label: "\u590D\u76D8", keywords: ["\u590D\u76D8", "\u603B\u7ED3", "\u56DE\u987E", "\u53CD\u601D"] },
      { key: "material", label: "\u7D20\u6750", keywords: ["\u7D20\u6750", "\u622A\u56FE", "\u94FE\u63A5", "\u6536\u85CF"] },
      { key: "docs", label: "\u6587\u6863", keywords: ["\u6587\u6863", "\u7B14\u8BB0", "\u7EAA\u8981", "\u6587\u7A3F"] },
      { key: "other", label: "\u5176\u4ED6" }
    ]
  }
];

const STATUS_COLUMNS = {
  todo: "col-todo",
  doing: "col-doing",
  done: "col-done"
};
const STATUS_LABELS = {
  todo: "未开始",
  doing: "进行中",
  done: "已完成",
  archived: "已归档"
};
const DEFAULT_TASK_STATUS = "doing";

const DONE_TIME_GROUPS = [
  { key: "morning", label: "\u4E0A\u5348" },
  { key: "afternoon", label: "\u4E0B\u5348" },
  { key: "evening", label: "\u665A\u4E0A" }
];
const BEDTIME_REVIEW_BAD_PROCESS_KEYS = new Set(["fairly_unsmooth", "very_unsmooth"]);
const BEDTIME_REVIEW_WEEKDAY_LABELS = ["\u5468\u4E00", "\u5468\u4E8C", "\u5468\u4E09", "\u5468\u56DB", "\u5468\u4E94", "\u5468\u516D", "\u5468\u65E5"];

const SLOT_MINUTES = 30;
const PIE_COLORS = ["#d26a2d", "#4f63c6", "#d94f7f", "#2f9a72", "#b57d1d", "#7f5abf", "#3c79c3", "#66758d", "#b2562d", "#2f7f6d"];
const PIE_INNER_RADIUS_RATIO = 0.48;
const TASK_COMPLETION_FIXED_SOUND_SRC = "sounds/completion-fixed.wav";
const TASK_COMPLETION_RANDOM_SOUND_FILES = [
  "sounds/sound1.wav",
  "sounds/sound2.wav",
  "sounds/sound3.wav",
  "sounds/sound4.wav",
  "sounds/sound5.wav",
  "sounds/sound6.wav",
  "sounds/sound7.wav",
  "sounds/sound8.wav",
  "sounds/sound9.wav",
  "sounds/sound10.wav",
  "sounds/sound11.wav",
  "sounds/sound12.wav"
];
const TASK_COMPLETION_CONFETTI_COLORS = ["#f94144", "#f3722c", "#f8961e", "#f9c74f", "#90be6d", "#43aa8b", "#577590", "#9b5de5"];

const state = {
  tasks: [],
  categoryDefinitions: [],
  taskCategorySubcategoryConfig: createDefaultTaskCategorySubcategoryConfig(),
  selectedDate: toDateInputValue(new Date()),
  boardDate: toDateInputValue(new Date()),
  bedtimeReviewDate: toDateInputValue(new Date()),
  taskCategoryDate: toDateInputValue(new Date()),
  taskCategoryMode: "day",
  activePage: "dashboard",
  archiveSearch: "",
  archiveFilter: "all",
  voiceEffectsEnabled: true,
  optionalTagMode: DEFAULT_OPTIONAL_TAG_MODE,
  allocationMode: "day",
  dailyView: "timeline",
  pieSegments: [],
  pieUsedMinutes: 0,
  pieDefaultCenterText: "\u6682\u65E0\u8BB0\u5F55",
  pieActiveIndex: -1,
  draggingCategoryKey: "",
  taskCategoryEditingGroupKey: "",
  taskSubcategorySelections: {},
  taskSubcategoryDetailSelections: {},
  taskCategoryAllocationInputs: {},
  taskCategorySequenceInputs: [],
  taskCategorySequenceEnabled: false,
  taskSubcategoryAllocationInputs: {},
  categorySelectionOrder: [],
  collapsedById: {},
  boardGroupCollapsed: Object.fromEntries(
    Object.keys(STATUS_COLUMNS).map((status) => [
      status,
      Object.fromEntries(DONE_TIME_GROUPS.map((group) => [group.key, true]))
    ])
  ),
  trashSelectionMode: false,
  trashSelectedTaskIds: new Set()
};

const taskCategorySequenceDragState = {
  fromIndex: -1,
  isHandleActive: false
};

const taskCategorySequenceUtils = (
  typeof globalThis !== "undefined"
  && globalThis.TaskCategorySequenceUtils
  && typeof globalThis.TaskCategorySequenceUtils.reorderTaskCategorySequenceItems === "function"
)
  ? globalThis.TaskCategorySequenceUtils
  : null;

const refs = {
  form: document.getElementById("task-form"),
  taskId: document.getElementById("task-id"),
  taskName: document.getElementById("task-name"),
  taskPriority: document.getElementById("task-priority"),
  taskImportanceWrapper: document.getElementById("task-importance-wrapper"),
  taskImportanceScore: document.getElementById("task-importance-score"),
  taskImportanceResult: document.getElementById("task-importance-result"),
  taskImportanceButtons: document.querySelectorAll("[data-importance-level]"),
  taskUrgentWrapper: document.getElementById("task-urgent-wrapper"),
  taskUrgentLevels: document.querySelectorAll('input[name="task-urgent-level"]'),
  switchMood: document.getElementById("switch-mood"),
  switchProcess: document.getElementById("switch-process"),
  panelMood: document.getElementById("panel-mood"),
  panelProcess: document.getElementById("panel-process"),
  taskMood: document.getElementById("task-mood"),
  taskMoodScore: document.getElementById("task-mood-score"),
  taskEaseScore: document.getElementById("task-ease-score"),
  taskEaseZone: document.getElementById("task-ease-zone"),
  taskProcess: document.getElementById("task-process"),
  taskProcessScore: document.getElementById("task-process-score"),
  taskDetail: document.getElementById("task-detail"),
  detailCount: document.getElementById("detail-count"),
  taskSessionList: document.getElementById("task-session-list"),
  taskSessionRowTemplate: document.getElementById("task-session-row-template"),
  taskCategoryGroup: document.getElementById("task-category-group"),
  taskCategoryPicker: document.getElementById("task-category-picker"),
  taskCategorySummary: document.getElementById("task-category-summary"),
  taskCategoryAllocationPanel: document.getElementById("task-category-allocation-panel"),
  taskCategoryAllocationCaption: document.getElementById("task-category-allocation-caption"),
  taskCategoryAllocationList: document.getElementById("task-category-allocation-list"),
  taskCategorySequencePanel: document.getElementById("task-category-sequence-panel"),
  taskCategorySequenceBody: document.getElementById("task-category-sequence-body"),
  taskCategorySequenceCaption: document.getElementById("task-category-sequence-caption"),
  taskCategorySequenceList: document.getElementById("task-category-sequence-list"),
  taskCategorySequenceAddBtn: document.getElementById("task-category-sequence-add"),
  taskCategorySequenceToggle: document.getElementById("task-category-sequence-toggle"),
  openCategoryManagerFormBtn: document.getElementById("open-category-manager-form"),
  categoryManagerModal: document.getElementById("category-manager-modal"),
  categoryManagerDialog: document.getElementById("category-manager-dialog"),
  categoryManagerList: document.getElementById("category-manager-list"),
  addCategoryBtn: document.getElementById("add-category-btn"),
  closeCategoryManagerBtn: document.getElementById("close-category-manager-btn"),
  taskStatus: document.getElementById("task-status"),
  taskSubcategoryPanel: document.getElementById("task-subcategory-panel"),
  taskSubcategoryCaption: document.getElementById("task-subcategory-caption"),
  taskSubcategoryGroups: document.getElementById("task-subcategory-groups"),
  durationPreview: document.getElementById("duration-preview"),
  resetForm: document.getElementById("reset-form"),
  bedtimeReviewPage: document.getElementById("bedtime-review-page"),
  taskCategoryPage: document.getElementById("task-category-page"),
  bedtimeReviewWeekDisplay: document.getElementById("bedtime-review-week-display"),
  bedtimeReviewPrevWeekBtn: document.getElementById("bedtime-review-prev-week-btn"),
  bedtimeReviewNextWeekBtn: document.getElementById("bedtime-review-next-week-btn"),
  bedtimeReviewSummary: document.getElementById("bedtime-review-summary"),
  bedtimeReviewGroups: document.getElementById("bedtime-review-groups"),
  bedtimeReviewBackBtn: document.getElementById("bedtime-review-back-btn"),
  taskCategoryModeDayBtn: document.getElementById("task-category-mode-day"),
  taskCategoryModeWeekBtn: document.getElementById("task-category-mode-week"),
  taskCategoryDate: document.getElementById("task-category-page-date"),
  taskCategoryPeriodControl: document.getElementById("task-category-period-control"),
  taskCategoryPrevWeekBtn: document.getElementById("task-category-prev-week-btn"),
  taskCategoryNextWeekBtn: document.getElementById("task-category-next-week-btn"),
  taskCategorySelectedWeek: document.getElementById("task-category-selected-week"),
  taskCategorySummaryPanel: document.getElementById("task-category-page-summary"),
  taskCategoryCards: document.getElementById("task-category-page-cards"),
  taskCategoryBackBtn: document.getElementById("task-category-page-back-btn"),
  archivePage: document.getElementById("archive-page"),
  archiveBackBtn: document.getElementById("archive-page-back-btn"),
  archiveSearchInput: document.getElementById("archive-search-input"),
  archiveFilterButtons: document.querySelectorAll("[data-archive-filter]"),
  archiveSummaryPanel: document.getElementById("archive-page-summary"),
  archiveFeaturedList: document.getElementById("archive-featured-list"),
  archiveList: document.getElementById("archive-page-list"),
  archiveIndexList: document.getElementById("archive-index-list"),
  trashPage: document.getElementById("trash-page"),
  trashSummaryPanel: document.getElementById("trash-page-summary"),
  trashList: document.getElementById("trash-page-list"),
  trashFootnote: document.getElementById("trash-page-footnote"),
  trashBackBtn: document.getElementById("trash-page-back-btn"),
  trashSelectionToggleBtn: document.getElementById("trash-selection-toggle-btn"),
  trashBatchBar: document.getElementById("trash-batch-bar"),
  trashBatchCount: document.getElementById("trash-batch-count"),
  trashBatchRestoreBtn: document.getElementById("trash-batch-restore-btn"),
  trashBatchDeleteBtn: document.getElementById("trash-batch-delete-btn"),
  selectedDate: document.getElementById("selected-date"),
  selectedWeek: document.getElementById("selected-week"),
  allocationPeriodControl: document.getElementById("allocation-period-control"),
  allocationPrevPeriodBtn: document.getElementById("allocation-prev-period-btn"),
  allocationNextPeriodBtn: document.getElementById("allocation-next-period-btn"),
  modeDayBtn: document.getElementById("mode-day"),
  modeWeekBtn: document.getElementById("mode-week"),
  modeMonthBtn: document.getElementById("mode-month"),
  modeQuarterBtn: document.getElementById("mode-quarter"),
  boardDate: document.getElementById("board-date"),
  boardCompleteDoing: document.getElementById("board-complete-doing"),
  boardCompletionStatus: document.getElementById("board-completion-status"),
  summaryUsed: document.getElementById("summary-used"),
  summaryFree: document.getElementById("summary-free"),
  weekWrapper: document.getElementById("week-wrapper"),
  weekBars: document.getElementById("week-bars"),
  weekBarsScroll: document.getElementById("week-bars-scroll"),
  weekBarsScrollRange: document.getElementById("week-bars-scroll-range"),
  timeline: document.getElementById("timeline"),
  timelineLegend: document.getElementById("timeline-legend"),
  pieWrapper: document.getElementById("pie-wrapper"),
  taskPie: document.getElementById("task-pie"),
  taskPieCenter: document.getElementById("task-pie-center"),
  pieLegend: document.getElementById("pie-legend"),
  pieTooltip: document.getElementById("pie-tooltip"),
  countTodo: document.getElementById("count-todo"),
  countDoing: document.getElementById("count-doing"),
  countDone: document.getElementById("count-done"),
  quickAddButtons: document.querySelectorAll(".column-add"),
  template: document.getElementById("task-card-template"),
  completionConfettiCanvas: document.getElementById("completion-confetti-canvas"),
  fixedTaskCompletionSound: document.getElementById("fixed-task-completion-sound"),
  randomTaskCompletionSound: document.getElementById("random-task-completion-sound")
};

const authRefs = {
  loginPage: document.getElementById("login-page"),
  mainApp: document.getElementById("main-app"),
  menuWrap: document.getElementById("global-menu"),
  menuToggleBtn: document.getElementById("menu-toggle-btn"),
  menuDropdown: document.getElementById("menu-dropdown"),
  menuBedtimeReviewBtn: document.getElementById("menu-bedtime-review-btn"),
  menuTaskCategoryBtn: document.getElementById("menu-task-category-btn"),
  menuArchiveBtn: document.getElementById("menu-archive-btn"),
  menuTrashBtn: document.getElementById("menu-trash-btn"),
  menuAuthBtn: document.getElementById("menu-auth-btn"),
  menuAccountValue: document.getElementById("menu-account-value"),
  loginCloseBtn: document.getElementById("login-close-btn"),
  loginLogo: document.getElementById("login-logo"),
  loginLogoFallback: document.getElementById("login-logo-fallback"),
  loginTitle: document.getElementById("login-title"),
  loginDescription: document.getElementById("login-description"),
  loginFootnote: document.getElementById("login-footnote"),
  modeCodeBtn: document.getElementById("login-mode-code"),
  modePasswordBtn: document.getElementById("login-mode-password"),
  modeSetupBtn: document.getElementById("login-mode-setup"),
  quoteText: document.getElementById("daily-quote-text"),
  quoteSource: document.getElementById("daily-quote-source"),
  loginForm: document.getElementById("login-form"),
  emailInput: document.getElementById("login-email"),
  codeField: document.getElementById("login-code-field"),
  codeInput: document.getElementById("login-code"),
  passwordField: document.getElementById("login-password-field"),
  passwordInput: document.getElementById("login-password"),
  newPasswordField: document.getElementById("login-new-password-field"),
  newPasswordInput: document.getElementById("login-new-password"),
  confirmPasswordField: document.getElementById("login-confirm-password-field"),
  confirmPasswordInput: document.getElementById("login-confirm-password"),
  message: document.getElementById("login-message"),
  sendBtn: document.getElementById("login-send-btn"),
  authActions: document.getElementById("login-auth-actions"),
  submitBtn: document.getElementById("login-submit-btn"),
  resendBtn: document.getElementById("login-resend-btn")
};

const authState = {
  app: null,
  auth: null,
  user: null,
  mode: AUTH_MODE.CODE,
  verificationContext: null,
  isLoading: false,
  codeSent: false,
  countdown: 0,
  countdownTimerId: null
};
const cloudSyncState = {
  db: null,
  activeUid: "",
  syncTimerId: null,
  syncInFlight: false,
  ready: false,
  generation: 0
};
const completionFxState = {
  particles: [],
  animationId: 0
};

init();

function init() {
  if (window.parent !== window && new URLSearchParams(location.search).get("view") === "forest") {
    for (const link of document.querySelectorAll("[data-return-to-forest]")) {
      link.addEventListener("click", event => {
        event.preventDefault();
        closeGlobalMenu();
        window.parent.postMessage("yibi-board:return", location.origin);
      });
    }
  }
  state.categoryDefinitions = loadCategoryDefinitions();
  state.taskCategorySubcategoryConfig = loadTaskCategorySubcategoryConfig();
  state.tasks = loadTasks();
  cleanupExpiredTrashTasks({ skipCloudSync: true });
  ensureCategoryDefinitionsForTasks(state.tasks);
  setVoiceEffectsEnabled(loadVoiceEffectsPreference(), { skipPersist: true });
  refs.selectedDate.value = state.selectedDate;
  refs.boardDate.value = state.boardDate;
  if (refs.taskCategoryDate) {
    refs.taskCategoryDate.value = state.taskCategoryDate;
  }

  refs.form.addEventListener("submit", onSubmitTask);
  refs.resetForm.addEventListener("click", resetForm);
  refs.taskDetail.addEventListener("input", updateDetailCount);
  refs.taskPriority.addEventListener("change", handlePriorityChange);
  refs.taskImportanceScore.addEventListener("input", () => renderImportanceScore());
  refs.taskEaseScore.addEventListener("input", renderTaskEaseZone);
  for (const button of refs.taskImportanceButtons) {
    button.addEventListener("click", () => {
      refs.taskImportanceScore.value = IMPORTANCE_LEVEL_MIN_SCORES[button.dataset.importanceLevel];
      refs.taskImportanceScore.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }
  bindOptionalTagSwitch();
  bindCategoryManagerEvents();

  initTaskSessionForm();
  renderCategoryChecklist();
  if (refs.taskCategoryPicker) {
    refs.taskCategoryPicker.addEventListener("toggle", () => {
      renderCategorySummary();
    });
  }
  if (refs.taskCategorySequenceToggle) {
    refs.taskCategorySequenceToggle.addEventListener("change", (event) => {
      const selected = getSelectedCategoriesFromForm();
      const draft = getCategoryAllocationDraftForForm(selected, getTaskDurationMinutesFromForm());
      setTaskCategorySequenceEnabled(Boolean(event.target.checked), {
        selectedKeys: selected,
        categoryDraft: draft
      });
    });
  }
  refs.selectedDate.addEventListener("input", () => {
    state.selectedDate = refs.selectedDate.value;
    renderAllocationOverview();
  });
  if (refs.allocationPrevPeriodBtn) {
    refs.allocationPrevPeriodBtn.addEventListener("click", () => {
      shiftAllocationPeriod(-1);
    });
  }
  if (refs.allocationNextPeriodBtn) {
    refs.allocationNextPeriodBtn.addEventListener("click", () => {
      shiftAllocationPeriod(1);
    });
  }
  refs.boardDate.addEventListener("input", () => {
    state.boardDate = refs.boardDate.value;
    refs.boardCompletionStatus.textContent = "";
    renderBoard();
  });
  refs.boardCompleteDoing.addEventListener("click", completeDoingTasks);
  if (refs.taskCategoryDate) {
    refs.taskCategoryDate.addEventListener("input", () => {
      const nextDate = normalizeDateInputValue(refs.taskCategoryDate.value);
      state.taskCategoryDate = nextDate;
      state.selectedDate = nextDate;
      if (refs.selectedDate) {
        refs.selectedDate.value = nextDate;
      }
      renderAllocationOverview();
      renderTaskCategoryPage();
    });
  }
  if (refs.taskCategoryModeDayBtn) {
    refs.taskCategoryModeDayBtn.addEventListener("click", () => {
      setTaskCategoryMode("day");
    });
  }
  if (refs.taskCategoryModeWeekBtn) {
    refs.taskCategoryModeWeekBtn.addEventListener("click", () => {
      setTaskCategoryMode("week");
    });
  }
  if (refs.taskCategoryPrevWeekBtn) {
    refs.taskCategoryPrevWeekBtn.addEventListener("click", () => {
      shiftTaskCategoryWeek(-1);
    });
  }
  if (refs.taskCategoryNextWeekBtn) {
    refs.taskCategoryNextWeekBtn.addEventListener("click", () => {
      shiftTaskCategoryWeek(1);
    });
  }
  if (refs.bedtimeReviewPrevWeekBtn) {
    refs.bedtimeReviewPrevWeekBtn.addEventListener("click", () => {
      shiftBedtimeReviewWeek(-1);
    });
  }
  if (refs.bedtimeReviewNextWeekBtn) {
    refs.bedtimeReviewNextWeekBtn.addEventListener("click", () => {
      shiftBedtimeReviewWeek(1);
    });
  }
  if (refs.bedtimeReviewBackBtn) {
    refs.bedtimeReviewBackBtn.addEventListener("click", () => {
      setActivePage("dashboard");
    });
  }
  if (refs.taskCategoryBackBtn) {
    refs.taskCategoryBackBtn.addEventListener("click", () => {
      setActivePage("dashboard");
    });
  }
  if (refs.archiveBackBtn) {
    refs.archiveBackBtn.addEventListener("click", () => {
      setActivePage("dashboard");
    });
  }
  if (refs.archiveSearchInput) {
    refs.archiveSearchInput.addEventListener("input", () => {
      state.archiveSearch = refs.archiveSearchInput.value || "";
      renderArchivePage();
    });
  }
  refs.archiveFilterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.archiveFilter = button.dataset.archiveFilter || "all";
      renderArchivePage();
    });
  });
  if (refs.trashBackBtn) {
    refs.trashBackBtn.addEventListener("click", () => {
      setActivePage("dashboard");
    });
  }
  if (refs.trashSelectionToggleBtn) {
    refs.trashSelectionToggleBtn.addEventListener("click", () => {
      toggleTrashSelectionMode();
    });
  }
  if (refs.trashBatchRestoreBtn) {
    refs.trashBatchRestoreBtn.addEventListener("click", () => {
      restoreSelectedTrashTasks();
    });
  }
  if (refs.trashBatchDeleteBtn) {
    refs.trashBatchDeleteBtn.addEventListener("click", () => {
      permanentlyDeleteSelectedTrashTasks();
    });
  }

  refs.quickAddButtons.forEach((button) => {
    button.addEventListener("click", () => {
      quickCreateTask(button.dataset.quickStatus || "todo");
    });
  });

  if (refs.modeDayBtn) {
    refs.modeDayBtn.addEventListener("click", () => setAllocationMode("day"));
  }
  if (refs.modeWeekBtn) {
    refs.modeWeekBtn.addEventListener("click", () => setAllocationMode("week"));
  }
  if (refs.modeMonthBtn) {
    refs.modeMonthBtn.addEventListener("click", () => setAllocationMode("month"));
  }
  if (refs.modeQuarterBtn) {
    refs.modeQuarterBtn.addEventListener("click", () => setAllocationMode("quarter"));
  }
  bindWeekBarsScrollEvents();

  bindPieInteractions();
  initializeTaskCompletionEffects();
  setSelectedCategoriesToForm([]);
  handlePriorityChange();
  bindTaskFormDraftPersistence();
  restoreTaskFormDraft();
  applyAllocationMode();
  updateDetailCount();
  updateDurationPreview();
  renderAll();
  updateActivePageView();
  initEmailCodeLogin();
}

function initializeTaskCompletionEffects() {
  if (refs.completionConfettiCanvas) {
    resizeTaskCompletionConfettiCanvas();
    window.addEventListener("resize", resizeTaskCompletionConfettiCanvas);
  }
  if (refs.fixedTaskCompletionSound) {
    refs.fixedTaskCompletionSound.src = TASK_COMPLETION_FIXED_SOUND_SRC;
    refs.fixedTaskCompletionSound.preload = "auto";
  }
  if (refs.randomTaskCompletionSound) {
    refs.randomTaskCompletionSound.preload = "auto";
  }
  setVoiceEffectsEnabled(state.voiceEffectsEnabled, { skipPersist: true });
}

function loadVoiceEffectsPreference() {
  return true;
}

function saveVoiceEffectsPreference(enabled) {
  try {
    boardStorage.setItem(VOICE_EFFECTS_STORAGE_KEY, enabled ? "1" : "0");
  } catch {
    // ignore preference write failures
  }
}

function setVoiceEffectsEnabled(enabled, options = {}) {
  const nextValue = Boolean(enabled);
  state.voiceEffectsEnabled = nextValue;

  const muted = !nextValue;
  if (refs.fixedTaskCompletionSound) {
    refs.fixedTaskCompletionSound.muted = muted;
    if (muted) {
      refs.fixedTaskCompletionSound.pause();
      refs.fixedTaskCompletionSound.currentTime = 0;
    }
  }
  if (refs.randomTaskCompletionSound) {
    refs.randomTaskCompletionSound.muted = muted;
    if (muted) {
      refs.randomTaskCompletionSound.pause();
      refs.randomTaskCompletionSound.currentTime = 0;
    }
  }

  if (!options.skipPersist) {
    saveVoiceEffectsPreference(nextValue);
  }
}

function triggerTaskCompletionCelebration() {
  triggerTaskCompletionConfetti();
  playTaskCompletionSounds();
}

function playTaskCompletionSounds() {
  if (!state.voiceEffectsEnabled) {
    return;
  }

  if (refs.fixedTaskCompletionSound) {
    refs.fixedTaskCompletionSound.volume = 0.15;
    refs.fixedTaskCompletionSound.currentTime = 0;
    const fixedPromise = refs.fixedTaskCompletionSound.play();
    if (fixedPromise && typeof fixedPromise.catch === "function") {
      fixedPromise.catch(() => {});
    }
  }

  if (refs.randomTaskCompletionSound && TASK_COMPLETION_RANDOM_SOUND_FILES.length) {
    const randomIndex = Math.floor(Math.random() * TASK_COMPLETION_RANDOM_SOUND_FILES.length);
    refs.randomTaskCompletionSound.src = TASK_COMPLETION_RANDOM_SOUND_FILES[randomIndex];
    refs.randomTaskCompletionSound.currentTime = 0;
    const randomPromise = refs.randomTaskCompletionSound.play();
    if (randomPromise && typeof randomPromise.catch === "function") {
      randomPromise.catch(() => {});
    }
  }
}

function resizeTaskCompletionConfettiCanvas() {
  if (!refs.completionConfettiCanvas) {
    return;
  }
  const dpr = window.devicePixelRatio || 1;
  const width = Math.floor(window.innerWidth * dpr);
  const height = Math.floor(window.innerHeight * dpr);
  refs.completionConfettiCanvas.width = width;
  refs.completionConfettiCanvas.height = height;
  refs.completionConfettiCanvas.style.width = `${window.innerWidth}px`;
  refs.completionConfettiCanvas.style.height = `${window.innerHeight}px`;
}

function triggerTaskCompletionConfetti() {
  if (!refs.completionConfettiCanvas) {
    return;
  }
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  resizeTaskCompletionConfettiCanvas();
  spawnTaskCompletionConfettiBurst(150, 0.5, 0.62, -135, -45, 6, 12);
  spawnTaskCompletionConfettiBurst(50, 0.02, 0.78, -72, -28, 5, 11);
  spawnTaskCompletionConfettiBurst(50, 0.98, 0.78, -152, -108, 5, 11);
  startTaskCompletionConfettiLoop();
}

function spawnTaskCompletionConfettiBurst(count, originXRatio, originYRatio, minAngleDeg, maxAngleDeg, minSpeed, maxSpeed) {
  if (!refs.completionConfettiCanvas || count <= 0) {
    return;
  }
  const width = refs.completionConfettiCanvas.width;
  const height = refs.completionConfettiCanvas.height;
  const startX = width * originXRatio;
  const startY = height * originYRatio;

  for (let i = 0; i < count; i += 1) {
    const angleDeg = minAngleDeg + Math.random() * (maxAngleDeg - minAngleDeg);
    const angle = (angleDeg * Math.PI) / 180;
    const speed = minSpeed + Math.random() * (maxSpeed - minSpeed);
    const life = 56 + Math.floor(Math.random() * 36);
    completionFxState.particles.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 6 + Math.random() * 6,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: -0.18 + Math.random() * 0.36,
      gravity: 0.22 + Math.random() * 0.08,
      drag: 0.987 + Math.random() * 0.008,
      life,
      maxLife: life,
      color: TASK_COMPLETION_CONFETTI_COLORS[Math.floor(Math.random() * TASK_COMPLETION_CONFETTI_COLORS.length)],
      shape: Math.random() > 0.22 ? "rect" : "circle"
    });
  }
}

function startTaskCompletionConfettiLoop() {
  if (completionFxState.animationId) {
    return;
  }
  completionFxState.animationId = window.requestAnimationFrame(stepTaskCompletionConfetti);
}

function stepTaskCompletionConfetti() {
  if (!refs.completionConfettiCanvas) {
    completionFxState.animationId = 0;
    completionFxState.particles = [];
    return;
  }

  const ctx = refs.completionConfettiCanvas.getContext("2d");
  if (!ctx) {
    completionFxState.animationId = 0;
    completionFxState.particles = [];
    return;
  }

  ctx.clearRect(0, 0, refs.completionConfettiCanvas.width, refs.completionConfettiCanvas.height);
  const width = refs.completionConfettiCanvas.width;
  const height = refs.completionConfettiCanvas.height;
  const nextParticles = [];

  completionFxState.particles.forEach((particle) => {
    particle.vx *= particle.drag;
    particle.vy = particle.vy * particle.drag + particle.gravity;
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.rotation += particle.rotationSpeed;
    particle.life -= 1;

    const alpha = Math.max(0, particle.life / particle.maxLife);
    const inBounds = particle.x > -80 && particle.x < width + 80 && particle.y < height + 100;
    if (particle.life > 0 && inBounds) {
      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = particle.color;
      if (particle.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, particle.size * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-particle.size * 0.5, -particle.size * 0.26, particle.size, particle.size * 0.52);
      }
      ctx.restore();
      nextParticles.push(particle);
    }
  });

  completionFxState.particles = nextParticles;
  if (completionFxState.particles.length) {
    completionFxState.animationId = window.requestAnimationFrame(stepTaskCompletionConfetti);
    return;
  }

  ctx.clearRect(0, 0, refs.completionConfettiCanvas.width, refs.completionConfettiCanvas.height);
  completionFxState.animationId = 0;
}

function initEmailCodeLogin() {
  if (!authRefs.loginPage || !authRefs.mainApp) {
    return;
  }

  renderDailyQuote();
  bindEmailCodeLoginEvents();
  bindGlobalMenuEvents();
  closeLoginOverlay();
  updateMenuAuthButton();
  updateLoginView();
  document.getElementById("board-retry-sync").addEventListener("click", () => void bootstrapCloudTaskSync());
  document.getElementById("board-export").addEventListener("click", exportBoardBackup);
  window.addEventListener("focus", () => {
    if (authState.user && !cloudSyncState.syncTimerId) void bootstrapCloudTaskSync();
  });
  void initializeCloudbaseAuth();
}

function bindEmailCodeLoginEvents() {
  if (authRefs.loginLogo && authRefs.loginLogoFallback) {
    authRefs.loginLogo.addEventListener("error", () => {
      authRefs.loginLogo.classList.add("is-hidden");
      authRefs.loginLogoFallback.classList.remove("is-hidden");
    });
  }

  if (authRefs.sendBtn) {
    authRefs.sendBtn.addEventListener("click", () => {
      void handleSendCode();
    });
  }

  if (authRefs.resendBtn) {
    authRefs.resendBtn.addEventListener("click", () => {
      if (authState.countdown <= 0) {
        void handleSendCode();
      }
    });
  }

  if (authRefs.loginForm) {
    authRefs.loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      void handleLoginSubmit();
    });
  }

  if (authRefs.modeCodeBtn) {
    authRefs.modeCodeBtn.addEventListener("click", () => {
      setAuthMode(AUTH_MODE.CODE);
    });
  }

  if (authRefs.modePasswordBtn) {
    authRefs.modePasswordBtn.addEventListener("click", () => {
      setAuthMode(AUTH_MODE.PASSWORD);
    });
  }

  if (authRefs.modeSetupBtn) {
    authRefs.modeSetupBtn.addEventListener("click", () => {
      setAuthMode(AUTH_MODE.SETUP);
    });
  }

  if (authRefs.newPasswordInput) {
    authRefs.newPasswordInput.addEventListener("input", () => {
      clearLoginFieldInvalidState([authRefs.newPasswordField, authRefs.confirmPasswordField]);
    });
  }

  if (authRefs.confirmPasswordInput) {
    authRefs.confirmPasswordInput.addEventListener("input", () => {
      clearLoginFieldInvalidState([authRefs.newPasswordField, authRefs.confirmPasswordField]);
    });
  }

  if (authRefs.loginCloseBtn) {
    authRefs.loginCloseBtn.addEventListener("click", () => {
      closeLoginOverlay();
    });
  }

  if (authRefs.loginPage) {
    authRefs.loginPage.addEventListener("click", (event) => {
      if (event.target === authRefs.loginPage) {
        closeLoginOverlay();
      }
    });
  }

  window.addEventListener("beforeunload", clearCountdownTimer);
}

function setAuthMode(mode, options = {}) {
  if (!Object.values(AUTH_MODE).includes(mode)) {
    return;
  }

  authState.mode = mode;
  resetAuthFlowState();

  if (!options.preserveMessage) {
    setLoginMessage("", "info");
  }

  updateLoginView();
}

function resetAuthFlowState() {
  authState.verificationContext = null;
  authState.codeSent = false;
  authState.countdown = 0;
  clearCountdownTimer();
  clearLoginFieldInvalidState([authRefs.newPasswordField, authRefs.confirmPasswordField]);

  if (authRefs.codeInput) {
    authRefs.codeInput.value = "";
  }
  if (authRefs.passwordInput) {
    authRefs.passwordInput.value = "";
  }
  if (authRefs.newPasswordInput) {
    authRefs.newPasswordInput.value = "";
  }
  if (authRefs.confirmPasswordInput) {
    authRefs.confirmPasswordInput.value = "";
  }
}

async function handleLoginSubmit() {
  if (authState.mode === AUTH_MODE.PASSWORD) {
    await handleLoginWithPassword();
    return;
  }

  if (authState.mode === AUTH_MODE.SETUP) {
    await handleSetPassword();
    return;
  }

  await handleLoginWithCode();
}

function bindGlobalMenuEvents() {
  const themeButton = document.getElementById("menu-theme-btn");
  const themeOptions = document.getElementById("menu-theme-options");
  const themeChoices = themeOptions.querySelectorAll("[data-board-theme-choice]");
  const updateThemeSelection = () => {
    const active = document.documentElement.dataset.boardTheme || "forest";
    for (const choice of themeChoices) {
      choice.setAttribute("aria-checked", String(choice.dataset.boardThemeChoice === active));
    }
  };
  updateThemeSelection();
  themeButton.addEventListener("click", () => {
    themeOptions.hidden = !themeOptions.hidden;
    themeButton.setAttribute("aria-expanded", String(!themeOptions.hidden));
  });
  for (const choice of themeChoices) {
    choice.addEventListener("click", () => {
      const theme = choice.dataset.boardThemeChoice;
      document.getElementById("board-forest-theme").disabled = theme === "classic";
      document.documentElement.dataset.boardTheme = theme;
      try {
        localStorage.setItem("life-forest-yibi-board:theme", theme);
      } catch {
        // The theme still applies when browser storage is unavailable.
      }
      updateThemeSelection();
    });
  }

  if (authRefs.menuToggleBtn) {
    authRefs.menuToggleBtn.setAttribute("aria-expanded", "false");
  }

  if (authRefs.menuToggleBtn) {
    authRefs.menuToggleBtn.addEventListener("click", () => {
      toggleGlobalMenu();
    });
  }

  if (authRefs.menuAuthBtn) {
    authRefs.menuAuthBtn.addEventListener("click", () => {
      void handleMenuAuthAction();
    });
  }
  if (authRefs.menuBedtimeReviewBtn) {
    authRefs.menuBedtimeReviewBtn.addEventListener("click", () => {
      handleOpenBedtimeReviewFromMenu();
    });
  }
  if (authRefs.menuTaskCategoryBtn) {
    authRefs.menuTaskCategoryBtn.addEventListener("click", () => {
      handleOpenTaskCategoryFromMenu();
    });
  }
  if (authRefs.menuArchiveBtn) {
    authRefs.menuArchiveBtn.addEventListener("click", () => {
      handleOpenArchiveFromMenu();
    });
  }
  if (authRefs.menuTrashBtn) {
    authRefs.menuTrashBtn.addEventListener("click", () => {
      handleOpenTrashFromMenu();
    });
  }

  document.addEventListener("click", (event) => {
    if (!authRefs.menuWrap) {
      return;
    }
    if (!authRefs.menuWrap.contains(event.target)) {
      closeGlobalMenu();
    }
  });
}

function handleOpenBedtimeReviewFromMenu() {
  closeGlobalMenu();
  const preferredDate = (refs.selectedDate && refs.selectedDate.value) || state.selectedDate || toDateInputValue(new Date());
  state.bedtimeReviewDate = preferredDate;
  setActivePage("bedtime-review");
}

function handleOpenTaskCategoryFromMenu() {
  closeGlobalMenu();
  const preferredDate = (refs.selectedDate && refs.selectedDate.value) || state.selectedDate || toDateInputValue(new Date());
  state.taskCategoryDate = normalizeDateInputValue(preferredDate);
  if (refs.taskCategoryDate) {
    refs.taskCategoryDate.value = state.taskCategoryDate;
  }
  setActivePage("task-category");
}

function handleOpenArchiveFromMenu() {
  closeGlobalMenu();
  setActivePage("archive");
}

function handleOpenTrashFromMenu() {
  closeGlobalMenu();
  setTrashSelectionMode(false);
  setActivePage("trash");
}

async function handleMenuAuthAction() {
  closeGlobalMenu();
  if (!authState.auth) {
    setLoginMessage("\u8ba4\u8bc1\u670d\u52a1\u6b63\u5728\u521d\u59cb\u5316\uff0c\u8bf7\u7a0d\u5019\u3002", "error");
    openLoginOverlay();
    return;
  }

  if (authState.user && !authState.user.isAnonymous) {
    try {
      await authState.auth.signOut();
      authState.user = null;
      authState.verificationContext = null;
      authState.codeSent = false;
      authState.countdown = 0;
      clearCountdownTimer();
      switchBoardAccount("");
      updateLoginView();
      updateMenuAuthButton();
      setLoginMessage("\u5df2\u9000\u51fa\u767b\u5f55\u3002", "success");
      openLoginOverlay();
    } catch (error) {
      setLoginMessage(getErrorMessage(error, "\u9000\u51fa\u767b\u5f55\u5931\u8d25\uff0c\u8bf7\u91cd\u8bd5\u3002"), "error");
    }
    return;
  }

  openLoginOverlay();
}

function toggleGlobalMenu(forceOpen) {
  if (!authRefs.menuDropdown) {
    return;
  }
  const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : authRefs.menuDropdown.classList.contains("is-hidden");
  authRefs.menuDropdown.classList.toggle("is-hidden", !shouldOpen);
  if (authRefs.menuToggleBtn) {
    authRefs.menuToggleBtn.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
  }
}

function closeGlobalMenu() {
  toggleGlobalMenu(false);
}

function updateMenuAuthButton() {
  if (!authRefs.menuAuthBtn || !authRefs.menuAccountValue) {
    return;
  }
  const loggedIn = Boolean(authState.user && !authState.user.isAnonymous);
  const email = loggedIn ? String(authState.user.email || "").trim() : "";
  const accountLabel = loggedIn
    ? (email || "\u5df2\u767b\u5f55")
    : "\u672a\u767b\u5f55";
  authRefs.menuAccountValue.textContent = accountLabel;
  authRefs.menuAuthBtn.textContent = loggedIn ? "\u9000\u51fa\u767b\u5f55" : "\u767b\u5f55";
  authRefs.menuAuthBtn.classList.toggle("is-danger", loggedIn);
  if (accountLabel === "\u672a\u767b\u5f55" || accountLabel === "\u5df2\u767b\u5f55") {
    openLoginOverlay();
  }
}

function renderDailyQuote() {
  if (!authRefs.quoteText || !authRefs.quoteSource || !DAILY_QUOTES.length) {
    return;
  }

  const now = new Date();
  const daySerial = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  const quoteIndex = ((daySerial % DAILY_QUOTES.length) + DAILY_QUOTES.length) % DAILY_QUOTES.length;
  const quote = DAILY_QUOTES[quoteIndex];
  authRefs.quoteText.textContent = quote.text;
  authRefs.quoteSource.textContent = "\u2014\u2014 " + quote.source;
}

async function initializeCloudbaseAuth() {
  if (!authRefs.message) {
    return;
  }

  if (window.location.protocol === "file:") {
    setLoginMessage("\u68C0\u6D4B\u5230\u5F53\u524D\u4E3A file:// \u6253\u5F00\u9875\u9762\uff0c\u4F1A\u88AB\u6D4F\u89C8\u5668 CORS \u62E6\u622A\u3002\u8BF7\u6539\u4E3A http://localhost \u6216\u5DF2\u914D\u7F6E\u7684 HTTPS \u57DF\u540D\u8BBF\u95EE\u3002", "error");
    updateLoginView();
    return;
  }

  if (!CLOUDBASE_ENV_ID || CLOUDBASE_ENV_ID === "YOUR_CLOUDBASE_ENV_ID") {
    setLoginMessage("\u8bf7\u5148\u5728 app.js \u4e2d\u914d\u7f6e CLOUDBASE_ENV_ID\u3002", "error");
    updateLoginView();
    return;
  }

  setAuthLoading(true);
  setLoginMessage("\u6b63\u5728\u521d\u59cb\u5316\u767b\u5f55\u670d\u52a1\uff0c\u8bf7\u7a0d\u5019...", "success");

  try {
    const sdkLoaded = await ensureCloudbaseSdkLoaded();
    if (!sdkLoaded) {
      setLoginMessage("CloudBase SDK \u52a0\u8f7d\u5931\u8d25\uff0c\u8bf7\u68c0\u67e5\u7f51\u7edc\u6216 CDN \u8bbf\u95ee\u3002", "error");
      return;
    }

    const cloudbaseLib = window.cloudbase || window.tcb;
    if (!cloudbaseLib || typeof cloudbaseLib.init !== "function") {
      setLoginMessage("CloudBase SDK \u52a0\u8f7d\u5f02\u5e38\uff0c\u8bf7\u5237\u65b0\u9875\u9762\u540e\u91cd\u8bd5\u3002", "error");
      return;
    }

    authState.app = cloudbaseLib.init({ env: CLOUDBASE_ENV_ID, endPointMode: "GATEWAY", persistence: "local" });
    authState.auth = authState.app.auth({ persistence: "local" });

    authState.auth.onLoginStateChanged((loginStateOrEvent) => {
      void handleCloudbaseAuthEvent(loginStateOrEvent);
    });

    const loginState = await authState.auth.getLoginState();
    if (!getAuthenticatedCloudUser(loginState)) {
      updateMenuAuthButton();
      return;
    }
    await handleAuthLoginStateChanged(loginState);
  } catch (error) {
    console.error("CloudBase init failed:", error);
    setLoginMessage(getErrorMessage(error, "CloudBase \u521d\u59cb\u5316\u5931\u8d25\uff0c\u8bf7\u68c0\u67e5\u73af\u5883\u914d\u7f6e\u3002"), "error");
    openLoginOverlay();
  } finally {
    setAuthLoading(false);
  }
}

function getAuthenticatedCloudUser(loginState) {
  const user = loginState && loginState.user;
  const email = String(user && (user.email || user.username) || "").trim();
  if (!user || !user.uid || !EMAIL_REGEX.test(email) || user.isAnonymous || loginState.isAnonymousAuth) {
    return null;
  }
  return { uid: user.uid, email, isAnonymous: false };
}

async function completeCloudbaseLogin(result) {
  if (result && result.error) {
    throw result.error;
  }
  const loginState = getAuthenticatedCloudUser(result) ? result : await authState.auth.getLoginState();
  if (!getAuthenticatedCloudUser(loginState)) {
    throw new Error("登录请求已返回，但未获取到有效的邮箱登录状态，请重试。");
  }
  if (!await handleAuthLoginStateChanged(loginState)) {
    throw new Error("登录状态更新失败，请刷新页面后重试。");
  }
}

async function handleCloudbaseAuthEvent(loginStateOrEvent) {
  const eventType = loginStateOrEvent && loginStateOrEvent.data && loginStateOrEvent.data.eventType;
  if (eventType === "sign_out" || eventType === "credentials_error") {
    return handleAuthLoginStateChanged(null);
  }
  if (eventType === "sign_in") {
    const currentState = { user: authState.auth.currentUser };
    return getAuthenticatedCloudUser(currentState)
      ? handleAuthLoginStateChanged(currentState)
      : false;
  }
  return handleAuthLoginStateChanged(loginStateOrEvent);
}

async function handleAuthLoginStateChanged(loginState) {
  try {
    const user = getAuthenticatedCloudUser(loginState);
    if (user) {
      const previousUid = authState.user && authState.user.uid;
      authState.user = user;
      authState.verificationContext = null;
      authState.codeSent = false;
      authState.countdown = 0;
      clearCountdownTimer();
      updateLoginView();
      updateMenuAuthButton();
      closeLoginOverlay();
      if (previousUid !== user.uid) {
        switchBoardAccount(user.uid);
        void bootstrapCloudTaskSync();
      }
      return true;
    }

    authState.user = null;
    authState.verificationContext = null;
    authState.codeSent = false;
    authState.countdown = 0;
    clearCountdownTimer();
    switchBoardAccount("");
    updateLoginView();
    updateMenuAuthButton();
    return false;
  } catch (error) {
    console.error("Handle login state change failed:", error);
    return false;
  }
}

function switchBoardAccount(uid) {
  const nextAccount = String(uid || "");
  if (nextAccount === boardAccount) return;
  window.clearTimeout(cloudSyncState.syncTimerId);
  Object.assign(cloudSyncState, {
    db: null, activeUid: nextAccount, syncTimerId: null, syncInFlight: false,
    ready: false, generation: cloudSyncState.generation + 1
  });
  boardAccount = nextAccount;
  state.categoryDefinitions = loadCategoryDefinitions();
  state.taskCategorySubcategoryConfig = loadTaskCategorySubcategoryConfig();
  state.tasks = loadTasks();
  setVoiceEffectsEnabled(loadVoiceEffectsPreference(), { skipPersist: true });
  renderCategoryChecklist();
  resetForm({ preserveDraft: true });
  restoreTaskFormDraft();
  setBoardSyncStatus(nextAccount ? "正在读取云端看板…" : "保存在此浏览器");
  renderAll();
}

function setBoardSyncStatus(message, retry = false) {
  document.getElementById("board-sync-status").textContent = message;
  document.getElementById("board-retry-sync").hidden = !retry;
}

function exportBoardBackup() {
  const backup = {
    format: "life-forest-yibi-board-v1",
    tasks: state.tasks,
    categoryDefinitions: state.categoryDefinitions,
    taskCategorySubcategoryConfig: state.taskCategorySubcategoryConfig,
    taskFormDraft: loadTaskFormDraft(),
    voiceEffects: loadVoiceEffectsPreference()
  };
  const url = URL.createObjectURL(new Blob([JSON.stringify(backup)], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `伊比看板-${toDateInputValue(new Date())}.json`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function boardCloudQuery(collection, uid, revision) {
  const identity = { _id: uid, _openid: uid };
  return collection.where(revision ? { ...identity, updatedAt: revision } : identity);
}

function storeCloudBoard(snapshot) {
  boardStorage.setItem(CATEGORY_DEFINITIONS_STORAGE_KEY, JSON.stringify(snapshot.categoryDefinitions || []));
  boardStorage.setItem(TASK_CATEGORY_SUBCATEGORY_CONFIG_STORAGE_KEY, JSON.stringify(snapshot.taskCategorySubcategoryConfig || {}));
  boardStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot.tasks));
  if (!boardStorage.getItem(BOARD_REVISION_KEY)) {
    if (snapshot.taskFormDraft && !boardStorage.getItem(TASK_FORM_DRAFT_STORAGE_KEY)) {
      boardStorage.setItem(TASK_FORM_DRAFT_STORAGE_KEY, JSON.stringify(snapshot.taskFormDraft));
    }
    if (typeof snapshot.voiceEffects === "boolean" && !boardStorage.getItem(VOICE_EFFECTS_STORAGE_KEY)) {
      boardStorage.setItem(VOICE_EFFECTS_STORAGE_KEY, snapshot.voiceEffects ? "1" : "0");
    }
  }
  boardStorage.setItem(BOARD_REVISION_KEY, String(snapshot.updatedAt));
  state.categoryDefinitions = loadCategoryDefinitions();
  state.taskCategorySubcategoryConfig = loadTaskCategorySubcategoryConfig();
  state.tasks = loadTasks();
  setVoiceEffectsEnabled(loadVoiceEffectsPreference(), { skipPersist: true });
  renderCategoryChecklist();
  restoreTaskFormDraft();
  renderAll();
}

async function bootstrapCloudTaskSync() {
  const uid = cloudSyncState.activeUid;
  if (!uid || !authState.app || cloudSyncState.syncInFlight) return;
  const generation = cloudSyncState.generation;
  const current = () => cloudSyncState.generation === generation;
  cloudSyncState.syncInFlight = true;
  cloudSyncState.ready = false;
  try {
    cloudSyncState.db ??= authState.app.database();
    const collection = cloudSyncState.db.collection(CLOUDBASE_TASKS_COLLECTION);
    const result = await boardCloudQuery(collection, uid).limit(1).get();
    if (!current()) return;
    if (!Array.isArray(result?.data)) throw new Error("Invalid cloud board response");
    const snapshot = result.data[0];
    if (snapshot && (!Array.isArray(snapshot.tasks) || !Number(snapshot.updatedAt))) {
      throw new Error("Invalid cloud board snapshot");
    }
    let revision = Number(boardStorage.getItem(BOARD_REVISION_KEY)) || 0;
    const remoteRevision = Number(snapshot?.updatedAt) || 0;
    const lastWrite = boardStorage.getItem(BOARD_LAST_WRITE_KEY);
    if (lastWrite && snapshot?.mutationId === lastWrite) {
      revision = remoteRevision;
      boardStorage.setItem(BOARD_REVISION_KEY, String(revision));
      if (boardStorage.getItem(BOARD_PENDING_KEY) === lastWrite) {
        boardStorage.removeItem(BOARD_PENDING_KEY);
      }
      boardStorage.removeItem(BOARD_LAST_WRITE_KEY);
    }
    const pending = boardStorage.getItem(BOARD_PENDING_KEY);
    if (pending && revision !== remoteRevision) {
      setBoardSyncStatus("云端已有更新，本机改动已保留。可先导出备份。", true);
      return;
    }
    cloudSyncState.ready = true;
    if (!pending && snapshot && revision !== remoteRevision) storeCloudBoard(snapshot);
    setBoardSyncStatus(boardStorage.getItem(BOARD_PENDING_KEY) ? "有待同步的本机改动" : "云端已同步");
  } catch (error) {
    if (!current()) return;
    cloudSyncState.ready = false;
    setBoardSyncStatus("读取云端失败，当前显示本机数据", true);
    console.warn("Yibi board cloud read failed:", error, buildCloudSyncFailureHint(error));
  } finally {
    if (current()) cloudSyncState.syncInFlight = false;
  }
  if (current() && cloudSyncState.ready && boardStorage.getItem(BOARD_PENDING_KEY)) {
    await syncTasksToCloud();
  }
}

function scheduleCloudTaskSync() {
  if (!cloudSyncState.activeUid) return;
  boardStorage.setItem(BOARD_PENDING_KEY, crypto.randomUUID());
  if (!cloudSyncState.ready) return;
  window.clearTimeout(cloudSyncState.syncTimerId);
  setBoardSyncStatus("有待同步的本机改动");
  cloudSyncState.syncTimerId = window.setTimeout(() => {
    cloudSyncState.syncTimerId = null;
    void syncTasksToCloud();
  }, CLOUDBASE_SYNC_DEBOUNCE_MS);
}

async function syncTasksToCloud() {
  const { activeUid: uid, db, generation } = cloudSyncState;
  if (!uid || !db || !cloudSyncState.ready || cloudSyncState.syncInFlight) return;
  const pending = boardStorage.getItem(BOARD_PENDING_KEY);
  if (!pending) return;
  const current = () => cloudSyncState.generation === generation;
  const revision = Number(boardStorage.getItem(BOARD_REVISION_KEY)) || 0;
  const collection = db.collection(CLOUDBASE_TASKS_COLLECTION);
  const updatedAt = Math.max(Date.now(), revision + 1);
  const payload = {
    uid,
    tasks: state.tasks,
    categoryDefinitions: state.categoryDefinitions,
    taskCategorySubcategoryConfig: getNormalizedTaskCategorySubcategoryConfigSnapshot(state.taskCategorySubcategoryConfig),
    mutationId: pending,
    updatedAt
  };
  cloudSyncState.syncInFlight = true;
  let saved = false;
  try {
    boardStorage.setItem(BOARD_LAST_WRITE_KEY, pending);
    if (revision) {
      const result = await boardCloudQuery(collection, uid, revision).update(payload);
      if (!getUpdatedCountFromUpdateResult(result)) {
        if (current()) {
          cloudSyncState.ready = false;
          setBoardSyncStatus("云端已有更新，本机改动已保留。可先导出备份。", true);
        }
        return;
      }
    } else {
      await collection.add({ _id: uid, ...payload });
    }
    if (!current()) return;
    boardStorage.setItem(BOARD_REVISION_KEY, String(updatedAt));
    boardStorage.removeItem(BOARD_LAST_WRITE_KEY);
    if (boardStorage.getItem(BOARD_PENDING_KEY) === pending) {
      boardStorage.removeItem(BOARD_PENDING_KEY);
      setBoardSyncStatus("云端已同步");
    }
    saved = true;
  } catch (error) {
    if (!current()) return;
    cloudSyncState.ready = false;
    setBoardSyncStatus("同步失败，本机改动已保留", true);
    console.warn("Yibi board cloud write failed:", error, buildCloudSyncFailureHint(error));
  } finally {
    if (current()) cloudSyncState.syncInFlight = false;
  }
  if (current() && saved && !cloudSyncState.syncTimerId && boardStorage.getItem(BOARD_PENDING_KEY)) {
    await syncTasksToCloud();
  }
}

function buildCloudSyncFailureHint(error) {
  const message = getErrorMessage(error, "");
  const lowerMessage = String(message || "").toLowerCase();
  const maybeCorsError = lowerMessage.includes("network request error")
    || lowerMessage.includes("cors")
    || lowerMessage.includes("access-control-allow-origin");

  if (!maybeCorsError) {
    return "";
  }

  return `CloudBase 可能发生跨域拦截，请在云开发控制台将当前域名加入 Web 安全域名：${window.location.origin}`;
}

function getUpdatedCountFromUpdateResult(result) {
  if (!result || typeof result !== "object") {
    return 0;
  }

  if (Number.isFinite(result.updated)) {
    return Number(result.updated);
  }
  if (result.stats && Number.isFinite(result.stats.updated)) {
    return Number(result.stats.updated);
  }
  return 0;
}

async function ensureCloudbaseSdkLoaded() {
  const existing = window.cloudbase || window.tcb;
  if (existing && typeof existing.init === "function") {
    return true;
  }

  for (const url of CLOUDBASE_SDK_URLS) {
    const loaded = await loadScriptByUrl(url);
    if (!loaded) {
      continue;
    }
    const lib = window.cloudbase || window.tcb;
    if (lib && typeof lib.init === "function") {
      return true;
    }
  }

  return false;
}

function loadScriptByUrl(url) {
  return new Promise((resolve) => {
    const exists = document.querySelector(`script[src="${url}"]`);
    if (exists) {
      const lib = window.cloudbase || window.tcb;
      resolve(Boolean(lib && typeof lib.init === "function"));
      return;
    }

    const script = document.createElement("script");
    script.src = url;
    script.async = true;
    let settled = false;
    const finish = (loaded) => {
      if (settled) {
        return;
      }
      settled = true;
      window.clearTimeout(timeoutId);
      script.onload = null;
      script.onerror = null;
      if (!loaded) {
        script.remove();
      }
      resolve(loaded);
    };
    const timeoutId = window.setTimeout(() => finish(false), 10000);
    script.onload = () => finish(true);
    script.onerror = () => finish(false);
    document.head.appendChild(script);
  });
}

function openLoginOverlay() {
  if (!authRefs.loginPage) {
    return;
  }
  closeGlobalMenu();
  authRefs.loginPage.classList.remove("is-hidden");
  authRefs.loginPage.setAttribute("aria-hidden", "false");
}

function closeLoginOverlay() {
  if (!authRefs.loginPage) {
    return;
  }
  authRefs.loginPage.classList.add("is-hidden");
  authRefs.loginPage.setAttribute("aria-hidden", "true");
}

function showLoginPage() {
  openLoginOverlay();
}

function showMainApp() {
  closeLoginOverlay();
}

function setActivePage(page) {
  if (page === "bedtime-review" || page === "task-category" || page === "archive" || page === "trash") {
    state.activePage = page;
  } else {
    state.activePage = "dashboard";
  }
  if (state.activePage !== "trash") {
    setTrashSelectionMode(false);
  }
  updateActivePageView();
}

function updateActivePageView() {
  const showDashboard = state.activePage === "dashboard";
  const showBedtimeReview = state.activePage === "bedtime-review";
  const showTaskCategory = state.activePage === "task-category";
  const showArchive = state.activePage === "archive";
  const showTrash = state.activePage === "trash";
  if (authRefs.mainApp) {
    authRefs.mainApp.classList.toggle("is-hidden", !showDashboard);
    authRefs.mainApp.setAttribute("aria-hidden", showDashboard ? "false" : "true");
  }
  if (refs.bedtimeReviewPage) {
    refs.bedtimeReviewPage.classList.toggle("is-hidden", !showBedtimeReview);
    refs.bedtimeReviewPage.setAttribute("aria-hidden", showBedtimeReview ? "false" : "true");
  }
  if (refs.taskCategoryPage) {
    refs.taskCategoryPage.classList.toggle("is-hidden", !showTaskCategory);
    refs.taskCategoryPage.setAttribute("aria-hidden", showTaskCategory ? "false" : "true");
  }
  if (refs.archivePage) {
    refs.archivePage.classList.toggle("is-hidden", !showArchive);
    refs.archivePage.setAttribute("aria-hidden", showArchive ? "false" : "true");
  }
  if (refs.trashPage) {
    refs.trashPage.classList.toggle("is-hidden", !showTrash);
    refs.trashPage.setAttribute("aria-hidden", showTrash ? "false" : "true");
  }
  if (authRefs.menuBedtimeReviewBtn) {
    authRefs.menuBedtimeReviewBtn.classList.toggle("is-active", showBedtimeReview);
  }
  if (authRefs.menuTaskCategoryBtn) {
    authRefs.menuTaskCategoryBtn.classList.toggle("is-active", showTaskCategory);
  }
  if (authRefs.menuArchiveBtn) {
    authRefs.menuArchiveBtn.classList.toggle("is-active", showArchive);
  }
  if (authRefs.menuTrashBtn) {
    authRefs.menuTrashBtn.classList.toggle("is-active", showTrash);
  }
  if (showBedtimeReview) {
    renderBedtimeReview();
  }
  if (showTaskCategory) {
    renderTaskCategoryPage();
  }
  if (showArchive) {
    renderArchivePage();
  }
  if (showTrash) {
    renderTrashPage();
  }
}

function updateLoginView() {
  if (!authRefs.emailInput || !authRefs.codeField || !authRefs.sendBtn || !authRefs.authActions || !authRefs.resendBtn || !authRefs.submitBtn) {
    return;
  }

  const mode = authState.mode in AUTH_MODE_COPY ? authState.mode : AUTH_MODE.CODE;
  const copy = AUTH_MODE_COPY[mode];
  const authReady = Boolean(authState.auth);
  const usesVerificationCode = mode !== AUTH_MODE.PASSWORD;
  const shouldShowCode = usesVerificationCode && authState.codeSent;
  const shouldShowPassword = mode === AUTH_MODE.PASSWORD;
  const shouldShowNewPassword = mode === AUTH_MODE.SETUP;
  const shouldShowConfirmPassword = mode === AUTH_MODE.SETUP;
  const shouldShowSendButton = usesVerificationCode && !authState.codeSent;
  const shouldShowAuthActions = mode === AUTH_MODE.PASSWORD || authState.codeSent;
  const shouldShowResendButton = usesVerificationCode && authState.codeSent;

  if (authRefs.loginTitle) {
    authRefs.loginTitle.textContent = copy.title;
  }
  if (authRefs.loginDescription) {
    authRefs.loginDescription.textContent = copy.description;
  }
  if (authRefs.loginFootnote) {
    authRefs.loginFootnote.textContent = copy.footnote;
  }

  if (authRefs.modeCodeBtn) {
    authRefs.modeCodeBtn.classList.toggle("is-active", mode === AUTH_MODE.CODE);
    authRefs.modeCodeBtn.setAttribute("aria-selected", mode === AUTH_MODE.CODE ? "true" : "false");
  }
  if (authRefs.modePasswordBtn) {
    authRefs.modePasswordBtn.classList.toggle("is-active", mode === AUTH_MODE.PASSWORD);
    authRefs.modePasswordBtn.setAttribute("aria-selected", mode === AUTH_MODE.PASSWORD ? "true" : "false");
  }
  if (authRefs.modeSetupBtn) {
    authRefs.modeSetupBtn.classList.toggle("is-active", mode === AUTH_MODE.SETUP);
    authRefs.modeSetupBtn.setAttribute("aria-selected", mode === AUTH_MODE.SETUP ? "true" : "false");
  }

  authRefs.codeField.classList.toggle("is-hidden", !shouldShowCode);
  if (authRefs.passwordField) {
    authRefs.passwordField.classList.toggle("is-hidden", !shouldShowPassword);
  }
  if (authRefs.newPasswordField) {
    authRefs.newPasswordField.classList.toggle("is-hidden", !shouldShowNewPassword);
  }
  if (authRefs.confirmPasswordField) {
    authRefs.confirmPasswordField.classList.toggle("is-hidden", !shouldShowConfirmPassword);
  }
  authRefs.sendBtn.classList.toggle("is-hidden", !shouldShowSendButton);
  authRefs.authActions.classList.toggle("is-hidden", !shouldShowAuthActions);
  authRefs.resendBtn.classList.toggle("is-hidden", !shouldShowResendButton);

  const lockEmailInput = usesVerificationCode && authState.codeSent && authState.countdown > 0;
  authRefs.emailInput.disabled = lockEmailInput || authState.isLoading;
  authRefs.sendBtn.disabled = authState.isLoading || !authReady;
  authRefs.submitBtn.disabled = authState.isLoading || !authReady;
  authRefs.resendBtn.disabled = authState.isLoading || authState.countdown > 0 || !authReady;
  if (authRefs.passwordInput) {
    authRefs.passwordInput.disabled = authState.isLoading;
  }
  if (authRefs.newPasswordInput) {
    authRefs.newPasswordInput.disabled = authState.isLoading;
  }
  if (authRefs.confirmPasswordInput) {
    authRefs.confirmPasswordInput.disabled = authState.isLoading;
  }

  authRefs.submitBtn.textContent = copy.submitText;
  if (shouldShowSendButton) {
    authRefs.sendBtn.textContent = authReady ? copy.sendText : "\u521d\u59cb\u5316\u4e2d...";
  }

  if (shouldShowResendButton) {
    authRefs.resendBtn.textContent = authState.countdown > 0
      ? `${authState.countdown}\u79d2\u540e\u53ef\u91cd\u65b0\u53d1\u9001`
      : copy.resendText;
  }
}

function setLoginMessage(message, type) {
  if (!authRefs.message) {
    return;
  }

  authRefs.message.classList.remove("is-hidden", "is-error", "is-success");
  if (!message) {
    authRefs.message.textContent = "";
    authRefs.message.classList.add("is-hidden");
    return;
  }

  authRefs.message.textContent = message;
  if (type === "error") {
    authRefs.message.classList.add("is-error");
  }
  if (type === "success") {
    authRefs.message.classList.add("is-success");
  }
}

function setAuthLoading(isLoading) {
  authState.isLoading = Boolean(isLoading);
  updateLoginView();
}

async function handleSendCode() {
  if (!authState.auth) {
    setLoginMessage("\u8ba4\u8bc1\u670d\u52a1\u672a\u5c31\u7eea\uff0c\u8bf7\u7a0d\u5019\u518d\u8bd5\u3002", "error");
    return;
  }

  if (!authRefs.emailInput) {
    return;
  }

  const email = authRefs.emailInput.value.trim();
  if (!email) {
    setLoginMessage("\u8bf7\u8f93\u5165\u90ae\u7bb1\u5730\u5740\u3002", "error");
    return;
  }

  if (!EMAIL_REGEX.test(email)) {
    setLoginMessage("\u8bf7\u8f93\u5165\u6709\u6548\u7684\u90ae\u7bb1\u5730\u5740\u3002", "error");
    return;
  }

  setAuthLoading(true);
  setLoginMessage("", "info");

  try {
    const verificationInfo = await authState.auth.getVerification({ email });
    if (!verificationInfo) {
      setLoginMessage("\u9a8c\u8bc1\u7801\u53d1\u9001\u5931\u8d25\uff0c\u8bf7\u7a0d\u540e\u91cd\u8bd5\u3002", "error");
      return;
    }

    authState.verificationContext = verificationInfo;
    authState.codeSent = true;
    if (authRefs.codeInput) {
      authRefs.codeInput.value = "";
    }
    startCountdown(CODE_RESEND_SECONDS);
    setLoginMessage(
      authState.mode === AUTH_MODE.SETUP
        ? "\u9a8c\u8bc1\u90ae\u4ef6\u5df2\u53d1\u9001\uff0c\u8bf7\u586b\u5199\u9a8c\u8bc1\u7801\u540e\u8bbe\u7f6e\u65b0\u5bc6\u7801\u3002"
        : "\u9a8c\u8bc1\u7801\u5df2\u53d1\u9001\uff0c\u8bf7\u67e5\u6536\u90ae\u4ef6\u3002",
      "success"
    );
  } catch (error) {
    setLoginMessage(getErrorMessage(error, "\u9a8c\u8bc1\u7801\u53d1\u9001\u5931\u8d25\uff0c\u8bf7\u68c0\u67e5\u90ae\u7bb1\u914d\u7f6e\u3002"), "error");
  } finally {
    setAuthLoading(false);
  }
}

async function handleLoginWithCode() {
  if (!authState.auth) {
    setLoginMessage("\u8ba4\u8bc1\u670d\u52a1\u672a\u5c31\u7eea\uff0c\u8bf7\u7a0d\u5019\u518d\u8bd5\u3002", "error");
    return;
  }

  if (!authRefs.emailInput || !authRefs.codeInput) {
    return;
  }

  const email = authRefs.emailInput.value.trim();
  const code = authRefs.codeInput.value.trim();

  if (!email || !EMAIL_REGEX.test(email)) {
    setLoginMessage("\u8bf7\u8f93\u5165\u6709\u6548\u7684\u90ae\u7bb1\u5730\u5740\u3002", "error");
    return;
  }

  if (!code) {
    setLoginMessage("\u8bf7\u8f93\u5165\u9a8c\u8bc1\u7801\u3002", "error");
    return;
  }

  if (!authState.verificationContext) {
    setLoginMessage("\u9a8c\u8bc1\u7801\u4e0a\u4e0b\u6587\u5931\u6548\uff0c\u8bf7\u91cd\u65b0\u53d1\u9001\u9a8c\u8bc1\u7801\u3002", "error");
    return;
  }

  setAuthLoading(true);
  setLoginMessage("", "info");

  try {
    const result = await authState.auth.signInWithEmail({
      email,
      verificationCode: code,
      verificationInfo: authState.verificationContext
    });
    await completeCloudbaseLogin(result);
    authState.verificationContext = null;
    setLoginMessage("\u767b\u5f55\u6210\u529f\uff0c\u6b63\u5728\u8fdb\u5165\u7cfb\u7edf...", "success");
  } catch (error) {
    setLoginMessage(getErrorMessage(error, "\u767b\u5f55\u5931\u8d25\uff0c\u8bf7\u786e\u8ba4\u9a8c\u8bc1\u7801\u662f\u5426\u6b63\u786e\u3002"), "error");
  } finally {
    setAuthLoading(false);
  }
}

async function handleLoginWithPassword() {
  if (!authState.auth) {
    setLoginMessage("\u8ba4\u8bc1\u670d\u52a1\u672a\u5c31\u7eea\uff0c\u8bf7\u7a0d\u5019\u518d\u8bd5\u3002", "error");
    return;
  }

  if (!authRefs.emailInput || !authRefs.passwordInput) {
    return;
  }

  const email = authRefs.emailInput.value.trim();
  const password = authRefs.passwordInput.value;

  if (!email || !EMAIL_REGEX.test(email)) {
    setLoginMessage("\u8bf7\u8f93\u5165\u6709\u6548\u7684\u90ae\u7bb1\u5730\u5740\u3002", "error");
    return;
  }

  if (!password) {
    setLoginMessage("\u8bf7\u8f93\u5165\u5bc6\u7801\u3002", "error");
    return;
  }

  setAuthLoading(true);
  setLoginMessage("", "info");

  try {
    const result = await signInWithPasswordCompatible(email, password);
    await completeCloudbaseLogin(result);
    setLoginMessage("\u767b\u5f55\u6210\u529f\uff0c\u6b63\u5728\u8fdb\u5165\u7cfb\u7edf...", "success");
  } catch (error) {
    if (isPasswordLoginDisabledError(error)) {
      setLoginMessage("\u5f53\u524d CloudBase \u63a7\u5236\u53f0\u8fd8\u672a\u5f00\u542f\u201c\u90ae\u7bb1\u5bc6\u7801\u767b\u5f55\u201d\uff0c\u8bf7\u5148\u5728\u767b\u5f55\u6388\u6743\u4e2d\u5f00\u542f\u3002", "error");
    } else {
      setLoginMessage(getErrorMessage(error, "\u90ae\u7bb1\u5bc6\u7801\u767b\u5f55\u5931\u8d25\uff0c\u8bf7\u68c0\u67e5\u8d26\u53f7\u548c\u5bc6\u7801\u3002"), "error");
    }
  } finally {
    setAuthLoading(false);
  }
}

async function handleSetPassword() {
  if (!authState.auth) {
    setLoginMessage("\u8ba4\u8bc1\u670d\u52a1\u672a\u5c31\u7eea\uff0c\u8bf7\u7a0d\u5019\u518d\u8bd5\u3002", "error");
    return;
  }

  if (!authRefs.emailInput || !authRefs.codeInput || !authRefs.newPasswordInput || !authRefs.confirmPasswordInput) {
    return;
  }

  const email = authRefs.emailInput.value.trim();
  const code = authRefs.codeInput.value.trim();
  const newPassword = authRefs.newPasswordInput.value;
  const confirmPassword = authRefs.confirmPasswordInput.value;

  if (!email || !EMAIL_REGEX.test(email)) {
    setLoginMessage("\u8bf7\u8f93\u5165\u6709\u6548\u7684\u90ae\u7bb1\u5730\u5740\u3002", "error");
    return;
  }

  if (!code) {
    setLoginMessage("\u8bf7\u8f93\u5165\u9a8c\u8bc1\u7801\u3002", "error");
    return;
  }

  if (!newPassword || newPassword.length < PASSWORD_MIN_LENGTH) {
    setLoginMessage(`\u8bf7\u8f93\u5165\u81f3\u5c11 ${PASSWORD_MIN_LENGTH} \u4f4d\u7684\u65b0\u5bc6\u7801\u3002`, "error");
    return;
  }

  if (!confirmPassword) {
    setLoginFieldInvalidState([authRefs.confirmPasswordField]);
    setLoginMessage("\u8bf7\u518d\u6b21\u8f93\u5165\u65b0\u5bc6\u7801\u3002", "error");
    return;
  }

  if (newPassword !== confirmPassword) {
    setLoginFieldInvalidState([authRefs.newPasswordField, authRefs.confirmPasswordField]);
    setLoginMessage("\u4e24\u6b21\u8f93\u5165\u7684\u5bc6\u7801\u4e0d\u4e00\u81f4\uff0c\u8bf7\u91cd\u65b0\u786e\u8ba4\u3002", "error");
    return;
  }

  clearLoginFieldInvalidState([authRefs.newPasswordField, authRefs.confirmPasswordField]);

  const verificationId = getVerificationId(authState.verificationContext);
  if (!verificationId) {
    setLoginMessage("\u9a8c\u8bc1\u4e0a\u4e0b\u6587\u5df2\u5931\u6548\uff0c\u8bf7\u91cd\u65b0\u53d1\u9001\u9a8c\u8bc1\u90ae\u4ef6\u3002", "error");
    return;
  }

  if (typeof authState.auth.verify !== "function" || typeof authState.auth.resetPassword !== "function") {
    setLoginMessage("\u5f53\u524d CloudBase SDK \u4e0d\u652f\u6301\u8bbe\u7f6e\u5bc6\u7801\uff0c\u8bf7\u68c0\u67e5 SDK \u7248\u672c\u3002", "error");
    return;
  }

  setAuthLoading(true);
  setLoginMessage("", "info");

  try {
    const verifyResult = await authState.auth.verify({
      verification_id: verificationId,
      verification_code: code
    });
    const verificationToken = getVerificationToken(verifyResult);
    if (!verificationToken) {
      throw new Error("\u9a8c\u8bc1\u6210\u529f\u4f46\u672a\u83b7\u53d6\u5230\u5bc6\u7801\u91cd\u7f6e\u4ee4\u724c\u3002");
    }

    await authState.auth.resetPassword({
      email,
      new_password: newPassword,
      verification_token: verificationToken
    });

    authState.verificationContext = null;
    authState.codeSent = false;
    authState.countdown = 0;
    clearCountdownTimer();

    try {
      const result = await signInWithPasswordCompatible(email, newPassword);
      await completeCloudbaseLogin(result);
      setLoginMessage("\u5bc6\u7801\u8bbe\u7f6e\u6210\u529f\uff0c\u6b63\u5728\u8fdb\u5165\u7cfb\u7edf...", "success");
    } catch (loginError) {
      if (authRefs.passwordInput) {
        authRefs.passwordInput.value = newPassword;
      }
      authState.mode = AUTH_MODE.PASSWORD;
      updateLoginView();
      if (isPasswordLoginDisabledError(loginError)) {
        setLoginMessage("\u5bc6\u7801\u5df2\u8bbe\u7f6e\u6210\u529f\uff0c\u4f46 CloudBase \u63a7\u5236\u53f0\u8fd8\u672a\u5f00\u542f\u90ae\u7bb1\u5bc6\u7801\u767b\u5f55\u3002", "success");
      } else {
        console.warn("Auto login after password setup failed:", loginError);
        setLoginMessage("\u5bc6\u7801\u5df2\u8bbe\u7f6e\u6210\u529f\uff0c\u8bf7\u5207\u6362\u5230\u201c\u90ae\u7bb1\u5bc6\u7801\u201d\u5b8c\u6210\u767b\u5f55\u3002", "success");
      }
    }
  } catch (error) {
    setLoginMessage(getErrorMessage(error, "\u8bbe\u7f6e\u5bc6\u7801\u5931\u8d25\uff0c\u8bf7\u786e\u8ba4\u9a8c\u8bc1\u7801\u548c\u90ae\u7bb1\u72b6\u6001\u3002"), "error");
  } finally {
    setAuthLoading(false);
  }
}

async function signInWithPasswordCompatible(email, password) {
  if (!authState.auth) {
    throw new Error("\u8ba4\u8bc1\u670d\u52a1\u672a\u521d\u59cb\u5316\u3002");
  }

  if (typeof authState.auth.signIn === "function") {
    const result = await authState.auth.signIn({ username: email, password });
    if (result && result.error) {
      throw result.error;
    }
    return result;
  }

  if (typeof authState.auth.signInWithPassword === "function") {
    const result = await authState.auth.signInWithPassword({ email, password });
    if (result && result.error) {
      throw result.error;
    }
    return result;
  }

  if (typeof authState.auth.signInWithEmailAndPassword === "function") {
    return authState.auth.signInWithEmailAndPassword(email, password);
  }

  throw new Error("\u5f53\u524d CloudBase SDK \u4e0d\u652f\u6301\u90ae\u7bb1\u5bc6\u7801\u767b\u5f55\uff0c\u8bf7\u68c0\u67e5 SDK \u7248\u672c\u3002");
}

function startCountdown(seconds) {
  clearCountdownTimer();
  authState.countdown = Math.max(0, Math.floor(seconds));
  updateLoginView();

  if (authState.countdown <= 0) {
    return;
  }

  const tick = () => {
    authState.countdown -= 1;
    updateLoginView();
    if (authState.countdown > 0) {
      authState.countdownTimerId = window.setTimeout(tick, 1000);
    } else {
      authState.countdownTimerId = null;
    }
  };

  authState.countdownTimerId = window.setTimeout(tick, 1000);
}

function clearCountdownTimer() {
  if (authState.countdownTimerId) {
    window.clearTimeout(authState.countdownTimerId);
    authState.countdownTimerId = null;
  }
}

function setLoginFieldInvalidState(fields) {
  fields.forEach((field) => {
    if (!field) {
      return;
    }
    field.classList.add("is-invalid");
  });
}

function clearLoginFieldInvalidState(fields) {
  fields.forEach((field) => {
    if (!field) {
      return;
    }
    field.classList.remove("is-invalid");
  });
}

function getVerificationId(verificationContext) {
  if (!verificationContext || typeof verificationContext !== "object") {
    return "";
  }
  return String(
    verificationContext.verification_id
    || verificationContext.verificationId
    || verificationContext.id
    || ""
  ).trim();
}

function getVerificationToken(verifyResult) {
  if (!verifyResult || typeof verifyResult !== "object") {
    return "";
  }
  return String(
    verifyResult.verification_token
    || verifyResult.verificationToken
    || verifyResult.token
    || ""
  ).trim();
}

function isPasswordLoginDisabledError(error) {
  const normalized = JSON.stringify(error || {}).toLowerCase();
  return normalized.includes("username/password")
    || normalized.includes("email/password")
    || normalized.includes("password login")
    || normalized.includes("identity source")
    || normalized.includes("sign_in_method_not_found");
}

function getErrorMessage(error, fallbackMessage) {
  if (!error) {
    return fallbackMessage;
  }
  if (typeof error === "string") {
    return error;
  }
  if (typeof error.message === "string" && error.message.trim()) {
    return error.message;
  }
  if (typeof error.msg === "string" && error.msg.trim()) {
    return error.msg;
  }
  return fallbackMessage;
}

function loadTasks() {
  try {
    const raw = boardStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    ensureCategoryDefinitionsForRawTasks(parsed);

    return parsed
      .map(normalizeTask)
      .filter(Boolean);
  } catch {
    return [];
  }
}

function bindTaskFormDraftPersistence() {
  if (!refs.form) {
    return;
  }
  refs.form.addEventListener("input", persistTaskFormDraft);
  refs.form.addEventListener("change", persistTaskFormDraft);
}

function getTaskSessionRows() {
  if (!refs.taskSessionList) {
    return [];
  }
  return Array.from(refs.taskSessionList.querySelectorAll(".task-session-row"));
}

function createTaskSessionRow(session = {}) {
  if (!refs.taskSessionList) {
    return null;
  }

  let row = null;
  if (
    refs.taskSessionRowTemplate
    && refs.taskSessionRowTemplate.content
    && refs.taskSessionRowTemplate.content.firstElementChild
  ) {
    row = refs.taskSessionRowTemplate.content.firstElementChild.cloneNode(true);
  }

  if (!row) {
    row = document.createElement("div");
    row.className = "task-session-row";
    row.innerHTML = `
      <label class="task-session-field">
        <span>开始时间</span>
        <input class="task-session-start" type="datetime-local" required>
      </label>
      <label class="task-session-field">
        <span>结束时间</span>
        <input class="task-session-end" type="datetime-local" required>
      </label>
    `;
  }

  const startInput = row.querySelector(".task-session-start");
  const endInput = row.querySelector(".task-session-end");
  const updateManualTiming = () => {
    startInput?.removeAttribute("data-suggested-date");
    updateDurationPreview();
  };

  if (startInput) {
    startInput.value = normalizeDateTimeInput(session.startAt || "");
    startInput.addEventListener("input", updateManualTiming);
  }
  if (endInput) {
    endInput.value = normalizeDateTimeInput(session.endAt || "");
    endInput.addEventListener("input", updateManualTiming);
  }
  bindDateTimePickerInteractions([startInput, endInput]);

  refs.taskSessionList.appendChild(row);
  return row;
}

function clearTaskSessionRows() {
  if (!refs.taskSessionList) {
    return;
  }
  refs.taskSessionList.innerHTML = "";
}

function setTaskSessionsToForm(sessions) {
  if (!refs.taskSessionList) {
    return;
  }
  clearTaskSessionRows();
  const source = Array.isArray(sessions) ? sessions : [];
  const normalizedForForm = source
    .map((session) => ({
      startAt: normalizeDateTimeInput(session && session.startAt ? session.startAt : ""),
      endAt: normalizeDateTimeInput(session && session.endAt ? session.endAt : "")
    }))
    .filter((session) => session.startAt || session.endAt);

  if (!normalizedForForm.length) {
    const normalized = normalizeTaskSessions(sessions);
    if (!normalized.length) {
      createTaskSessionRow();
    } else {
      createTaskSessionRow(normalized[0]);
    }
  } else {
    createTaskSessionRow(normalizedForForm[0]);
  }
  if (!getTaskSessionRows().length) {
    createTaskSessionRow();
  }
}

function getTaskSessionsFromFormRaw() {
  return getTaskSessionRows().map((row) => {
    const startInput = row.querySelector(".task-session-start");
    const endInput = row.querySelector(".task-session-end");
    return {
      startAt: normalizeDateTimeInput(startInput ? startInput.value : ""),
      endAt: normalizeDateTimeInput(endInput ? endInput.value : "")
    };
  });
}

function getTaskSessionsFromForm() {
  return normalizeTaskSessions(getTaskSessionsFromFormRaw());
}

function initTaskSessionForm() {
  if (!refs.taskSessionList) {
    return;
  }
  if (!getTaskSessionRows().length) {
    createTaskSessionRow();
    suggestTaskStart(toDateInputValue(new Date()));
  }
}

function suggestTaskStart(dateValue) {
  const startInput = refs.taskSessionList?.querySelector(".task-session-start");
  const day = dateValue ?? startInput?.dataset.suggestedDate;
  if (!startInput || !day || refs.taskId.value) return;

  const dayPrefix = `${day}T`;
  let latestEnd = "";
  for (const task of state.tasks) {
    if (isTaskInTrash(task)) continue;
    for (const { endAt } of getTaskSessions(task)) {
      if (endAt.startsWith(dayPrefix) && endAt > latestEnd) latestEnd = endAt;
    }
  }
  startInput.dataset.suggestedDate = day;
  startInput.value = latestEnd;
}

function restoreTaskFormDraft() {
  const draft = loadTaskFormDraft();
  if (!draft) {
    return;
  }

  refs.taskId.value = typeof draft.taskId === "string" ? draft.taskId : "";
  refs.taskName.value = typeof draft.name === "string" ? draft.name : "";
  refs.taskPriority.value = PRIORITY_MAP[draft.priority] ? draft.priority : "important_not_urgent";
  setImportanceScoreToForm(draft.importanceScore, draft.importanceLevel);
  setSelectedUrgentLevelToForm(draft.urgentLevel);
  setSelectedMoodToForm(draft.mood);
  setSelectedMoodScoreToForm(draft.moodScore);
  setTaskEaseScore(draft.easeScore);
  setSelectedProcessToForm(draft.process);
  setSelectedProcessScoreToForm(draft.processScore);
  setOptionalTagMode(draft.optionalTagMode);
  handlePriorityChange();
  refs.taskDetail.value = typeof draft.detail === "string" ? draft.detail.slice(0, 500) : "";

  const draftSessions = Array.isArray(draft.sessions) && draft.sessions.length
    ? draft.sessions
    : [{ startAt: draft.startAt || "", endAt: draft.endAt || "" }];
  setTaskSessionsToForm(draftSessions);
  if (!refs.taskId.value && !draftSessions.some((session) => session?.endAt)) {
    const defaultDate = draftSessions.some((session) => session?.startAt) ? "" : toDateInputValue(new Date());
    suggestTaskStart(draft.suggestedStartDate ?? defaultDate);
  }

  const draftCategories = Array.isArray(draft.categories) ? draft.categories : [];
  setSelectedCategoriesToForm(draftCategories);
  setTaskCategoryAllocationInputsToForm(
    draft.categoryAllocationInputs || draft.categoryAllocations,
    draftCategories
  );
  setTaskCategorySequenceInputsToForm(
    draft.categorySequenceInputs || draft.categorySequence,
    draftCategories,
    draft.categoryAllocationInputs || draft.categoryAllocations
  );
  setTaskCategorySequenceEnabled(draft.categorySequenceEnabled === true, {
    skipRender: true,
    skipPersist: true
  });
  setSelectedTaskSubcategoriesToForm(draft.subcategories, draftCategories);
  setSelectedTaskSubcategoryDetailsToForm(draft.subcategoryDetails, draft.subcategories, draftCategories);
  setTaskSubcategoryAllocationInputsToForm(
    draft.subcategoryAllocationInputs || draft.subcategoryAllocations,
    draft.subcategories,
    draftCategories
  );
  refs.taskStatus.value = isTaskStatusValue(draft.status) ? draft.status : DEFAULT_TASK_STATUS;
  renderCategorySummary();
  updateDetailCount();
  updateDurationPreview();
}

function loadTaskFormDraft() {
  try {
    const raw = boardStorage.getItem(TASK_FORM_DRAFT_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

function persistTaskFormDraft() {
  try {
    const categories = getSelectedCategoriesFromForm();
    const subcategories = getSelectedTaskSubcategoriesFromForm();
    const subcategoryDetails = getSelectedTaskSubcategoryDetailsFromForm();
    const sessions = getTaskSessionsFromFormRaw();
    const normalizedSessions = normalizeTaskSessions(sessions);
    const firstSession = normalizedSessions[0] || { startAt: "", endAt: "" };
    const lastSession = normalizedSessions[normalizedSessions.length - 1] || { startAt: "", endAt: "" };
    const draft = {
      taskId: refs.taskId.value || "",
      name: refs.taskName.value || "",
      priority: refs.taskPriority.value,
      importanceLevel: refs.taskImportanceScore.dataset.legacyLevel || "",
      importanceScore: refs.taskImportanceScore.value,
      urgentLevel: getSelectedUrgentLevelFromForm(),
      mood: getSelectedMoodFromForm(),
      moodScore: getSelectedMoodScoreFromForm(),
      easeScore: refs.taskEaseScore.value,
      process: getSelectedProcessFromForm(),
      processScore: getSelectedProcessScoreFromForm(),
      optionalTagMode: state.optionalTagMode === "process" ? "process" : "mood",
      detail: refs.taskDetail.value || "",
      sessions,
      suggestedStartDate: refs.taskSessionList.querySelector(".task-session-start")?.dataset.suggestedDate || "",
      startAt: firstSession.startAt,
      endAt: lastSession.endAt,
      categories,
      subcategories,
      subcategoryDetails,
      categoryAllocationInputs: sanitizeTaskCategoryAllocationInputs(
        state.taskCategoryAllocationInputs,
        categories
      ),
      categorySequenceInputs: sanitizeTaskCategorySequenceInputs(
        state.taskCategorySequenceInputs,
        categories
      ),
      categorySequenceEnabled: state.taskCategorySequenceEnabled === true,
      subcategoryAllocationInputs: sanitizeTaskSubcategoryAllocationInputs(
        state.taskSubcategoryAllocationInputs,
        subcategories,
        categories
      ),
      status: refs.taskStatus.value
    };

    boardStorage.setItem(TASK_FORM_DRAFT_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // ignore draft persistence failures
  }
}

function clearTaskFormDraft() {
  try {
    boardStorage.removeItem(TASK_FORM_DRAFT_STORAGE_KEY);
  } catch {
    // ignore draft cleanup failures
  }
}

function createTaskId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeDateTimeInput(value) {
  const raw = typeof value === "string" ? value.trim() : String(value || "").trim();
  if (!raw) {
    return "";
  }

  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}T${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}

function parseDateTime(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function normalizeTaskSessions(sessions, fallbackStartAt = "", fallbackEndAt = "") {
  const source = Array.isArray(sessions) && sessions.length
    ? sessions
    : [{ startAt: fallbackStartAt, endAt: fallbackEndAt }];

  const normalized = source
    .map((session) => {
      const startAt = normalizeDateTimeInput(session && session.startAt ? session.startAt : "");
      const endAt = normalizeDateTimeInput(session && session.endAt ? session.endAt : "");
      if (!startAt || !endAt) {
        return null;
      }
      if (getDurationMinutes(startAt, endAt) <= 0) {
        return null;
      }
      return { startAt, endAt };
    })
    .filter(Boolean)
    .sort((left, right) => {
      const leftStart = parseDateTime(left.startAt);
      const rightStart = parseDateTime(right.startAt);
      const leftTs = leftStart ? leftStart.getTime() : Number.MAX_SAFE_INTEGER;
      const rightTs = rightStart ? rightStart.getTime() : Number.MAX_SAFE_INTEGER;
      if (leftTs !== rightTs) {
        return leftTs - rightTs;
      }
      const leftEnd = parseDateTime(left.endAt);
      const rightEnd = parseDateTime(right.endAt);
      const leftEndTs = leftEnd ? leftEnd.getTime() : Number.MAX_SAFE_INTEGER;
      const rightEndTs = rightEnd ? rightEnd.getTime() : Number.MAX_SAFE_INTEGER;
      return leftEndTs - rightEndTs;
    });

  return normalized;
}

function getTaskSessions(task) {
  if (!task || typeof task !== "object") {
    return [];
  }
  return normalizeTaskSessions(task.sessions, task.startAt, task.endAt);
}

function getTaskRanges(task) {
  const sessions = getTaskSessions(task);
  let offsetMinutes = 0;

  return sessions
    .map((session) => {
      const start = parseDateTime(session.startAt);
      const end = parseDateTime(session.endAt);
      if (!start || !end || end <= start) {
        return null;
      }
      const durationMinutes = Math.round((end.getTime() - start.getTime()) / 60000);
      if (!Number.isFinite(durationMinutes) || durationMinutes <= 0) {
        return null;
      }
      const range = {
        start,
        end,
        startAt: session.startAt,
        endAt: session.endAt,
        durationMinutes,
        offsetMinutes
      };
      offsetMinutes += durationMinutes;
      return range;
    })
    .filter(Boolean);
}

function getTaskRange(task) {
  const ranges = getTaskRanges(task);
  if (!ranges.length) {
    return null;
  }
  return {
    start: ranges[0].start,
    end: ranges[ranges.length - 1].end
  };
}

function iterateTaskOverlapChunks(task, targetStart, targetEnd, callback) {
  if (
    !(targetStart instanceof Date)
    || !(targetEnd instanceof Date)
    || Number.isNaN(targetStart.getTime())
    || Number.isNaN(targetEnd.getTime())
    || targetEnd <= targetStart
    || typeof callback !== "function"
  ) {
    return;
  }

  const ranges = getTaskRanges(task);
  ranges.forEach((range) => {
    const overlapStartTs = Math.max(range.start.getTime(), targetStart.getTime());
    const overlapEndTs = Math.min(range.end.getTime(), targetEnd.getTime());
    if (overlapEndTs <= overlapStartTs) {
      return;
    }
    const overlapMinutes = Math.round((overlapEndTs - overlapStartTs) / 60000);
    if (!Number.isFinite(overlapMinutes) || overlapMinutes <= 0) {
      return;
    }
    const elapsedBeforeOverlap = range.offsetMinutes + ((overlapStartTs - range.start.getTime()) / 60000);
    callback({
      range,
      overlapStart: new Date(overlapStartTs),
      overlapEnd: new Date(overlapEndTs),
      overlapMinutes,
      elapsedBeforeOverlapMinutes: elapsedBeforeOverlap
    });
  });
}

function normalizeMinutesInputValue(value) {
  if (value === "" || value === null || typeof value === "undefined") {
    return null;
  }
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric < 0) {
    return null;
  }
  return Math.round(numeric);
}

function buildEvenMinuteAllocation(keys, totalMinutes) {
  const normalizedKeys = Array.isArray(keys) ? keys.filter(Boolean) : [];
  const total = Math.max(0, Math.round(totalMinutes));
  if (!normalizedKeys.length) {
    return {};
  }
  if (total <= 0) {
    return Object.fromEntries(normalizedKeys.map((key) => [key, 0]));
  }

  const base = Math.floor(total / normalizedKeys.length);
  let remainder = total - base * normalizedKeys.length;
  const allocation = {};
  normalizedKeys.forEach((key) => {
    const bonus = remainder > 0 ? 1 : 0;
    allocation[key] = base + bonus;
    remainder -= bonus;
  });
  return allocation;
}

function normalizeMinuteAllocationMap(rawAllocations, keys, totalMinutes) {
  const normalizedKeys = Array.isArray(keys)
    ? keys.filter((key, index, list) => key && list.indexOf(key) === index)
    : [];
  const total = Math.max(0, Math.round(totalMinutes));
  if (!normalizedKeys.length) {
    return {};
  }

  const source = rawAllocations && typeof rawAllocations === "object" ? rawAllocations : {};
  const parsedValues = {};
  let sum = 0;

  normalizedKeys.forEach((key) => {
    const parsed = normalizeMinutesInputValue(source[key]);
    const minutes = parsed === null ? 0 : parsed;
    parsedValues[key] = minutes;
    sum += minutes;
  });

  if (total <= 0) {
    return Object.fromEntries(normalizedKeys.map((key) => [key, 0]));
  }

  if (sum <= 0) {
    return buildEvenMinuteAllocation(normalizedKeys, total);
  }

  if (sum === total) {
    return parsedValues;
  }

  const scaled = normalizedKeys.map((key, index) => {
    const raw = parsedValues[key];
    const exact = (raw / sum) * total;
    const floor = Math.floor(exact);
    return {
      key,
      index,
      floor,
      fraction: exact - floor
    };
  });

  let floorSum = scaled.reduce((acc, item) => acc + item.floor, 0);
  let remainder = total - floorSum;
  scaled.sort((left, right) => {
    if (right.fraction !== left.fraction) {
      return right.fraction - left.fraction;
    }
    return left.index - right.index;
  });

  const result = Object.fromEntries(scaled.map((item) => [item.key, item.floor]));
  let cursor = 0;
  while (remainder > 0 && scaled.length) {
    const item = scaled[cursor % scaled.length];
    result[item.key] += 1;
    remainder -= 1;
    cursor += 1;
  }
  return result;
}

function getTaskDurationMinutes(task) {
  if (!task || typeof task !== "object") {
    return 0;
  }
  return getTaskRanges(task).reduce((sum, range) => sum + range.durationMinutes, 0);
}

function sanitizeTaskCategoryAllocations(categoryAllocations, categoryKeys, totalMinutes) {
  const keys = sanitizeCategoryKeys(categoryKeys);
  return normalizeMinuteAllocationMap(categoryAllocations, keys, totalMinutes);
}

function sanitizeTaskSubcategoryAllocations(
  subcategoryAllocations,
  subcategorySelections,
  categoryKeys,
  categoryAllocations
) {
  const normalizedCategoryKeys = sanitizeCategoryKeys(categoryKeys);
  const normalizedSelections = sanitizeTaskSubcategorySelections(subcategorySelections, normalizedCategoryKeys);
  const source = subcategoryAllocations && typeof subcategoryAllocations === "object" ? subcategoryAllocations : {};
  const normalized = {};

  normalizedCategoryKeys.forEach((groupKey) => {
    const selectedSubcategories = Array.isArray(normalizedSelections[groupKey]) ? normalizedSelections[groupKey] : [];
    if (!selectedSubcategories.length) {
      return;
    }
    const rawGroupAllocations = source[groupKey] && typeof source[groupKey] === "object"
      ? source[groupKey]
      : {};
    const groupTotal = categoryAllocations && Number.isFinite(categoryAllocations[groupKey])
      ? categoryAllocations[groupKey]
      : 0;
    normalized[groupKey] = normalizeMinuteAllocationMap(rawGroupAllocations, selectedSubcategories, groupTotal);
  });

  return normalized;
}

function createDefaultCategoryDefinitions() {
  return DEFAULT_CATEGORY_DEFINITIONS.map((item) => ({ ...item }));
}

function normalizeCategoryKey(value) {
  const raw = String(value || "").trim().toLowerCase();
  if (!raw) {
    return "";
  }
  return raw.replace(/[^a-z0-9_-]/g, "_").replace(/_+/g, "_").replace(/^_+|_+$/g, "");
}

function normalizeCategoryLabel(value, fallback = DEFAULT_CATEGORY_LABEL) {
  const raw = String(value || "").trim();
  if (!raw) {
    return fallback;
  }
  return raw.slice(0, 24);
}

function repairCategoryLabelMojibake(label, key) {
  const raw = normalizeCategoryLabel(label, buildCategoryLabelFromKey(key));
  const readableKey = normalizeCategoryKey(key).replace(/[_-]+/g, " ");
  const brokenPuzzlePrefixPattern = /^(?:\u9983\u0417|\u991c3)\s*/;
  if (!brokenPuzzlePrefixPattern.test(raw)) {
    return raw;
  }
  const suffix = raw.replace(brokenPuzzlePrefixPattern, "").trim() || readableKey;
  return `\uD83E\uDDE9 ${suffix}`.slice(0, 24);
}

function normalizeCategoryColor(value, fallback = DEFAULT_CATEGORY_COLOR) {
  const raw = String(value || "").trim();
  if (/^#[0-9a-fA-F]{6}$/.test(raw)) {
    return raw.toLowerCase();
  }
  return fallback;
}

function getCategoryDefinitionsMap(definitions = state.categoryDefinitions) {
  const map = new Map();
  (Array.isArray(definitions) ? definitions : []).forEach((item) => {
    if (item && typeof item.key === "string") {
      map.set(item.key, item);
    }
  });
  return map;
}

function getCategoryKeys(definitions = state.categoryDefinitions) {
  return (Array.isArray(definitions) ? definitions : [])
    .map((item) => item && item.key)
    .filter(Boolean);
}

function getDefaultCategoryKey(definitions = state.categoryDefinitions) {
  const keys = getCategoryKeys(definitions);
  if (keys.length) {
    return keys[0];
  }
  return DEFAULT_CATEGORY_DEFINITIONS[0].key;
}

function getCategoryLabelByKey(key, definitions = state.categoryDefinitions) {
  const map = getCategoryDefinitionsMap(definitions);
  const found = map.get(key);
  return found ? found.label : String(key || DEFAULT_CATEGORY_LABEL);
}

function getCategoryColorByKey(key, fallbackIndex = 0, definitions = state.categoryDefinitions) {
  const map = getCategoryDefinitionsMap(definitions);
  const found = map.get(key);
  if (found && found.color) {
    return found.color;
  }
  
  // Use global index if possible to ensure consistent colors
  let globalIndex = fallbackIndex;
  if (definitions) {
    const idx = definitions.findIndex(def => def.key === key);
    if (idx !== -1) {
      globalIndex = idx;
    }
  }
  
  return PIE_COLORS[Math.abs(globalIndex) % PIE_COLORS.length] || DEFAULT_CATEGORY_COLOR;
}

function buildCategoryLabelFromKey(key) {
  const normalizedKey = normalizeCategoryKey(key);
  if (!normalizedKey) {
    return DEFAULT_CATEGORY_LABEL;
  }
  return `\uD83E\uDDE9 ${normalizedKey.replace(/[_-]+/g, " ")}`;
}

function loadCategoryDefinitions() {
  const fallback = createDefaultCategoryDefinitions();
  try {
    const raw = boardStorage.getItem(CATEGORY_DEFINITIONS_STORAGE_KEY);
    if (!raw) {
      return fallback;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return fallback;
    }

    const usedKeys = new Set();
    let shouldPersistNormalized = false;
    const normalized = parsed
      .map((item, index) => {
        if (!item || typeof item !== "object") {
          shouldPersistNormalized = true;
          return null;
        }
        const key = normalizeCategoryKey(item.key);
        if (!key || usedKeys.has(key)) {
          shouldPersistNormalized = true;
          return null;
        }
        usedKeys.add(key);
        const label = repairCategoryLabelMojibake(item.label, key);
        const color = normalizeCategoryColor(item.color, PIE_COLORS[index % PIE_COLORS.length] || DEFAULT_CATEGORY_COLOR);
        if (key !== item.key || label !== item.label || color !== item.color) {
          shouldPersistNormalized = true;
        }
        return {
          key,
          label,
          color
        };
      })
      .filter(Boolean);

    if (!normalized.length) {
      return fallback;
    }
    if (shouldPersistNormalized) {
      boardStorage.setItem(CATEGORY_DEFINITIONS_STORAGE_KEY, JSON.stringify(normalized));
    }
    return normalized;
  } catch {
    return fallback;
  }
}

function saveCategoryDefinitions({ skipCloudSync = false } = {}) {
  try {
    boardStorage.setItem(CATEGORY_DEFINITIONS_STORAGE_KEY, JSON.stringify(state.categoryDefinitions));
  } catch {
    // ignore category definition persistence failures
  }
  if (!skipCloudSync) scheduleCloudTaskSync();
}

function ensureCategoryDefinitionsForRawTasks(rawTasks) {
  if (!Array.isArray(rawTasks)) {
    return false;
  }

  const existing = new Set(getCategoryKeys());
  const additions = [];

  rawTasks.forEach((task) => {
    if (!task || typeof task !== "object") {
      return;
    }
    const rawValues = Array.isArray(task.categories) ? task.categories : [task.category];
    rawValues.forEach((value) => {
      const key = normalizeCategoryKey(value);
      if (!key || existing.has(key)) {
        return;
      }
      existing.add(key);
      additions.push({
        key,
        label: buildCategoryLabelFromKey(key),
        color: PIE_COLORS[(state.categoryDefinitions.length + additions.length) % PIE_COLORS.length] || DEFAULT_CATEGORY_COLOR
      });
    });
  });

  if (!additions.length) {
    return false;
  }

  state.categoryDefinitions = [...state.categoryDefinitions, ...additions];
  saveCategoryDefinitions({ skipCloudSync: true });
  return true;
}

function ensureCategoryDefinitionsForTasks(tasks) {
  return ensureCategoryDefinitionsForRawTasks(tasks);
}

function sanitizeCategoryKeys(values, definitions = state.categoryDefinitions) {
  const keys = Array.isArray(values) ? values : [];
  const validKeys = new Set(getCategoryKeys(definitions));
  const unique = [];

  keys.forEach((value) => {
    const key = normalizeCategoryKey(value);
    if (validKeys.has(key) && !unique.includes(key)) {
      unique.push(key);
    }
  });

  return unique;
}

function getCategoryInputs() {
  if (!refs.taskCategoryGroup) {
    return [];
  }
  return Array.from(refs.taskCategoryGroup.querySelectorAll('input[name="task-categories"]'));
}

function renderCategoryChecklist() {
  if (!refs.taskCategoryGroup) {
    return;
  }

  const previousSelected = new Set(getSelectedCategoriesFromForm());
  refs.taskCategoryGroup.innerHTML = "";

  state.categoryDefinitions.forEach((definition) => {
    const item = document.createElement("label");
    item.className = "category-item";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.name = "task-categories";
    input.value = definition.key;
    input.checked = previousSelected.has(definition.key);
    input.addEventListener("change", handleCategoryInputChanged);

    const dot = document.createElement("i");
    dot.className = "category-color-dot";
    dot.style.background = definition.color;

    const text = document.createElement("span");
    text.textContent = definition.label;

    item.appendChild(input);
    item.appendChild(dot);
    item.appendChild(text);
    refs.taskCategoryGroup.appendChild(item);
  });

  state.taskCategoryAllocationInputs = sanitizeTaskCategoryAllocationInputs(
    state.taskCategoryAllocationInputs,
    Array.from(previousSelected)
  );
  state.taskCategorySequenceInputs = sanitizeTaskCategorySequenceInputs(
    state.taskCategorySequenceInputs,
    Array.from(previousSelected)
  );
  state.taskSubcategoryAllocationInputs = sanitizeTaskSubcategoryAllocationInputs(
    state.taskSubcategoryAllocationInputs,
    state.taskSubcategorySelections,
    Array.from(previousSelected)
  );
  state.taskSubcategoryDetailSelections = sanitizeTaskSubcategoryDetailSelections(
    state.taskSubcategoryDetailSelections,
    state.taskSubcategorySelections,
    Array.from(previousSelected)
  );
  renderCategorySummary();
}

function handleCategoryInputChanged(event) {
  const checkbox = event.target;
  const key = checkbox.value;
  
  if (!state.categorySelectionOrder) {
    state.categorySelectionOrder = [];
  }
  
  if (checkbox.checked) {
    if (!state.categorySelectionOrder.includes(key)) {
      state.categorySelectionOrder.push(key);
    }
  } else {
    state.categorySelectionOrder = state.categorySelectionOrder.filter(k => k !== key);
  }

  const selectedCategories = getSelectedCategoriesFromForm();
  state.taskSubcategorySelections = sanitizeTaskSubcategorySelections(
    state.taskSubcategorySelections,
    selectedCategories
  );
  state.taskCategoryAllocationInputs = sanitizeTaskCategoryAllocationInputs(
    state.taskCategoryAllocationInputs,
    selectedCategories
  );
  state.taskCategorySequenceInputs = sanitizeTaskCategorySequenceInputs(
    state.taskCategorySequenceInputs,
    selectedCategories
  );
  state.taskSubcategoryAllocationInputs = sanitizeTaskSubcategoryAllocationInputs(
    state.taskSubcategoryAllocationInputs,
    state.taskSubcategorySelections,
    selectedCategories
  );
  state.taskSubcategoryDetailSelections = sanitizeTaskSubcategoryDetailSelections(
    state.taskSubcategoryDetailSelections,
    state.taskSubcategorySelections,
    selectedCategories
  );
  renderCategorySummary();
  persistTaskFormDraft();
}

function getSelectedCategoriesFromForm() {
  const selected = [];
  getCategoryInputs().forEach((input) => {
    if (input.checked) {
      selected.push(input.value);
    }
  });
  // If we have a previously saved order in state, use it to sort the currently selected ones
  if (state.categorySelectionOrder && state.categorySelectionOrder.length) {
    const orderMap = new Map(state.categorySelectionOrder.map((key, index) => [key, index]));
    selected.sort((a, b) => {
      const indexA = orderMap.has(a) ? orderMap.get(a) : Infinity;
      const indexB = orderMap.has(b) ? orderMap.get(b) : Infinity;
      return indexA - indexB;
    });
  }
  return sanitizeCategoryKeys(selected);
}

function setSelectedCategoriesToForm(categoryKeys) {
  const selected = new Set(sanitizeCategoryKeys(categoryKeys));
  state.categorySelectionOrder = Array.from(selected); // Keep track of selection order
  getCategoryInputs().forEach((input) => {
    input.checked = selected.has(input.value);
  });
  state.taskSubcategorySelections = sanitizeTaskSubcategorySelections(
    state.taskSubcategorySelections,
    Array.from(selected)
  );
  state.taskCategoryAllocationInputs = sanitizeTaskCategoryAllocationInputs(
    state.taskCategoryAllocationInputs,
    Array.from(selected)
  );
  state.taskCategorySequenceInputs = sanitizeTaskCategorySequenceInputs(
    state.taskCategorySequenceInputs,
    Array.from(selected)
  );
  state.taskSubcategoryAllocationInputs = sanitizeTaskSubcategoryAllocationInputs(
    state.taskSubcategoryAllocationInputs,
    state.taskSubcategorySelections,
    Array.from(selected)
  );
  state.taskSubcategoryDetailSelections = sanitizeTaskSubcategoryDetailSelections(
    state.taskSubcategoryDetailSelections,
    state.taskSubcategorySelections,
    Array.from(selected)
  );
  renderCategorySummary();
}

function sanitizeTaskCategoryAllocationInputs(allocationInputs, categoryKeys = getSelectedCategoriesFromForm()) {
  const selected = sanitizeCategoryKeys(categoryKeys);
  const source = allocationInputs && typeof allocationInputs === "object" ? allocationInputs : {};
  const next = {};

  selected.forEach((key) => {
    const parsed = normalizeMinutesInputValue(source[key]);
    if (parsed !== null) {
      next[key] = String(parsed);
    }
  });

  return next;
}

function sanitizeTaskSubcategoryAllocationInputs(
  allocationInputs,
  subcategorySelections = state.taskSubcategorySelections,
  categoryKeys = getSelectedCategoriesFromForm()
) {
  const selectedCategories = sanitizeCategoryKeys(categoryKeys);
  const selectedSubcategories = sanitizeTaskSubcategorySelections(subcategorySelections, selectedCategories);
  const source = allocationInputs && typeof allocationInputs === "object" ? allocationInputs : {};
  const next = {};

  selectedCategories.forEach((groupKey) => {
    const groupSubcategories = Array.isArray(selectedSubcategories[groupKey]) ? selectedSubcategories[groupKey] : [];
    if (!groupSubcategories.length) {
      return;
    }
    const sourceGroup = source[groupKey] && typeof source[groupKey] === "object" ? source[groupKey] : {};
    const groupValues = {};
    groupSubcategories.forEach((subcategoryKey) => {
      const parsed = normalizeMinutesInputValue(sourceGroup[subcategoryKey]);
      if (parsed !== null) {
        groupValues[subcategoryKey] = String(parsed);
      }
    });
    next[groupKey] = groupValues;
  });

  return next;
}

function buildCategorySequenceTotals(sequenceEntries, categoryKeys = []) {
  const keys = sanitizeCategoryKeys(categoryKeys);
  const totals = Object.fromEntries(keys.map((key) => [key, 0]));
  const source = Array.isArray(sequenceEntries) ? sequenceEntries : [];
  source.forEach((item) => {
    if (!item || typeof item !== "object") {
      return;
    }
    const key = normalizeCategoryKey(item.key);
    if (!Object.prototype.hasOwnProperty.call(totals, key)) {
      return;
    }
    const minutes = Math.max(0, Number(item.minutes) || 0);
    totals[key] += minutes;
  });
  return totals;
}

function areMinuteAllocationsEqual(leftAllocations, rightAllocations, categoryKeys = []) {
  const keys = sanitizeCategoryKeys(categoryKeys);
  return keys.every((key) => {
    const left = Math.max(0, Math.round(Number(leftAllocations && leftAllocations[key]) || 0));
    const right = Math.max(0, Math.round(Number(rightAllocations && rightAllocations[key]) || 0));
    return left === right;
  });
}

function buildDefaultTaskCategorySequenceEntries(categoryKeys, totalMinutes, categoryAllocations) {
  const keys = sanitizeCategoryKeys(categoryKeys);
  const total = Math.max(0, Math.round(totalMinutes));
  if (!keys.length) {
    return [];
  }
  const normalizedAllocations = normalizeMinuteAllocationMap(categoryAllocations, keys, total);
  return keys.map((key) => ({
    key,
    minutes: Math.max(0, Number(normalizedAllocations[key]) || 0)
  }));
}

function sanitizeTaskCategorySequenceInputs(sequenceInputs, categoryKeys = getSelectedCategoriesFromForm()) {
  const selected = sanitizeCategoryKeys(categoryKeys);
  const selectedSet = new Set(selected);
  const source = Array.isArray(sequenceInputs) ? sequenceInputs : [];
  const next = [];

  source.forEach((item) => {
    if (!item || typeof item !== "object") {
      return;
    }
    const key = normalizeCategoryKey(item.key);
    if (!selectedSet.has(key)) {
      return;
    }
    const parsed = normalizeMinutesInputValue(item.minutes);
    next.push({
      key,
      minutes: parsed === null ? "" : String(parsed)
    });
  });

  return next;
}

function ensureTaskCategorySequenceInputDefaults(selectedKeys, totalMinutes, categoryAllocations) {
  const keys = sanitizeCategoryKeys(selectedKeys);
  const total = Math.max(0, Math.round(totalMinutes));
  state.taskCategorySequenceInputs = sanitizeTaskCategorySequenceInputs(state.taskCategorySequenceInputs, keys);

  if (!keys.length) {
    state.taskCategorySequenceInputs = [];
    return;
  }

  if (!state.taskCategorySequenceInputs.length) {
    const defaults = buildDefaultTaskCategorySequenceEntries(keys, total, categoryAllocations);
    state.taskCategorySequenceInputs = defaults.map((item) => ({
      key: item.key,
      minutes: String(item.minutes)
    }));
  }
}

function getCategorySequenceDraftForForm(
  selectedKeys = getSelectedCategoriesFromForm(),
  totalMinutes = getTaskDurationMinutesFromForm(),
  categoryAllocations = null
) {
  const keys = sanitizeCategoryKeys(selectedKeys);
  const total = Math.max(0, Math.round(totalMinutes));
  const normalizedCategoryAllocations = normalizeMinuteAllocationMap(
    categoryAllocations && typeof categoryAllocations === "object" ? categoryAllocations : {},
    keys,
    total
  );

  ensureTaskCategorySequenceInputDefaults(keys, total, normalizedCategoryAllocations);

  const entries = state.taskCategorySequenceInputs.map((item) => ({
    key: item.key,
    minutes: Math.max(0, normalizeMinutesInputValue(item.minutes) || 0)
  }));
  const sum = entries.reduce((acc, item) => acc + item.minutes, 0);
  const totalsByCategory = buildCategorySequenceTotals(entries, keys);
  const categoriesMatch = areMinuteAllocationsEqual(totalsByCategory, normalizedCategoryAllocations, keys);

  return {
    entries,
    total,
    sum,
    remaining: total - sum,
    categoryAllocations: normalizedCategoryAllocations,
    totalsByCategory,
    categoriesMatch,
    isValid: entries.length > 0 && sum === total && categoriesMatch
  };
}

function sanitizeTaskCategorySequence(sequenceEntries, categoryKeys, totalMinutes, categoryAllocations) {
  const keys = sanitizeCategoryKeys(categoryKeys);
  const total = Math.max(0, Math.round(totalMinutes));
  if (!keys.length) {
    return [];
  }

  const normalizedCategoryAllocations = normalizeMinuteAllocationMap(categoryAllocations, keys, total);
  const fallback = buildDefaultTaskCategorySequenceEntries(keys, total, normalizedCategoryAllocations);
  const selectedSet = new Set(keys);
  const source = Array.isArray(sequenceEntries) ? sequenceEntries : [];

  const normalized = source
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null;
      }
      const key = normalizeCategoryKey(item.key);
      if (!selectedSet.has(key)) {
        return null;
      }
      const minutes = normalizeMinutesInputValue(item.minutes);
      if (minutes === null) {
        return null;
      }
      return {
        key,
        minutes
      };
    })
    .filter(Boolean);

  if (!normalized.length) {
    return fallback;
  }

  const sum = normalized.reduce((acc, item) => acc + item.minutes, 0);
  if (sum !== total) {
    return fallback;
  }

  const totalsByCategory = buildCategorySequenceTotals(normalized, keys);
  if (!areMinuteAllocationsEqual(totalsByCategory, normalizedCategoryAllocations, keys)) {
    return fallback;
  }

  return normalized;
}

function getTaskResolvedCategorySequence(task) {
  const categories = getTaskCategories(task);
  const totalMinutes = getTaskDurationMinutes(task);
  const categoryAllocations = getTaskCategoryAllocations(task);
  return sanitizeTaskCategorySequence(
    task && task.categorySequence,
    categories,
    totalMinutes,
    categoryAllocations
  );
}

function hasCustomTaskCategorySequence(task) {
  const categories = getTaskCategories(task);
  const totalMinutes = getTaskDurationMinutes(task);
  const categoryAllocations = getTaskCategoryAllocations(task);
  const resolved = sanitizeTaskCategorySequence(
    task && task.categorySequence,
    categories,
    totalMinutes,
    categoryAllocations
  );
  const defaults = buildDefaultTaskCategorySequenceEntries(categories, totalMinutes, categoryAllocations);
  return JSON.stringify(resolved) !== JSON.stringify(defaults);
}

function getTaskCategorySequenceOverlapEntries(task, overlapMinutes, taskElapsedBeforeOverlapMinutes = 0) {
  const overlap = Math.max(0, Number(overlapMinutes) || 0);
  const sequence = getTaskResolvedCategorySequence(task);
  const totalMinutes = getTaskDurationMinutes(task);
  if (!sequence.length || overlap <= 0 || totalMinutes <= 0) {
    return [];
  }

  let elapsed = Math.max(0, Math.min(totalMinutes, Number(taskElapsedBeforeOverlapMinutes) || 0));
  let remaining = overlap;
  const entries = [];

  sequence.forEach((item) => {
    if (remaining <= 0) {
      return;
    }
    const allocated = Math.max(0, Number(item.minutes) || 0);
    if (allocated <= 0) {
      return;
    }
    if (elapsed >= allocated) {
      elapsed -= allocated;
      return;
    }

    const available = allocated - elapsed;
    const consumed = Math.min(available, remaining);
    if (consumed > 0) {
      entries.push({
        key: item.key,
        minutes: consumed
      });
      remaining -= consumed;
    }
    elapsed = 0;
  });

  if (remaining > 0 && sequence.length) {
    entries.push({
      key: sequence[sequence.length - 1].key,
      minutes: remaining
    });
  }

  return entries;
}

function getTaskDurationMinutesFromForm() {
  const sessions = getTaskSessionsFromForm();
  return sessions.reduce((sum, session) => sum + getDurationMinutes(session.startAt, session.endAt), 0);
}

function ensureCategoryAllocationInputDefaults(selectedKeys, totalMinutes) {
  const keys = sanitizeCategoryKeys(selectedKeys);
  const total = Math.max(0, Math.round(totalMinutes));
  state.taskCategoryAllocationInputs = sanitizeTaskCategoryAllocationInputs(state.taskCategoryAllocationInputs, keys);

  if (!keys.length) {
    return;
  }

  if (keys.length === 1) {
    state.taskCategoryAllocationInputs[keys[0]] = String(total);
    return;
  }

  const hasAnyValue = keys.some((key) => normalizeMinutesInputValue(state.taskCategoryAllocationInputs[key]) !== null);
  if (!hasAnyValue) {
    const even = buildEvenMinuteAllocation(keys, total);
    keys.forEach((key) => {
      state.taskCategoryAllocationInputs[key] = String(even[key] || 0);
    });
    return;
  }

  keys.forEach((key) => {
    if (!Object.prototype.hasOwnProperty.call(state.taskCategoryAllocationInputs, key)) {
      state.taskCategoryAllocationInputs[key] = "0";
    }
  });
}

function ensureSubcategoryAllocationInputDefaults(groupKey, selectedSubcategoryKeys, groupTotalMinutes) {
  const subcategoryKeys = Array.isArray(selectedSubcategoryKeys)
    ? selectedSubcategoryKeys.filter((key, index, list) => key && list.indexOf(key) === index)
    : [];
  const total = Math.max(0, Math.round(groupTotalMinutes));

  state.taskSubcategoryAllocationInputs = sanitizeTaskSubcategoryAllocationInputs(
    state.taskSubcategoryAllocationInputs,
    state.taskSubcategorySelections,
    getSelectedCategoriesFromForm()
  );

  if (!Object.prototype.hasOwnProperty.call(state.taskSubcategoryAllocationInputs, groupKey)) {
    state.taskSubcategoryAllocationInputs[groupKey] = {};
  }

  const groupValues = state.taskSubcategoryAllocationInputs[groupKey];
  Object.keys(groupValues).forEach((key) => {
    if (!subcategoryKeys.includes(key)) {
      delete groupValues[key];
    }
  });

  if (!subcategoryKeys.length) {
    return;
  }

  if (subcategoryKeys.length === 1) {
    groupValues[subcategoryKeys[0]] = String(total);
    return;
  }

  const hasAnyValue = subcategoryKeys.some((key) => normalizeMinutesInputValue(groupValues[key]) !== null);
  if (!hasAnyValue) {
    const even = buildEvenMinuteAllocation(subcategoryKeys, total);
    subcategoryKeys.forEach((key) => {
      groupValues[key] = String(even[key] || 0);
    });
    return;
  }

  subcategoryKeys.forEach((key) => {
    if (!Object.prototype.hasOwnProperty.call(groupValues, key)) {
      groupValues[key] = "0";
    }
  });
}

function getCategoryAllocationDraftForForm(
  selectedKeys = getSelectedCategoriesFromForm(),
  totalMinutes = getTaskDurationMinutesFromForm()
) {
  const keys = sanitizeCategoryKeys(selectedKeys);
  const total = Math.max(0, Math.round(totalMinutes));
  if (!keys.length) {
    return {
      allocations: {},
      total,
      sum: 0,
      remaining: total,
      isValid: total === 0
    };
  }

  ensureCategoryAllocationInputDefaults(keys, total);
  const allocations = {};
  let sum = 0;

  if (keys.length === 1) {
    allocations[keys[0]] = total;
    return {
      allocations,
      total,
      sum: total,
      remaining: 0,
      isValid: true
    };
  }

  keys.forEach((key) => {
    const parsed = normalizeMinutesInputValue(state.taskCategoryAllocationInputs[key]);
    const minutes = parsed === null ? 0 : parsed;
    allocations[key] = minutes;
    sum += minutes;
  });

  return {
    allocations,
    total,
    sum,
    remaining: total - sum,
    isValid: sum === total
  };
}

function getSubcategoryAllocationDraftForForm(groupKey, selectedSubcategoryKeys, groupTotalMinutes) {
  const subcategoryKeys = Array.isArray(selectedSubcategoryKeys)
    ? selectedSubcategoryKeys.filter((key, index, list) => key && list.indexOf(key) === index)
    : [];
  const total = Math.max(0, Math.round(groupTotalMinutes));
  ensureSubcategoryAllocationInputDefaults(groupKey, subcategoryKeys, total);

  const allocations = {};
  if (!subcategoryKeys.length) {
    return {
      allocations,
      total,
      sum: 0,
      remaining: total,
      isValid: total === 0
    };
  }

  if (subcategoryKeys.length === 1) {
    allocations[subcategoryKeys[0]] = total;
    return {
      allocations,
      total,
      sum: total,
      remaining: 0,
      isValid: true
    };
  }

  let sum = 0;
  const groupValues = state.taskSubcategoryAllocationInputs[groupKey] || {};
  subcategoryKeys.forEach((key) => {
    const parsed = normalizeMinutesInputValue(groupValues[key]);
    const minutes = parsed === null ? 0 : parsed;
    allocations[key] = minutes;
    sum += minutes;
  });

  return {
    allocations,
    total,
    sum,
    remaining: total - sum,
    isValid: sum === total
  };
}

function applyAllocationCaptionStatusClass(element, status) {
  if (!element || !element.classList) {
    return;
  }
  element.classList.remove("is-ok", "is-warn", "is-error");
  if (status === "ok" || status === "warn" || status === "error") {
    element.classList.add(`is-${status}`);
  }
}

function updateTaskCategoryAllocationCaption(keys, draft) {
  if (!refs.taskCategoryAllocationCaption) {
    return;
  }
  if (!keys.length) {
    refs.taskCategoryAllocationCaption.textContent = "多选时请填写各类别分配分钟数";
    applyAllocationCaptionStatusClass(refs.taskCategoryAllocationCaption, "");
    return;
  }
  if (keys.length === 1) {
    refs.taskCategoryAllocationCaption.textContent = `单选已自动分配：${formatDuration(draft.total)}`;
    applyAllocationCaptionStatusClass(refs.taskCategoryAllocationCaption, "ok");
    return;
  }
  if (draft.remaining === 0) {
    refs.taskCategoryAllocationCaption.textContent = `已分配 ${formatDuration(draft.sum)}，与总时长一致`;
    applyAllocationCaptionStatusClass(refs.taskCategoryAllocationCaption, "ok");
    return;
  }
  if (draft.remaining > 0) {
    refs.taskCategoryAllocationCaption.textContent = `还需分配 ${formatDuration(draft.remaining)}（总时长 ${formatDuration(draft.total)}）`;
    applyAllocationCaptionStatusClass(refs.taskCategoryAllocationCaption, "warn");
    return;
  }
  refs.taskCategoryAllocationCaption.textContent = `超出 ${formatDuration(Math.abs(draft.remaining))}，请调整到 ${formatDuration(draft.total)}`;
  applyAllocationCaptionStatusClass(refs.taskCategoryAllocationCaption, "error");
}

function renderTaskCategoryAllocationPanel(selectedKeys = getSelectedCategoriesFromForm(), draftOverride = null) {
  if (!refs.taskCategoryAllocationPanel || !refs.taskCategoryAllocationList || !refs.taskCategoryAllocationCaption) {
    return;
  }

  const keys = sanitizeCategoryKeys(selectedKeys);
  const totalMinutes = getTaskDurationMinutesFromForm();
  refs.taskCategoryAllocationList.innerHTML = "";

  if (!keys.length) {
    refs.taskCategoryAllocationPanel.classList.add("is-hidden");
    updateTaskCategoryAllocationCaption([], {
      total: 0,
      sum: 0,
      remaining: 0
    });
    return;
  }

  const draft = draftOverride && typeof draftOverride === "object"
    ? draftOverride
    : getCategoryAllocationDraftForForm(keys, totalMinutes);
  refs.taskCategoryAllocationPanel.classList.remove("is-hidden");
  updateTaskCategoryAllocationCaption(keys, draft);

  const inputElements = {};

  keys.forEach((key, index) => {
    const row = document.createElement("div");
    row.className = "task-category-allocation-item";

    const name = document.createElement("span");
    name.className = "task-category-allocation-name";
    const dot = document.createElement("i");
    dot.style.background = getCategoryColorByKey(key, index);
    const label = document.createElement("span");
    label.textContent = getCategoryLabelByKey(key);
    name.appendChild(dot);
    name.appendChild(label);

    const inputWrap = document.createElement("span");
    inputWrap.className = "task-category-allocation-input-wrap";
    const input = document.createElement("input");
    inputElements[key] = input;
    input.type = "number";
    input.min = "0";
    input.step = "1";
    input.inputMode = "numeric";
    input.value = String(draft.allocations[key] || 0);
    input.disabled = keys.length === 1;
    input.addEventListener("input", (event) => {
      state.taskCategoryAllocationInputs[key] = event.target.value;

      if (keys.length >= 2) {
        let targetKey = null;
        // Find the last key that is not the currently edited key
        for (let i = keys.length - 1; i >= 0; i--) {
          if (keys[i] !== key) {
            targetKey = keys[i];
            break;
          }
        }
        if (targetKey) {
          let sumWithoutTarget = 0;
          keys.forEach((k) => {
            if (k !== targetKey) {
              const val = normalizeMinutesInputValue(state.taskCategoryAllocationInputs[k]);
              sumWithoutTarget += val === null ? 0 : val;
            }
          });
          let remaining = getTaskDurationMinutesFromForm() - sumWithoutTarget;
          if (remaining < 0) remaining = 0;
          
          // Only update the state and UI if the value actually changed
          if (state.taskCategoryAllocationInputs[targetKey] !== String(remaining)) {
            state.taskCategoryAllocationInputs[targetKey] = String(remaining);
            if (inputElements[targetKey]) {
              inputElements[targetKey].value = String(remaining);
            }
          }
        }
      }

      const latestDraft = getCategoryAllocationDraftForForm(keys, getTaskDurationMinutesFromForm());
      updateTaskCategoryAllocationCaption(keys, latestDraft);
      renderTaskCategorySequencePanel(keys, latestDraft);
      renderTaskSubcategoryPanel(keys);
      persistTaskFormDraft();
    });

    const unit = document.createElement("span");
    unit.textContent = "m";

    inputWrap.appendChild(input);
    inputWrap.appendChild(unit);

    row.appendChild(name);
    row.appendChild(inputWrap);
    refs.taskCategoryAllocationList.appendChild(row);
  });
}

function updateTaskCategorySequenceCaption(keys, draft) {
  if (!refs.taskCategorySequenceCaption) {
    return;
  }
  if (!keys.length) {
    refs.taskCategorySequenceCaption.textContent = "选择类别后可编辑时序分段";
    applyAllocationCaptionStatusClass(refs.taskCategorySequenceCaption, "");
    return;
  }
  if (!draft.entries.length) {
    refs.taskCategorySequenceCaption.textContent = "请至少保留一个时序分段";
    applyAllocationCaptionStatusClass(refs.taskCategorySequenceCaption, "warn");
    return;
  }
  if (draft.remaining > 0) {
    refs.taskCategorySequenceCaption.textContent = `时序分段还需分配 ${formatDuration(draft.remaining)}`;
    applyAllocationCaptionStatusClass(refs.taskCategorySequenceCaption, "warn");
    return;
  }
  if (draft.remaining < 0) {
    refs.taskCategorySequenceCaption.textContent = `时序分段超出 ${formatDuration(Math.abs(draft.remaining))}`;
    applyAllocationCaptionStatusClass(refs.taskCategorySequenceCaption, "error");
    return;
  }
  if (!draft.categoriesMatch) {
    refs.taskCategorySequenceCaption.textContent = "时序分段汇总需与上方类别时长分配一致";
    applyAllocationCaptionStatusClass(refs.taskCategorySequenceCaption, "error");
    return;
  }
  refs.taskCategorySequenceCaption.textContent = `时序分段已匹配总时长 ${formatDuration(draft.sum)}`;
  applyAllocationCaptionStatusClass(refs.taskCategorySequenceCaption, "ok");
}

function clearTaskCategorySequenceDropIndicators() {
  if (!refs.taskCategorySequenceList) {
    return;
  }
  refs.taskCategorySequenceList.querySelectorAll(".task-category-sequence-item").forEach((item) => {
    item.classList.remove("is-drag-over", "is-dragging");
  });
}

function clearTaskCategorySequenceDragStyles() {
  clearTaskCategorySequenceDropIndicators();
  taskCategorySequenceDragState.fromIndex = -1;
  taskCategorySequenceDragState.isHandleActive = false;
}

function reorderTaskCategorySequenceItems(items, fromIndex, targetIndex, insertAfter) {
  if (taskCategorySequenceUtils) {
    return taskCategorySequenceUtils.reorderTaskCategorySequenceItems(items, fromIndex, targetIndex, insertAfter);
  }

  if (
    !Array.isArray(items)
    || !Number.isInteger(fromIndex)
    || !Number.isInteger(targetIndex)
    || fromIndex < 0
    || targetIndex < 0
    || fromIndex >= items.length
    || targetIndex >= items.length
    || fromIndex === targetIndex
  ) {
    return Array.isArray(items) ? items.slice() : [];
  }

  const reordered = items.slice();
  const [moved] = reordered.splice(fromIndex, 1);
  if (typeof moved === "undefined") {
    return items.slice();
  }

  let destinationIndex = targetIndex + (insertAfter ? 1 : 0);
  destinationIndex = Math.max(0, Math.min(reordered.length, destinationIndex));
  if (fromIndex < destinationIndex) {
    destinationIndex -= 1;
  }
  reordered.splice(destinationIndex, 0, moved);
  return reordered;
}

function renderTaskCategorySequencePanel(
  selectedKeys = getSelectedCategoriesFromForm(),
  categoryDraft = null
) {
  if (
    !refs.taskCategorySequencePanel
    || !refs.taskCategorySequenceList
    || !refs.taskCategorySequenceCaption
  ) {
    return;
  }

  const keys = sanitizeCategoryKeys(selectedKeys);
  refs.taskCategorySequenceList.innerHTML = "";
  if (!refs.taskCategorySequenceList.dataset.dragInit) {
    refs.taskCategorySequenceList.dataset.dragInit = "1";
    refs.taskCategorySequenceList.addEventListener("dragover", (event) => {
      if (!Number.isFinite(taskCategorySequenceDragState.fromIndex) || taskCategorySequenceDragState.fromIndex < 0) {
        return;
      }
      const target = event.target && event.target.closest
        ? event.target.closest(".task-category-sequence-item")
        : null;
      if (!target) {
        return;
      }
      event.preventDefault();
      clearTaskCategorySequenceDropIndicators();
      target.classList.add("is-drag-over");
    });
    refs.taskCategorySequenceList.addEventListener("dragleave", (event) => {
      const target = event.target && event.target.closest
        ? event.target.closest(".task-category-sequence-item")
        : null;
      if (!target) {
        return;
      }
      target.classList.remove("is-drag-over");
    });
    refs.taskCategorySequenceList.addEventListener("drop", (event) => {
      const fromIndex = Number(taskCategorySequenceDragState.fromIndex);
      clearTaskCategorySequenceDragStyles();
      const target = event.target && event.target.closest
        ? event.target.closest(".task-category-sequence-item")
        : null;
      if (!target) {
        return;
      }
      event.preventDefault();
      target.classList.remove("is-drag-over");
      const baseIndex = Number(target.dataset.index);
      if (!Number.isFinite(fromIndex) || fromIndex < 0 || !Number.isFinite(baseIndex) || baseIndex < 0) {
        return;
      }
      if (fromIndex === baseIndex) {
        return;
      }
      const rect = target.getBoundingClientRect();
      const shouldInsertAfter = event.clientY > rect.top + rect.height / 2;
      const list = Array.isArray(state.taskCategorySequenceInputs) ? state.taskCategorySequenceInputs : [];
      if (fromIndex < 0 || fromIndex >= list.length) {
        return;
      }
      state.taskCategorySequenceInputs = reorderTaskCategorySequenceItems(list, fromIndex, baseIndex, shouldInsertAfter);
      renderCategorySummary();
      persistTaskFormDraft();
    });
  }

  if (refs.taskCategorySequenceToggle) {
    refs.taskCategorySequenceToggle.disabled = !keys.length;
    refs.taskCategorySequenceToggle.checked = keys.length > 0 && state.taskCategorySequenceEnabled === true;
  }

  if (!keys.length) {
    refs.taskCategorySequencePanel.classList.add("is-hidden");
    if (refs.taskCategorySequenceBody) {
      refs.taskCategorySequenceBody.classList.add("is-hidden");
    }
    updateTaskCategorySequenceCaption([], {
      entries: [],
      sum: 0,
      remaining: 0,
      categoriesMatch: true
    });
    if (refs.taskCategorySequenceAddBtn) {
      refs.taskCategorySequenceAddBtn.disabled = true;
      refs.taskCategorySequenceAddBtn.onclick = null;
    }
    return;
  }

  refs.taskCategorySequencePanel.classList.remove("is-hidden");
  if (refs.taskCategorySequenceBody) {
    refs.taskCategorySequenceBody.classList.toggle("is-hidden", state.taskCategorySequenceEnabled !== true);
  }

  if (state.taskCategorySequenceEnabled !== true) {
    refs.taskCategorySequenceCaption.textContent = "时序分段已关闭，开启后才会启用并参与校验";
    applyAllocationCaptionStatusClass(refs.taskCategorySequenceCaption, "");
    if (refs.taskCategorySequenceAddBtn) {
      refs.taskCategorySequenceAddBtn.disabled = true;
      refs.taskCategorySequenceAddBtn.onclick = null;
    }
    return;
  }

  const totalMinutes = getTaskDurationMinutesFromForm();
  const resolvedCategoryDraft = categoryDraft && typeof categoryDraft === "object"
    ? categoryDraft
    : getCategoryAllocationDraftForForm(keys, totalMinutes);
  const sequenceDraft = getCategorySequenceDraftForForm(keys, totalMinutes, resolvedCategoryDraft.allocations);
  updateTaskCategorySequenceCaption(keys, sequenceDraft);

  if (refs.taskCategorySequenceAddBtn) {
    refs.taskCategorySequenceAddBtn.disabled = false;
    refs.taskCategorySequenceAddBtn.onclick = () => {
      const defaultKey = keys[0];
      state.taskCategorySequenceInputs.push({
        key: defaultKey,
        minutes: "0"
      });
      renderTaskCategorySequencePanel(keys, getCategoryAllocationDraftForForm(keys, getTaskDurationMinutesFromForm()));
      persistTaskFormDraft();
    };
  }

  state.taskCategorySequenceInputs.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "task-category-sequence-item";
    row.dataset.index = String(index);
    row.draggable = true;
    row.addEventListener("dragstart", (event) => {
      const currentIndex = Number(row.dataset.index);
      if (
        taskCategorySequenceDragState.isHandleActive !== true
        || taskCategorySequenceDragState.fromIndex !== currentIndex
      ) {
        event.preventDefault();
        return;
      }
      row.classList.add("is-dragging");
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", String(currentIndex));
      }
    });
    row.addEventListener("dragend", () => {
      clearTaskCategorySequenceDragStyles();
    });

    const dragHandle = document.createElement("button");
    dragHandle.type = "button";
    dragHandle.className = "secondary task-category-sequence-drag-handle";
    dragHandle.textContent = "拖拽";
    dragHandle.setAttribute("aria-label", "拖拽调整顺序");
    dragHandle.title = "拖拽排序";
    dragHandle.style.cursor = "grab";
    const activateDragHandle = () => {
      taskCategorySequenceDragState.fromIndex = index;
      taskCategorySequenceDragState.isHandleActive = true;
    };
    const deactivateDragHandle = () => {
      if (!row.classList.contains("is-dragging")) {
        taskCategorySequenceDragState.fromIndex = -1;
      }
      taskCategorySequenceDragState.isHandleActive = false;
    };
    dragHandle.addEventListener("mousedown", activateDragHandle);
    dragHandle.addEventListener("mouseup", deactivateDragHandle);
    dragHandle.addEventListener("blur", deactivateDragHandle);

    const select = document.createElement("select");
    select.className = "task-category-sequence-select";
    keys.forEach((key, keyIndex) => {
      const option = document.createElement("option");
      option.value = key;
      option.textContent = getCategoryLabelByKey(key);
      option.style.background = getCategoryColorByKey(key, keyIndex);
      if (item.key === key) {
        option.selected = true;
      }
      select.appendChild(option);
    });
    select.addEventListener("change", (event) => {
      state.taskCategorySequenceInputs[index].key = normalizeCategoryKey(event.target.value);
      renderTaskCategorySequencePanel(keys, getCategoryAllocationDraftForForm(keys, getTaskDurationMinutesFromForm()));
      persistTaskFormDraft();
    });
    const minutesInput = document.createElement("input");
    minutesInput.className = "task-category-sequence-input";
    minutesInput.type = "number";
    minutesInput.min = "0";
    minutesInput.step = "1";
    minutesInput.inputMode = "numeric";
    minutesInput.value = item.minutes;
    minutesInput.addEventListener("input", (event) => {
      state.taskCategorySequenceInputs[index].minutes = event.target.value;
      updateTaskCategorySequenceCaption(
        keys,
        getCategorySequenceDraftForForm(keys, getTaskDurationMinutesFromForm(), getCategoryAllocationDraftForForm(keys, getTaskDurationMinutesFromForm()).allocations)
      );
      persistTaskFormDraft();
    });
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "secondary task-category-sequence-remove-btn";
    removeBtn.textContent = "\u5220\u9664";
    removeBtn.disabled = state.taskCategorySequenceInputs.length <= 1;
    removeBtn.addEventListener("click", () => {
      state.taskCategorySequenceInputs.splice(index, 1);
      renderTaskCategorySequencePanel(keys, getCategoryAllocationDraftForForm(keys, getTaskDurationMinutesFromForm()));
      persistTaskFormDraft();
    });

    row.appendChild(dragHandle);
    row.appendChild(select);
    row.appendChild(minutesInput);
    row.appendChild(removeBtn);
    refs.taskCategorySequenceList.appendChild(row);
  });
}

function setTaskCategoryAllocationInputsToForm(allocationInputs, categoryKeys = getSelectedCategoriesFromForm()) {
  const selected = sanitizeCategoryKeys(categoryKeys);
  state.taskCategoryAllocationInputs = sanitizeTaskCategoryAllocationInputs(allocationInputs, selected);
  ensureCategoryAllocationInputDefaults(selected, getTaskDurationMinutesFromForm());
}

function setTaskCategorySequenceInputsToForm(
  sequenceInputs,
  categoryKeys = getSelectedCategoriesFromForm(),
  categoryAllocations = null
) {
  const selected = sanitizeCategoryKeys(categoryKeys);
  const totalMinutes = getTaskDurationMinutesFromForm();
  const baseAllocations = categoryAllocations && typeof categoryAllocations === "object"
    ? categoryAllocations
    : getCategoryAllocationDraftForForm(selected, totalMinutes).allocations;
  state.taskCategorySequenceInputs = sanitizeTaskCategorySequenceInputs(sequenceInputs, selected);
  ensureTaskCategorySequenceInputDefaults(selected, totalMinutes, baseAllocations);
}

function setTaskCategorySequenceEnabled(
  enabled,
  {
    skipRender = false,
    skipPersist = false,
    selectedKeys = null,
    categoryDraft = null
  } = {}
) {
  state.taskCategorySequenceEnabled = enabled === true;
  if (refs.taskCategorySequenceToggle) {
    refs.taskCategorySequenceToggle.checked = state.taskCategorySequenceEnabled;
  }

  if (!skipRender) {
    const keys = Array.isArray(selectedKeys) ? selectedKeys : getSelectedCategoriesFromForm();
    const draft = categoryDraft && typeof categoryDraft === "object"
      ? categoryDraft
      : getCategoryAllocationDraftForForm(keys, getTaskDurationMinutesFromForm());
    renderTaskCategorySequencePanel(keys, draft);
  }

  if (!skipPersist) {
    persistTaskFormDraft();
  }
}

function setTaskSubcategoryAllocationInputsToForm(
  allocationInputs,
  subcategorySelections = state.taskSubcategorySelections,
  categoryKeys = getSelectedCategoriesFromForm()
) {
  const selected = sanitizeCategoryKeys(categoryKeys);
  state.taskSubcategoryAllocationInputs = sanitizeTaskSubcategoryAllocationInputs(
    allocationInputs,
    subcategorySelections,
    selected
  );
}

function getTaskCategoryAllocationsForSubmit(categoryKeys, totalMinutes) {
  const selected = sanitizeCategoryKeys(categoryKeys);
  const total = Math.max(0, Math.round(totalMinutes));
  const draft = getCategoryAllocationDraftForForm(selected, total);
  if (selected.length > 1 && !draft.isValid) {
    return {
      allocations: null,
      message: `大类分配需等于总时长（当前总时长 ${formatDuration(draft.total)}，已分配 ${formatDuration(draft.sum)}）。`
    };
  }
  return {
    allocations: normalizeMinuteAllocationMap(draft.allocations, selected, total),
    message: ""
  };
}

function getTaskCategorySequenceForSubmit(categoryKeys, totalMinutes, categoryAllocations) {
  const selected = sanitizeCategoryKeys(categoryKeys);
  const total = Math.max(0, Math.round(totalMinutes));
  const normalizedCategoryAllocations = normalizeMinuteAllocationMap(categoryAllocations, selected, total);
  if (state.taskCategorySequenceEnabled !== true) {
    return {
      sequence: sanitizeTaskCategorySequence([], selected, total, normalizedCategoryAllocations),
      message: ""
    };
  }
  const draft = getCategorySequenceDraftForForm(selected, total, normalizedCategoryAllocations);
  if (!draft.entries.length) {
    return {
      sequence: null,
      message: "请至少填写一个类别时序分段。"
    };
  }
  if (draft.sum !== total) {
    return {
      sequence: null,
      message: `类别时序分段需等于总时长（当前总时长 ${formatDuration(total)}，已分配 ${formatDuration(draft.sum)}）。`
    };
  }
  if (!draft.categoriesMatch) {
    return {
      sequence: null,
      message: "类别时序分段汇总需与“类别时长分配”一致。"
    };
  }

  return {
    sequence: sanitizeTaskCategorySequence(draft.entries, selected, total, normalizedCategoryAllocations),
    message: ""
  };
}

function getTaskSubcategoryAllocationsForSubmit(subcategorySelections, categoryAllocations) {
  const selections = sanitizeTaskSubcategorySelections(subcategorySelections, Object.keys(categoryAllocations || {}));
  const result = {};

  for (const [groupKey, subcategoryKeys] of Object.entries(selections)) {
    const keys = Array.isArray(subcategoryKeys) ? subcategoryKeys : [];
    if (!keys.length) {
      continue;
    }

    const groupTotal = categoryAllocations && Number.isFinite(categoryAllocations[groupKey])
      ? categoryAllocations[groupKey]
      : 0;
    const draft = getSubcategoryAllocationDraftForForm(groupKey, keys, groupTotal);
    if (keys.length > 1 && !draft.isValid) {
      return {
        allocations: null,
        message: `${getCategoryLabelByKey(groupKey)} 的小类分配需等于该大类时长（当前 ${formatDuration(draft.total)}，已分配 ${formatDuration(draft.sum)}）。`
      };
    }

    result[groupKey] = normalizeMinuteAllocationMap(draft.allocations, keys, groupTotal);
  }

  return {
    allocations: result,
    message: ""
  };
}

function getSelectedTaskSubcategoriesFromForm() {
  return sanitizeTaskSubcategorySelections(
    state.taskSubcategorySelections,
    getSelectedCategoriesFromForm()
  );
}

function getSelectedTaskSubcategoryDetailsFromForm() {
  return sanitizeTaskSubcategoryDetailSelections(
    state.taskSubcategoryDetailSelections,
    getSelectedTaskSubcategoriesFromForm(),
    getSelectedCategoriesFromForm()
  );
}

function setSelectedTaskSubcategoriesToForm(subcategorySelections, categoryKeys = getSelectedCategoriesFromForm()) {
  state.taskSubcategorySelections = sanitizeTaskSubcategorySelections(subcategorySelections, categoryKeys);
  state.taskSubcategoryDetailSelections = sanitizeTaskSubcategoryDetailSelections(
    state.taskSubcategoryDetailSelections,
    state.taskSubcategorySelections,
    categoryKeys
  );
  state.taskSubcategoryAllocationInputs = sanitizeTaskSubcategoryAllocationInputs(
    state.taskSubcategoryAllocationInputs,
    state.taskSubcategorySelections,
    categoryKeys
  );
}

function setSelectedTaskSubcategoryDetailsToForm(
  detailSelections,
  subcategorySelections = state.taskSubcategorySelections,
  categoryKeys = getSelectedCategoriesFromForm()
) {
  state.taskSubcategoryDetailSelections = sanitizeTaskSubcategoryDetailSelections(
    detailSelections,
    subcategorySelections,
    categoryKeys
  );
}

function renderCategorySummary() {
  const selected = getSelectedCategoriesFromForm();
  const totalMinutes = getTaskDurationMinutesFromForm();
  const categoryDraft = getCategoryAllocationDraftForForm(selected, totalMinutes);
  renderTaskCategoryAllocationPanel(selected, categoryDraft);
  renderTaskCategorySequencePanel(selected, categoryDraft);
  renderTaskSubcategoryPanel(selected);
  if (!refs.taskCategorySummary) {
    return;
  }

  if (!selected.length) {
    refs.taskCategorySummary.textContent = "\u8BF7\u9009\u62E9\u4EFB\u52A1\u7C7B\u522B";
    refs.taskCategorySummary.classList.add("is-empty");
    return;
  }

  refs.taskCategorySummary.textContent = selected.map((key) => getCategoryLabelByKey(key)).join(" / ");
  refs.taskCategorySummary.classList.remove("is-empty");
}

function renderTaskSubcategoryPanel(selectedKeys = getSelectedCategoriesFromForm()) {
  if (!refs.taskSubcategoryPanel || !refs.taskSubcategoryGroups || !refs.taskSubcategoryCaption) {
    return;
  }

  const normalizedSelectedKeys = sanitizeCategoryKeys(selectedKeys);
  const isCategoryPickerOpen = !refs.taskCategoryPicker || refs.taskCategoryPicker.open;
  const groupMap = new Map(getTaskCategoryGroups().map((group) => [group.key, group]));
  const groups = normalizedSelectedKeys
    .map((key) => groupMap.get(key))
    .filter(Boolean);
  const categoryDraft = getCategoryAllocationDraftForForm(
    normalizedSelectedKeys,
    getTaskDurationMinutesFromForm()
  );

  refs.taskSubcategoryPanel.classList.toggle("is-hidden", groups.length === 0 || !isCategoryPickerOpen);
  refs.taskSubcategoryGroups.innerHTML = "";

  if (!groups.length) {
    refs.taskSubcategoryCaption.textContent = "选择上方大类后显示";
    return;
  }

  if (!isCategoryPickerOpen) {
    refs.taskSubcategoryCaption.textContent = "展开“任务类别”后显示";
    return;
  }

  refs.taskSubcategoryCaption.textContent = `当前显示 ${groups.length} 个大类的小类`;

  groups.forEach((group, index) => {
    const section = document.createElement("section");
    section.className = "task-subcategory-group";
    section.style.setProperty("--task-subcategory-accent", getCategoryColorByKey(group.key, index));

    const heading = document.createElement("div");
    heading.className = "task-subcategory-group-head";

    const title = document.createElement("strong");
    title.textContent = `${group.icon} ${group.label}`;

    const hint = document.createElement("span");
    hint.textContent = `${group.subcategories.length} 个小类`;

    heading.appendChild(title);
    heading.appendChild(hint);

    const chipWrap = document.createElement("div");
    chipWrap.className = "task-subcategory-chip-wrap";
    const selectedSubcategories = getSelectedTaskSubcategoriesForGroup(group.key);

    group.subcategories.forEach((item) => {
      const chip = document.createElement("button");
      const selected = selectedSubcategories.includes(item.key);
      chip.type = "button";
      chip.className = "task-subcategory-chip";
      chip.classList.toggle("is-active", selected);
      chip.setAttribute("aria-pressed", selected ? "true" : "false");
      chip.textContent = item.label;
      chip.addEventListener("click", () => {
        toggleTaskSubcategorySelection(group.key, item.key);
      });
      chipWrap.appendChild(chip);
    });

    const groupTotalMinutes = categoryDraft.allocations[group.key] || 0;
    const selectedSubcategorySet = new Set(selectedSubcategories);
    const selectedSubcategoryOptions = group.subcategories.filter((item) => selectedSubcategorySet.has(item.key));
    const subcategoryDraft = getSubcategoryAllocationDraftForForm(
      group.key,
      selectedSubcategoryOptions.map((item) => item.key),
      groupTotalMinutes
    );

    section.appendChild(heading);
    section.appendChild(chipWrap);

    if (selectedSubcategoryOptions.length > 0) {
      const detailWrap = document.createElement("div");
      detailWrap.className = "task-subdetail-wrap";
      let hasDetailBlocks = false;

      selectedSubcategoryOptions.forEach((option) => {
        const detailOptions = getTaskSubcategoryDetailsByKeys(group.key, option.key);
        if (!detailOptions.length) {
          return;
        }
        hasDetailBlocks = true;

        const block = document.createElement("section");
        block.className = "task-subdetail-group";

        const blockTitle = document.createElement("div");
        blockTitle.className = "task-subdetail-title";
        blockTitle.textContent = `${option.label} · 细分`;

        const chips = document.createElement("div");
        chips.className = "task-subdetail-chip-wrap";
        const selectedDetails = new Set(getSelectedTaskSubcategoryDetailsForSubcategory(group.key, option.key));

        detailOptions.forEach((detail) => {
          const chip = document.createElement("button");
          const selected = selectedDetails.has(detail.key);
          chip.type = "button";
          chip.className = "task-subdetail-chip";
          chip.classList.toggle("is-active", selected);
          chip.setAttribute("aria-pressed", selected ? "true" : "false");
          chip.textContent = detail.label;
          chip.addEventListener("click", () => {
            toggleTaskSubcategoryDetailSelection(group.key, option.key, detail.key);
          });
          chips.appendChild(chip);
        });

        block.appendChild(blockTitle);
        block.appendChild(chips);
        detailWrap.appendChild(block);
      });

      if (hasDetailBlocks) {
        section.appendChild(detailWrap);
      }
    }

    if (selectedSubcategoryOptions.length > 0) {
      const allocationWrap = document.createElement("div");
      allocationWrap.className = "task-subcategory-allocation";

      const caption = document.createElement("p");
      caption.className = "task-subcategory-allocation-caption";
      const updateCaption = () => {
        const latestDraft = getSubcategoryAllocationDraftForForm(
          group.key,
          selectedSubcategoryOptions.map((item) => item.key),
          categoryDraft.allocations[group.key] || 0
        );

        if (selectedSubcategoryOptions.length === 1) {
          caption.textContent = `单个小类自动分配 ${formatDuration(latestDraft.total)}`;
          applyAllocationCaptionStatusClass(caption, "ok");
          return;
        }
        if (latestDraft.remaining === 0) {
          caption.textContent = `小类已分配完成：${formatDuration(latestDraft.sum)} / ${formatDuration(latestDraft.total)}`;
          applyAllocationCaptionStatusClass(caption, "ok");
          return;
        }
        if (latestDraft.remaining > 0) {
          caption.textContent = `小类还需分配 ${formatDuration(latestDraft.remaining)}（大类总额 ${formatDuration(latestDraft.total)}）`;
          applyAllocationCaptionStatusClass(caption, "warn");
          return;
        }
        caption.textContent = `小类超出 ${formatDuration(Math.abs(latestDraft.remaining))}，请调回 ${formatDuration(latestDraft.total)}`;
        applyAllocationCaptionStatusClass(caption, "error");
      };
      updateCaption();
      allocationWrap.appendChild(caption);

      if (selectedSubcategoryOptions.length > 1) {
        const inputElements = {};

        selectedSubcategoryOptions.forEach((option) => {
          const row = document.createElement("div");
          row.className = "task-subcategory-allocation-row";

          const label = document.createElement("label");
          label.textContent = option.label;

          const inputWrap = document.createElement("span");
          inputWrap.className = "task-category-allocation-input-wrap";

          const input = document.createElement("input");
          inputElements[option.key] = input;
          input.type = "number";
          input.min = "0";
          input.step = "1";
          input.inputMode = "numeric";
          input.value = String(subcategoryDraft.allocations[option.key] || 0);
          input.addEventListener("input", (event) => {
            if (!Object.prototype.hasOwnProperty.call(state.taskSubcategoryAllocationInputs, group.key)) {
              state.taskSubcategoryAllocationInputs[group.key] = {};
            }
            state.taskSubcategoryAllocationInputs[group.key][option.key] = event.target.value;

            const subKeys = selectedSubcategoryOptions.map((item) => item.key);
            if (subKeys.length >= 2) {
              let targetKey = null;
              // Find the last key that is not the currently edited key
              for (let i = subKeys.length - 1; i >= 0; i--) {
                if (subKeys[i] !== option.key) {
                  targetKey = subKeys[i];
                  break;
                }
              }
              if (targetKey) {
                let sumWithoutTarget = 0;
                subKeys.forEach((k) => {
                  if (k !== targetKey) {
                    const val = normalizeMinutesInputValue(state.taskSubcategoryAllocationInputs[group.key][k]);
                    sumWithoutTarget += val === null ? 0 : val;
                  }
                });
                // Recalculate category draft to get latest allocations
                const currentCategoryDraft = getCategoryAllocationDraftForForm(normalizedSelectedKeys, getTaskDurationMinutesFromForm());
                const currentGroupTotal = currentCategoryDraft.allocations[group.key] || 0;
                let remaining = currentGroupTotal - sumWithoutTarget;
                if (remaining < 0) remaining = 0;
                
                // Only update if changed
                if (state.taskSubcategoryAllocationInputs[group.key][targetKey] !== String(remaining)) {
                  state.taskSubcategoryAllocationInputs[group.key][targetKey] = String(remaining);
                  if (inputElements[targetKey]) {
                    inputElements[targetKey].value = String(remaining);
                  }
                }
              }
            }

            updateCaption();
            persistTaskFormDraft();
          });

          const unit = document.createElement("span");
          unit.textContent = "m";

          inputWrap.appendChild(input);
          inputWrap.appendChild(unit);
          row.appendChild(label);
          row.appendChild(inputWrap);
          allocationWrap.appendChild(row);
        });
      }

      section.appendChild(allocationWrap);
    }

    refs.taskSubcategoryGroups.appendChild(section);
  });
}

function createDefaultTaskCategorySubcategoryConfig() {
  return Object.fromEntries(
    TASK_CATEGORY_GROUPS.map((group) => [
      group.key,
      group.subcategories.map((item) => ({
        key: item.key,
        label: item.label,
        keywords: Array.isArray(item.keywords) ? [...item.keywords] : [],
        details: normalizeTaskCategorySubcategoryDetails(
          item.key,
          item.details,
          Array.isArray(item.details) ? item.details : []
        )
      }))
    ])
  );
}

function getBaseTaskCategoryGroupByKey(groupKey) {
  return TASK_CATEGORY_GROUPS.find((group) => group.key === groupKey) || null;
}

function normalizeTaskCategorySubcategoryDetails(subcategoryKey, details, fallbackDetails = []) {
  const fallback = Array.isArray(fallbackDetails) ? fallbackDetails : [];
  const source = Array.isArray(details) ? details : fallback;
  const usedKeys = new Set();
  const normalized = [];

  source.forEach((item, index) => {
    if (!item || typeof item !== "object") {
      return;
    }
    const label = normalizeCategoryLabel(item.label, `细分${index + 1}`);
    const seed = item.key || `${subcategoryKey}_${label}`;
    let key = normalizeCategoryKey(seed) || `${normalizeCategoryKey(subcategoryKey) || "detail"}_detail_${index + 1}`;
    let duplicateIndex = 1;
    while (usedKeys.has(key)) {
      key = `${normalizeCategoryKey(seed) || `${normalizeCategoryKey(subcategoryKey) || "detail"}_detail`}_${duplicateIndex}`;
      duplicateIndex += 1;
    }
    usedKeys.add(key);
    normalized.push({ key, label });
  });

  return normalized;
}

function normalizeTaskCategorySubcategoryConfig(groupKey, subcategories, fallbackSubcategories = []) {
  const fallback = Array.isArray(fallbackSubcategories) && fallbackSubcategories.length
    ? fallbackSubcategories
    : [{ key: `${groupKey}_other`, label: "\u5176\u4ED6", keywords: [], details: [] }];
  const source = Array.isArray(subcategories) && subcategories.length ? subcategories : fallback;
  const usedKeys = new Set();
  const normalized = [];
  const fallbackByKey = new Map(
    fallback.map((item) => [normalizeCategoryKey(item && item.key ? item.key : ""), item])
  );

  source.forEach((item, index) => {
    if (!item || typeof item !== "object") {
      return;
    }

    const label = normalizeCategoryLabel(item.label, `\u5C0F\u7C7B${index + 1}`);
    const seed = item.key || `${groupKey}_${label}`;
    let key = normalizeCategoryKey(seed) || `${groupKey}_item_${index + 1}`;
    let duplicateIndex = 1;
    while (usedKeys.has(key)) {
      key = `${normalizeCategoryKey(seed) || `${groupKey}_item`}_${duplicateIndex}`;
      duplicateIndex += 1;
    }
    usedKeys.add(key);

    const keywords = Array.isArray(item.keywords)
      ? item.keywords
        .map((keyword) => String(keyword || "").trim())
        .filter((keyword, keywordIndex, list) => keyword && list.indexOf(keyword) === keywordIndex)
        .slice(0, 8)
      : [];
    const fallbackItem = fallbackByKey.get(normalizeCategoryKey(item.key || "")) || null;
    const fallbackDetails = fallbackItem && Array.isArray(fallbackItem.details)
      ? fallbackItem.details
      : [];

    normalized.push({
      key,
      label,
      keywords,
      details: normalizeTaskCategorySubcategoryDetails(key, item.details, fallbackDetails)
    });
  });

  if (normalized.length) {
    return normalized;
  }
  return fallback.map((item) => ({
    key: normalizeCategoryKey(item.key) || createUniqueTaskCategorySubcategoryKey(groupKey, item.label, normalized),
    label: normalizeCategoryLabel(item.label, "\u5176\u4ED6"),
    keywords: Array.isArray(item.keywords) ? [...item.keywords] : [],
    details: normalizeTaskCategorySubcategoryDetails(
      normalizeCategoryKey(item.key) || `${groupKey}_other`,
      item.details,
      Array.isArray(item.details) ? item.details : []
    )
  }));
}

function loadTaskCategorySubcategoryConfig() {
  try {
    const raw = boardStorage.getItem(TASK_CATEGORY_SUBCATEGORY_CONFIG_STORAGE_KEY);
    if (!raw) {
      return createDefaultTaskCategorySubcategoryConfig();
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return createDefaultTaskCategorySubcategoryConfig();
    }

    return getNormalizedTaskCategorySubcategoryConfigSnapshot(parsed);
  } catch {
    return createDefaultTaskCategorySubcategoryConfig();
  }
}

function saveTaskCategorySubcategoryConfig(options = {}) {
  try {
    boardStorage.setItem(
      TASK_CATEGORY_SUBCATEGORY_CONFIG_STORAGE_KEY,
      JSON.stringify(getNormalizedTaskCategorySubcategoryConfigSnapshot(state.taskCategorySubcategoryConfig))
    );
  } catch {
    // ignore task category config persistence failures
  }

  if (options.skipCloudSync) {
    return;
  }
  scheduleCloudTaskSync();
}

function getNormalizedTaskCategorySubcategoryConfigSnapshot(inputConfig) {
  const fallback = createDefaultTaskCategorySubcategoryConfig();
  const source = inputConfig && typeof inputConfig === "object" ? inputConfig : {};
  const normalized = {};

  TASK_CATEGORY_GROUPS.forEach((group) => {
    normalized[group.key] = normalizeTaskCategorySubcategoryConfig(
      group.key,
      source[group.key],
      fallback[group.key]
    );
  });

  return normalized;
}

function areTaskCategorySubcategoryConfigsEqual(leftConfig, rightConfig) {
  return JSON.stringify(getNormalizedTaskCategorySubcategoryConfigSnapshot(leftConfig))
    === JSON.stringify(getNormalizedTaskCategorySubcategoryConfigSnapshot(rightConfig));
}

function getTaskCategorySubcategoriesConfigByGroupKey(groupKey) {
  const baseGroup = getBaseTaskCategoryGroupByKey(groupKey);
  if (!baseGroup) {
    return [];
  }

  const fallback = createDefaultTaskCategorySubcategoryConfig()[groupKey] || [];
  const current = state.taskCategorySubcategoryConfig && state.taskCategorySubcategoryConfig[groupKey];
  return normalizeTaskCategorySubcategoryConfig(groupKey, current, fallback);
}

function getTaskCategoryGroups() {
  return TASK_CATEGORY_GROUPS.map((group) => ({
    ...group,
    subcategories: getTaskCategorySubcategoriesConfigByGroupKey(group.key)
  }));
}

function sortTaskCategoryGroupsByCategoryOrder(groups) {
  const source = Array.isArray(groups) ? groups : [];
  if (!source.length) {
    return [];
  }

  const categoryOrderMap = new Map(
    getCategoryKeys().map((key, index) => [key, index])
  );
  const taskCategoryBaseOrderMap = new Map(
    TASK_CATEGORY_GROUPS.map((group, index) => [group.key, index])
  );

  return [...source].sort((left, right) => {
    const leftOrder = categoryOrderMap.has(left.key) ? categoryOrderMap.get(left.key) : Number.MAX_SAFE_INTEGER;
    const rightOrder = categoryOrderMap.has(right.key) ? categoryOrderMap.get(right.key) : Number.MAX_SAFE_INTEGER;
    if (leftOrder !== rightOrder) {
      return leftOrder - rightOrder;
    }

    const leftBase = taskCategoryBaseOrderMap.has(left.key) ? taskCategoryBaseOrderMap.get(left.key) : Number.MAX_SAFE_INTEGER;
    const rightBase = taskCategoryBaseOrderMap.has(right.key) ? taskCategoryBaseOrderMap.get(right.key) : Number.MAX_SAFE_INTEGER;
    return leftBase - rightBase;
  });
}

function getTaskCategoryGroupByKey(groupKey) {
  return getTaskCategoryGroups().find((group) => group.key === groupKey) || null;
}

function getTaskCategorySubcategoryByKeys(groupKey, subcategoryKey) {
  const group = getTaskCategoryGroupByKey(groupKey);
  if (!group || !Array.isArray(group.subcategories)) {
    return null;
  }
  return group.subcategories.find((item) => item.key === subcategoryKey) || null;
}

function getTaskSubcategoryDetailsByKeys(groupKey, subcategoryKey) {
  const subcategory = getTaskCategorySubcategoryByKeys(groupKey, subcategoryKey);
  if (!subcategory || !Array.isArray(subcategory.details)) {
    return [];
  }
  return normalizeTaskCategorySubcategoryDetails(subcategory.key, subcategory.details, subcategory.details);
}

function sanitizeTaskSubcategorySelections(subcategorySelections, categoryKeys = getSelectedCategoriesFromForm()) {
  const allowedCategoryKeys = new Set(sanitizeCategoryKeys(categoryKeys));
  const source = subcategorySelections && typeof subcategorySelections === "object" ? subcategorySelections : {};
  const normalized = {};

  allowedCategoryKeys.forEach((groupKey) => {
    const group = getTaskCategoryGroupByKey(groupKey);
    if (!group) {
      return;
    }

    const allowedSubcategories = new Set(group.subcategories.map((item) => item.key));
    const rawItems = Array.isArray(source[groupKey]) ? source[groupKey] : [];
    const selected = rawItems
      .map((item) => String(item || "").trim())
      .filter((item, index, list) => item && allowedSubcategories.has(item) && list.indexOf(item) === index);

    if (selected.length) {
      normalized[groupKey] = selected;
    }
  });

  return normalized;
}

function sanitizeTaskSubcategoryDetailSelections(
  detailSelections,
  subcategorySelections = state.taskSubcategorySelections,
  categoryKeys = getSelectedCategoriesFromForm()
) {
  const allowedCategoryKeys = sanitizeCategoryKeys(categoryKeys);
  const normalizedSubcategorySelections = sanitizeTaskSubcategorySelections(subcategorySelections, allowedCategoryKeys);
  const source = detailSelections && typeof detailSelections === "object" ? detailSelections : {};
  const normalized = {};

  allowedCategoryKeys.forEach((groupKey) => {
    const selectedSubcategories = Array.isArray(normalizedSubcategorySelections[groupKey])
      ? normalizedSubcategorySelections[groupKey]
      : [];
    if (!selectedSubcategories.length) {
      return;
    }

    const groupSource = source[groupKey] && typeof source[groupKey] === "object" ? source[groupKey] : {};
    const groupResult = {};

    selectedSubcategories.forEach((subcategoryKey) => {
      const allowedDetails = new Set(
        getTaskSubcategoryDetailsByKeys(groupKey, subcategoryKey).map((item) => item.key)
      );
      if (!allowedDetails.size) {
        return;
      }
      const rawItems = Array.isArray(groupSource[subcategoryKey]) ? groupSource[subcategoryKey] : [];
      const selected = rawItems
        .map((item) => String(item || "").trim())
        .filter((item, index, list) => item && allowedDetails.has(item) && list.indexOf(item) === index);
      if (selected.length) {
        groupResult[subcategoryKey] = selected;
      }
    });

    if (Object.keys(groupResult).length) {
      normalized[groupKey] = groupResult;
    }
  });

  return normalized;
}

function getSelectedTaskSubcategoriesForGroup(groupKey) {
  const selections = getSelectedTaskSubcategoriesFromForm();
  return Array.isArray(selections[groupKey]) ? selections[groupKey] : [];
}

function getSelectedTaskSubcategoryDetailsForSubcategory(groupKey, subcategoryKey) {
  const selections = getSelectedTaskSubcategoryDetailsFromForm();
  if (!selections[groupKey] || typeof selections[groupKey] !== "object") {
    return [];
  }
  return Array.isArray(selections[groupKey][subcategoryKey]) ? selections[groupKey][subcategoryKey] : [];
}

function toggleTaskSubcategorySelection(groupKey, subcategoryKey) {
  const nextSelections = { ...getSelectedTaskSubcategoriesFromForm() };
  const current = Array.isArray(nextSelections[groupKey]) ? [...nextSelections[groupKey]] : [];
  const existingIndex = current.indexOf(subcategoryKey);

  if (existingIndex >= 0) {
    current.splice(existingIndex, 1);
  } else {
    current.push(subcategoryKey);
  }

  if (current.length) {
    nextSelections[groupKey] = current;
  } else {
    delete nextSelections[groupKey];
  }

  setSelectedTaskSubcategoriesToForm(nextSelections);
  renderTaskSubcategoryPanel();
  persistTaskFormDraft();
}

function toggleTaskSubcategoryDetailSelection(groupKey, subcategoryKey, detailKey) {
  const nextSelections = getSelectedTaskSubcategoryDetailsFromForm();
  const nextGroup = nextSelections[groupKey] && typeof nextSelections[groupKey] === "object"
    ? { ...nextSelections[groupKey] }
    : {};
  const current = Array.isArray(nextGroup[subcategoryKey]) ? [...nextGroup[subcategoryKey]] : [];
  const existingIndex = current.indexOf(detailKey);

  if (existingIndex >= 0) {
    current.splice(existingIndex, 1);
  } else {
    current.push(detailKey);
  }

  if (current.length) {
    nextGroup[subcategoryKey] = current;
  } else {
    delete nextGroup[subcategoryKey];
  }

  if (Object.keys(nextGroup).length) {
    nextSelections[groupKey] = nextGroup;
  } else {
    delete nextSelections[groupKey];
  }

  setSelectedTaskSubcategoryDetailsToForm(nextSelections);
  renderTaskSubcategoryPanel();
  persistTaskFormDraft();
}

function createUniqueCategoryKey(seed = "custom") {
  const base = normalizeCategoryKey(seed) || "custom";
  const existing = new Set(getCategoryKeys());
  let candidate = base;
  let index = 1;
  while (existing.has(candidate)) {
    candidate = `${base}_${index}`;
    index += 1;
  }
  return candidate;
}

function bindCategoryManagerEvents() {
  if (refs.openCategoryManagerFormBtn) {
    refs.openCategoryManagerFormBtn.addEventListener("click", openCategoryManager);
  }
  if (refs.closeCategoryManagerBtn) {
    refs.closeCategoryManagerBtn.addEventListener("click", closeCategoryManager);
  }
  if (refs.addCategoryBtn) {
    refs.addCategoryBtn.addEventListener("click", addCategoryDefinition);
  }
  if (refs.categoryManagerList) {
    refs.categoryManagerList.addEventListener("dragover", (event) => {
      if (!state.draggingCategoryKey) {
        return;
      }
      event.preventDefault();
      const targetRow = event.target.closest(".category-manager-item");
      if (!targetRow) {
        clearCategoryManagerDragStyles();
      }
    });
    refs.categoryManagerList.addEventListener("drop", (event) => {
      if (!state.draggingCategoryKey) {
        return;
      }
      const targetRow = event.target.closest(".category-manager-item");
      if (targetRow) {
        return;
      }
      event.preventDefault();
      reorderCategoryDefinitions(state.draggingCategoryKey, "");
      state.draggingCategoryKey = "";
      clearCategoryManagerDragStyles();
      renderCategoryManager();
    });
  }
  if (refs.categoryManagerModal) {
    refs.categoryManagerModal.addEventListener("click", (event) => {
      if (event.target === refs.categoryManagerModal) {
        closeCategoryManager();
      }
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && refs.categoryManagerModal && !refs.categoryManagerModal.classList.contains("is-hidden")) {
      closeCategoryManager();
    }
  });
}

function openCategoryManager() {
  if (!refs.categoryManagerModal) {
    return;
  }
  renderCategoryManager();
  refs.categoryManagerModal.classList.remove("is-hidden");
  refs.categoryManagerModal.setAttribute("aria-hidden", "false");
}

function closeCategoryManager() {
  if (!refs.categoryManagerModal) {
    return;
  }
  refs.categoryManagerModal.classList.add("is-hidden");
  refs.categoryManagerModal.setAttribute("aria-hidden", "true");
}

function renderCategoryManager() {
  if (!refs.categoryManagerList) {
    return;
  }
  refs.categoryManagerList.innerHTML = "";
  clearCategoryManagerDragStyles();

  state.categoryDefinitions.forEach((definition) => {
    const row = document.createElement("div");
    row.className = "category-manager-item";
    row.dataset.categoryKey = definition.key;

    const colorInput = document.createElement("input");
    colorInput.type = "color";
    colorInput.className = "category-manager-color";
    colorInput.value = normalizeCategoryColor(definition.color, DEFAULT_CATEGORY_COLOR);
    colorInput.title = "类别颜色";
    colorInput.addEventListener("change", () => {
      updateCategoryDefinition(definition.key, { color: colorInput.value }, { skipManagerRerender: true });
    });

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.className = "category-manager-name";
    nameInput.maxLength = 24;
    nameInput.value = definition.label;
    nameInput.placeholder = "类别名称";
    nameInput.addEventListener("change", () => {
      updateCategoryDefinition(definition.key, { label: nameInput.value }, { skipManagerRerender: true });
    });

    const keyText = document.createElement("span");
    keyText.className = "category-manager-key";
    keyText.textContent = definition.key;

    const dragHandle = document.createElement("button");
    dragHandle.type = "button";
    dragHandle.className = "category-manager-drag-handle";
    dragHandle.textContent = "拖拽";
    dragHandle.title = "拖拽排序";
    dragHandle.setAttribute("draggable", "true");
    dragHandle.addEventListener("dragstart", (event) => {
      state.draggingCategoryKey = definition.key;
      row.classList.add("is-dragging");
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", definition.key);
      }
    });
    dragHandle.addEventListener("dragend", () => {
      state.draggingCategoryKey = "";
      clearCategoryManagerDragStyles();
    });

    const keyWrap = document.createElement("div");
    keyWrap.className = "category-manager-key-wrap";
    keyWrap.appendChild(dragHandle);
    keyWrap.appendChild(keyText);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "danger category-manager-delete";
    deleteBtn.textContent = "删除";
    deleteBtn.addEventListener("click", () => {
      deleteCategoryDefinition(definition.key);
    });

    row.addEventListener("dragover", (event) => {
      if (!state.draggingCategoryKey || state.draggingCategoryKey === definition.key) {
        return;
      }
      event.preventDefault();
      clearCategoryManagerDragStyles();
      row.classList.add("is-drag-over");
    });
    row.addEventListener("drop", (event) => {
      if (!state.draggingCategoryKey || state.draggingCategoryKey === definition.key) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      reorderCategoryDefinitions(state.draggingCategoryKey, definition.key);
      state.draggingCategoryKey = "";
      clearCategoryManagerDragStyles();
      renderCategoryManager();
    });
    row.addEventListener("dragleave", (event) => {
      if (event.currentTarget === row) {
        row.classList.remove("is-drag-over");
      }
    });

    row.appendChild(colorInput);
    row.appendChild(nameInput);
    row.appendChild(keyWrap);
    row.appendChild(deleteBtn);
    refs.categoryManagerList.appendChild(row);
  });
}

function clearCategoryManagerDragStyles() {
  if (!refs.categoryManagerList) {
    return;
  }
  refs.categoryManagerList.querySelectorAll(".category-manager-item").forEach((row) => {
    row.classList.remove("is-drag-over", "is-dragging");
  });
}

function reorderCategoryDefinitions(draggingKey, targetKey) {
  const dragKey = normalizeCategoryKey(draggingKey);
  if (!dragKey) {
    return;
  }

  const current = [...state.categoryDefinitions];
  const fromIndex = current.findIndex((item) => item.key === dragKey);
  if (fromIndex < 0) {
    return;
  }

  const [moved] = current.splice(fromIndex, 1);
  if (!targetKey) {
    current.push(moved);
  } else {
    const toIndex = current.findIndex((item) => item.key === targetKey);
    if (toIndex < 0) {
      current.push(moved);
    } else {
      current.splice(toIndex, 0, moved);
    }
  }

  const unchanged = current.every((item, index) => item.key === state.categoryDefinitions[index].key);
  if (unchanged) {
    return;
  }

  state.categoryDefinitions = current;
  saveCategoryDefinitions();
  renderCategoryChecklist();
  renderAll();
  persistTaskFormDraft();
}

function updateCategoryDefinition(key, updates, options = {}) {
  const definition = state.categoryDefinitions.find((item) => item.key === key);
  if (!definition || !updates || typeof updates !== "object") {
    return;
  }

  let changed = false;

  if (Object.prototype.hasOwnProperty.call(updates, "label")) {
    const nextLabel = normalizeCategoryLabel(updates.label, DEFAULT_CATEGORY_LABEL);
    if (nextLabel !== definition.label) {
      definition.label = nextLabel;
      changed = true;
    }
  }

  if (Object.prototype.hasOwnProperty.call(updates, "color")) {
    const nextColor = normalizeCategoryColor(updates.color, definition.color || DEFAULT_CATEGORY_COLOR);
    if (nextColor !== definition.color) {
      definition.color = nextColor;
      changed = true;
    }
  }

  if (!changed) {
    return;
  }

  saveCategoryDefinitions();
  renderCategoryChecklist();
  renderAll();
  persistTaskFormDraft();

  if (!options.skipManagerRerender) {
    renderCategoryManager();
  }
}

function hasSameCategorySequence(left, right) {
  if (!Array.isArray(left) || !Array.isArray(right) || left.length !== right.length) {
    return false;
  }
  return left.every((item, idx) => item === right[idx]);
}

function deleteCategoryDefinition(targetKey) {
  if (state.categoryDefinitions.length <= 1) {
    alert("\u81F3\u5C11\u9700\u4FDD\u7559\u4E00\u4E2A\u4EFB\u52A1\u7C7B\u522B\u3002");
    return;
  }

  const nextDefinitions = state.categoryDefinitions.filter((item) => item.key !== targetKey);
  if (!nextDefinitions.length) {
    return;
  }

  const fallbackKey = getDefaultCategoryKey(nextDefinitions);
  let remappedTaskCount = 0;

  state.tasks = state.tasks.map((task) => {
    const currentCategories = sanitizeCategoryKeys(Array.isArray(task.categories) ? task.categories : [task.category]);
    const nextCategories = sanitizeCategoryKeys(currentCategories, nextDefinitions);
    if (!nextCategories.length) {
      nextCategories.push(fallbackKey);
    }
    const nextSubcategories = sanitizeTaskSubcategorySelections(task.subcategories, nextCategories);
    const durationMinutes = getTaskDurationMinutes(task);
    const nextCategoryAllocations = sanitizeTaskCategoryAllocations(
      task.categoryAllocations,
      nextCategories,
      durationMinutes
    );
    const nextSubcategoryAllocations = sanitizeTaskSubcategoryAllocations(
      task.subcategoryAllocations,
      nextSubcategories,
      nextCategories,
      nextCategoryAllocations
    );
    const nextCategorySequence = sanitizeTaskCategorySequence(
      task.categorySequence,
      nextCategories,
      durationMinutes,
      nextCategoryAllocations
    );
    const nextSubcategoryDetails = sanitizeTaskSubcategoryDetailSelections(
      task.subcategoryDetails,
      nextSubcategories,
      nextCategories
    );
    const categoriesUnchanged = hasSameCategorySequence(currentCategories, nextCategories);
    const subcategoriesUnchanged = JSON.stringify(task.subcategories || {}) === JSON.stringify(nextSubcategories);
    const subcategoryDetailsUnchanged = JSON.stringify(task.subcategoryDetails || {}) === JSON.stringify(nextSubcategoryDetails);
    const categoryAllocationsUnchanged = JSON.stringify(task.categoryAllocations || {}) === JSON.stringify(nextCategoryAllocations);
    const subcategoryAllocationsUnchanged = JSON.stringify(task.subcategoryAllocations || {}) === JSON.stringify(nextSubcategoryAllocations);
    const categorySequenceUnchanged = JSON.stringify(task.categorySequence || []) === JSON.stringify(nextCategorySequence);
    if (
      categoriesUnchanged
      && subcategoriesUnchanged
      && subcategoryDetailsUnchanged
      && categoryAllocationsUnchanged
      && subcategoryAllocationsUnchanged
      && categorySequenceUnchanged
    ) {
      return task;
    }
    remappedTaskCount += 1;
    return {
      ...task,
      categories: nextCategories,
      categoryAllocations: nextCategoryAllocations,
      categorySequence: nextCategorySequence,
      subcategories: nextSubcategories,
      subcategoryDetails: nextSubcategoryDetails,
      subcategoryAllocations: nextSubcategoryAllocations
    };
  });

  state.categoryDefinitions = nextDefinitions;
  saveCategoryDefinitions();
  saveTasks();

  renderCategoryChecklist();
  renderCategoryManager();
  renderAll();
  persistTaskFormDraft();

  if (remappedTaskCount > 0) {
    alert(`\u5DF2\u5220\u9664\u7C7B\u522B\uFF0C\u5E76\u5C06 ${remappedTaskCount} \u6761\u4EFB\u52A1\u81EA\u52A8\u5F52\u7C7B\u5230\u201C${getCategoryLabelByKey(fallbackKey)}\u201D\u3002`);
  }
}

function addCategoryDefinition() {
  const key = createUniqueCategoryKey("custom");
  const nextIndex = state.categoryDefinitions.length + 1;
  state.categoryDefinitions.push({
    key,
    label: `\uD83E\uDDE9 \u65B0\u7C7B\u522B${nextIndex}`,
    color: PIE_COLORS[state.categoryDefinitions.length % PIE_COLORS.length] || DEFAULT_CATEGORY_COLOR
  });

  saveCategoryDefinitions();
  renderCategoryChecklist();
  renderCategoryManager();
  renderAll();
  persistTaskFormDraft();

  if (refs.categoryManagerList) {
    const lastRowInput = refs.categoryManagerList.querySelector(`.category-manager-item[data-category-key="${key}"] .category-manager-name`);
    if (lastRowInput) {
      lastRowInput.focus();
      lastRowInput.select();
    }
  }
}

function normalizeTask(input) {
  if (!input || typeof input !== "object") {
    return null;
  }

  const categories = sanitizeCategoryKeys(
    Array.isArray(input.categories) ? input.categories : [input.category]
  );
  const normalizedCategories = categories.length ? categories : [getDefaultCategoryKey()];

  const sessions = normalizeTaskSessions(
    input.sessions,
    input.startAt || input.start || "",
    input.endAt || input.end || ""
  );
  const startAt = sessions.length ? sessions[0].startAt : "";
  const endAt = sessions.length ? sessions[sessions.length - 1].endAt : "";
  const durationMinutes = sessions.reduce(
    (sum, session) => sum + getDurationMinutes(session.startAt, session.endAt),
    0
  );
  const status = sanitizeTaskStatus(input.status);
  const priority = PRIORITY_MAP[input.priority] ? input.priority : "important_not_urgent";
  const importanceScore = priority === "important_not_urgent" ? normalizeImportanceScore(input.importanceScore) : null;
  const easeScore = normalizeEaseScore(input.easeScore);
  const optionalTagTouched = input.optionalTagTouched === true;

  let mood = sanitizeMoodKey(input.mood);
  let moodScore = mood ? normalizeMoodScore(input.moodScore) : "";
  let process = sanitizeProcessKey(input.process);
  let processScore = process ? normalizeMoodScore(input.processScore) : "";

  if (!optionalTagTouched) {
    mood = "";
    moodScore = "";
    process = "";
    processScore = "";
  }

  const categoryAllocations = sanitizeTaskCategoryAllocations(
    input.categoryAllocations,
    normalizedCategories,
    durationMinutes
  );
  const categorySequence = sanitizeTaskCategorySequence(
    input.categorySequence,
    normalizedCategories,
    durationMinutes,
    categoryAllocations
  );
  const subcategories = sanitizeTaskSubcategorySelections(input.subcategories, normalizedCategories);
  const subcategoryAllocations = sanitizeTaskSubcategoryAllocations(
    input.subcategoryAllocations,
    subcategories,
    normalizedCategories,
    categoryAllocations
  );
  const subcategoryDetails = sanitizeTaskSubcategoryDetailSelections(
    input.subcategoryDetails,
    subcategories,
    normalizedCategories
  );
  const deletedAt = normalizeDeletedAt(input.deletedAt);
  const archivedAt = status === "archived"
    ? normalizeArchivedAt(input.archivedAt || input.updatedAt || input.createdAt || Date.now())
    : 0;
  const deletedFromStatus = deletedAt > 0
    ? sanitizeTaskStatus(input.deletedFromStatus || status)
    : "";

  return {
    id: String(input.id || createTaskId()),
    name: String(input.name || "").trim(),
    priority,
    importanceLevel: priority === "important_not_urgent"
      ? importanceLevelForScore(importanceScore) || sanitizeImportanceLevel(input.importanceLevel)
      : "",
    ...(importanceScore === null ? {} : { importanceScore }),
    urgentLevel: priority === "important_urgent" ? sanitizeUrgentLevel(input.urgentLevel) : "",
    mood,
    moodScore,
    ...(easeScore === null ? {} : { easeScore }),
    process,
    processScore,
    optionalTagTouched,
    autoUrgentEscalation: input.autoUrgentEscalation === true,
    detail: String(input.detail || "").trim(),
    startAt,
    endAt,
    sessions,
    categories: normalizedCategories,
    categoryAllocations,
    categorySequence,
    subcategories,
    subcategoryDetails,
    subcategoryAllocations,
    status,
    archivedAt,
    deletedAt,
    deletedFromStatus
  };
}

function normalizeArchivedAt(value) {
  const numeric = Number(value);
  if (Number.isFinite(numeric) && numeric > 0) {
    return Math.round(numeric);
  }
  const parsed = parseDateTime(value);
  if (parsed) {
    return parsed.getTime();
  }
  return 0;
}

function normalizeDeletedAt(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric <= 0) {
    return 0;
  }
  return Math.round(numeric);
}

function sanitizeTaskStatus(value) {
  return isTaskStatusValue(value) ? value : "todo";
}

function isTaskStatusValue(value) {
  return Object.prototype.hasOwnProperty.call(STATUS_LABELS, value);
}

function isTaskInTrash(task) {
  return Boolean(task && normalizeDeletedAt(task.deletedAt) > 0);
}

function sanitizeImportanceLevel(value) {
  if (Object.prototype.hasOwnProperty.call(IMPORTANCE_LEVEL_MAP, value)) {
    return value;
  }
  return DEFAULT_IMPORTANCE_LEVEL;
}

function sanitizeUrgentLevel(value) {
  if (Object.prototype.hasOwnProperty.call(URGENT_LEVEL_MAP, value)) {
    return value;
  }
  return DEFAULT_URGENT_LEVEL;
}

function sanitizeMoodKey(value) {
  if (Object.prototype.hasOwnProperty.call(MOOD_MAP, value)) {
    return value;
  }
  return DEFAULT_MOOD;
}

function sanitizeProcessKey(value) {
  if (Object.prototype.hasOwnProperty.call(PROCESS_MAP, value)) {
    return value;
  }
  return DEFAULT_PROCESS;
}

function normalizeMoodScore(value) {
  if (value === "" || value === null || typeof value === "undefined") {
    return "";
  }

  const numeric = Number(value);
  if (!Number.isFinite(numeric)) {
    return "";
  }

  const rounded = Math.round(numeric);
  if (rounded < 0) {
    return 0;
  }
  if (rounded > 100) {
    return 100;
  }
  return rounded;
}

function normalizeImportanceScore(value) {
  const score = Number(value);
  return Number.isInteger(score) && score >= IMPORTANCE_LEVEL_MIN_SCORES.level4 && score <= 100 ? score : null;
}

function normalizeEaseScore(value) {
  const score = typeof value === "string" && value.trim() ? Number(value) : value;
  return Number.isInteger(score) && score >= 0 && score <= 100 ? score : null;
}

function easeZoneForScore(score) {
  return score === null ? "" : EASE_ZONES.find(([minimum]) => score >= minimum)[1];
}

function renderTaskEaseZone() {
  const input = refs.taskEaseScore;
  const invalid = !input.validity.valid;
  input.setAttribute("aria-invalid", String(invalid));
  refs.taskEaseZone.value = invalid ? "请输入 0–100 的整数" : easeZoneForScore(normalizeEaseScore(input.valueAsNumber));
}

function setTaskEaseScore(score) {
  refs.taskEaseScore.value = score ?? "";
  renderTaskEaseZone();
}

function importanceLevelForScore(score) {
  if (score === null) return "";
  return Object.keys(IMPORTANCE_LEVEL_MIN_SCORES).find(level => score >= IMPORTANCE_LEVEL_MIN_SCORES[level]) || "";
}

function setImportanceScoreToForm(score, legacyLevel) {
  refs.taskImportanceScore.value = score ?? "";
  refs.taskImportanceScore.dataset.legacyLevel = legacyLevel ? sanitizeImportanceLevel(legacyLevel) : "";
  renderImportanceScore();
}

function renderImportanceScore(requireScore = false) {
  const input = refs.taskImportanceScore;
  const score = normalizeImportanceScore(input.valueAsNumber);
  const invalid = input.validity.badInput || (score === null && (requireScore || input.value !== ""));
  input.setAttribute("aria-invalid", String(invalid));
  const level = importanceLevelForScore(score);
  const legacyLevel = input.dataset.legacyLevel;
  const activeLevel = invalid ? "" : level || legacyLevel;
  for (const button of refs.taskImportanceButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.importanceLevel === activeLevel));
  }
  if (invalid) {
    refs.taskImportanceResult.textContent = "请输入 80–100 的整数";
  } else if (level) {
    refs.taskImportanceResult.textContent = IMPORTANCE_LEVEL_MAP[level];
  } else {
    refs.taskImportanceResult.textContent = legacyLevel ? `原等级 ${IMPORTANCE_LEVEL_MAP[legacyLevel]}` : "输入分数后显示等级";
  }
}

function getSelectedUrgentLevelFromForm() {
  let selected = DEFAULT_URGENT_LEVEL;
  refs.taskUrgentLevels.forEach((input) => {
    if (input.checked) {
      selected = input.value;
    }
  });
  return sanitizeUrgentLevel(selected);
}

function setSelectedUrgentLevelToForm(level) {
  const selected = sanitizeUrgentLevel(level);
  refs.taskUrgentLevels.forEach((input) => {
    input.checked = input.value === selected;
  });
}

function getSelectedMoodFromForm() {
  if (!refs.taskMood) {
    return DEFAULT_MOOD;
  }
  return sanitizeMoodKey(refs.taskMood.value);
}

function setSelectedMoodToForm(mood) {
  if (!refs.taskMood) {
    return;
  }
  refs.taskMood.value = sanitizeMoodKey(mood);
}

function getSelectedMoodScoreFromForm() {
  if (!refs.taskMoodScore) {
    return "";
  }
  return normalizeMoodScore(refs.taskMoodScore.value);
}

function setSelectedMoodScoreToForm(score) {
  if (!refs.taskMoodScore) {
    return;
  }
  const normalized = normalizeMoodScore(score);
  refs.taskMoodScore.value = normalized === "" ? "" : String(normalized);
}

function getSelectedProcessFromForm() {
  if (!refs.taskProcess) {
    return DEFAULT_PROCESS;
  }
  return sanitizeProcessKey(refs.taskProcess.value);
}

function setSelectedProcessToForm(process) {
  if (!refs.taskProcess) {
    return;
  }
  refs.taskProcess.value = sanitizeProcessKey(process);
}

function getSelectedProcessScoreFromForm() {
  if (!refs.taskProcessScore) {
    return "";
  }
  return normalizeMoodScore(refs.taskProcessScore.value);
}

function setSelectedProcessScoreToForm(score) {
  if (!refs.taskProcessScore) {
    return;
  }
  const normalized = normalizeMoodScore(score);
  refs.taskProcessScore.value = normalized === "" ? "" : String(normalized);
}

function setOptionalTagMode(mode) {
  const nextMode = mode === "process" ? "process" : "mood";
  state.optionalTagMode = nextMode;

  if (refs.switchMood) {
    refs.switchMood.classList.toggle("is-active", nextMode === "mood");
  }
  if (refs.switchProcess) {
    refs.switchProcess.classList.toggle("is-active", nextMode === "process");
  }
  if (refs.panelMood) {
    refs.panelMood.classList.toggle("is-hidden", nextMode !== "mood");
  }
  if (refs.panelProcess) {
    refs.panelProcess.classList.toggle("is-hidden", nextMode !== "process");
  }
}

function bindOptionalTagSwitch() {
  if (refs.switchMood) {
    refs.switchMood.addEventListener("click", () => {
      setOptionalTagMode("mood");
      persistTaskFormDraft();
    });
  }
  if (refs.switchProcess) {
    refs.switchProcess.addEventListener("click", () => {
      setOptionalTagMode("process");
      persistTaskFormDraft();
    });
  }
  setOptionalTagMode(DEFAULT_OPTIONAL_TAG_MODE);
}

function handlePriorityChange() {
  if (!refs.taskImportanceWrapper || !refs.taskUrgentWrapper || !refs.taskPriority) {
    return;
  }
  const showImportanceLevel = refs.taskPriority.value === "important_not_urgent";
  const showUrgentLevel = refs.taskPriority.value === "important_urgent";
  refs.taskImportanceWrapper.classList.toggle("is-hidden", !showImportanceLevel);
  refs.taskUrgentWrapper.classList.toggle("is-hidden", !showUrgentLevel);
  if (showImportanceLevel) {
    renderImportanceScore();
  }
  if (showUrgentLevel) {
    setSelectedUrgentLevelToForm(getSelectedUrgentLevelFromForm());
  }
}

function formatPriorityLabel(task) {
  const base = PRIORITY_MAP[task.priority] || "-";
  if (task.priority === "important_not_urgent") {
    const level = sanitizeImportanceLevel(task.importanceLevel);
    const scoreLabel = task.importanceScore == null ? "" : ` · ${task.importanceScore}分`;
    return `${base} (${IMPORTANCE_LEVEL_MAP[level]}${scoreLabel})`;
  }
  if (task.priority === "important_urgent") {
    const level = sanitizeUrgentLevel(task.urgentLevel);
    return `${base} (${URGENT_LEVEL_MAP[level]})`;
  }
  return base;
}

function getPriorityPillClassName(priority) {
  if (!Object.prototype.hasOwnProperty.call(PRIORITY_MAP, priority)) {
    return "";
  }
  return `priority-pill--${priority}`;
}

function getPriorityVisualStyle(task) {
  if (task && task.priority === "important_not_urgent") {
    const level = sanitizeImportanceLevel(task.importanceLevel);
    const levelStyleMap = {
      level1: {
        pillBackground: "rgba(255, 138, 0, 0.9)",
        pillBorder: "rgba(201, 112, 16, 0.52)",
        pillText: "#fffaf2",
        accentColor: "rgba(255, 138, 0, 0.9)"
      },
      level2: {
        pillBackground: "rgba(255, 138, 0, 0.7)",
        pillBorder: "rgba(201, 112, 16, 0.44)",
        pillText: "#fffaf2",
        accentColor: "rgba(255, 138, 0, 0.7)"
      },
      level3: {
        pillBackground: "rgba(255, 138, 0, 0.5)",
        pillBorder: "rgba(201, 112, 16, 0.34)",
        pillText: "#7a4300",
        accentColor: "rgba(255, 138, 0, 0.5)"
      },
      level4: {
        pillBackground: "rgba(255, 138, 0, 0.3)",
        pillBorder: "rgba(201, 112, 16, 0.24)",
        pillText: "#7a4300",
        accentColor: "rgba(255, 138, 0, 0.3)"
      }
    };
    return levelStyleMap[level] || levelStyleMap.level2;
  }

  switch (task && task.priority) {
    case "important_urgent":
      return { accentColor: "#f2382e" };
    case "important_not_urgent":
      return { accentColor: "#ff8a00" };
    case "not_important_urgent":
      return { accentColor: "#ffbf00" };
    case "not_important_not_urgent":
      return { accentColor: "#9fd500" };
    default:
      return { accentColor: "#c06331" };
  }
}

function applyPriorityVisualStyle(task, priorityPill, card) {
  if (!priorityPill || !card) {
    return;
  }

  const visualStyle = getPriorityVisualStyle(task);
  priorityPill.style.removeProperty("background");
  priorityPill.style.removeProperty("border-color");
  priorityPill.style.removeProperty("color");

  if (visualStyle.pillBackground) {
    priorityPill.style.background = visualStyle.pillBackground;
  }
  if (visualStyle.pillBorder) {
    priorityPill.style.borderColor = visualStyle.pillBorder;
  }
  if (visualStyle.pillText) {
    priorityPill.style.color = visualStyle.pillText;
  }

  card.style.setProperty("--task-card-accent", visualStyle.accentColor || "#c06331");
}

function formatMoodLabel(task) {
  const easeScore = normalizeEaseScore(task.easeScore);
  if (easeScore !== null) return `轻松值 ${easeScore} · ${easeZoneForScore(easeScore)}`;
  const moodKey = sanitizeMoodKey(task.mood);
  if (!moodKey) {
    return "";
  }
  const mood = MOOD_MAP[moodKey];
  const score = normalizeMoodScore(task.moodScore);
  if (score === "") {
    return mood;
  }
  return `${mood} ${score}`;
}

function formatProcessLabel(task) {
  const processKey = sanitizeProcessKey(task.process);
  if (!processKey) {
    return "";
  }
  const process = PROCESS_MAP[processKey];
  const score = normalizeMoodScore(task.processScore);
  if (score === "") {
    return process;
  }
  return `${process} ${score}`;
}

function getTaskCategories(task) {
  const categories = sanitizeCategoryKeys(
    Array.isArray(task.categories) ? task.categories : [task.category]
  );
  return categories.length ? categories : [getDefaultCategoryKey()];
}

function getTaskCategoryAllocations(task) {
  const categories = getTaskCategories(task);
  return sanitizeTaskCategoryAllocations(
    task && task.categoryAllocations,
    categories,
    getTaskDurationMinutes(task)
  );
}

function getSequentialOverlapAllocations(keys, totalAllocations, overlapMinutes, elapsedBeforeOverlapMinutes, totalMinutes) {
  const orderedKeys = Array.isArray(keys)
    ? keys.filter((key, index, list) => key && list.indexOf(key) === index)
    : [];
  const overlap = Math.max(0, Number(overlapMinutes) || 0);
  const total = Math.max(0, Number(totalMinutes) || 0);
  if (!orderedKeys.length || overlap <= 0) {
    return {};
  }

  if (total <= 0) {
    const fallback = buildEvenMinuteAllocation(orderedKeys, Math.round(overlap));
    return Object.fromEntries(orderedKeys.map((key) => [key, fallback[key] || 0]));
  }

  const source = totalAllocations && typeof totalAllocations === "object" ? totalAllocations : {};
  const result = Object.fromEntries(orderedKeys.map((key) => [key, 0]));
  let elapsed = Math.max(0, Math.min(total, Number(elapsedBeforeOverlapMinutes) || 0));
  let remaining = overlap;

  orderedKeys.forEach((key) => {
    if (remaining <= 0) {
      return;
    }

    const allocated = Math.max(0, Number(source[key]) || 0);
    if (allocated <= 0) {
      return;
    }

    if (elapsed >= allocated) {
      elapsed -= allocated;
      return;
    }

    const available = allocated - elapsed;
    const consumed = Math.min(available, remaining);
    if (consumed > 0) {
      result[key] += consumed;
      remaining -= consumed;
    }
    elapsed = 0;
  });

  if (remaining > 0) {
    const lastKey = orderedKeys[orderedKeys.length - 1];
    result[lastKey] += remaining;
  }

  return result;
}

function getTaskCategoryOverlapAllocations(task, overlapMinutes, taskElapsedBeforeOverlapMinutes = 0) {
  const categories = getTaskCategories(task);
  const overlap = Math.max(0, Number(overlapMinutes) || 0);
  if (!categories.length || overlap <= 0) {
    return {};
  }
  const result = Object.fromEntries(categories.map((key) => [key, 0]));
  const sequenceOverlapEntries = getTaskCategorySequenceOverlapEntries(
    task,
    overlap,
    taskElapsedBeforeOverlapMinutes
  );
  sequenceOverlapEntries.forEach((entry) => {
    if (Object.prototype.hasOwnProperty.call(result, entry.key)) {
      result[entry.key] += entry.minutes;
    }
  });
  return result;
}

function getPrimaryCategory(task) {
  const categories = getTaskCategories(task);
  return categories[0] || getDefaultCategoryKey();
}

function getCategoryLabels(task) {
  return getTaskCategories(task)
    .map((key) => getCategoryLabelByKey(key))
    .join(" / ");
}

function saveTasks(options = {}) {
  boardStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
  if (options.skipCloudSync) {
    return;
  }
  scheduleCloudTaskSync();
}

function getAutoUrgentLevelByTask(task, now = new Date()) {
  if (!task || task.status !== "doing") {
    return "";
  }

  const start = parseDateTime(task.startAt);
  if (!start) {
    return "";
  }

  const elapsedDays = (now.getTime() - start.getTime()) / (24 * 60 * 60 * 1000);
  if (elapsedDays < 1) {
    return "";
  }

  for (const rule of AUTO_URGENT_ESCALATION_DAY_LEVELS) {
    if (elapsedDays >= rule.minDays) {
      return rule.level;
    }
  }

  return "";
}

function applyAutoUrgentEscalation(now = new Date()) {
  let hasChange = false;

  state.tasks.forEach((task) => {
    if (isTaskInTrash(task) || isTaskArchived(task)) {
      return;
    }
    const targetLevel = getAutoUrgentLevelByTask(task, now);
    if (!targetLevel) {
      return;
    }

    const canAutoEscalate = task.priority === "important_not_urgent" || task.autoUrgentEscalation === true;
    if (!canAutoEscalate) {
      return;
    }

    const normalizedCurrentLevel = sanitizeUrgentLevel(task.urgentLevel);
    if (
      task.priority !== "important_urgent"
      || normalizedCurrentLevel !== targetLevel
      || task.autoUrgentEscalation !== true
      || task.importanceLevel
      || task.importanceScore != null
    ) {
      task.priority = "important_urgent";
      task.urgentLevel = targetLevel;
      task.importanceLevel = "";
      delete task.importanceScore;
      task.autoUrgentEscalation = true;
      hasChange = true;
    }
  });

  return hasChange;
}

function onSubmitTask(event) {
  event.preventDefault();
  if (!refs.taskEaseScore.validity.valid) {
    renderTaskEaseZone();
    refs.taskEaseScore.focus();
    return;
  }

  const categories = getSelectedCategoriesFromForm();
  const taskSubcategories = getSelectedTaskSubcategoriesFromForm();
  const selectedMood = getSelectedMoodFromForm();
  const selectedProcess = getSelectedProcessFromForm();
  const existingTask = state.tasks.find((item) => item.id === refs.taskId.value);
  const priority = refs.taskPriority.value;
  const importanceInput = refs.taskImportanceScore;
  const importanceScore = priority === "important_not_urgent" ? normalizeImportanceScore(importanceInput.valueAsNumber) : null;
  const easeScore = normalizeEaseScore(refs.taskEaseScore.valueAsNumber);
  const nextStatus = sanitizeTaskStatus(refs.taskStatus.value);
  const shouldCelebrateCompletion = Boolean(existingTask && existingTask.status !== "done" && nextStatus === "done");
  const rawSessions = getTaskSessionsFromFormRaw();
  const hasAnySessionInput = rawSessions.some((session) => session.startAt || session.endAt);
  const hasIncompleteSession = rawSessions.some((session) => {
    const hasStart = Boolean(session.startAt);
    const hasEnd = Boolean(session.endAt);
    return (hasStart || hasEnd) && (!hasStart || !hasEnd);
  });
  const hasInvalidDurationSession = rawSessions.some((session) => (
    session.startAt
    && session.endAt
    && getDurationMinutes(session.startAt, session.endAt) <= 0
  ));
  const sessions = normalizeTaskSessions(rawSessions);
  const hasSessionOverlap = sessions.some((session, index) => {
    if (index === 0) {
      return false;
    }
    const prevEnd = parseDateTime(sessions[index - 1].endAt);
    const currentStart = parseDateTime(session.startAt);
    return Boolean(prevEnd && currentStart && currentStart < prevEnd);
  });
  const firstSession = sessions[0] || { startAt: "", endAt: "" };
  const lastSession = sessions[sessions.length - 1] || firstSession;
  const task = {
    id: refs.taskId.value || createTaskId(),
    name: refs.taskName.value.trim(),
    priority,
    importanceLevel: importanceLevelForScore(importanceScore),
    ...(importanceScore === null ? {} : { importanceScore }),
    urgentLevel: priority === "important_urgent" ? getSelectedUrgentLevelFromForm() : "",
    mood: selectedMood,
    moodScore: selectedMood ? getSelectedMoodScoreFromForm() : "",
    ...(easeScore === null ? {} : { easeScore }),
    process: selectedProcess,
    processScore: selectedProcess ? getSelectedProcessScoreFromForm() : "",
    optionalTagTouched: Boolean(selectedMood || selectedProcess),
    autoUrgentEscalation: false,
    detail: refs.taskDetail.value.trim(),
    startAt: firstSession.startAt,
    endAt: lastSession.endAt,
    sessions,
    categories,
    subcategories: taskSubcategories,
    subcategoryDetails: getSelectedTaskSubcategoryDetailsFromForm(),
    status: nextStatus,
    archivedAt: nextStatus === "archived"
      ? normalizeArchivedAt(existingTask && existingTask.archivedAt) || Date.now()
      : 0,
    deletedAt: 0,
    deletedFromStatus: ""
  };

  if (
    task.priority === "important_urgent"
    && existingTask
    && existingTask.autoUrgentEscalation === true
    && existingTask.priority === "important_urgent"
    && sanitizeUrgentLevel(existingTask.urgentLevel) === task.urgentLevel
  ) {
    task.autoUrgentEscalation = true;
  }

  if (!task.name) {
    alert("\u8BF7\u8F93\u5165\u4EFB\u52A1\u540D\u79F0\u3002");
    return;
  }

  if (priority === "important_not_urgent" && importanceScore === null) {
    const keepLegacyLevel = importanceInput.value === "" && !importanceInput.validity.badInput
      && existingTask?.priority === "important_not_urgent" && existingTask.importanceScore == null;
    if (!keepLegacyLevel) {
      renderImportanceScore(true);
      importanceInput.focus();
      return;
    }
    task.importanceLevel = sanitizeImportanceLevel(existingTask.importanceLevel);
  }

  if (!task.categories.length) {
    alert("\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u4EFB\u52A1\u7C7B\u522B\u3002");
    return;
  }

  if (task.detail.length > 500) {
    alert("\u4EFB\u52A1\u8BE6\u60C5\u4E0D\u80FD\u8D85\u8FC7500\u5B57\u3002");
    return;
  }

  if (!hasAnySessionInput) {
    alert("\u8BF7\u586B\u5199\u5F00\u59CB\u548C\u7ED3\u675F\u65F6\u95F4\u3002");
    return;
  }

  if (hasIncompleteSession) {
    alert("\u8BF7\u786E\u4FDD\u6BCF\u4E2A\u65F6\u6BB5\u90FD\u540C\u65F6\u586B\u5199\u5F00\u59CB\u4E0E\u7ED3\u675F\u65F6\u95F4\u3002");
    return;
  }

  if (hasInvalidDurationSession || !task.sessions.length) {
    alert("\u7ED3\u675F\u65F6\u95F4\u5FC5\u987B\u665A\u4E8E\u5F00\u59CB\u65F6\u95F4\u3002");
    return;
  }

  if (hasSessionOverlap) {
    alert("\u540C\u4E00\u4EFB\u52A1\u7684\u591A\u6B21\u65F6\u6BB5\u4E0D\u80FD\u91CD\u53E0\u3002");
    return;
  }

  const duration = getTaskDurationMinutes(task);

  const categoryAllocationResult = getTaskCategoryAllocationsForSubmit(task.categories, duration);
  if (!categoryAllocationResult.allocations) {
    alert(categoryAllocationResult.message || "请检查大类时长分配。");
    return;
  }
  task.categoryAllocations = categoryAllocationResult.allocations;
  const categorySequenceResult = getTaskCategorySequenceForSubmit(
    task.categories,
    duration,
    task.categoryAllocations
  );
  if (!categorySequenceResult.sequence) {
    alert(categorySequenceResult.message || "请检查类别时序分段。");
    return;
  }
  task.categorySequence = categorySequenceResult.sequence;

  const subcategoryAllocationResult = getTaskSubcategoryAllocationsForSubmit(
    task.subcategories,
    task.categoryAllocations
  );
  if (!subcategoryAllocationResult.allocations) {
    alert(subcategoryAllocationResult.message || "请检查小类时长分配。");
    return;
  }
  task.subcategoryAllocations = subcategoryAllocationResult.allocations;

  const existingIndex = state.tasks.findIndex((t) => t.id === task.id);
  if (existingIndex > -1) {
    state.tasks[existingIndex] = task;
  } else {
    state.tasks.push(task);
  }

  saveTasks();
  if (shouldCelebrateCompletion) {
    triggerTaskCompletionCelebration();
  }
  if (refs.taskCategoryPicker) {
    refs.taskCategoryPicker.open = false;
  }
  resetForm({ suggestedStartDate: task.endAt.slice(0, 10) });
  renderAll();
}

function resetForm({ preserveDraft = false, suggestedStartDate = toDateInputValue(new Date()) } = {}) {
  refs.form.reset();
  refs.taskId.value = "";
  refs.taskStatus.value = DEFAULT_TASK_STATUS;
  refs.taskPriority.value = "important_not_urgent";
  setImportanceScoreToForm();
  setSelectedUrgentLevelToForm(DEFAULT_URGENT_LEVEL);
  setSelectedMoodToForm(DEFAULT_MOOD);
  setSelectedMoodScoreToForm("");
  setTaskEaseScore();
  setSelectedProcessToForm(DEFAULT_PROCESS);
  setSelectedProcessScoreToForm("");
  setOptionalTagMode(DEFAULT_OPTIONAL_TAG_MODE);
  state.taskCategoryAllocationInputs = {};
  state.taskCategorySequenceInputs = [];
  setTaskCategorySequenceEnabled(false, { skipRender: true, skipPersist: true });
  state.taskSubcategoryAllocationInputs = {};
  state.taskSubcategoryDetailSelections = {};
  setSelectedTaskSubcategoriesToForm({});
  setSelectedCategoriesToForm([]);
  handlePriorityChange();
  setTaskSessionsToForm([]);
  suggestTaskStart(suggestedStartDate);
  if (refs.taskCategoryPicker) {
    refs.taskCategoryPicker.open = false;
  }
  updateDetailCount();
  updateDurationPreview();
  if (!preserveDraft) clearTaskFormDraft();
}

function updateDetailCount() {
  refs.detailCount.textContent = `${refs.taskDetail.value.length}/500`;
}

function updateDurationPreview() {
  if (!refs.durationPreview) {
    return;
  }
  const minutes = getTaskDurationMinutesFromForm();
  refs.durationPreview.textContent = minutes > 0 ? formatDuration(minutes) : "--";
  renderCategorySummary();
}

function renderAll() {
  const hasEscalationChange = (!boardAccount || cloudSyncState.ready) && applyAutoUrgentEscalation();
  if (hasEscalationChange) {
    saveTasks();
  }
  suggestTaskStart();
  renderBoard();
  renderAllocationOverview();
  renderBedtimeReview();
  renderTaskCategoryPage();
  renderArchivePage();
  renderTrashPage();
}

function getBedtimeReviewDateValue() {
  const raw = state.bedtimeReviewDate || toDateInputValue(new Date());
  return normalizeDateTimeInput(`${raw}T00:00`).slice(0, 10) || toDateInputValue(new Date());
}

function shiftBedtimeReviewWeek(weekOffset) {
  const offset = Number(weekOffset);
  if (!Number.isFinite(offset) || offset === 0) {
    return;
  }
  const base = parseDateTime(`${getBedtimeReviewDateValue()}T00:00`) || new Date();
  base.setDate(base.getDate() + Math.trunc(offset) * 7);
  state.bedtimeReviewDate = toDateInputValue(base);
  renderBedtimeReview();
}

function getBedtimeReviewReasons(task) {
  const reasons = [];
  if (task && task.priority === "important_urgent") {
    reasons.push("\u7D27\u6025\u4E14\u91CD\u8981");
  }
  if (
    task
    && task.priority === "important_not_urgent"
    && sanitizeImportanceLevel(task.importanceLevel) === "level1"
  ) {
    reasons.push("\u91CD\u8981\u4E0D\u7D27\u6025(1\u7EA7)");
  }
  const processKey = sanitizeProcessKey(task && task.process ? task.process : "");
  if (BEDTIME_REVIEW_BAD_PROCESS_KEYS.has(processKey)) {
    reasons.push(processKey === "very_unsmooth" ? "\u8FC7\u7A0B\u5F88\u5DEE" : "\u8FC7\u7A0B\u8F83\u5DEE");
  }
  return reasons;
}

function getBedtimeReviewWeekDays(weekStart) {
  const dayMs = 24 * 60 * 60 * 1000;
  return Array.from({ length: 7 }, (_, index) => {
    const start = new Date(weekStart.getTime() + index * dayMs);
    const end = new Date(start.getTime() + dayMs);
    return {
      index,
      key: toDateInputValue(start),
      label: BEDTIME_REVIEW_WEEKDAY_LABELS[index] || `\u7B2C${index + 1}\u5929`,
      start,
      end
    };
  });
}

function renderBedtimeReview() {
  if (!refs.bedtimeReviewSummary || !refs.bedtimeReviewGroups || !refs.bedtimeReviewWeekDisplay) {
    return;
  }

  const anchorDay = getBedtimeReviewDateValue();
  state.bedtimeReviewDate = anchorDay;

  const weekRange = getWeekRangeFromDate(anchorDay);
  const weekInfo = getIsoWeekInfo(weekRange.start);
  refs.bedtimeReviewWeekDisplay.textContent = `${weekInfo.year}年第${weekInfo.week}周`;
  refs.bedtimeReviewWeekDisplay.title = `${weekInfo.year}年第${weekInfo.week}周`;

  const weekDays = getBedtimeReviewWeekDays(weekRange.start);
  const entriesByDay = Object.fromEntries(weekDays.map((day) => [day.key, []]));

  let urgentImportantCount = 0;
  let importantNotUrgentLevel1Count = 0;
  let badProcessCount = 0;
  let totalRiskCount = 0;

  state.tasks.forEach((task) => {
    if (isTaskInTrash(task)) {
      return;
    }
    const overlappedDayKeys = new Set();
    let hasWeekOverlap = false;
    iterateTaskOverlapChunks(task, weekRange.start, weekRange.end, ({ overlapStart, overlapEnd, overlapMinutes }) => {
      if (overlapMinutes <= 0) {
        return;
      }
      hasWeekOverlap = true;
      weekDays.forEach((day) => {
        const dayOverlap = getOverlapMinutes(overlapStart, overlapEnd, day.start, day.end);
        if (dayOverlap > 0) {
          overlappedDayKeys.add(day.key);
        }
      });
    });
    if (!hasWeekOverlap) {
      return;
    }

    const reasons = getBedtimeReviewReasons(task);
    if (!reasons.length) {
      return;
    }

    if (reasons.includes("\u7D27\u6025\u4E14\u91CD\u8981")) {
      urgentImportantCount += 1;
    }
    if (reasons.includes("\u91CD\u8981\u4E0D\u7D27\u6025(1\u7EA7)")) {
      importantNotUrgentLevel1Count += 1;
    }
    if (reasons.includes("\u8FC7\u7A0B\u8F83\u5DEE") || reasons.includes("\u8FC7\u7A0B\u5F88\u5DEE")) {
      badProcessCount += 1;
    }
    totalRiskCount += 1;

    overlappedDayKeys.forEach((dayKey) => {
      if (!entriesByDay[dayKey]) {
        return;
      }
      entriesByDay[dayKey].push({ task, reasons });
    });
  });

  Object.values(entriesByDay).forEach((items) => {
    items.sort((left, right) => {
      const leftTime = parseDateTime(left.task.startAt);
      const rightTime = parseDateTime(right.task.startAt);
      const leftTs = leftTime ? leftTime.getTime() : Number.MAX_SAFE_INTEGER;
      const rightTs = rightTime ? rightTime.getTime() : Number.MAX_SAFE_INTEGER;
      return leftTs - rightTs;
    });
  });

  refs.bedtimeReviewSummary.innerHTML = "";
  const summaryItems = [
    { label: "\u603B\u9700\u56DE\u987E", value: String(totalRiskCount) },
    { label: "\u7D27\u6025\u4E14\u91CD\u8981", value: String(urgentImportantCount) },
    { label: "\u91CD\u8981\u4E0D\u7D27\u6025(1\u7EA7)", value: String(importantNotUrgentLevel1Count) },
    { label: "\u8FC7\u7A0B\u8F83\u5DEE/\u5F88\u5DEE", value: String(badProcessCount) }
  ];
  summaryItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "summary-item";
    const label = document.createElement("span");
    label.textContent = item.label;
    const value = document.createElement("strong");
    value.textContent = item.value;
    card.appendChild(label);
    card.appendChild(value);
    refs.bedtimeReviewSummary.appendChild(card);
  });

  refs.bedtimeReviewGroups.innerHTML = "";
  weekDays.forEach((day) => {
    const items = entriesByDay[day.key] || [];

    const section = document.createElement("details");
    section.className = "bedtime-review-group";

    const heading = document.createElement("summary");
    heading.className = "bedtime-review-group-summary";
    heading.textContent = `${day.label} ${day.key} (${items.length})`;
    section.appendChild(heading);

    const list = document.createElement("div");
    list.className = "bedtime-review-list";

    if (!items.length) {
      const emptyDay = document.createElement("p");
      emptyDay.className = "bedtime-review-day-empty";
      emptyDay.textContent = "\u5F53\u65E5\u65E0\u5165\u56F4\u4EFB\u52A1";
      list.appendChild(emptyDay);
      section.appendChild(list);
      refs.bedtimeReviewGroups.appendChild(section);
      return;
    }

    items.forEach((entry) => {
      const card = document.createElement("article");
      card.className = "bedtime-review-item";

      const title = document.createElement("h4");
      title.textContent = entry.task.name || "\u672A\u547D\u540D\u4EFB\u52A1";

      const meta = document.createElement("p");
      meta.className = "bedtime-review-meta";
      meta.textContent = `${formatTaskCardTimeRange(entry.task)} | ${getCategoryLabels(entry.task)} | ${formatDuration(getTaskDurationMinutes(entry.task))}`;

      const tags = document.createElement("div");
      tags.className = "bedtime-review-tags";
      entry.reasons.forEach((reason) => {
        const tag = document.createElement("span");
        tag.className = "bedtime-review-tag";
        tag.textContent = reason;
        tags.appendChild(tag);
      });

      card.appendChild(title);
      card.appendChild(meta);
      card.appendChild(tags);

      if (entry.task.detail) {
        const detail = document.createElement("p");
        detail.className = "bedtime-review-detail";
        detail.textContent = entry.task.detail;
        card.appendChild(detail);
      }

      list.appendChild(card);
    });

    section.appendChild(list);
    refs.bedtimeReviewGroups.appendChild(section);
  });

  if (totalRiskCount <= 0) {
    const weekEmpty = document.createElement("p");
    weekEmpty.className = "bedtime-review-empty";
    weekEmpty.textContent = "\u672C\u5468\u5165\u56F4\u4EFB\u52A1\u4E3A 0\uff0c\u5DF2\u5728\u5404\u65E5\u677F\u5757\u4E2D\u6807\u6CE8\u3002";
    refs.bedtimeReviewGroups.appendChild(weekEmpty);
  }
}

function getTaskCategoryDateValue() {
  const raw = state.taskCategoryDate || state.selectedDate || toDateInputValue(new Date());
  return normalizeDateInputValue(raw);
}

function setTaskCategoryMode(mode) {
  if (mode !== "day" && mode !== "week") {
    return;
  }
  state.taskCategoryMode = mode;
  renderTaskCategoryPage();
}

function shiftTaskCategoryWeek(weekOffset) {
  const offset = Number(weekOffset);
  if (!Number.isFinite(offset) || offset === 0) {
    return;
  }
  const base = parseDateTime(`${getTaskCategoryDateValue()}T00:00`) || new Date();
  base.setDate(base.getDate() + Math.trunc(offset) * 7);
  const nextDate = toDateInputValue(base);
  state.taskCategoryDate = nextDate;
  state.selectedDate = nextDate;
  if (refs.taskCategoryDate) {
    refs.taskCategoryDate.value = nextDate;
  }
  if (refs.selectedDate) {
    refs.selectedDate.value = nextDate;
  }
  renderAllocationOverview();
  renderTaskCategoryPage();
}

function applyTaskCategoryMode(dayValue) {
  const isWeekMode = state.taskCategoryMode === "week";
  if (refs.taskCategoryModeDayBtn) {
    refs.taskCategoryModeDayBtn.classList.toggle("is-active", !isWeekMode);
  }
  if (refs.taskCategoryModeWeekBtn) {
    refs.taskCategoryModeWeekBtn.classList.toggle("is-active", isWeekMode);
  }
  if (refs.taskCategoryDate) {
    refs.taskCategoryDate.classList.toggle("is-hidden", isWeekMode);
  }
  if (refs.taskCategoryPeriodControl) {
    refs.taskCategoryPeriodControl.classList.toggle("is-hidden", !isWeekMode);
  }
  if (refs.taskCategorySelectedWeek) {
    if (isWeekMode) {
      const base = parseDateTime(`${dayValue}T00:00`) || new Date();
      const weekInfo = getIsoWeekInfo(base);
      refs.taskCategorySelectedWeek.textContent = `第${weekInfo.week}周`;
      refs.taskCategorySelectedWeek.title = `${weekInfo.year}年第${weekInfo.week}周`;
    }
  }
}

function getTaskCategoryPeriodContext(day, mode = state.taskCategoryMode) {
  if (mode === "week") {
    return {
      mode: "week",
      range: getWeekRangeFromDate(day),
      mainlineLabel: "本周主线"
    };
  }
  const dayStart = new Date(`${day}T00:00`);
  return {
    mode: "day",
    range: {
      start: dayStart,
      end: new Date(dayStart.getTime() + 24 * 60 * 60 * 1000)
    },
    mainlineLabel: "今日主线"
  };
}

function renderTaskCategoryPage() {
  if (!refs.taskCategorySummaryPanel || !refs.taskCategoryCards || !refs.taskCategoryDate) {
    return;
  }

  const day = getTaskCategoryDateValue();
  state.taskCategoryDate = day;
  refs.taskCategoryDate.value = day;
  applyTaskCategoryMode(day);

  const stats = computeTaskCategoryStats(day, getTaskCategoryPeriodContext(day));
  renderTaskCategorySummary(stats);
  renderTaskCategoryCards(stats.groups);
}

function computeTaskCategoryStats(day, periodContext = getTaskCategoryPeriodContext(day)) {
  const targetRange = periodContext && periodContext.range
    ? periodContext.range
    : getTaskCategoryPeriodContext(day, "day").range;
  const groups = getTaskCategoryGroups().map((group) => ({
    ...group,
    totalMinutes: 0,
    subcategoryTotals: Object.fromEntries(group.subcategories.map((item) => [item.key, 0])),
    subcategoryDetailTotals: Object.fromEntries(
      group.subcategories.map((item) => [
        item.key,
        Object.fromEntries(
          getTaskSubcategoryDetailsByKeys(group.key, item.key).map((detail) => [detail.key, 0])
        )
      ])
    )
  }));
  const trackedGroupKeys = new Set(groups.map((group) => group.key));

  let usedMinutes = 0;
  const totalRecordedMinutes = getOccupiedMinutesInRange(targetRange.start, targetRange.end);

  state.tasks.forEach((task) => {
    if (isTaskInTrash(task)) {
      return;
    }
    const taskCategories = getTaskCategories(task);
    const taskCategoryAllocations = getTaskCategoryAllocations(task);
    const taskCategorySequence = getTaskResolvedCategorySequence(task);
    const categoryWindowsByKey = {};
    const categoryElapsedByKey = {};
    let categoryCursor = 0;
    taskCategorySequence.forEach((entry) => {
      if (!entry || typeof entry !== "object") {
        return;
      }
      const categoryKey = normalizeCategoryKey(entry.key);
      const allocated = Math.max(0, Number(entry.minutes) || 0);
      if (!taskCategories.includes(categoryKey) || allocated <= 0) {
        return;
      }
      if (!Object.prototype.hasOwnProperty.call(categoryWindowsByKey, categoryKey)) {
        categoryWindowsByKey[categoryKey] = [];
      }
      const elapsedBeforeWindow = Math.max(0, Number(categoryElapsedByKey[categoryKey]) || 0);
      categoryWindowsByKey[categoryKey].push({
        start: categoryCursor,
        duration: allocated,
        elapsedBeforeWindow
      });
      categoryElapsedByKey[categoryKey] = elapsedBeforeWindow + allocated;
      categoryCursor += allocated;
    });
    const taskText = `${task.name || ""} ${task.detail || ""}`;

    iterateTaskOverlapChunks(task, targetRange.start, targetRange.end, ({ overlapMinutes, elapsedBeforeOverlapMinutes }) => {
      if (overlapMinutes <= 0) {
        return;
      }
      const overlapCategoryAllocations = getTaskCategoryOverlapAllocations(
        task,
        overlapMinutes,
        elapsedBeforeOverlapMinutes
      );

      groups.forEach((group) => {
        if (!trackedGroupKeys.has(group.key)) {
          return;
        }

        const categoryTotalMinutes = Math.max(0, Number(taskCategoryAllocations[group.key]) || 0);
        const share = Math.max(0, Number(overlapCategoryAllocations[group.key]) || 0);
        if (share <= 0) {
          return;
        }
        group.totalMinutes += share;
        usedMinutes += share;

        const selectedSubcategories = getTaskSubcategoriesForGroup(task, group.key);
        const matchedSubcategories = selectedSubcategories.length
          ? selectedSubcategories
          : matchTaskSubcategories(group, taskText);
        const fallbackKey = getTaskCategoryFallbackKey(group);
        const targets = matchedSubcategories.length
          ? matchedSubcategories
          : (fallbackKey ? [fallbackKey] : []);
        if (!targets.length) {
          return;
        }

        if (selectedSubcategories.length && categoryTotalMinutes > 0) {
          const sourceGroupAllocations = task
            && task.subcategoryAllocations
            && typeof task.subcategoryAllocations === "object"
            && task.subcategoryAllocations[group.key]
            && typeof task.subcategoryAllocations[group.key] === "object"
            ? task.subcategoryAllocations[group.key]
            : {};
          const normalizedSubcategoryTotals = normalizeMinuteAllocationMap(
            sourceGroupAllocations,
            selectedSubcategories,
            categoryTotalMinutes
          );
          const overlapStartInTask = elapsedBeforeOverlapMinutes;
          const overlapEndInTask = elapsedBeforeOverlapMinutes + overlapMinutes;
          const groupWindows = Array.isArray(categoryWindowsByKey[group.key]) ? categoryWindowsByKey[group.key] : [];
          const groupOverlapChunks = [];
          groupWindows.forEach((window) => {
            const windowStart = window.start;
            const windowEnd = windowStart + window.duration;
            const overlapStart = Math.max(overlapStartInTask, windowStart);
            const overlapEnd = Math.min(overlapEndInTask, windowEnd);
            if (overlapEnd <= overlapStart) {
              return;
            }
            groupOverlapChunks.push({
              overlapMinutes: overlapEnd - overlapStart,
              elapsedBeforeGroupOverlap: window.elapsedBeforeWindow + (overlapStart - windowStart)
            });
          });
          if (!groupOverlapChunks.length) {
            return;
          }

          const subcategoryOverlapTotals = Object.fromEntries(selectedSubcategories.map((key) => [key, 0]));
          groupOverlapChunks.forEach((chunk) => {
            const partial = getSequentialOverlapAllocations(
              selectedSubcategories,
              normalizedSubcategoryTotals,
              chunk.overlapMinutes,
              chunk.elapsedBeforeGroupOverlap,
              categoryTotalMinutes
            );
            selectedSubcategories.forEach((subcategoryKey) => {
              subcategoryOverlapTotals[subcategoryKey] += partial[subcategoryKey] || 0;
            });
          });

          targets.forEach((subcategoryKey) => {
            if (!Object.prototype.hasOwnProperty.call(group.subcategoryTotals, subcategoryKey)) {
              return;
            }
            group.subcategoryTotals[subcategoryKey] += subcategoryOverlapTotals[subcategoryKey] || 0;
          });

          const subcategoryOffsets = {};
          let subcategoryCursor = 0;
          selectedSubcategories.forEach((subcategoryKey) => {
            const allocated = Math.max(0, Number(normalizedSubcategoryTotals[subcategoryKey]) || 0);
            subcategoryOffsets[subcategoryKey] = {
              start: subcategoryCursor,
              duration: allocated
            };
            subcategoryCursor += allocated;
          });

          selectedSubcategories.forEach((subcategoryKey) => {
            const detailKeys = getTaskSubcategoryDetailsForTask(task, group.key, subcategoryKey);
            if (!detailKeys.length) {
              return;
            }

            const subcategoryOffset = subcategoryOffsets[subcategoryKey];
            const subcategoryTotalMinutes = subcategoryOffset ? subcategoryOffset.duration : 0;
            if (subcategoryTotalMinutes <= 0) {
              return;
            }
            const subcategoryStartInGroup = subcategoryOffset ? subcategoryOffset.start : 0;
            const subcategoryEndInGroup = subcategoryStartInGroup + subcategoryTotalMinutes;
            const detailAllocations = buildEvenMinuteAllocation(detailKeys, Math.round(subcategoryTotalMinutes));
            const detailOverlapTotals = Object.fromEntries(detailKeys.map((detailKey) => [detailKey, 0]));
            groupOverlapChunks.forEach((chunk) => {
              const chunkStartInGroup = chunk.elapsedBeforeGroupOverlap;
              const chunkEndInGroup = chunkStartInGroup + chunk.overlapMinutes;
              const overlapStartInSubcategory = Math.max(chunkStartInGroup, subcategoryStartInGroup);
              const overlapEndInSubcategory = Math.min(chunkEndInGroup, subcategoryEndInGroup);
              const overlapMinutesInSubcategory = Math.max(0, overlapEndInSubcategory - overlapStartInSubcategory);
              if (overlapMinutesInSubcategory <= 0) {
                return;
              }
              const elapsedBeforeSubcategoryOverlap = overlapStartInSubcategory - subcategoryStartInGroup;
              const partial = getSequentialOverlapAllocations(
                detailKeys,
                detailAllocations,
                overlapMinutesInSubcategory,
                elapsedBeforeSubcategoryOverlap,
                subcategoryTotalMinutes
              );
              detailKeys.forEach((detailKey) => {
                detailOverlapTotals[detailKey] += partial[detailKey] || 0;
              });
            });

            detailKeys.forEach((detailKey) => {
              if (!Object.prototype.hasOwnProperty.call(group.subcategoryDetailTotals[subcategoryKey] || {}, detailKey)) {
                return;
              }
              group.subcategoryDetailTotals[subcategoryKey][detailKey] += detailOverlapTotals[detailKey] || 0;
            });
          });
          return;
        }

        const subShare = share / targets.length;
        targets.forEach((subcategoryKey) => {
          if (Object.prototype.hasOwnProperty.call(group.subcategoryTotals, subcategoryKey)) {
            group.subcategoryTotals[subcategoryKey] += subShare;
          }
        });
      });
    });
  });

  const normalizedGroups = groups.map((group) => ({
    ...group,
    percent: usedMinutes > 0 ? (group.totalMinutes / usedMinutes) * 100 : 0,
    subcategories: group.subcategories.map((item) => ({
      ...item,
      minutes: group.subcategoryTotals[item.key] || 0,
      details: getTaskSubcategoryDetailsByKeys(group.key, item.key).map((detail) => ({
        ...detail,
        minutes: (group.subcategoryDetailTotals[item.key] && group.subcategoryDetailTotals[item.key][detail.key]) || 0
      }))
    }))
  }));

  const orderedGroups = sortTaskCategoryGroupsByCategoryOrder(normalizedGroups);
  const activeGroups = orderedGroups.filter((group) => group.totalMinutes > 0);
  const topGroup = normalizedGroups
    .slice()
    .sort((left, right) => right.totalMinutes - left.totalMinutes)[0] || null;

  return {
    day,
    mode: periodContext.mode || "day",
    mainlineLabel: periodContext.mainlineLabel || "今日主线",
    usedMinutes,
    totalRecordedMinutes,
    activeGroupCount: activeGroups.length,
    topGroup,
    groups: orderedGroups
  };
}

function renderTaskCategorySummary(stats) {
  refs.taskCategorySummaryPanel.innerHTML = "";

  const topLabel = stats.topGroup && stats.topGroup.totalMinutes > 0
    ? `${stats.topGroup.icon} ${stats.topGroup.label}`
    : "暂无";
  const topDuration = stats.topGroup && stats.topGroup.totalMinutes > 0
    ? formatDuration(stats.topGroup.totalMinutes)
    : "--";
  const categoryShare = stats.totalRecordedMinutes > 0
    ? `${((stats.usedMinutes / stats.totalRecordedMinutes) * 100).toFixed(1)}%`
    : "--";

  const items = [
    { label: "八大类时长", value: formatDuration(stats.usedMinutes) },
    { label: "八大类占比", value: categoryShare },
    { label: "已激活大类", value: `${stats.activeGroupCount}/${getTaskCategoryGroups().length}` },
    { label: stats.mainlineLabel || "今日主线", value: `${topLabel} ${topDuration}` }
  ];

  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "summary-item";
    const label = document.createElement("span");
    label.textContent = item.label;
    const value = document.createElement("strong");
    value.textContent = item.value;
    card.appendChild(label);
    card.appendChild(value);
    refs.taskCategorySummaryPanel.appendChild(card);
  });
}

function renderTaskCategoryCards(groups) {
  refs.taskCategoryCards.innerHTML = "";

  groups.forEach((group, index) => {
    const isEditing = state.taskCategoryEditingGroupKey === group.key;
    const card = document.createElement("article");
    card.className = "task-category-card";
    card.classList.toggle("is-editing", isEditing);
    card.style.setProperty("--task-category-accent", getCategoryColorByKey(group.key, index));
    card.addEventListener("dblclick", (event) => {
      if (event.target && event.target.closest && event.target.closest(".task-category-editor")) {
        return;
      }
      if (state.taskCategoryEditingGroupKey === group.key) {
        exitTaskCategoryEditMode();
        return;
      }
      enterTaskCategoryEditMode(group.key);
    });

    const head = document.createElement("div");
    head.className = "task-category-card-head";

    const titleWrap = document.createElement("div");
    titleWrap.className = "task-category-card-title-wrap";

    const title = document.createElement("h3");
    title.textContent = `${group.icon} ${group.label}`;

    const description = document.createElement("p");
    description.className = "task-category-card-description";
    description.textContent = group.description;

    titleWrap.appendChild(title);
    titleWrap.appendChild(description);

    if (isEditing) {
      const toolbar = document.createElement("div");
      toolbar.className = "task-category-card-toolbar";

      const editingTag = document.createElement("span");
      editingTag.className = "task-category-edit-tag";
      editingTag.textContent = "\u7F16\u8F91\u4E2D";

      const finishBtn = document.createElement("button");
      finishBtn.type = "button";
      finishBtn.className = "secondary task-category-editor-btn";
      finishBtn.textContent = "\u5B8C\u6210";
      finishBtn.addEventListener("click", () => {
        exitTaskCategoryEditMode();
      });

      toolbar.appendChild(editingTag);
      toolbar.appendChild(finishBtn);

      head.appendChild(titleWrap);
      head.appendChild(toolbar);
    } else {
      head.appendChild(titleWrap);
    }

    const metric = document.createElement("div");
    metric.className = "task-category-card-metric";

    const duration = document.createElement("strong");
    duration.textContent = formatDuration(group.totalMinutes);

    const planned = document.createElement("span");
    const plannedMinutes = Object.prototype.hasOwnProperty.call(TASK_CATEGORY_PLANNED_MINUTES_BY_KEY, group.key)
      ? TASK_CATEGORY_PLANNED_MINUTES_BY_KEY[group.key]
      : TASK_CATEGORY_DEFAULT_PLANNED_MINUTES;
    planned.textContent = `\u8BA1\u5212\u8FDB\u884C ${formatDuration(plannedMinutes)}`;

    metric.appendChild(duration);
    metric.appendChild(planned);

    head.appendChild(metric);

    const meta = document.createElement("div");
    meta.className = "task-category-card-meta";

    const share = document.createElement("span");
    share.className = "task-category-meta-pill";
    share.textContent = `\u5360\u5DF2\u8BB0\u5F55 ${group.percent.toFixed(1)}%`;

    meta.appendChild(share);

    const subTitle = document.createElement("p");
    subTitle.className = "task-category-subtitle";
    subTitle.textContent = "\u5C0F\u7C7B\u5206\u5E03";

    const subList = document.createElement("div");
    subList.className = "task-category-subgrid";

    if (isEditing) {
      subList.appendChild(createTaskCategoryEditor(group));
    } else {
      group.subcategories.forEach((item) => {
        const chip = document.createElement("div");
        chip.className = "task-category-subitem";
        if (item.minutes > 0) {
          chip.classList.add("is-active");
        }

        const label = document.createElement("span");
        label.textContent = item.label;

        const minutes = document.createElement("strong");
        minutes.textContent = item.minutes > 0 ? formatDuration(item.minutes) : "--";

        const activeDetails = Array.isArray(item.details)
          ? item.details.filter((detail) => (detail.minutes || 0) > 0)
          : [];
        const hasActiveDetails = activeDetails.length > 0;

        if (hasActiveDetails) {
          const headRow = document.createElement("div");
          headRow.className = "task-category-subitem-head";

          const headLabel = document.createElement("span");
          headLabel.className = "task-category-subitem-label";
          headLabel.textContent = item.label;

          const headMinutes = document.createElement("strong");
          headMinutes.className = "task-category-subitem-total";
          headMinutes.textContent = item.minutes > 0 ? formatDuration(item.minutes) : "--";

          headRow.appendChild(headLabel);
          headRow.appendChild(headMinutes);
          chip.appendChild(headRow);

          const inlineText = activeDetails
            .map((detail) => `${detail.label} ${Math.max(0, Math.round(Number(detail.minutes) || 0))}m`)
            .join("\u3001");
          const inline = document.createElement("span");
          inline.className = "task-category-subdetail-inline";
          inline.textContent = inlineText;
          chip.appendChild(inline);
        } else {
          chip.appendChild(label);
          chip.appendChild(minutes);
        }

        subList.appendChild(chip);
      });
    }

    card.appendChild(head);
    card.appendChild(meta);
    card.appendChild(subTitle);
    card.appendChild(subList);
    refs.taskCategoryCards.appendChild(card);
  });
}

function createTaskCategoryEditor(group) {
  const wrap = document.createElement("div");
  wrap.className = "task-category-editor";

  const actions = document.createElement("div");
  actions.className = "task-category-editor-actions";

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "secondary task-category-editor-btn";
  addBtn.textContent = "\u65B0\u589E\u5C0F\u7C7B";
  addBtn.addEventListener("click", () => {
    addTaskCategorySubcategory(group.key);
  });

  actions.appendChild(addBtn);
  wrap.appendChild(actions);

  const list = document.createElement("div");
  list.className = "task-category-editor-list";

  group.subcategories.forEach((item, index) => {
    const block = document.createElement("div");
    block.className = "task-category-editor-block";

    const row = document.createElement("div");
    row.className = "task-category-editor-row";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "task-category-editor-input";
    input.maxLength = 24;
    input.value = item.label;
    input.setAttribute("aria-label", `${group.label}\u5C0F\u7C7B\u540D\u79F0`);
    input.addEventListener("change", () => {
      renameTaskCategorySubcategory(group.key, item.key, input.value);
    });
    input.addEventListener("blur", () => {
      if (input.value !== item.label) {
        renameTaskCategorySubcategory(group.key, item.key, input.value);
      }
    });

    const rowActions = document.createElement("div");
    rowActions.className = "task-category-editor-row-actions";

    const upBtn = document.createElement("button");
    upBtn.type = "button";
    upBtn.className = "secondary task-category-editor-icon-btn";
    upBtn.textContent = "\u2191";
    upBtn.disabled = index === 0;
    upBtn.addEventListener("click", () => {
      moveTaskCategorySubcategory(group.key, item.key, -1);
    });

    const downBtn = document.createElement("button");
    downBtn.type = "button";
    downBtn.className = "secondary task-category-editor-icon-btn";
    downBtn.textContent = "\u2193";
    downBtn.disabled = index === group.subcategories.length - 1;
    downBtn.addEventListener("click", () => {
      moveTaskCategorySubcategory(group.key, item.key, 1);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "secondary task-category-editor-icon-btn";
    deleteBtn.textContent = "\u5220\u9664";
    deleteBtn.addEventListener("click", () => {
      deleteTaskCategorySubcategory(group.key, item.key);
    });

    rowActions.appendChild(upBtn);
    rowActions.appendChild(downBtn);
    rowActions.appendChild(deleteBtn);

    row.appendChild(input);
    row.appendChild(rowActions);
    block.appendChild(row);

    const detailWrap = document.createElement("div");
    detailWrap.className = "task-category-editor-detail";

    const detailHead = document.createElement("div");
    detailHead.className = "task-category-editor-detail-head";
    const detailTitle = document.createElement("span");
    detailTitle.textContent = "细分项";
    const addDetailBtn = document.createElement("button");
    addDetailBtn.type = "button";
    addDetailBtn.className = "secondary task-category-editor-icon-btn";
    addDetailBtn.textContent = "+";
    addDetailBtn.title = "新增细分项";
    addDetailBtn.addEventListener("click", () => {
      addTaskCategorySubcategoryDetail(group.key, item.key);
    });
    detailHead.appendChild(detailTitle);
    detailHead.appendChild(addDetailBtn);
    detailWrap.appendChild(detailHead);

    const detailList = document.createElement("div");
    detailList.className = "task-category-editor-detail-list";
    const details = Array.isArray(item.details) ? item.details : [];

    if (!details.length) {
      const empty = document.createElement("p");
      empty.className = "task-category-editor-detail-empty";
      empty.textContent = "暂无细分项";
      detailList.appendChild(empty);
    } else {
      details.forEach((detail) => {
        const detailRow = document.createElement("div");
        detailRow.className = "task-category-editor-detail-row";

        const detailInput = document.createElement("input");
        detailInput.type = "text";
        detailInput.className = "task-category-editor-input";
        detailInput.maxLength = 24;
        detailInput.value = detail.label;
        detailInput.setAttribute("aria-label", `${group.label}/${item.label}细分项名称`);
        detailInput.addEventListener("change", () => {
          renameTaskCategorySubcategoryDetail(group.key, item.key, detail.key, detailInput.value);
        });
        detailInput.addEventListener("blur", () => {
          if (detailInput.value !== detail.label) {
            renameTaskCategorySubcategoryDetail(group.key, item.key, detail.key, detailInput.value);
          }
        });

        const detailDeleteBtn = document.createElement("button");
        detailDeleteBtn.type = "button";
        detailDeleteBtn.className = "secondary task-category-editor-icon-btn";
        detailDeleteBtn.textContent = "删除";
        detailDeleteBtn.addEventListener("click", () => {
          deleteTaskCategorySubcategoryDetail(group.key, item.key, detail.key);
        });

        detailRow.appendChild(detailInput);
        detailRow.appendChild(detailDeleteBtn);
        detailList.appendChild(detailRow);
      });
    }

    detailWrap.appendChild(detailList);
    block.appendChild(detailWrap);
    list.appendChild(block);
  });

  wrap.appendChild(list);
  return wrap;
}

function enterTaskCategoryEditMode(groupKey) {
  if (!getTaskCategoryGroupByKey(groupKey)) {
    return;
  }
  state.taskCategoryEditingGroupKey = groupKey;
  renderTaskCategoryPage();
}

function exitTaskCategoryEditMode() {
  if (!state.taskCategoryEditingGroupKey) {
    return;
  }
  state.taskCategoryEditingGroupKey = "";
  renderTaskCategoryPage();
}

function createUniqueTaskCategorySubcategoryKey(groupKey, seed, subcategories = getTaskCategorySubcategoriesConfigByGroupKey(groupKey)) {
  const existing = new Set((Array.isArray(subcategories) ? subcategories : []).map((item) => item && item.key).filter(Boolean));
  const base = normalizeCategoryKey(`${groupKey}_${seed}`) || `${groupKey}_custom`;
  let candidate = base;
  let index = 1;
  while (existing.has(candidate)) {
    candidate = `${base}_${index}`;
    index += 1;
  }
  return candidate;
}

function createUniqueTaskCategorySubcategoryDetailKey(groupKey, subcategoryKey, seed, details = []) {
  const existing = new Set((Array.isArray(details) ? details : []).map((item) => item && item.key).filter(Boolean));
  const base = normalizeCategoryKey(`${groupKey}_${subcategoryKey}_${seed}`) || `${groupKey}_${subcategoryKey}_detail`;
  let candidate = base;
  let index = 1;
  while (existing.has(candidate)) {
    candidate = `${base}_${index}`;
    index += 1;
  }
  return candidate;
}

function syncTaskSubcategoryConfigChanges() {
  let tasksChanged = false;

  state.tasks = state.tasks.map((task) => {
    const categories = getTaskCategories(task);
    const nextSubcategories = sanitizeTaskSubcategorySelections(task.subcategories, categories);
    const nextCategoryAllocations = sanitizeTaskCategoryAllocations(
      task.categoryAllocations,
      categories,
      getTaskDurationMinutes(task)
    );
    const nextSubcategoryAllocations = sanitizeTaskSubcategoryAllocations(
      task.subcategoryAllocations,
      nextSubcategories,
      categories,
      nextCategoryAllocations
    );
    const nextCategorySequence = sanitizeTaskCategorySequence(
      task.categorySequence,
      categories,
      getTaskDurationMinutes(task),
      nextCategoryAllocations
    );
    const nextSubcategoryDetails = sanitizeTaskSubcategoryDetailSelections(
      task.subcategoryDetails,
      nextSubcategories,
      categories
    );
    const prevSerialized = JSON.stringify(task.subcategories || {});
    const nextSerialized = JSON.stringify(nextSubcategories);
    const categoryAllocPrevSerialized = JSON.stringify(task.categoryAllocations || {});
    const categoryAllocNextSerialized = JSON.stringify(nextCategoryAllocations);
    const subcategoryAllocPrevSerialized = JSON.stringify(task.subcategoryAllocations || {});
    const subcategoryAllocNextSerialized = JSON.stringify(nextSubcategoryAllocations);
    const categorySequencePrevSerialized = JSON.stringify(task.categorySequence || []);
    const categorySequenceNextSerialized = JSON.stringify(nextCategorySequence);
    const subcategoryDetailsPrevSerialized = JSON.stringify(task.subcategoryDetails || {});
    const subcategoryDetailsNextSerialized = JSON.stringify(nextSubcategoryDetails);
    if (
      prevSerialized !== nextSerialized
      || categoryAllocPrevSerialized !== categoryAllocNextSerialized
      || subcategoryAllocPrevSerialized !== subcategoryAllocNextSerialized
      || categorySequencePrevSerialized !== categorySequenceNextSerialized
      || subcategoryDetailsPrevSerialized !== subcategoryDetailsNextSerialized
    ) {
      tasksChanged = true;
      return {
        ...task,
        subcategories: nextSubcategories,
        subcategoryDetails: nextSubcategoryDetails,
        categoryAllocations: nextCategoryAllocations,
        categorySequence: nextCategorySequence,
        subcategoryAllocations: nextSubcategoryAllocations
      };
    }
    return task;
  });

  state.taskSubcategorySelections = sanitizeTaskSubcategorySelections(
    state.taskSubcategorySelections,
    getSelectedCategoriesFromForm()
  );
  state.taskCategoryAllocationInputs = sanitizeTaskCategoryAllocationInputs(
    state.taskCategoryAllocationInputs,
    getSelectedCategoriesFromForm()
  );
  state.taskCategorySequenceInputs = sanitizeTaskCategorySequenceInputs(
    state.taskCategorySequenceInputs,
    getSelectedCategoriesFromForm()
  );
  state.taskSubcategoryAllocationInputs = sanitizeTaskSubcategoryAllocationInputs(
    state.taskSubcategoryAllocationInputs,
    state.taskSubcategorySelections,
    getSelectedCategoriesFromForm()
  );
  state.taskSubcategoryDetailSelections = sanitizeTaskSubcategoryDetailSelections(
    state.taskSubcategoryDetailSelections,
    state.taskSubcategorySelections,
    getSelectedCategoriesFromForm()
  );

  if (tasksChanged) {
    saveTasks();
  }
  persistTaskFormDraft();
}

function updateTaskCategorySubcategoryConfig(groupKey, nextSubcategories) {
  const baseGroup = getBaseTaskCategoryGroupByKey(groupKey);
  if (!baseGroup) {
    return;
  }

  state.taskCategorySubcategoryConfig = {
    ...state.taskCategorySubcategoryConfig,
    [groupKey]: normalizeTaskCategorySubcategoryConfig(
      groupKey,
      nextSubcategories,
      baseGroup.subcategories
    )
  };

  saveTaskCategorySubcategoryConfig();
  syncTaskSubcategoryConfigChanges();
  renderCategorySummary();
  renderAll();
}

function addTaskCategorySubcategory(groupKey) {
  const current = getTaskCategorySubcategoriesConfigByGroupKey(groupKey).map((item) => ({
    ...item,
    keywords: Array.isArray(item.keywords) ? [...item.keywords] : [],
    details: Array.isArray(item.details) ? item.details.map((detail) => ({ ...detail })) : []
  }));
  const label = `\u65B0\u5C0F\u7C7B${current.length + 1}`;
  current.push({
    key: createUniqueTaskCategorySubcategoryKey(groupKey, label, current),
    label,
    keywords: [],
    details: []
  });
  state.taskCategoryEditingGroupKey = groupKey;
  updateTaskCategorySubcategoryConfig(groupKey, current);
}

function renameTaskCategorySubcategory(groupKey, subcategoryKey, nextLabel) {
  const current = getTaskCategorySubcategoriesConfigByGroupKey(groupKey).map((item) => ({
    ...item,
    details: Array.isArray(item.details) ? item.details.map((detail) => ({ ...detail })) : []
  }));
  const normalizedLabel = normalizeCategoryLabel(nextLabel, "");
  const target = current.find((item) => item.key === subcategoryKey);
  if (!target || !normalizedLabel || target.label === normalizedLabel) {
    renderTaskCategoryPage();
    return;
  }

  target.label = normalizedLabel;
  state.taskCategoryEditingGroupKey = groupKey;
  updateTaskCategorySubcategoryConfig(groupKey, current);
}

function moveTaskCategorySubcategory(groupKey, subcategoryKey, offset) {
  const current = getTaskCategorySubcategoriesConfigByGroupKey(groupKey).map((item) => ({
    ...item,
    details: Array.isArray(item.details) ? item.details.map((detail) => ({ ...detail })) : []
  }));
  const currentIndex = current.findIndex((item) => item.key === subcategoryKey);
  const targetIndex = currentIndex + Number(offset || 0);
  if (currentIndex < 0 || targetIndex < 0 || targetIndex >= current.length) {
    return;
  }

  const [moved] = current.splice(currentIndex, 1);
  current.splice(targetIndex, 0, moved);
  state.taskCategoryEditingGroupKey = groupKey;
  updateTaskCategorySubcategoryConfig(groupKey, current);
}

function deleteTaskCategorySubcategory(groupKey, subcategoryKey) {
  const current = getTaskCategorySubcategoriesConfigByGroupKey(groupKey).map((item) => ({
    ...item,
    details: Array.isArray(item.details) ? item.details.map((detail) => ({ ...detail })) : []
  }));
  if (current.length <= 1) {
    alert("\u81F3\u5C11\u9700\u4FDD\u7559 1 \u4E2A\u5C0F\u7C7B\u3002");
    return;
  }

  const next = current.filter((item) => item.key !== subcategoryKey);
  state.taskCategoryEditingGroupKey = groupKey;
  updateTaskCategorySubcategoryConfig(groupKey, next);
}

function addTaskCategorySubcategoryDetail(groupKey, subcategoryKey) {
  const current = getTaskCategorySubcategoriesConfigByGroupKey(groupKey).map((item) => ({
    ...item,
    details: Array.isArray(item.details) ? item.details.map((detail) => ({ ...detail })) : []
  }));
  const target = current.find((item) => item.key === subcategoryKey);
  if (!target) {
    return;
  }

  const details = Array.isArray(target.details) ? target.details : [];
  const label = `新细分${details.length + 1}`;
  details.push({
    key: createUniqueTaskCategorySubcategoryDetailKey(groupKey, subcategoryKey, label, details),
    label
  });
  target.details = details;
  state.taskCategoryEditingGroupKey = groupKey;
  updateTaskCategorySubcategoryConfig(groupKey, current);
}

function renameTaskCategorySubcategoryDetail(groupKey, subcategoryKey, detailKey, nextLabel) {
  const current = getTaskCategorySubcategoriesConfigByGroupKey(groupKey).map((item) => ({
    ...item,
    details: Array.isArray(item.details) ? item.details.map((detail) => ({ ...detail })) : []
  }));
  const normalizedLabel = normalizeCategoryLabel(nextLabel, "");
  const target = current.find((item) => item.key === subcategoryKey);
  if (!target || !normalizedLabel) {
    renderTaskCategoryPage();
    return;
  }

  const details = Array.isArray(target.details) ? target.details : [];
  const detail = details.find((item) => item.key === detailKey);
  if (!detail || detail.label === normalizedLabel) {
    renderTaskCategoryPage();
    return;
  }

  detail.label = normalizedLabel;
  target.details = details;
  state.taskCategoryEditingGroupKey = groupKey;
  updateTaskCategorySubcategoryConfig(groupKey, current);
}

function deleteTaskCategorySubcategoryDetail(groupKey, subcategoryKey, detailKey) {
  const current = getTaskCategorySubcategoriesConfigByGroupKey(groupKey).map((item) => ({
    ...item,
    details: Array.isArray(item.details) ? item.details.map((detail) => ({ ...detail })) : []
  }));
  const target = current.find((item) => item.key === subcategoryKey);
  if (!target) {
    return;
  }
  target.details = (Array.isArray(target.details) ? target.details : []).filter((item) => item.key !== detailKey);
  state.taskCategoryEditingGroupKey = groupKey;
  updateTaskCategorySubcategoryConfig(groupKey, current);
}

function matchTaskSubcategories(group, text) {
  const normalizedText = normalizeKeywordText(text);
  if (!normalizedText) {
    return [];
  }

  return group.subcategories
    .filter((item) => Array.isArray(item.keywords) && item.keywords.some((keyword) => normalizedText.includes(normalizeKeywordText(keyword))))
    .map((item) => item.key);
}

function getTaskSubcategoriesForGroup(task, groupKey) {
  if (!task || !task.subcategories || typeof task.subcategories !== "object") {
    return [];
  }

  const group = getTaskCategoryGroupByKey(groupKey);
  if (!group) {
    return [];
  }

  const allowedKeys = new Set(group.subcategories.map((item) => item.key));
  const rawItems = Array.isArray(task.subcategories[groupKey]) ? task.subcategories[groupKey] : [];
  return rawItems.filter((item, index) => allowedKeys.has(item) && rawItems.indexOf(item) === index);
}

function getTaskSubcategoryDetailsForTask(task, groupKey, subcategoryKey) {
  if (!task || !task.subcategoryDetails || typeof task.subcategoryDetails !== "object") {
    return [];
  }

  const allowedKeys = new Set(
    getTaskSubcategoryDetailsByKeys(groupKey, subcategoryKey).map((item) => item.key)
  );
  if (!allowedKeys.size) {
    return [];
  }

  const groupSelections = task.subcategoryDetails[groupKey];
  if (!groupSelections || typeof groupSelections !== "object") {
    return [];
  }

  const rawItems = Array.isArray(groupSelections[subcategoryKey]) ? groupSelections[subcategoryKey] : [];
  return rawItems.filter((item, index) => allowedKeys.has(item) && rawItems.indexOf(item) === index);
}

function getTaskCategoryFallbackKey(group) {
  if (!group || !Array.isArray(group.subcategories)) {
    return "";
  }
  const fallback = group.subcategories.find((item) => {
    const key = String(item && item.key ? item.key : "");
    return key === "other" || key.endsWith("_other");
  });
  return fallback ? fallback.key : "";
}

function normalizeKeywordText(value) {
  return String(value || "").trim().toLowerCase();
}

function shiftAllocationPeriod(offset) {
  if (!Number.isFinite(offset) || offset === 0) {
    return;
  }
  const base = parseDateTime(`${state.selectedDate}T00:00`) || new Date();
  
  if (state.allocationMode === "week") {
    base.setDate(base.getDate() + offset * 7);
  } else if (state.allocationMode === "month") {
    base.setMonth(base.getMonth() + offset);
  } else if (state.allocationMode === "quarter") {
    base.setMonth(base.getMonth() + offset * 3);
  }
  
  state.selectedDate = toDateInputValue(base);
  if (refs.selectedDate) {
    refs.selectedDate.value = state.selectedDate;
  }
  renderAllocationOverview();
}

function setAllocationMode(mode) {
  if (!["day", "week", "month", "quarter"].includes(mode)) {
    return;
  }
  state.allocationMode = mode;
  applyAllocationMode();
  renderAllocationOverview();
}

function renderAllocationOverview() {
  switch (state.allocationMode) {
    case "week":
      renderWeeklyOverview();
      break;
    case "month":
      renderMonthlyOverview();
      break;
    case "quarter":
      renderQuarterlyOverview();
      break;
    case "day":
    default:
      renderDailyOverview();
      break;
  }
}

function applyAllocationMode() {
  const isDayMode = state.allocationMode === "day";
  const isWeekMode = state.allocationMode === "week";
  const isMonthMode = state.allocationMode === "month";
  const isQuarterMode = state.allocationMode === "quarter";
  const isRangeMode = !isDayMode;

  if (refs.modeDayBtn) {
    refs.modeDayBtn.classList.toggle("is-active", isDayMode);
  }
  if (refs.modeWeekBtn) {
    refs.modeWeekBtn.classList.toggle("is-active", isWeekMode);
  }
  if (refs.modeMonthBtn) {
    refs.modeMonthBtn.classList.toggle("is-active", isMonthMode);
  }
  if (refs.modeQuarterBtn) {
    refs.modeQuarterBtn.classList.toggle("is-active", isQuarterMode);
  }
  if (refs.selectedDate) {
    refs.selectedDate.classList.toggle("is-hidden", isRangeMode);
  }
  if (refs.allocationPeriodControl) {
    refs.allocationPeriodControl.classList.toggle("is-hidden", !isRangeMode);
  }
  if (refs.weekWrapper) {
    refs.weekWrapper.classList.toggle("is-hidden", !isRangeMode);
  }
  if (refs.weekBarsScroll) {
    refs.weekBarsScroll.classList.toggle("is-hidden", !isRangeMode);
  }

  if (isRangeMode) {
    refs.timeline.classList.add("is-hidden");
    if (refs.pieWrapper) {
      refs.pieWrapper.classList.add("is-hidden");
    }
    refs.timelineLegend.classList.remove("is-hidden");
    hidePieTooltip();
    return;
  }

  if (refs.weekWrapper) {
    refs.weekWrapper.classList.add("is-hidden");
  }
  if (refs.weekBarsScroll) {
    refs.weekBarsScroll.classList.add("is-hidden");
  }
  refs.timeline.classList.remove("is-hidden");
  refs.timelineLegend.classList.remove("is-hidden");
  if (refs.pieWrapper) {
    refs.pieWrapper.classList.add("is-hidden");
  }
  hidePieTooltip();
}

function renderBoard() {
  Object.values(STATUS_COLUMNS).forEach((columnId) => {
    const column = document.getElementById(columnId);
    column.innerHTML = "";
  });

  const statusCount = { todo: 0, doing: 0, done: 0 };
  const groupedTasksByStatus = Object.fromEntries(
    Object.keys(STATUS_COLUMNS).map((status) => [
      status,
      Object.fromEntries(DONE_TIME_GROUPS.map((group) => [group.key, []]))
    ])
  );
  const sortedTasks = [...state.tasks]
    .filter((task) => shouldShowTaskOnBoard(task, state.boardDate))
    .sort((a, b) => {
      const aStart = parseDateTime(a.startAt);
      const bStart = parseDateTime(b.startAt);
      const aTs = aStart ? aStart.getTime() : Number.MAX_SAFE_INTEGER;
      const bTs = bStart ? bStart.getTime() : Number.MAX_SAFE_INTEGER;
      return aTs - bTs;
    });

  sortedTasks.forEach((task) => {
    const status = Object.prototype.hasOwnProperty.call(STATUS_COLUMNS, task.status) ? task.status : "todo";
    const groupDateValue = shouldIgnoreBoardDateForStatus(status) ? "" : state.boardDate;
    const groupKey = getTaskTimeGroup(task, groupDateValue);
    groupedTasksByStatus[status][groupKey].push(task);

    statusCount[status] += 1;
  });

  Object.entries(STATUS_COLUMNS).forEach(([status, columnId]) => {
    const column = document.getElementById(columnId);
    renderTimeGroupsByStatus(column, status, groupedTasksByStatus[status]);
  });

  refs.countTodo.textContent = String(statusCount.todo);
  refs.countDoing.textContent = String(statusCount.doing);
  refs.countDone.textContent = String(statusCount.done);
  refs.boardCompleteDoing.disabled = statusCount.doing === 0;
}

function completeDoingTasks() {
  let completed = 0;
  let editingCompletedTask = false;
  const tasks = state.tasks.map((task) => {
    if (task.status !== "doing" || !shouldShowTaskOnBoard(task, state.boardDate)) return task;
    completed += 1;
    if (task.id === refs.taskId.value) editingCompletedTask = true;
    return { ...task, status: "done" };
  });
  if (!completed) return;

  state.tasks = tasks;
  saveTasks();
  if (editingCompletedTask && refs.taskStatus.value === "doing") {
    refs.taskStatus.value = "done";
    persistTaskFormDraft();
  }
  renderAll();
  refs.boardCompletionStatus.textContent = `已完成 ${completed} 项任务。`;
  triggerTaskCompletionCelebration();
}

function renderTimeGroupsByStatus(column, status, groupedTasks) {
  DONE_TIME_GROUPS.forEach((group) => {
    const count = groupedTasks[group.key].length;
    const isCollapsed = getBoardTimeGroupCollapsed(status, group.key);

    const section = document.createElement("section");
    section.className = "done-time-group";

    const list = document.createElement("div");
    list.className = "done-time-list";
    list.id = `time-list-${status}-${group.key}`;
    list.hidden = isCollapsed;
    if (!count) {
      const empty = document.createElement("div");
      empty.className = "empty-done-time-group";
      empty.textContent = "\u6682\u65E0\u4EFB\u52A1";
      list.appendChild(empty);
    } else {
      groupedTasks[group.key].forEach((task) => {
        list.appendChild(createTaskCard(task));
      });
    }

    const title = document.createElement("h4");
    title.className = "done-time-group-title";

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "done-time-group-toggle secondary";
    toggle.setAttribute("aria-controls", list.id);
    applyDoneTimeGroupCollapsedState(toggle, isCollapsed, group.label, count);
    toggle.addEventListener("click", () => {
      const next = !getBoardTimeGroupCollapsed(status, group.key);
      state.boardGroupCollapsed[status][group.key] = next;
      applyDoneTimeGroupCollapsedState(toggle, next, group.label, count);
      list.hidden = next;
    });

    title.appendChild(toggle);
    section.appendChild(title);

    section.appendChild(list);
    column.appendChild(section);
  });
}

function getBoardTimeGroupCollapsed(status, groupKey) {
  const safeStatus = Object.prototype.hasOwnProperty.call(STATUS_COLUMNS, status) ? status : "todo";
  if (!Object.prototype.hasOwnProperty.call(state.boardGroupCollapsed, safeStatus)) {
    state.boardGroupCollapsed[safeStatus] = Object.fromEntries(
      DONE_TIME_GROUPS.map((group) => [group.key, true])
    );
  }
  if (!Object.prototype.hasOwnProperty.call(state.boardGroupCollapsed[safeStatus], groupKey)) {
    state.boardGroupCollapsed[safeStatus][groupKey] = true;
  }
  return state.boardGroupCollapsed[safeStatus][groupKey];
}

function applyDoneTimeGroupCollapsedState(toggleButton, isCollapsed, label, count) {
  const icon = isCollapsed ? "\u25B6" : "\u25BC";
  const actionText = isCollapsed ? "\u5C55\u5F00" : "\u6298\u53E0";
  toggleButton.textContent = `${icon} ${label} (${count})`;
  toggleButton.setAttribute("aria-expanded", String(!isCollapsed));
  toggleButton.setAttribute("aria-label", `${actionText}${label}`);
}

function getTaskTimeGroup(task, dateValue) {
  const effectiveStart = getTaskEffectiveStartOnDate(task, dateValue);
  if (!effectiveStart) {
    return "evening";
  }

  const hour = effectiveStart.getHours();
  if (hour < 12) {
    return "morning";
  }
  if (hour < 18) {
    return "afternoon";
  }
  return "evening";
}

function getTaskEffectiveStartOnDate(task, dateValue) {
  const ranges = getTaskRanges(task);
  if (!ranges.length) {
    return parseDateTime(task && task.startAt ? task.startAt : "");
  }

  if (!dateValue) {
    return ranges[0].start;
  }

  const dayStart = new Date(`${dateValue}T00:00`);
  const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);
  for (const range of ranges) {
    if (range.end <= dayStart || range.start >= dayEnd) {
      continue;
    }
    return new Date(Math.max(range.start.getTime(), dayStart.getTime()));
  }
  return null;
}

function isTaskInDate(task, dateValue) {
  if (!dateValue) {
    return true;
  }
  const dayStart = new Date(`${dateValue}T00:00`);
  const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);
  return intersects(task, dayStart, dayEnd);
}

function shouldIgnoreBoardDateForStatus(status) {
  return status === "todo" || status === "doing";
}

function shouldShowTaskOnBoard(task, dateValue) {
  if (isTaskInTrash(task)) {
    return false;
  }
  const status = sanitizeTaskStatus(task.status);
  if (status === "archived") {
    return false;
  }
  if (shouldIgnoreBoardDateForStatus(status)) {
    return true;
  }
  return isTaskInDate(task, dateValue);
}

function quickCreateTask(status) {
  refs.taskId.value = "";
  refs.taskStatus.value = Object.prototype.hasOwnProperty.call(STATUS_COLUMNS, status) ? status : "todo";

  const rows = getTaskSessionRows();
  if (!rows.length) {
    setTaskSessionsToForm([]);
  }
  const firstRow = getTaskSessionRows()[0];
  const startInput = firstRow ? firstRow.querySelector(".task-session-start") : null;
  const endInput = firstRow ? firstRow.querySelector(".task-session-end") : null;

  if (!startInput || !endInput) {
    refs.taskName.scrollIntoView({ behavior: "smooth", block: "center" });
    refs.taskName.focus();
    return;
  }

  if (!endInput.value && (!startInput.value || startInput.dataset.suggestedDate)) {
    const baseDate = refs.boardDate.value || state.boardDate || toDateInputValue(new Date());
    suggestTaskStart(baseDate);
    if (!startInput.value) {
      startInput.value = `${baseDate}T09:00`;
      endInput.value = `${baseDate}T09:30`;
      startInput.removeAttribute("data-suggested-date");
    }
  }

  updateDurationPreview();
  persistTaskFormDraft();
  refs.taskName.scrollIntoView({ behavior: "smooth", block: "center" });
  refs.taskName.focus();
}

function createTaskCard(task) {
  const fragment = refs.template.content.cloneNode(true);
  const card = fragment.querySelector(".task-card");
  const toggleButton = fragment.querySelector(".card-toggle");
  const priorityPill = fragment.querySelector(".priority-pill");

  fragment.querySelector(".card-title").textContent = task.name;
  fragment.querySelector(".card-time-range").textContent = `(${formatTaskCardTimeRange(task)})`;
  priorityPill.textContent = formatPriorityLabel(task);
  priorityPill.classList.remove(
    "priority-pill--important_urgent",
    "priority-pill--important_not_urgent",
    "priority-pill--not_important_urgent",
    "priority-pill--not_important_not_urgent"
  );
  const priorityPillClassName = getPriorityPillClassName(task.priority);
  if (priorityPillClassName) {
    priorityPill.classList.add(priorityPillClassName);
  }
  applyPriorityVisualStyle(task, priorityPill, card);
  const moodPill = fragment.querySelector(".mood-pill");
  const moodLabel = formatMoodLabel(task);
  moodPill.textContent = moodLabel;
  moodPill.classList.toggle("is-hidden", !moodLabel);
  const processPill = fragment.querySelector(".process-pill");
  const processLabel = formatProcessLabel(task);
  processPill.textContent = processLabel;
  processPill.classList.toggle("is-hidden", !processLabel);
  fragment.querySelector(".card-detail").textContent = task.detail || "\u65E0\u8BE6\u60C5";
  fragment.querySelector(".card-start").textContent = formatDateTime(task.startAt);
  fragment.querySelector(".card-end").textContent = formatDateTime(task.endAt);
  fragment.querySelector(".card-duration").textContent = formatDuration(getTaskDurationMinutes(task));
  fragment.querySelector(".card-category").textContent = getCategoryLabels(task);

  const isCollapsed = getCardCollapsed(task.id);
  applyCardCollapsedState(card, toggleButton, isCollapsed);

  toggleButton.addEventListener("click", () => {
    const next = !getCardCollapsed(task.id);
    state.collapsedById[task.id] = next;
    applyCardCollapsedState(card, toggleButton, next);
  });

  const statusSelect = fragment.querySelector(".card-status");
  statusSelect.value = task.status;
  statusSelect.addEventListener("change", (event) => {
    const previousStatus = task.status;
    const nextStatus = sanitizeTaskStatus(event.target.value);
    task.status = nextStatus;
    if (nextStatus === "archived") {
      task.archivedAt = Date.now();
    } else if (previousStatus === "archived") {
      task.archivedAt = 0;
    }
    saveTasks();
    if (nextStatus === "done" && previousStatus !== "done") {
      triggerTaskCompletionCelebration();
    }
    renderAll();
  });

  fragment.querySelector(".card-edit").addEventListener("click", () => fillForm(task));
  fragment.querySelector(".card-delete").addEventListener("click", () => deleteTask(task.id));

  return fragment;
}

function getCardCollapsed(taskId) {
  if (!Object.prototype.hasOwnProperty.call(state.collapsedById, taskId)) {
    state.collapsedById[taskId] = true;
  }
  return state.collapsedById[taskId];
}

function applyCardCollapsedState(card, toggleButton, isCollapsed) {
  card.classList.toggle("is-collapsed", isCollapsed);
  toggleButton.textContent = isCollapsed ? "\u5C55\u5F00" : "\u6298\u53E0";
  toggleButton.setAttribute("aria-expanded", String(!isCollapsed));
}

function fillForm(task) {
  refs.taskId.value = task.id;
  refs.taskName.value = task.name;
  refs.taskPriority.value = task.priority;
  setImportanceScoreToForm(task.importanceScore, task.importanceScore == null ? task.importanceLevel : "");
  setSelectedUrgentLevelToForm(task.urgentLevel);
  setSelectedMoodToForm(task.mood);
  setSelectedMoodScoreToForm(task.moodScore);
  setTaskEaseScore(task.easeScore);
  setSelectedProcessToForm(task.process);
  setSelectedProcessScoreToForm(task.processScore);
  setOptionalTagMode(task.process ? "process" : "mood");
  handlePriorityChange();
  refs.taskDetail.value = task.detail;
  setTaskSessionsToForm(task && Array.isArray(task.sessions) && task.sessions.length
    ? task.sessions
    : [{ startAt: task.startAt, endAt: task.endAt }]);
  const categories = getTaskCategories(task);
  setSelectedCategoriesToForm(categories);
  setTaskCategoryAllocationInputsToForm(task.categoryAllocations, categories);
  setTaskCategorySequenceInputsToForm(task.categorySequence, categories, task.categoryAllocations);
  setTaskCategorySequenceEnabled(hasCustomTaskCategorySequence(task), {
    skipRender: true,
    skipPersist: true
  });
  setSelectedTaskSubcategoriesToForm(task.subcategories, categories);
  setSelectedTaskSubcategoryDetailsToForm(task.subcategoryDetails, task.subcategories, categories);
  setTaskSubcategoryAllocationInputsToForm(task.subcategoryAllocations, task.subcategories, categories);
  refs.taskStatus.value = sanitizeTaskStatus(task.status);
  renderCategorySummary();
  updateDetailCount();
  updateDurationPreview();
  persistTaskFormDraft();
  refs.taskName.scrollIntoView({ behavior: "smooth", block: "center" });
  refs.taskName.focus();
}

function bindDateTimePickerInteractions(inputs) {
  inputs.forEach((input) => {
    if (!input || input.dataset.pickerBound === "1") {
      return;
    }
    input.dataset.pickerBound = "1";
    input.addEventListener("click", () => {
      openNativeDateTimePicker(input);
    });
  });
}

function openNativeDateTimePicker(input) {
  if (!input || input.disabled || input.readOnly) {
    return;
  }
  if (typeof input.showPicker === "function") {
    try {
      input.showPicker();
      return;
    } catch (error) {
      // Ignore and fall back to focus for browsers that reject showPicker in some cases.
    }
  }
  input.focus();
}

function deleteTask(taskId) {
  const task = state.tasks.find((item) => item.id === taskId);
  if (!task || isTaskInTrash(task)) {
    return;
  }
  if (!confirm("确认将该任务移入回收站吗？7 天后自动永久清除。")) {
    return;
  }
  const deletedAt = Date.now();
  state.tasks = state.tasks.map((item) => {
    if (item.id !== taskId) {
      return item;
    }
    return {
      ...item,
      deletedAt,
      deletedFromStatus: sanitizeTaskStatus(item.status)
    };
  });
  if (refs.taskId && refs.taskId.value === taskId) {
    resetForm();
  }
  delete state.collapsedById[taskId];
  removeTrashSelection(taskId);
  saveTasks();
  renderAll();
}

function restoreTaskFromTrash(taskId, options = {}) {
  const task = state.tasks.find((item) => item.id === taskId);
  if (!task || !isTaskInTrash(task)) {
    return;
  }
  const shouldConfirm = options.skipConfirm !== true;
  if (shouldConfirm && !confirm("确认恢复该任务吗？")) {
    return;
  }
  state.tasks = state.tasks.map((item) => {
    if (item.id !== taskId) {
      return item;
    }
    const restoredStatus = sanitizeTaskStatus(item.deletedFromStatus || item.status);
    return {
      ...item,
      deletedAt: 0,
      deletedFromStatus: "",
      status: restoredStatus
    };
  });
  removeTrashSelection(taskId);
  saveTasks();
  renderAll();
}

function permanentlyDeleteTask(taskId, options = {}) {
  const task = state.tasks.find((item) => item.id === taskId);
  if (!task || !isTaskInTrash(task)) {
    return;
  }
  const shouldConfirm = options.skipConfirm !== true;
  if (shouldConfirm && !confirm("确认彻底删除该任务吗？此操作无法撤销。")) {
    return;
  }
  state.tasks = state.tasks.filter((item) => item.id !== taskId);
  delete state.collapsedById[taskId];
  removeTrashSelection(taskId);
  saveTasks();
  renderAll();
}

function getTrashDaysRemaining(deletedAt, nowTs = Date.now()) {
  const normalizedDeletedAt = normalizeDeletedAt(deletedAt);
  if (!normalizedDeletedAt) {
    return 0;
  }
  const remaining = TRASH_RETENTION_MS - (nowTs - normalizedDeletedAt);
  if (remaining <= 0) {
    return 0;
  }
  return Math.ceil(remaining / (24 * 60 * 60 * 1000));
}

function cleanupExpiredTrashTasks(options = {}) {
  const nowTs = Number(options.nowTs) || Date.now();
  const keptTasks = [];
  const removedIds = [];

  state.tasks.forEach((task) => {
    if (!isTaskInTrash(task)) {
      keptTasks.push(task);
      return;
    }
    const deletedAt = normalizeDeletedAt(task.deletedAt);
    if (!deletedAt || nowTs - deletedAt < TRASH_RETENTION_MS) {
      keptTasks.push(task);
      return;
    }
    removedIds.push(task.id);
  });

  if (!removedIds.length) {
    return 0;
  }

  state.tasks = keptTasks;
  removedIds.forEach((taskId) => {
    delete state.collapsedById[taskId];
  });
  state.trashSelectedTaskIds = new Set(
    [...state.trashSelectedTaskIds].filter((taskId) => !removedIds.includes(taskId))
  );

  if (options.skipSave) {
    return removedIds.length;
  }

  saveTasks({ skipCloudSync: options.skipCloudSync === true });
  return removedIds.length;
}

function getTrashTasks() {
  return state.tasks
    .filter((task) => isTaskInTrash(task))
    .sort((left, right) => normalizeDeletedAt(right.deletedAt) - normalizeDeletedAt(left.deletedAt));
}

function setTrashSelectionMode(enabled) {
  const next = Boolean(enabled);
  state.trashSelectionMode = next;
  if (!next) {
    state.trashSelectedTaskIds = new Set();
  }
}

function toggleTrashSelectionMode() {
  setTrashSelectionMode(!state.trashSelectionMode);
  renderTrashPage();
}

function removeTrashSelection(taskId) {
  if (!state.trashSelectedTaskIds.has(taskId)) {
    return;
  }
  const next = new Set(state.trashSelectedTaskIds);
  next.delete(taskId);
  state.trashSelectedTaskIds = next;
}

function toggleTrashTaskSelection(taskId) {
  const task = state.tasks.find((item) => item.id === taskId);
  if (!task || !isTaskInTrash(task)) {
    return;
  }
  const next = new Set(state.trashSelectedTaskIds);
  if (next.has(taskId)) {
    next.delete(taskId);
  } else {
    next.add(taskId);
  }
  state.trashSelectedTaskIds = next;
  renderTrashPage();
}

function getValidSelectedTrashTaskIds(trashTasks = getTrashTasks()) {
  const validIds = new Set(trashTasks.map((task) => task.id));
  return [...state.trashSelectedTaskIds].filter((taskId) => validIds.has(taskId));
}

function restoreSelectedTrashTasks() {
  const selectedIds = getValidSelectedTrashTaskIds();
  if (!selectedIds.length) {
    return;
  }
  if (!confirm(`确认恢复选中的 ${selectedIds.length} 条任务吗？`)) {
    return;
  }
  const selectedSet = new Set(selectedIds);
  state.tasks = state.tasks.map((task) => {
    if (!selectedSet.has(task.id)) {
      return task;
    }
    const restoredStatus = sanitizeTaskStatus(task.deletedFromStatus || task.status);
    return {
      ...task,
      deletedAt: 0,
      deletedFromStatus: "",
      status: restoredStatus
    };
  });
  setTrashSelectionMode(false);
  saveTasks();
  renderAll();
}

function permanentlyDeleteSelectedTrashTasks() {
  const selectedIds = getValidSelectedTrashTaskIds();
  if (!selectedIds.length) {
    return;
  }
  if (!confirm(`确认彻底删除选中的 ${selectedIds.length} 条任务吗？此操作无法撤销。`)) {
    return;
  }
  const selectedSet = new Set(selectedIds);
  state.tasks = state.tasks.filter((task) => !selectedSet.has(task.id));
  selectedIds.forEach((taskId) => {
    delete state.collapsedById[taskId];
  });
  setTrashSelectionMode(false);
  saveTasks();
  renderAll();
}

function createSummaryItem(labelText, valueText) {
  const item = document.createElement("div");
  item.className = "summary-item";

  const label = document.createElement("span");
  label.textContent = labelText;
  const value = document.createElement("strong");
  value.textContent = valueText;

  item.appendChild(label);
  item.appendChild(value);
  return item;
}

function isTaskArchived(task) {
  return Boolean(task && !isTaskInTrash(task) && sanitizeTaskStatus(task.status) === "archived");
}

function getArchivedTasks() {
  return state.tasks
    .filter((task) => isTaskArchived(task))
    .sort((left, right) => normalizeArchivedAt(right.archivedAt) - normalizeArchivedAt(left.archivedAt));
}

function isArchivedThisWeek(task, now = new Date()) {
  const archivedAt = normalizeArchivedAt(task && task.archivedAt);
  if (!archivedAt) {
    return false;
  }
  const archivedDate = new Date(archivedAt);
  const day = now.getDay() || 7;
  const weekStart = new Date(now);
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(now.getDate() - day + 1);
  const weekEnd = new Date(weekStart.getTime() + 7 * 24 * 60 * 60 * 1000);
  return archivedDate >= weekStart && archivedDate < weekEnd;
}

function isHighPriorityArchiveTask(task) {
  return task
    && (
      task.priority === "important_urgent"
      || (task.priority === "important_not_urgent" && sanitizeImportanceLevel(task.importanceLevel) === "level1")
    );
}

function getArchiveSearchText(task) {
  return [
    task.name,
    task.detail,
    getCategoryLabels(task),
    formatPriorityLabel(task)
  ].join(" ").toLowerCase();
}

function getFilteredArchivedTasks(tasks = getArchivedTasks()) {
  const keyword = String(state.archiveSearch || "").trim().toLowerCase();
  return tasks.filter((task) => {
    if (keyword && !getArchiveSearchText(task).includes(keyword)) {
      return false;
    }
    switch (state.archiveFilter) {
      case "week":
        return isArchivedThisWeek(task);
      case "high":
        return isHighPriorityArchiveTask(task);
      case "detail":
        return Boolean(task.detail);
      case "all":
      default:
        return true;
    }
  });
}

function restoreTaskFromArchive(taskId) {
  const task = state.tasks.find((item) => item.id === taskId);
  if (!isTaskArchived(task)) {
    return;
  }
  state.tasks = state.tasks.map((item) => {
    if (item.id !== taskId) {
      return item;
    }
    return {
      ...item,
      status: "done",
      archivedAt: 0
    };
  });
  saveTasks();
  renderAll();
}

function createArchiveTaskCard(task, options = {}) {
  const card = document.createElement("article");
  card.className = options.featured ? "archive-card archive-card-featured" : "archive-card";

  const head = document.createElement("div");
  head.className = "archive-card-head";

  const titleWrap = document.createElement("div");
  titleWrap.className = "archive-card-title-wrap";

  const title = document.createElement("h3");
  title.textContent = task.name || "未命名任务";

  const status = document.createElement("span");
  status.className = "archive-status-pill";
  status.textContent = "📦 已归档";

  titleWrap.appendChild(title);
  titleWrap.appendChild(status);

  const time = document.createElement("span");
  time.className = "archive-card-date";
  time.textContent = `归档于 ${formatDateTime(normalizeArchivedAt(task.archivedAt) || Date.now())}`;

  head.appendChild(titleWrap);
  head.appendChild(time);

  const meta = document.createElement("div");
  meta.className = "archive-card-meta";

  const category = document.createElement("span");
  category.textContent = getCategoryLabels(task);

  const priority = document.createElement("span");
  priority.textContent = formatPriorityLabel(task);

  const duration = document.createElement("span");
  duration.textContent = formatDuration(getTaskDurationMinutes(task));

  meta.appendChild(category);
  meta.appendChild(priority);
  meta.appendChild(duration);

  const detail = document.createElement("p");
  detail.className = "archive-card-detail";
  detail.textContent = task.detail || "暂无详情，保留这个任务作为后续回看线索。";

  const actions = document.createElement("div");
  actions.className = "archive-card-actions";

  const restoreBtn = document.createElement("button");
  restoreBtn.type = "button";
  restoreBtn.className = "secondary";
  restoreBtn.textContent = "恢复";
  restoreBtn.addEventListener("click", () => {
    restoreTaskFromArchive(task.id);
  });

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "secondary";
  editBtn.textContent = "编辑";
  editBtn.addEventListener("click", () => {
    fillForm(task);
    setActivePage("dashboard");
  });

  actions.appendChild(restoreBtn);
  actions.appendChild(editBtn);

  card.appendChild(head);
  card.appendChild(meta);
  card.appendChild(detail);
  card.appendChild(actions);

  return card;
}

function renderArchiveIndex(tasks) {
  if (!refs.archiveIndexList) {
    return;
  }
  refs.archiveIndexList.innerHTML = "";

  if (!tasks.length) {
    const empty = document.createElement("p");
    empty.className = "archive-index-empty";
    empty.textContent = "暂无索引";
    refs.archiveIndexList.appendChild(empty);
    return;
  }

  const categoryCounts = new Map();
  tasks.forEach((task) => {
    getTaskCategories(task).forEach((categoryKey) => {
      const label = getCategoryLabelByKey(categoryKey);
      categoryCounts.set(label, (categoryCounts.get(label) || 0) + 1);
    });
  });

  [...categoryCounts.entries()]
    .sort((left, right) => right[1] - left[1])
    .slice(0, 8)
    .forEach(([label, count]) => {
      const row = document.createElement("div");
      row.className = "archive-index-row";
      const name = document.createElement("span");
      name.textContent = label;
      const value = document.createElement("strong");
      value.textContent = String(count);
      row.appendChild(name);
      row.appendChild(value);
      refs.archiveIndexList.appendChild(row);
    });
}

function renderArchivePage() {
  if (!refs.archiveSummaryPanel || !refs.archiveFeaturedList || !refs.archiveList) {
    return;
  }

  const allArchivedTasks = getArchivedTasks();
  const filteredTasks = getFilteredArchivedTasks(allArchivedTasks);
  const weekCount = allArchivedTasks.filter((task) => isArchivedThisWeek(task)).length;
  const highCount = allArchivedTasks.filter((task) => isHighPriorityArchiveTask(task)).length;

  if (refs.archiveSearchInput && refs.archiveSearchInput.value !== state.archiveSearch) {
    refs.archiveSearchInput.value = state.archiveSearch;
  }
  refs.archiveFilterButtons.forEach((button) => {
    button.classList.toggle("is-active", (button.dataset.archiveFilter || "all") === state.archiveFilter);
  });

  refs.archiveSummaryPanel.innerHTML = "";
  refs.archiveSummaryPanel.appendChild(createSummaryItem("归档任务", String(allArchivedTasks.length)));
  refs.archiveSummaryPanel.appendChild(createSummaryItem("本周归档", String(weekCount)));
  refs.archiveSummaryPanel.appendChild(createSummaryItem("高优先级", String(highCount)));

  refs.archiveFeaturedList.innerHTML = "";
  const featuredTasks = filteredTasks
    .filter((task) => isHighPriorityArchiveTask(task) || isArchivedThisWeek(task))
    .slice(0, 2);
  if (!featuredTasks.length) {
    const empty = document.createElement("p");
    empty.className = "archive-empty";
    empty.textContent = "暂无重点归档。";
    refs.archiveFeaturedList.appendChild(empty);
  } else {
    featuredTasks.forEach((task) => {
      refs.archiveFeaturedList.appendChild(createArchiveTaskCard(task, { featured: true }));
    });
  }

  refs.archiveList.innerHTML = "";
  if (!filteredTasks.length) {
    const empty = document.createElement("p");
    empty.className = "archive-empty";
    empty.textContent = allArchivedTasks.length ? "没有匹配的归档任务。" : "还没有归档任务。";
    refs.archiveList.appendChild(empty);
  } else {
    filteredTasks.forEach((task) => {
      refs.archiveList.appendChild(createArchiveTaskCard(task));
    });
  }

  renderArchiveIndex(allArchivedTasks);
}

function renderTrashPage() {
  if (!refs.trashSummaryPanel || !refs.trashList || !refs.trashBatchBar) {
    return;
  }

  if (!boardAccount || cloudSyncState.ready) cleanupExpiredTrashTasks();
  const nowTs = Date.now();
  const trashTasks = getTrashTasks();
  const validSelectedIds = getValidSelectedTrashTaskIds(trashTasks);
  state.trashSelectedTaskIds = new Set(validSelectedIds);
  const selectedCount = validSelectedIds.length;
  const willExpireSoonCount = trashTasks.filter((task) => getTrashDaysRemaining(task.deletedAt, nowTs) <= 1).length;
  const maxDaysRemaining = trashTasks.length
    ? Math.max(...trashTasks.map((task) => getTrashDaysRemaining(task.deletedAt, nowTs)))
    : 0;

  refs.trashSummaryPanel.innerHTML = "";
  refs.trashSummaryPanel.appendChild(createSummaryItem("回收站项目", String(trashTasks.length)));
  refs.trashSummaryPanel.appendChild(createSummaryItem("24h 内清除", String(willExpireSoonCount)));
  refs.trashSummaryPanel.appendChild(createSummaryItem("最长剩余", `${maxDaysRemaining}天`));

  if (refs.trashSelectionToggleBtn) {
    refs.trashSelectionToggleBtn.textContent = state.trashSelectionMode ? "退出批量" : "批量管理";
    refs.trashSelectionToggleBtn.classList.toggle("is-active", state.trashSelectionMode);
  }

  refs.trashList.innerHTML = "";
  if (!trashTasks.length) {
    const empty = document.createElement("p");
    empty.className = "trash-empty";
    empty.textContent = "回收站是空的。";
    refs.trashList.appendChild(empty);
  } else {
    trashTasks.forEach((task) => {
      const taskId = String(task.id || "");
      const selected = state.trashSelectedTaskIds.has(taskId);
      const deletedAt = normalizeDeletedAt(task.deletedAt);
      const daysRemaining = getTrashDaysRemaining(deletedAt, nowTs);
      const sourceStatus = sanitizeTaskStatus(task.deletedFromStatus || task.status);

      const row = document.createElement("article");
      row.className = "trash-item";

      if (state.trashSelectionMode) {
        const selectBtn = document.createElement("button");
        selectBtn.type = "button";
        selectBtn.className = "secondary trash-select-btn";
        selectBtn.textContent = selected ? "☑" : "☐";
        selectBtn.setAttribute("aria-label", selected ? "取消选择" : "选择任务");
        selectBtn.addEventListener("click", () => {
          toggleTrashTaskSelection(taskId);
        });
        row.appendChild(selectBtn);
      }

      const main = document.createElement("div");
      main.className = "trash-item-main";
      if (state.trashSelectionMode && selected) {
        main.classList.add("is-selected");
      }
      if (state.trashSelectionMode) {
        main.addEventListener("click", () => {
          toggleTrashTaskSelection(taskId);
        });
      }

      const head = document.createElement("div");
      head.className = "trash-item-head";

      const title = document.createElement("h3");
      title.className = "trash-item-title";
      title.textContent = task.name || "未命名任务";

      const expire = document.createElement("span");
      expire.className = "trash-expire-pill";
      if (daysRemaining <= 1) {
        expire.classList.add("is-soon");
      }
      expire.textContent = `${daysRemaining}天后清除`;

      head.appendChild(title);
      head.appendChild(expire);

      const meta = document.createElement("p");
      meta.className = "trash-item-meta";
      meta.textContent = `原状态：${STATUS_LABELS[sourceStatus] || STATUS_LABELS.todo} · 删除于 ${formatDateTime(deletedAt)}`;

      const detail = document.createElement("p");
      detail.className = "trash-item-detail";
      detail.textContent = task.detail || "无详情";

      main.appendChild(head);
      main.appendChild(meta);
      main.appendChild(detail);

      if (!state.trashSelectionMode) {
        const actions = document.createElement("div");
        actions.className = "trash-item-actions";

        const restoreBtn = document.createElement("button");
        restoreBtn.type = "button";
        restoreBtn.className = "secondary";
        restoreBtn.textContent = "恢复";
        restoreBtn.addEventListener("click", () => {
          restoreTaskFromTrash(taskId, { skipConfirm: true });
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "danger";
        deleteBtn.textContent = "彻底删除";
        deleteBtn.addEventListener("click", () => {
          permanentlyDeleteTask(taskId);
        });

        actions.appendChild(restoreBtn);
        actions.appendChild(deleteBtn);
        main.appendChild(actions);
      }

      row.appendChild(main);
      refs.trashList.appendChild(row);
    });
  }

  const shouldShowBatchBar = state.trashSelectionMode && selectedCount > 0;
  refs.trashBatchBar.classList.toggle("is-hidden", !shouldShowBatchBar);
  if (refs.trashBatchCount) {
    refs.trashBatchCount.textContent = `已选 ${selectedCount} 项`;
  }
  if (refs.trashFootnote) {
    refs.trashFootnote.classList.toggle("is-hidden", state.trashSelectionMode);
  }
}

function renderDailyOverview() {
  const day = refs.selectedDate.value || state.selectedDate;
  state.selectedDate = day;
  updateSelectedPeriodBadge(day, "week");
  const dayStart = new Date(`${day}T00:00`);
  // Fixed totalSlots calculation to handle edge cases if SLOT_MINUTES isn't perfectly dividing 24h
  const totalSlots = Math.ceil((24 * 60) / SLOT_MINUTES);
  const slots = Array.from({ length: totalSlots }, (_, idx) => {
    const start = new Date(dayStart.getTime() + idx * SLOT_MINUTES * 60 * 1000);
    const end = new Date(start.getTime() + SLOT_MINUTES * 60 * 1000);
    return { start, end };
  });

  refs.timeline.innerHTML = "";

  slots.forEach((slot, idx) => {
    const el = document.createElement("div");
    el.className = "slot";

    const segments = getSlotSegments(slot.start, slot.end);
    const startText = formatShortTime(slot.start);
    const endText = formatShortTime(slot.end);

    if (segments.length) {
      const tooltipParts = [];
      
      segments.forEach((segment) => {
        const overlapEntries = getTaskCategorySequenceOverlapEntries(
          segment.task,
          segment.overlapMinutes,
          segment.taskElapsedBeforeSlot
        );

        let catCurrentLeft = 0;
        overlapEntries.forEach((entry, entryIndex) => {
          if (!entry || entry.minutes <= 0) {
            return;
          }
          const fill = document.createElement("span");
          fill.className = "slot-fill";
          fill.style.background = getCategoryColorByKey(entry.key, entryIndex);

          const widthPercent = (entry.minutes / SLOT_MINUTES) * 100;
          const baseLeft = ((segment.offsetMinutes + catCurrentLeft) / SLOT_MINUTES) * 100;
          fill.style.left = `${baseLeft}%`;
          fill.style.width = `${widthPercent}%`;

          catCurrentLeft += entry.minutes;
          el.appendChild(fill);
        });

        const overlapLabel = overlapEntries.length
          ? overlapEntries.map((entry) => `${getCategoryLabelByKey(entry.key)} ${Math.round(entry.minutes)}m`).join(" -> ")
          : `${getCategoryLabels(segment.task)} ${Math.round(segment.overlapMinutes)}m`;
        tooltipParts.push(`${segment.task.name} (${overlapLabel})`);
      });
      el.title = `${startText}-${endText} | ${tooltipParts.join("\uFF1B")}`;
    } else {
      el.title = `${startText}-${endText} | \u7A7A\u4F59`;
    }

    if (slot.start.getMinutes() === 0 || slot.start.getMinutes() === 30) {
      if (slot.start.getMinutes() === 0) {
        el.dataset.label = `${slot.start.getHours()}:00`;
      }
    }

    refs.timeline.appendChild(el);
  });

  const stats = computeDailyStats(day);
  refs.summaryUsed.textContent = formatDuration(stats.usedMinutes);
  refs.summaryFree.textContent = formatDuration(stats.freeMinutes);
  renderLegend(stats.categoryTotals, stats.freeMinutes);
  applyAllocationMode();
}

function renderWeeklyOverview() {
  renderRangeOverview("week");
}

function renderMonthlyOverview() {
  renderRangeOverview("month");
}

function renderQuarterlyOverview() {
  renderRangeOverview("quarter");
}

function renderRangeOverview(mode) {
  const day = refs.selectedDate.value || state.selectedDate;
  state.selectedDate = day;
  updateSelectedPeriodBadge(day, mode);

  const period = getAllocationPeriodContext(day, mode);
  const stats = computeRangeStats(period.range);
  const taskCategoryStats = computeTaskCategoryStats(day, {
    mode,
    range: period.range,
    mainlineLabel: period.mainlineLabel
  });
  const taskCategoryTotalMinutes = taskCategoryStats.groups.reduce((sum, group) => (
    sum + Math.max(0, Number(group.totalMinutes) || 0)
  ), 0);
  const categoryRankingWithTaskCategoryTotal = [
    ...stats.categoryRanking,
    {
      key: "__task_category_total",
      minutes: taskCategoryTotalMinutes,
      label: "📊 八大类"
    }
  ].sort((left, right) => right.minutes - left.minutes);
  refs.summaryUsed.textContent = formatDuration(stats.usedMinutes);
  refs.summaryFree.textContent = formatDuration(stats.freeMinutes);
  renderLegend(stats.categoryTotals, stats.freeMinutes);
  renderWeekBars(categoryRankingWithTaskCategoryTotal, period.emptyText);
  applyAllocationMode();
}

function computeRangeStats(targetRange) {
  const categoryTotals = Object.fromEntries(getCategoryKeys().map((key) => [key, 0]));
  const usedMinutes = getOccupiedMinutesInRange(targetRange.start, targetRange.end);

  state.tasks.forEach((task) => {
    if (isTaskInTrash(task)) {
      return;
    }
    iterateTaskOverlapChunks(task, targetRange.start, targetRange.end, ({ overlapMinutes, elapsedBeforeOverlapMinutes }) => {
      if (overlapMinutes <= 0) {
        return;
      }
      const overlapAllocations = getTaskCategoryOverlapAllocations(task, overlapMinutes, elapsedBeforeOverlapMinutes);
      Object.entries(overlapAllocations).forEach(([categoryKey, minutes]) => {
        if (Object.prototype.hasOwnProperty.call(categoryTotals, categoryKey)) {
          categoryTotals[categoryKey] += minutes;
        }
      });
    });
  });

  const categoryRanking = Object.entries(categoryTotals)
    .map(([key, minutes]) => ({ key, minutes, label: getCategoryLabelByKey(key) }))
    .sort((a, b) => b.minutes - a.minutes);

  return {
    categoryRanking,
    usedMinutes,
    freeMinutes: Math.max(0, Math.round((targetRange.end.getTime() - targetRange.start.getTime()) / 60000) - usedMinutes),
    categoryTotals
  };
}

function renderWeekBars(categoryRanking, emptyText = "本周暂无类别时长分配记录") {
  if (!refs.weekBars) {
    return;
  }
  refs.weekBars.innerHTML = "";
  refs.weekBars.scrollLeft = 0;

  if (!categoryRanking.length) {
    const empty = document.createElement("p");
    empty.className = "week-bars-empty";
    empty.textContent = emptyText;
    refs.weekBars.appendChild(empty);
    updateWeekBarsScrollState();
    return;
  }

  const maxMinutes = categoryRanking.reduce((max, category) => Math.max(max, category.minutes), 0);
  const effectiveMaxMinutes = maxMinutes > 0 ? maxMinutes : 1;

  categoryRanking.forEach((category, index) => {
    const item = document.createElement("article");
    item.className = "week-bar-item";

    const rankLabel = document.createElement("span");
    rankLabel.className = "week-bar-rank";
    rankLabel.textContent = `#${index + 1}`;

    const categoryLabel = document.createElement("span");
    categoryLabel.className = "week-bar-project";
    categoryLabel.textContent = category.label;

    const track = document.createElement("div");
    track.className = "week-bar-track";

    const fill = document.createElement("div");
    fill.className = "week-bar-fill";
    const ratio = category.minutes / effectiveMaxMinutes;
    fill.style.height = `${Math.max(0, Math.round(ratio * 100))}%`;
    fill.style.background = getCategoryColorByKey(category.key, index);

    const hourText = document.createElement("span");
    hourText.className = "week-bar-hours";
    hourText.textContent = `${(category.minutes / 60).toFixed(1)}h`;

    track.appendChild(fill);
    item.appendChild(rankLabel);
    item.appendChild(track);
    item.appendChild(hourText);
    item.appendChild(categoryLabel);
    item.title = `${category.label} | 总时长 ${formatDuration(category.minutes)} | 排名 #${index + 1}`;

    refs.weekBars.appendChild(item);
  });

  updateWeekBarsScrollState();
}

function getWeekRangeFromDate(dayValue) {
  const base = parseDateTime(`${dayValue}T00:00`) || new Date();
  const monday = new Date(base);
  const dayIndex = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - dayIndex);
  monday.setHours(0, 0, 0, 0);
  const sundayEnd = new Date(monday.getTime() + 7 * 24 * 60 * 60 * 1000);
  return { start: monday, end: sundayEnd };
}

function getMonthRangeFromDate(dayValue) {
  const base = parseDateTime(`${dayValue}T00:00`) || new Date();
  const start = new Date(base.getFullYear(), base.getMonth(), 1);
  start.setHours(0, 0, 0, 0);
  const end = new Date(base.getFullYear(), base.getMonth() + 1, 1);
  end.setHours(0, 0, 0, 0);
  return { start, end };
}

function getQuarterRangeFromDate(dayValue) {
  const base = parseDateTime(`${dayValue}T00:00`) || new Date();
  const quarterStartMonth = Math.floor(base.getMonth() / 3) * 3;
  const start = new Date(base.getFullYear(), quarterStartMonth, 1);
  start.setHours(0, 0, 0, 0);
  const end = new Date(base.getFullYear(), quarterStartMonth + 3, 1);
  end.setHours(0, 0, 0, 0);
  return { start, end };
}

function getQuarterInfo(date) {
  const quarter = Math.floor(date.getMonth() / 3) + 1;
  const startMonth = Math.floor(date.getMonth() / 3) * 3 + 1;
  return {
    year: date.getFullYear(),
    quarter,
    startMonth,
    endMonth: startMonth + 2
  };
}

function getAllocationPeriodContext(dayValue, mode = state.allocationMode) {
  const base = parseDateTime(`${dayValue}T00:00`) || new Date();
  if (mode === "month") {
    const monthRange = getMonthRangeFromDate(dayValue);
    return {
      range: monthRange,
      badgeText: `${base.getMonth() + 1}月`,
      badgeTitle: `${base.getFullYear()}年${base.getMonth() + 1}月`,
      mainlineLabel: "本月主线",
      emptyText: "本月暂无类别时长分配记录"
    };
  }
  if (mode === "quarter") {
    const quarterRange = getQuarterRangeFromDate(dayValue);
    const quarterInfo = getQuarterInfo(base);
    return {
      range: quarterRange,
      badgeText: `第${quarterInfo.quarter}季度`,
      badgeTitle: `${quarterInfo.year}年第${quarterInfo.quarter}季度（${quarterInfo.startMonth}-${quarterInfo.endMonth}月）`,
      mainlineLabel: "本季主线",
      emptyText: "本季度暂无类别时长分配记录"
    };
  }
  const weekRange = getWeekRangeFromDate(dayValue);
  const weekInfo = getIsoWeekInfo(base);
  return {
    range: weekRange,
    badgeText: `第${weekInfo.week}周`,
    badgeTitle: `${weekInfo.year}年第${weekInfo.week}周`,
    mainlineLabel: "本周主线",
    emptyText: "本周暂无类别时长分配记录"
  };
}

function bindWeekBarsScrollEvents() {
  if (!refs.weekBars || !refs.weekBarsScrollRange) {
    return;
  }

  refs.weekBars.addEventListener("scroll", syncWeekBarsScrollRangeValue);
  refs.weekBarsScrollRange.addEventListener("input", () => {
    refs.weekBars.scrollLeft = Number(refs.weekBarsScrollRange.value || 0);
  });
  window.addEventListener("resize", updateWeekBarsScrollState);
}

function syncWeekBarsScrollRangeValue() {
  if (!refs.weekBars || !refs.weekBarsScrollRange) {
    return;
  }
  refs.weekBarsScrollRange.value = String(Math.round(refs.weekBars.scrollLeft));
}

function updateWeekBarsScrollState() {
  if (!refs.weekBars || !refs.weekBarsScroll || !refs.weekBarsScrollRange) {
    return;
  }

  const maxScroll = Math.max(0, Math.round(refs.weekBars.scrollWidth - refs.weekBars.clientWidth));
  if (maxScroll <= 0) {
    refs.weekBars.scrollLeft = 0;
    refs.weekBarsScrollRange.min = "0";
    refs.weekBarsScrollRange.max = "0";
    refs.weekBarsScrollRange.value = "0";
    refs.weekBarsScroll.classList.add("is-hidden");
    return;
  }

  refs.weekBarsScrollRange.min = "0";
  refs.weekBarsScrollRange.max = String(maxScroll);
  refs.weekBarsScrollRange.value = String(Math.min(maxScroll, Math.max(0, Math.round(refs.weekBars.scrollLeft))));
  refs.weekBarsScroll.classList.remove("is-hidden");
}

function updateSelectedPeriodBadge(dayValue, mode = state.allocationMode) {
  if (!refs.selectedWeek) {
    return;
  }
  const period = getAllocationPeriodContext(dayValue, mode);
  refs.selectedWeek.textContent = period.badgeText;
  refs.selectedWeek.title = period.badgeTitle;
}

function getIsoWeekInfo(date) {
  const utcDate = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const weekDay = utcDate.getUTCDay() || 7;
  utcDate.setUTCDate(utcDate.getUTCDate() + 4 - weekDay);
  const yearStart = new Date(Date.UTC(utcDate.getUTCFullYear(), 0, 1));
  const week = Math.ceil((((utcDate - yearStart) / 86400000) + 1) / 7);
  return { year: utcDate.getUTCFullYear(), week };
}

function getSlotSegments(slotStart, slotEnd) {
  const segments = [];

  state.tasks.forEach((task) => {
    if (isTaskInTrash(task)) {
      return;
    }

    getTaskRanges(task).forEach((range) => {
      const overlapStart = Math.max(range.start.getTime(), slotStart.getTime());
      const overlapEnd = Math.min(range.end.getTime(), slotEnd.getTime());
      if (overlapEnd <= overlapStart) {
        return;
      }

      const elapsedWithinRangeBeforeSlot = slotStart.getTime() > range.start.getTime()
        ? (slotStart.getTime() - range.start.getTime()) / 60000
        : 0;
      const taskElapsedBeforeSlot = range.offsetMinutes + elapsedWithinRangeBeforeSlot;

      segments.push({
        task,
        offsetMinutes: (overlapStart - slotStart.getTime()) / 60000,
        overlapMinutes: (overlapEnd - overlapStart) / 60000,
        taskElapsedBeforeSlot
      });
    });
  });

  return segments.sort((a, b) => a.offsetMinutes - b.offsetMinutes);
}

function computeDailyStats(day) {
  const dayStart = new Date(`${day}T00:00`);
  const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);
  const totals = Object.fromEntries(getCategoryKeys().map((key) => [key, 0]));
  const taskTotals = [];
  const usedMinutes = getOccupiedMinutesInRange(dayStart, dayEnd);

  state.tasks.forEach((task) => {
    if (isTaskInTrash(task)) {
      return;
    }
    const categories = getTaskCategories(task);
    let taskOverlapMinutes = 0;

    iterateTaskOverlapChunks(task, dayStart, dayEnd, ({ overlapMinutes, elapsedBeforeOverlapMinutes }) => {
      if (overlapMinutes <= 0) {
        return;
      }
      taskOverlapMinutes += overlapMinutes;
      const overlapAllocations = getTaskCategoryOverlapAllocations(task, overlapMinutes, elapsedBeforeOverlapMinutes);
      Object.entries(overlapAllocations).forEach(([categoryKey, minutes]) => {
        if (Object.prototype.hasOwnProperty.call(totals, categoryKey)) {
          totals[categoryKey] += minutes;
        }
      });
    });

    if (taskOverlapMinutes <= 0) {
      return;
    }

    taskTotals.push({
      id: task.id,
      name: task.name,
      categories,
      minutes: taskOverlapMinutes
    });
  });

  taskTotals.sort((a, b) => b.minutes - a.minutes);

  return {
    usedMinutes,
    freeMinutes: Math.max(0, 24 * 60 - usedMinutes),
    categoryTotals: totals,
    taskTotals
  };
}

function renderTaskPie(taskTotals, usedMinutes) {
  refs.pieLegend.innerHTML = "";

  if (!usedMinutes || !taskTotals.length) {
    state.pieSegments = [];
    state.pieUsedMinutes = 0;
    state.pieDefaultCenterText = "\u6682\u65E0\u8BB0\u5F55";
    refs.taskPie.style.background = "conic-gradient(var(--empty) 0 100%)";
    refs.taskPieCenter.textContent = state.pieDefaultCenterText;

    const emptyItem = document.createElement("p");
    emptyItem.className = "pie-legend-empty";
    emptyItem.textContent = "\u5F53\u524D\u65E5\u671F\u6682\u65E0\u4EFB\u52A1\u7528\u65F6\u8BB0\u5F55";
    refs.pieLegend.appendChild(emptyItem);
    hidePieTooltip();
    return;
  }

  const segments = [];
  let cursor = 0;

  taskTotals.forEach((item, idx) => {
    const primaryCategory = item.categories[0] || getDefaultCategoryKey();
    const color = getCategoryColorByKey(primaryCategory, idx);
    const percent = (item.minutes / usedMinutes) * 100;
    const end = cursor + percent;

    segments.push({
      ...item,
      color,
      percent,
      start: cursor,
      end
    });

    const row = document.createElement("div");
    row.className = "pie-legend-item";
    row.dataset.segmentIndex = String(idx);

    const dot = document.createElement("i");
    dot.className = "pie-legend-dot";
    dot.style.background = color;

    const categoryText = item.categories.map((key) => getCategoryLabelByKey(key)).join(" / ");
    const text = document.createElement("span");
    text.textContent = `${item.name} (${categoryText}) \u00B7 ${formatDuration(item.minutes)} \u00B7 ${percent.toFixed(1)}%`;

    row.appendChild(dot);
    row.appendChild(text);
    row.addEventListener("mouseenter", () => {
      setActivePieSegment(idx);
    });
    row.addEventListener("mouseleave", () => {
      clearPieHover();
    });
    refs.pieLegend.appendChild(row);

    cursor = end;
  });

  state.pieSegments = segments;
  state.pieUsedMinutes = usedMinutes;
  state.pieDefaultCenterText = `\u5DF2\u8BB0\u5F55 ${formatDuration(usedMinutes)}`;
  refs.taskPieCenter.textContent = state.pieDefaultCenterText;
  setActivePieSegment(-1);
  hidePieTooltip();
}

function bindPieInteractions() {
  if (!refs.taskPie) {
    return;
  }
  refs.taskPie.addEventListener("mousemove", onPiePointerMove);
  refs.taskPie.addEventListener("mouseleave", clearPieHover);
}

function onPiePointerMove(event) {
  if (!state.pieSegments.length) {
    clearPieHover();
    return;
  }

  const hit = getPieSegmentHit(event);
  if (!hit) {
    clearPieHover();
    return;
  }

  setActivePieSegment(hit.index);
  showPieTooltip(event, state.pieSegments[hit.index]);

  const rect = refs.taskPie.getBoundingClientRect();
  const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
  const offsetY = (event.clientY - rect.top) / rect.height - 0.5;
  refs.taskPie.style.transform = `translate(${offsetX * 6}px, ${offsetY * 6}px) scale(1.03)`;
  refs.taskPieCenter.style.transform = `translate(${offsetX * -4}px, ${offsetY * -4}px)`;
}

function getPieSegmentHit(event) {
  const rect = refs.taskPie.getBoundingClientRect();
  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height / 2;
  const distance = Math.sqrt(x * x + y * y);
  const outerRadius = rect.width / 2;
  const innerRadius = outerRadius * PIE_INNER_RADIUS_RATIO;

  if (distance < innerRadius || distance > outerRadius) {
    return null;
  }

  let deg = (Math.atan2(y, x) * 180) / Math.PI + 90;
  if (deg < 0) {
    deg += 360;
  }

  const percent = (deg / 360) * 100;
  const index = state.pieSegments.findIndex((segment) => {
    if (segment.end >= 100 && percent === 100) {
      return true;
    }
    return percent >= segment.start && percent < segment.end;
  });

  if (index < 0) {
    return null;
  }

  return { index, percent };
}

function setActivePieSegment(index) {
  const active = Number.isInteger(index) ? index : -1;
  state.pieActiveIndex = active;
  refs.taskPie.style.background = buildPieGradient(active);

  const legendRows = refs.pieLegend.querySelectorAll(".pie-legend-item");
  legendRows.forEach((row, rowIdx) => {
    row.classList.toggle("is-active", rowIdx === active);
  });

  if (active >= 0 && state.pieSegments[active]) {
    const segment = state.pieSegments[active];
    const categoryText = segment.categories.map((key) => getCategoryLabelByKey(key)).join(" / ");
    refs.taskPieCenter.textContent = `${segment.name}` + "\n" + categoryText + "\n" + `${formatDuration(segment.minutes)} \u00B7 ${segment.percent.toFixed(1)}%`;
  } else {
    refs.taskPieCenter.textContent = state.pieDefaultCenterText;
  }
}

function buildPieGradient(activeIndex) {
  if (!state.pieSegments.length) {
    return "conic-gradient(var(--empty) 0 100%)";
  }

  const stops = state.pieSegments.map((segment, idx) => {
    const color = idx === activeIndex ? lightenHex(segment.color, 0.2) : segment.color;
    return `${color} ${segment.start}% ${segment.end}%`;
  });

  return `conic-gradient(${stops.join(",")})`;
}

function clearPieHover() {
  setActivePieSegment(-1);
  refs.taskPie.style.transform = "";
  refs.taskPieCenter.style.transform = "";
  hidePieTooltip();
}

function showPieTooltip(event, segment) {
  refs.pieTooltip.textContent = `${segment.name} \u00B7 ${formatDuration(segment.minutes)} \u00B7 ${segment.percent.toFixed(1)}%`;
  refs.pieTooltip.classList.remove("is-hidden");
  refs.pieTooltip.style.left = `${event.clientX + 14}px`;
  refs.pieTooltip.style.top = `${event.clientY - 30}px`;
}

function hidePieTooltip() {
  if (!refs.pieTooltip) {
    return;
  }
  refs.pieTooltip.classList.add("is-hidden");
}

function lightenHex(hex, ratio) {
  const value = hex.replace("#", "");
  if (value.length !== 6) {
    return hex;
  }

  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);

  const nr = Math.round(r + (255 - r) * ratio);
  const ng = Math.round(g + (255 - g) * ratio);
  const nb = Math.round(b + (255 - b) * ratio);

  return `#${toHex(nr)}${toHex(ng)}${toHex(nb)}`;
}

function toHex(value) {
  return value.toString(16).padStart(2, "0");
}

function renderLegend(categoryTotals, freeMinutes) {
  refs.timelineLegend.innerHTML = "";
  state.categoryDefinitions.forEach((definition) => {
    const item = document.createElement("span");
    item.className = "legend-item";
    const dot = document.createElement("i");
    dot.className = "legend-dot";
    dot.style.background = definition.color;

    const text = document.createElement("span");
    text.textContent = `${definition.label}: ${formatDuration(Math.round(categoryTotals[definition.key] || 0))}`;

    item.appendChild(dot);
    item.appendChild(text);
    refs.timelineLegend.appendChild(item);
  });

  const empty = document.createElement("span");
  empty.className = "legend-item";
  const emptyDot = document.createElement("i");
  emptyDot.className = "legend-dot";
  emptyDot.style.background = "var(--empty)";
  const emptyText = document.createElement("span");
  emptyText.textContent = `\u7A7A\u4F59: ${formatDuration(freeMinutes)}`;
  empty.appendChild(emptyDot);
  empty.appendChild(emptyText);
  refs.timelineLegend.appendChild(empty);
}

function getDurationMinutes(startAt, endAt) {
  const start = parseDateTime(startAt);
  const end = parseDateTime(endAt);
  if (!start || !end) {
    return 0;
  }
  const diff = Math.round((end.getTime() - start.getTime()) / 60000);
  return Number.isFinite(diff) ? diff : 0;
}

function intersects(task, slotStart, slotEnd) {
  return getTaskRanges(task).some((range) => range.end > slotStart && range.start < slotEnd);
}

function getOverlapMinutes(startA, endA, startB, endB) {
  const start = Math.max(startA.getTime(), startB.getTime());
  const end = Math.min(endA.getTime(), endB.getTime());
  if (!Number.isFinite(start) || !Number.isFinite(end)) {
    return 0;
  }
  if (end <= start) {
    return 0;
  }
  return Math.round((end - start) / 60000);
}

function getOccupiedMinutesInRange(rangeStart, rangeEnd) {
  return yibiBoardOccupiedMinutes(state.tasks, rangeStart, rangeEnd);
}

function formatDateTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "-";
  }
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}

function formatShortTime(value) {
  const date = new Date(value);
  return `${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}

function formatTaskCardTimeRange(task) {
  const ranges = getTaskRanges(task);
  if (!ranges.length) {
    return "-";
  }
  const first = ranges[0];
  const last = ranges[ranges.length - 1];
  const base = `${formatHourMinute(first.start)}-${formatHourMinute(last.end)}`;
  if (ranges.length <= 1) {
    return base;
  }
  return `${base} · ${ranges.length}次`;
}

function formatCardTimeRange(startAt, endAt) {
  const start = parseDateTime(startAt);
  const end = parseDateTime(endAt);
  if (!start || !end) {
    return "-";
  }
  return `${formatHourMinute(start)}-${formatHourMinute(end)}`;
}

function formatHourMinute(date) {
  return `${date.getHours()}:${pad2(date.getMinutes())}`;
}

function formatDuration(minutes) {
  const totalMinutes = Math.max(0, Math.round(minutes));
  if (!Number.isFinite(totalMinutes) || totalMinutes <= 0) {
    return "0h 0m";
  }
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${h}h ${m}m`;
}

function toDateInputValue(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function normalizeDateInputValue(value) {
  const normalized = normalizeDateTimeInput(`${value || ""}T00:00`).slice(0, 10);
  return normalized || toDateInputValue(new Date());
}

function pad2(num) {
  return String(num).padStart(2, "0");
}













