"use strict";
Object.defineProperty(exports, Symbol.toStringTag, {
  value: "Module",
});
const e = require("electron");
const t = require("path");
const r = require("fs");
const s = require("os");
const o = require("url");
const n = require("child_process");
const a = require("crypto");
const i = require("./chunks/taH-CJ6-.js");
require("node:crypto");
require("js-yaml");
require("node:fs/promises");
require("node:os");
require("node:path");
require("node:child_process");
require("node:fs");
const c = require("./chunks/OYf0NcKY.js");
const l = require("electron-updater");
function u(_0x4adeb8) {
  const _0x878be5 = {
    [Symbol.toStringTag]: {
      value: "Module",
    },
  };
  const _0x32dc56 = Object.create(null, _0x878be5);
  if (_0x4adeb8) {
    for (const _0x47884b in _0x4adeb8) {
      if (_0x47884b !== "default") {
        const _0x5f5213 = Object.getOwnPropertyDescriptor(_0x4adeb8, _0x47884b);
        Object.defineProperty(
          _0x32dc56,
          _0x47884b,
          _0x5f5213.get
            ? _0x5f5213
            : {
                enumerable: !0,
                get: () => _0x4adeb8[_0x47884b],
              },
        );
      }
    }
  }
  _0x32dc56.default = _0x4adeb8;
  return Object.freeze(_0x32dc56);
}
require("nodemailer");
require("marked");
require("fs/promises");
require("xlsx");
require("fast-xml-parser");
require("uuid");
require("zod");
require("util");
require("diff");
require("@modelcontextprotocol/sdk/client/index.js");
require("@modelcontextprotocol/sdk/client/stdio.js");
require("@modelcontextprotocol/sdk/client/sse.js");
require("@modelcontextprotocol/sdk/client/streamableHttp.js");
require("fast-glob");
require("events");
require("lunar-typescript");
require("jsdom");
require("./chunks/BXIk9P30.js");
require("assert");
require("stream");
require("http");
require("https");
require("vm");
require("zlib");
require("better-sqlite3");
require("imapflow");
require("mailparser");
require("@mozilla/readability");
require("worker_threads");
require("readline");
require("@modelcontextprotocol/sdk/server/mcp.js");
require("@modelcontextprotocol/sdk/server/streamableHttp.js");
require("@opentelemetry/api");
require("@opentelemetry/sdk-trace-node");
require("@opentelemetry/sdk-metrics");
require("@opentelemetry/resources");
require("@opentelemetry/semantic-conventions");
require("tar");
require("docx");
const d = {
  zh: "打开 Alice",
  en: "Open Alice",
  ko: "Alice 열기",
};
const h = {
  zh: "新会话",
  en: "New Session",
  ko: "새 대화",
};
const g = {
  zh: "退出",
  en: "Quit",
  ko: "종료",
};
const m = {
  zh: "Alice",
  en: "Alice",
  ko: "Alice",
};
const p = {
  zh: "关于 Alice",
  en: "About Alice",
  ko: "Alice 정보",
};
const y = {
  zh: "设置...",
  en: "Settings...",
  ko: "설정...",
};
const w = {
  zh: "退出 Alice",
  en: "Quit Alice",
  ko: "Alice 종료",
};
const f = {
  zh: "编辑",
  en: "Edit",
  ko: "편집",
};
const k = {
  zh: "会话",
  en: "Session",
  ko: "대화",
};
const v = {
  zh: "新会话",
  en: "New Session",
  ko: "새 대화",
};
const S = {
  zh: "窗口",
  en: "Window",
  ko: "윈도우",
};
const b = {
  zh: "关闭标签页",
  en: "Close Tab",
  ko: "탭 닫기",
};
const P = {
  zh: "帮助",
  en: "Help",
  ko: "도움말",
};
const $ = {
  zh: "Alice GitHub",
  en: "Alice GitHub",
  ko: "Alice GitHub",
};
const j = {
  zh: "米羊网页",
  en: "Miyang Web",
  ko: "미양 웹",
};
const M = {
  zh: "返回",
  en: "Back",
  ko: "뒤로",
};
const D = {
  zh: "刷新",
  en: "Reload",
  ko: "새로고침",
};
const A = {
  zh: "关闭",
  en: "Close",
  ko: "닫기",
};
const _ = {
  zh: "Alice 仍在后台运行",
  en: "Alice is still running",
  ko: "Alice가 백그라운드에서 실행 중이에요",
};
const T = {
  zh: "点击 Dock 图标或菜单栏图标可重新打开",
  en: "Click the Dock or menu bar icon to reopen",
  ko: "Dock 또는 메뉴 막대 아이콘을 클릭하면 다시 열 수 있어요",
};
const I = {
  zh: "右键托盘图标可以退出程序",
  en: "Right-click the tray icon to quit",
  ko: "트레이 아이콘을 우클릭하면 종료할 수 있어요",
};
const C = {
  zh: "新邮件",
  en: "New Email",
  ko: "새 메일",
};
const x = {
  zh: "收到 {count} 封新邮件",
  en: "{count} new emails received",
  ko: "새 메일 {count}통을 받았어요",
};
const q = {
  zh: "(无主题)",
  en: "(No Subject)",
  ko: "(제목 없음)",
};
const E = {
  zh: "热更新失败：{message}",
  en: "Hotfix failed: {message}",
  ko: "핫픽스 실패: {message}",
};
const R = {
  zh: "下载失败：HTTP {status}",
  en: "Download failed: HTTP {status}",
  ko: "다운로드 실패: HTTP {status}",
};
const F = {
  zh: "响应无 body",
  en: "Response has no body",
  ko: "응답에 body가 없어요",
};
const L = {
  zh: "SHA-512 校验失败：期望 {expected}，实际 {actual}",
  en: "SHA-512 verification failed: expected {expected}, got {actual}",
  ko: "SHA-512 검증 실패: 예상 {expected}, 실제 {actual}",
};
const B = {
  zh: "API Key 未配置，请先保存 Key",
  en: "API Key not configured. Please save your Key first.",
  ko: "API Key가 설정되지 않았어요. 먼저 Key를 저장해 주세요.",
};
const W = {
  zh: "API Key 未配置",
  en: "API Key not configured",
  ko: "API Key가 설정되지 않았어요",
};
const N = {
  zh: "不支持的备份格式",
  en: "Unsupported backup format",
  ko: "지원하지 않는 백업 형식이에요",
};
const U = {
  zh: "备份文件不存在",
  en: "Backup file not found",
  ko: "백업 파일을 찾을 수 없어요",
};
const O = {
  zh: "请先解锁主密钥后再恢复加密备份",
  en: "Please unlock the master key before restoring an encrypted backup",
  ko: "암호화된 백업을 복원하려면 먼저 마스터 키를 잠금 해제해 주세요",
};
const z = {
  zh: "解压备份失败：{message}",
  en: "Failed to extract backup: {message}",
  ko: "백업 압축 해제 실패: {message}",
};
const H = {
  zh: "恢复备份失败：{message}",
  en: "Failed to restore backup: {message}",
  ko: "백업 복원 실패: {message}",
};
const G = {
  zh: "窗口未就绪",
  en: "Window not ready",
  ko: "창이 준비되지 않았어요",
};
const V = {
  zh: "导出失败，请重试",
  en: "Export failed. Please try again.",
  ko: "내보내기에 실패했어요. 다시 시도해 주세요.",
};
const K = {
  zh: "本机 Alice 尚未解锁，请先解锁后再导入",
  en: "Alice is not yet unlocked. Please unlock first before importing.",
  ko: "Alice가 아직 잠금 해제되지 않았어요. 먼저 잠금 해제 후 가져오기를 해주세요.",
};
const J = {
  zh: "备份失败：{message}",
  en: "Backup failed: {message}",
  ko: "백업 실패: {message}",
};
const Q = {
  zh: "未配置微信读书 API Key",
  en: "WeRead API Key not configured",
  ko: "WeRead API Key가 설정되지 않았어요",
};
const Y = {
  zh: "非法文件名",
  en: "Invalid file name",
  ko: "유효하지 않은 파일 이름이에요",
};
const X = {
  zh: "文件不存在",
  en: "File not found",
  ko: "파일을 찾을 수 없어요",
};
const Z = {
  zh: "未解锁主密钥",
  en: "Master key not unlocked",
  ko: "마스터 키가 잠금 해제되지 않았어요",
};
const ee = {
  zh: "解密结果不是有效 zip",
  en: "Decrypted result is not a valid zip",
  ko: "복호화 결과가 유효한 zip이 아니에요",
};
const te = {
  zh: "仅支持 .alice-backup",
  en: "Only .alice-backup files are supported",
  ko: ".alice-backup 파일만 지원해요",
};
const re = {
  zh: "文件过大（>5MB）",
  en: "File too large (>5MB)",
  ko: "파일이 너무 커요 (>5MB)",
};
const se = {
  zh: "文件过大（>20MB）",
  en: "File too large (>20MB)",
  ko: "파일이 너무 커요 (>20MB)",
};
const oe = {
  zh: "你决定。",
  en: "Your call.",
  ko: "결정은 맡길게요.",
};
const ne = {
  zh: "导出微信读书笔记",
  en: "Export WeRead Notes",
  ko: "WeRead 노트 내보내기",
};
const ae = {
  zh: "导出 LLM 日志（含完整提示词、上下文、响应）",
  en: "Export LLM Logs (full prompts, context, responses)",
  ko: "LLM 로그 내보내기 (전체 프롬프트, 컨텍스트, 응답)",
};
const ie = {
  zh: "导出单条日志",
  en: "Export Single Log",
  ko: "단일 로그 내보내기",
};
const ce = {
  zh: "导出日志文件",
  en: "Export Log File",
  ko: "로그 파일 내보내기",
};
const le = {
  zh: "导出全部日志",
  en: "Export All Logs",
  ko: "전체 로그 내보내기",
};
const ue = {
  zh: "导出消息",
  en: "Export Message",
  ko: "메시지 내보내기",
};
const de = {
  zh: "选择 Alice 数据存储目录",
  en: "Select Alice Data Directory",
  ko: "Alice 데이터 저장 경로 선택",
};
const he = {
  zh: "选择 Alice 数据库文件",
  en: "Select Alice Database File",
  ko: "Alice 데이터베이스 파일 선택",
};
const ge = {
  zh: "保存 Alice 迁移包",
  en: "Save Alice Migration Pack",
  ko: "Alice 마이그레이션 팩 저장",
};
const me = {
  zh: "选择 Alice 迁移包",
  en: "Select Alice Migration Pack",
  ko: "Alice 마이그레이션 팩 선택",
};
const pe = {
  zh: "导出 Wiki",
  en: "Export Wiki",
  ko: "Wiki 내보내기",
};
const ye = {
  zh: "保存截长图",
  en: "Save Screenshot",
  ko: "스크린샷 저장",
};
const we = {
  zh: "选择此目录",
  en: "Select",
  ko: "선택",
};
const fe = {
  zh: "保存",
  en: "Save",
  ko: "저장",
};
const ke = {
  zh: "选择",
  en: "Select",
  ko: "선택",
};
const ve = {
  zh: "图片",
  en: "Images",
  ko: "이미지",
};
const Se = {
  zh: "所有文件",
  en: "All Files",
  ko: "모든 파일",
};
const be = {
  zh: "JSONL（每行一条完整调用记录）",
  en: "JSONL (one complete call record per line)",
  ko: "JSONL (한 줄에 하나의 완전한 호출 기록)",
};
const Pe = {
  zh: "SQLite 数据库",
  en: "SQLite Database",
  ko: "SQLite 데이터베이스",
};
const $e = {
  zh: "微信读书 — 获取 API Key",
  en: "WeRead — Get API Key",
  ko: "WeRead — API Key 받기",
};
const je = {
  zh: "这个页面快捷登录会失败，请务必扫码登录，不要使用微信快捷登录",
  en: "This page's WeChat quick login will fail. Please scan the QR code to login instead.",
  ko: "이 페이지의 위챗 빠른 로그인은 실패할 수 있어요. QR 코드를 스캔하여 로그인해 주세요.",
};
const Me = {
  zh: "微信读书笔记导出",
  en: "WeRead Notes Export",
  ko: "WeRead 노트 내보내기",
};
const De = {
  zh: "导出时间：{date}",
  en: "Export time: {date}",
  ko: "내보내기 시간: {date}",
};
const Ae = {
  zh: "未知书籍",
  en: "Unknown Book",
  ko: "알 수 없는 도서",
};
const _e = {
  zh: "未知作者",
  en: "Unknown Author",
  ko: "알 수 없는 저자",
};
const Te = {
  zh: "未知章节",
  en: "Unknown Chapter",
  ko: "알 수 없는 챕터",
};
const Ie = {
  zh: "没有找到任何笔记",
  en: "No notes found",
  ko: "노트를 찾을 수 없어요",
};
const Ce = {
  zh: "所有书籍的笔记均为空",
  en: "All book notes are empty",
  ko: "모든 도서의 노트가 비어 있어요",
};
const xe = {
  zh: "正在获取笔记列表...",
  en: "Fetching notes...",
  ko: "노트 목록을 가져오는 중...",
};
const qe = {
  zh: "[语音消息（识别失败）]",
  en: "[Voice message (recognition failed)]",
  ko: "[음성 메시지 (인식 실패)]",
};
const Ee = {
  zh: "[语音消息（识别异常）]",
  en: "[Voice message (recognition error)]",
  ko: "[음성 메시지 (인식 오류)]",
};
const Re = {
  zh: "[语音]",
  en: "[Voice]",
  ko: "[음성]",
};
const Fe = {
  zh: "[文件]",
  en: "[File]",
  ko: "[파일]",
};
const Le = {
  zh: "[不支持的消息类型]",
  en: "[Unsupported message type]",
  ko: "[지원하지 않는 메시지 유형]",
};
const Be = {
  zh: "好的，我已经忘记之前的对话了，我们重新开始吧~",
  en: "OK, I've forgotten our previous conversation. Let's start fresh~",
  ko: "알겠어, 이전 대화는 잊었어. 새로 시작하자~",
};
const We = {
  zh: "合并时发生未知错误",
  en: "Unknown error occurred during merge",
  ko: "병합 중 알 수 없는 오류가 발생했어요",
};
const Ne = {
  zh: "解密失败：迁移包可能不是为本机生成的，或文件已损坏",
  en: "Decryption failed: the migration pack may not have been generated for this device, or the file is corrupted",
  ko: "복호화 실패: 마이그레이션 팩이 이 기기용이 아니거나 파일이 손상되었을 수 있어요",
};
const Ue = {
  zh: "验证迁移包失败",
  en: "Migration pack verification failed",
  ko: "마이그레이션 팩 검증에 실패했어요",
};
const Oe = {
  zh: "目标目录与当前目录相同",
  en: "Target directory is the same as current directory",
  ko: "대상 디렉토리가 현재 디렉토리와 동일해요",
};
const ze = {
  zh: "目标目录不能是当前数据目录的子目录",
  en: "Target directory cannot be a subdirectory of the current data directory",
  ko: "대상 디렉토리는 현재 데이터 디렉토리의 하위 디렉토리일 수 없어요",
};
const He = {
  zh: "源数据目录不存在：{path}",
  en: "Source data directory not found: {path}",
  ko: "원본 데이터 디렉토리를 찾을 수 없어요: {path}",
};
const Ge = {
  zh: "无法创建目标目录：{message}",
  en: "Failed to create target directory: {message}",
  ko: "대상 디렉토리 생성 실패: {message}",
};
const Ve = {
  zh: "复制数据失败（退出码 {code}），请检查目标磁盘空间和写入权限",
  en: "Data copy failed (exit code {code}). Please check disk space and write permissions.",
  ko: "데이터 복사 실패 (종료 코드 {code}). 디스크 공간과 쓰기 권한을 확인해 주세요.",
};
const Ke = {
  zh: "验证失败：alice.db 未成功复制到目标目录，请检查权限后重试",
  en: "Verification failed: alice.db was not successfully copied. Please check permissions and retry.",
  ko: "검증 실패: alice.db가 복사되지 않았어요. 권한을 확인하고 다시 시도해 주세요.",
};
const Je = {
  zh: "迁移已取消：目标数据库完整性校验未通过（{message}），原数据目录保持不变",
  en: "Migration cancelled: target database integrity check failed ({message}). The original data directory remains unchanged.",
  ko: "마이그레이션이 취소되었어요: 대상 데이터베이스 무결성 검사에 실패했어요 ({message}). 원본 데이터 디렉토리는 변경되지 않았어요.",
};
const Qe = {
  zh: "迁移失败，请重试",
  en: "Migration failed. Please try again.",
  ko: "마이그레이션에 실패했어요. 다시 시도해 주세요.",
};
const Ye = {
  zh: "源数据库文件不存在",
  en: "Source database file not found",
  ko: "원본 데이터베이스 파일을 찾을 수 없어요",
};
const Xe = {
  zh: "源数据库与当前数据库是同一文件",
  en: "Source database is the same file as the current database",
  ko: "원본 데이터베이스가 현재 데이터베이스와 동일한 파일이에요",
};
const Ze = {
  zh: "当前数据库文件不存在，无法合并",
  en: "Current database file not found. Cannot merge.",
  ko: "현재 데이터베이스 파일을 찾을 수 없어요. 병합할 수 없어요.",
};
const et = {
  zh: "目标机器主密钥格式不正确，请检查后重试",
  en: "Target machine master key format is incorrect. Please check and retry.",
  ko: "대상 기기 마스터 키 형식이 올바르지 않아요. 확인 후 다시 시도해 주세요.",
};
const tt = {
  zh: "读取文件失败：{message}",
  en: "Failed to read file: {message}",
  ko: "파일 읽기 실패: {message}",
};
const rt = {
  zh: "文件格式不正确，不是有效的 Alice 迁移包",
  en: "Invalid file format. Not a valid Alice migration pack.",
  ko: "파일 형식이 올바르지 않아요. 유효한 Alice 마이그레이션 팩이 아니에요.",
};
const st = {
  zh: "解压失败：{message}",
  en: "Extraction failed: {message}",
  ko: "압축 해제 실패: {message}",
};
const ot = {
  zh: "迁移包缺少 manifest.json，文件可能已损坏",
  en: "Migration pack is missing manifest.json. The file may be corrupted.",
  ko: "마이그레이션 팩에 manifest.json이 없어요. 파일이 손상되었을 수 있어요.",
};
const nt = {
  zh: "不支持的迁移包版本：{version}",
  en: "Unsupported migration pack version: {version}",
  ko: "지원하지 않는 마이그레이션 팩 버전: {version}",
};
const at = {
  zh: "恢复文件失败：{message}",
  en: "Failed to restore files: {message}",
  ko: "파일 복원 실패: {message}",
};
const it = {
  zh: "好的，我尽快回横琴。",
  en: "OK, I'll head back to Robertson Quay soon.",
  ko: "알겠어, 빨리 여의도로 돌아갈게.",
};
const ct = {
  zh: "目前没有进行中的旅行计划。",
  en: "No active travel plans at the moment.",
  ko: "지금은 진행 중인 여행 계획이 없어.",
};
const lt = {
  zh: "暂时只支持旅行相关的请求（如「去上海」「取消旅行」「快回来」）。",
  en: 'Only travel-related requests are supported for now (e.g. "Go to Shanghai", "Cancel trip", "Come back").',
  ko: '지금은 여행 관련 요청만 지원해 (예: "상하이 가자", "여행 취소", "빨리 돌아와").',
};
const ut = {
  zh: "{name} 账号已连接",
  en: "{name} account connected",
  ko: "{name} 계정이 연결되었어요",
};
const dt = {
  zh: "{name} 授权失败：网络无法连接授权服务，请在「设置 → 网络代理」中开启代理后重试",
  en: "{name} auth failed: cannot reach auth server — enable proxy in Settings → Network Proxy and retry",
  ko: "{name} 인증 실패: 인증 서버에 연결할 수 없어요 — 설정 → 네트워크 프록시에서 프록시를 켜고 다시 시도해 주세요",
};
const ht = {
  zh: "{name} 授权失败：{error}",
  en: "{name} auth failed: {error}",
  ko: "{name} 인증 실패: {error}",
};
const gt = {
  zh: "日程提醒",
  en: "Event reminder",
  ko: "일정 알림",
};
const mt = {
  zh: "{n} 分钟后开始",
  en: "Starts in {n} min",
  ko: "{n}분 후 시작",
};
const pt = {
  zh: "{time} 开始",
  en: "Starts at {time}",
  ko: "{time} 시작",
};
const yt = {
  zh: "知道了",
  en: "Got it",
  ko: "확인",
};
const wt = {
  zh: "打开 Alice",
  en: "Open Alice",
  ko: "Alice 열기",
};
const ft = {
  zh: "{title} · {time} 开始",
  en: "{title} · starts at {time}",
  ko: "{title} · {time} 시작",
};
const { autoUpdater: kt } = l;
const vt = "__aliceMainEvaluated__";
const St = Boolean(globalThis[vt]);
globalThis[vt] = !0;
if (St) {
  console.error(
    "[Main] ⚠️ 主进程 bundle 被重复求值：本次求值跳过协议注册、实例编号分配、IPC 注册与启动流程。请检查是否有 chunk 反向 require 了主入口（见 electron.vite.config.ts 的 manualChunks 注释）。",
  );
}
const bt = Boolean(
  process.env.ELECTRON_RENDERER_URL &&
  process.env.ALICE_BADGE_QA === "1" &&
  process.env.ALICE_QA_DATA_DIR?.trim(),
);
if (process.env.ELECTRON_RENDERER_URL && process.env.ALICE_QA_DATA_DIR) {
  e.app.setPath(
    "userData",
    t.join(process.env.ALICE_QA_DATA_DIR, "electron-user-data"),
  );
}
let Pt = null;
let $t = null;
let jt = null;
let Mt = null;
let Dt = null;
function At(_0x16b9fd) {
  if (!Pt || !jt) {
    return null;
  }
  const _0x1aa59a = _0x16b9fd ?? Pt.getSnapshot();
  return jt.evaluate(_0x1aa59a.localCurrentDate, _0x1aa59a.localCurrentMinutes);
}
function _t(_0x6738ba) {
  try {
    const _0x591c93 = At(_0x6738ba);
    if (!_0x591c93) {
      Mt = null;
      return;
    }
    if (!mr || mr.isDestroyed() || !mr.isVisible() || !mr.isFocused()) {
      console.log(
        "[WellbeingReminder] 已达到 " +
          _0x591c93.thresholdMinutes +
          " 分钟，等待主窗口回到前台",
      );
      return;
    }
    const _0x5cfb11 = _0x591c93.dateKey + ":" + _0x591c93.thresholdMinutes;
    if (Mt === _0x5cfb11) {
      return;
    }
    Mt = _0x5cfb11;
    mr.webContents.send("wellbeing:reminderDue", _0x591c93);
    console.log(
      "[WellbeingReminder] 已推送提醒: date=" +
        _0x591c93.dateKey +
        ", threshold=" +
        _0x591c93.thresholdMinutes +
        ", current=" +
        _0x591c93.currentMinutes,
    );
  } catch (_0xa860c5) {
    console.warn("[WellbeingReminder] 提醒判断或推送失败:", _0xa860c5);
  }
}
function Tt() {
  try {
    Pt?.suspend();
  } catch (_0x8700a5) {
    console.warn("[DailyUptimeTracker] suspend 结算失败:", _0x8700a5);
  }
}
function It() {
  try {
    Pt?.resume();
    if (Pt) {
      _t(Pt.getSnapshot());
    }
  } catch (_0x1e7905) {
    console.warn("[DailyUptimeTracker] resume 恢复失败:", _0x1e7905);
  }
}
let Ct = !1;
function xt() {
  const _0x211ba1 = globalThis.__alicePersonaSystem;
  if (_0x211ba1?.reconcileInterestLifecycle) {
    _0x211ba1.reconcileInterestLifecycle("system-resume").catch((_0x569926) => {
      console.warn("[PersonaSystem] 系统唤醒兴趣调和失败:", _0x569926);
    });
  }
}
function qt() {
  return pr?.getSettings()?.uiLanguage || "zh";
}
function Et() {
  const _0x27737b = pr?.getSettings() ?? i.jsonDb.getSettings();
  if (
    _0x27737b?.advancedModeUnlocked === true &&
    _0x27737b?.advancedModeActive === true
  ) {
    return "advanced";
  } else {
    return "basic";
  }
}
function Rt(_0x1a4e62, _0x1d37ef) {
  const _0x2bda46 = _0x1a4e62[qt()] ?? _0x1a4e62.zh;
  if (_0x1d37ef) {
    return Object.entries(_0x1d37ef).reduce(
      (_0x3b2014, [_0x151bec, _0x44b97a]) =>
        _0x3b2014.replace("{" + _0x151bec + "}", String(_0x44b97a)),
      _0x2bda46,
    );
  } else {
    return _0x2bda46;
  }
}
function Ft() {
  try {
    return i.getUserAddress();
  } catch {
    return {
      address: "老板",
      pronoun: "对方",
      gender: "unknown",
    };
  }
}
const Lt = [
  "ETIMEDOUT",
  "ECONNRESET",
  "ECONNREFUSED",
  "ENOTFOUND",
  "EPIPE",
  "EAI_AGAIN",
  "EHOSTUNREACH",
  "ENETUNREACH",
  "ECONNABORTED",
  "ESOCKETTIMEDOUT",
  "ERR_SSL",
];
process.on("uncaughtException", (_0x1b774a) => {
  if (
    !(function (_0x498542) {
      const _0x18fa1a =
        _0x498542 instanceof Error
          ? _0x498542.message + " " + (_0x498542.code ?? "")
          : String(_0x498542);
      return Lt.some((_0x1e075a) => _0x18fa1a.includes(_0x1e075a));
    })(_0x1b774a)
  ) {
    console.error("[Main] uncaughtException:", _0x1b774a);
  } else {
    console.warn(
      "[Main] transient network error (suppressed):",
      _0x1b774a.message,
    );
  }
});
process.on("unhandledRejection", (_0x42193e) => {
  const _0x117865 =
    _0x42193e instanceof Error ? _0x42193e.message : String(_0x42193e);
  console.warn("[Main] unhandledRejection (suppressed):", _0x117865);
});
const Bt = new Map();
const Wt = new Map();
function Nt(_0x254f46, _0x5fd101, _0x57f833, _0x561bd0) {
  const _0x5c3ba7 = {
    sessionId: _0x5fd101,
    token: _0x57f833,
    modelId: _0x561bd0,
  };
  Bt.set(_0x254f46, _0x5c3ba7);
  Wt.set(_0x5fd101, {
    from_user_id: "",
    context_token: "",
    token: _0x57f833,
  });
  i.startMonitor(_0x254f46, _0x57f833);
  console.log(
    "[WechatBridge] registered bot=" +
      _0x254f46 +
      " session=" +
      _0x5fd101 +
      ", monitor started",
  );
}
function Ut() {
  if (!pr) {
    console.warn("[WechatBridge] restoreWechatBots: agentRuntime not ready");
    return;
  }
  const _0x2b573c = pr.getSettings();
  const _0x9f6abd = _0x2b573c?.wechatBots ?? {};
  const _0x22a21f = Object.keys(_0x9f6abd).length;
  console.log(
    "[WechatBridge] restoreWechatBots: found " +
      _0x22a21f +
      " bot(s) in settings",
  );
  if (_0x22a21f) {
    for (const [_0x3e92f7, _0xfb9ec0] of Object.entries(_0x9f6abd)) {
      if (!_0xfb9ec0?.sessionId || !_0xfb9ec0?.token) {
        continue;
      }
      const {
        sessionId: _0x427f27,
        token: _0x53822f,
        modelId: _0x3857c0,
      } = _0xfb9ec0;
      Nt(_0x3e92f7, _0x427f27, _0x53822f, _0x3857c0);
    }
    console.log(
      "[WechatBridge] restored " + _0x22a21f + " bot(s) from settings",
    );
  }
}
i.setOnMessageCallback((_0x170289) =>
  (async function (_0x3040fe) {
    const {
      bot_id: _0x2fd621,
      from_user_id: _0x11bf41,
      msg_type: _0x4e0021,
      text: _0x26d4e0,
      image_b64: _0x6f70fd,
      image_mime: _0x3288bb,
      file_url: _0x41672b,
      voice_b64: _0x4d2cf2,
      voice_mime: _0x2b3956,
    } = _0x3040fe;
    const _0x513ab0 = Bt.get(_0x2fd621);
    if (!_0x513ab0) {
      console.warn(
        "[WechatBridge] unknown bot_id=" + _0x2fd621 + ", dropping message",
      );
      return;
    }
    const { sessionId: _0x205b72, token: _0x237b27 } = _0x513ab0;
    if (!pr) {
      console.warn("[WechatBridge] agentRuntime not ready");
      return;
    }
    let _0x325d37 = "";
    let _0x16c6bc = "";
    if (_0x4e0021 === 1 && _0x26d4e0) {
      _0x325d37 = _0x26d4e0;
    } else if (_0x4e0021 === 2 && _0x6f70fd) {
      _0x16c6bc = Gt(_0x6f70fd);
    } else if (_0x4e0021 === 3) {
      if (_0x4d2cf2) {
        try {
          const _0x4b7745 = pr.keystoreGetDecrypted("dashscope") || "";
          const _0x1d7c55 = Buffer.from(_0x4d2cf2, "base64");
          console.log(
            "[WechatBridge] 开始语音识别: " +
              _0x1d7c55.length +
              " bytes mime=" +
              _0x2b3956,
          );
          const _0x1eadd9 = await i.transcribeSilkBuffer(_0x1d7c55, _0x4b7745);
          if (_0x1eadd9) {
            _0x325d37 = _0x1eadd9;
            console.log(
              '[WechatBridge] 语音识别成功: "' + _0x1eadd9.slice(0, 60) + '"',
            );
          } else {
            _0x325d37 = Rt(qe);
          }
        } catch (_0x5d8e73) {
          console.error("[WechatBridge] 语音识别异常:", _0x5d8e73.message);
          _0x325d37 = Rt(Ee);
        }
      } else {
        _0x325d37 = _0x26d4e0 || Rt(Re);
      }
    } else {
      _0x325d37 = _0x4e0021 === 4 ? _0x26d4e0 || Rt(Fe) : _0x26d4e0 || Rt(Le);
    }
    if (_0x325d37.trim() === "/new") {
      console.log(
        "[WechatBridge] /new command: clearing context for session=" +
          _0x205b72,
      );
      pr.clearSessionContext(_0x205b72);
      try {
        await i.sendMessage(_0x237b27, {
          msg: {
            from_user_id: "",
            to_user_id: _0x11bf41,
            client_id: "alice_new_" + Date.now(),
            message_type: 2,
            message_state: 2,
            context_token: _0x3040fe.context_token || "",
            item_list: [
              {
                type: 1,
                text_item: {
                  text: Rt(Be),
                },
              },
            ],
          },
          base_info: {
            channel_version: "1.0.2",
          },
        });
      } catch (_0x3d52df) {
        console.error("[WechatBridge] /new reply failed:", _0x3d52df);
      }
      return;
    }
    let _0x46a332 = Ht.get(_0x205b72);
    const _0x1452ea = {
      texts: [],
      images: [],
      from_user_id: _0x11bf41,
      context_token: _0x3040fe.context_token || "",
      token: _0x237b27,
    };
    if (!_0x46a332) {
      _0x46a332 = _0x1452ea;
      Ht.set(_0x205b72, _0x46a332);
    }
    if (_0x325d37) {
      _0x46a332.texts.push(_0x325d37);
    }
    if (_0x16c6bc) {
      _0x46a332.images.push(_0x16c6bc);
    }
    _0x46a332.from_user_id = _0x11bf41;
    _0x46a332.context_token = _0x3040fe.context_token || "";
    const _0x10bddd = zt.get(_0x205b72);
    if (_0x10bddd) {
      clearTimeout(_0x10bddd);
    }
    zt.set(
      _0x205b72,
      setTimeout(() => hr(_0x205b72), Ot),
    );
    console.log(
      "[WechatBridge] debounce: session=" +
        _0x205b72 +
        " buffered=" +
        _0x46a332.texts.length +
        "t+" +
        _0x46a332.images.length +
        'i content="' +
        (_0x325d37.slice(0, 40) || "[image]") +
        '"',
    );
  })(_0x170289),
);
i.setOnExpiredCallback((_0x30466c) => {
  console.log(
    "[WechatBridge] bot=" + _0x30466c + " session expired, updating status",
  );
  const _0x475727 = Bt.get(_0x30466c);
  if (_0x475727) {
    Wt.delete(_0x475727.sessionId);
  }
  Bt.delete(_0x30466c);
  e.BrowserWindow.getAllWindows().forEach((_0x56260b) => {
    const _0x19bf07 = {
      botId: _0x30466c,
      status: "expired",
    };
    _0x56260b.webContents.send("wechat:statusChanged", _0x19bf07);
  });
});
const Ot = 5000;
const zt = new Map();
const Ht = new Map();
function Gt(_0x5dbc15) {
  const _0x2d086b = 1280;
  try {
    const _0x2b5442 = Buffer.from(_0x5dbc15, "base64");
    let _0x201a5f = e.nativeImage.createFromBuffer(_0x2b5442);
    if (_0x201a5f.isEmpty()) {
      return "data:image/jpeg;base64," + _0x5dbc15;
    }
    const { width: _0x3e5279, height: _0x4eddd6 } = _0x201a5f.getSize();
    const _0x4c5e27 = Math.round(_0x2b5442.length / 1024);
    if (_0x3e5279 > _0x2d086b || _0x4eddd6 > _0x2d086b) {
      const _0x22271b = _0x2d086b / Math.max(_0x3e5279, _0x4eddd6);
      _0x201a5f = _0x201a5f.resize({
        width: Math.round(_0x3e5279 * _0x22271b),
        height: Math.round(_0x4eddd6 * _0x22271b),
        quality: "good",
      });
    }
    const _0x2dfb08 = _0x201a5f.toJPEG(80);
    const _0x2da811 = Math.round(_0x2dfb08.length / 1024);
    console.log(
      "[WechatBridge] image compressed: " +
        _0x3e5279 +
        "x" +
        _0x4eddd6 +
        " " +
        _0x4c5e27 +
        "KB → " +
        _0x201a5f.getSize().width +
        "x" +
        _0x201a5f.getSize().height +
        " " +
        _0x2da811 +
        "KB",
    );
    return "data:image/jpeg;base64," + _0x2dfb08.toString("base64");
  } catch (_0x477784) {
    console.warn(
      "[WechatBridge] image compress failed, using original:",
      _0x477784,
    );
    return "data:image/jpeg;base64," + _0x5dbc15;
  }
}
const Vt = new Map();
const Kt = new Map();
function Jt(_0x2ab348, _0x4e2475, _0x22bfb5, _0x4b9554) {
  const _0x2d6a58 = {
    sessionId: _0x4e2475,
    token: _0x22bfb5,
    modelId: _0x4b9554,
  };
  Vt.set(_0x2ab348, _0x2d6a58);
  const _0x121a7b = pr?.getSettings()?.proxyUrl;
  i.setProxyUrl(_0x121a7b || undefined);
  i.startTgMonitor(_0x2ab348, _0x22bfb5);
  console.log(
    "[TelegramBridge] registered bot=" +
      _0x2ab348 +
      " session=" +
      _0x4e2475 +
      ", monitor started",
  );
}
function Qt() {
  if (!pr) {
    return;
  }
  const _0x55d229 = pr.getSettings();
  const _0x2481e5 = _0x55d229?.telegramBots ?? {};
  const _0x1ec239 = Object.keys(_0x2481e5).length;
  console.log(
    "[TelegramBridge] restoreTelegramBots: found " + _0x1ec239 + " bot(s)",
  );
  if (_0x1ec239) {
    for (const [_0x4f58e2, _0x14a3be] of Object.entries(_0x2481e5)) {
      if (_0x14a3be?.sessionId && _0x14a3be?.token) {
        Jt(_0x4f58e2, _0x14a3be.sessionId, _0x14a3be.token, _0x14a3be.modelId);
      }
    }
  }
}
i.setTgOnMessageCallback((_0x3ae022) =>
  (async function (_0x2da10b) {
    const {
      bot_id: _0x2189f5,
      chat_id: _0x495ee2,
      from_user_id: _0x1caeb3,
      msg_type: _0x101d77,
      text: _0x9cb4b7,
      image_b64: _0x1fb32f,
    } = _0x2da10b;
    const _0x476af6 = Vt.get(_0x2189f5);
    if (!_0x476af6) {
      console.warn(
        "[TelegramBridge] unknown bot_id=" + _0x2189f5 + ", dropping",
      );
      return;
    }
    const { sessionId: _0x27565d, token: _0x1de973 } = _0x476af6;
    if (!pr) {
      console.warn("[TelegramBridge] agentRuntime not ready");
      return;
    }
    const _0x3d8ed7 = {
      token: _0x1de973,
      chatId: _0x495ee2,
    };
    Kt.set(_0x27565d, _0x3d8ed7);
    let _0x22a61a = "";
    let _0x25a67a = "";
    if (_0x101d77 === 1 && _0x9cb4b7) {
      _0x22a61a = _0x9cb4b7;
    } else if (_0x101d77 === 2 && _0x1fb32f) {
      _0x25a67a = Gt(_0x1fb32f);
      if (_0x2da10b.text) {
        _0x22a61a = _0x2da10b.text;
      }
    } else {
      _0x22a61a = _0x101d77 === 4 ? _0x9cb4b7 || Rt(Fe) : _0x9cb4b7 || Rt(Le);
    }
    if (_0x22a61a.trim() === "/new") {
      console.log(
        "[TelegramBridge] /new command: clearing context for session=" +
          _0x27565d,
      );
      pr.clearSessionContext(_0x27565d);
      try {
        await i.sendMessage$1(_0x1de973, _0x495ee2, Rt(Be));
      } catch (_0x50797a) {
        console.error("[TelegramBridge] /new reply failed:", _0x50797a);
      }
      return;
    }
    let _0x128d55 = Ht.get(_0x27565d);
    if (!_0x128d55) {
      _0x128d55 = {
        texts: [],
        images: [],
        from_user_id: String(_0x1caeb3),
        context_token: "",
        token: _0x1de973,
      };
      Ht.set(_0x27565d, _0x128d55);
    }
    if (_0x22a61a) {
      _0x128d55.texts.push(_0x22a61a);
    }
    if (_0x25a67a) {
      _0x128d55.images.push(_0x25a67a);
    }
    _0x128d55.from_user_id = String(_0x1caeb3);
    const _0x23e118 = zt.get(_0x27565d);
    if (_0x23e118) {
      clearTimeout(_0x23e118);
    }
    zt.set(
      _0x27565d,
      setTimeout(() => hr(_0x27565d), Ot),
    );
    console.log(
      "[TelegramBridge] debounce: session=" +
        _0x27565d +
        " buffered=" +
        _0x128d55.texts.length +
        "t+" +
        _0x128d55.images.length +
        "i",
    );
  })(_0x3ae022),
);
const Yt = new Map();
const Xt = new Map();
const Zt = new Map();
async function er(_0x3990da, _0x5d3fcc) {
  const _0x4d4498 = Zt.get(_0x3990da);
  if (_0x4d4498 && _0x4d4498.expiresAt > Date.now() + 60000) {
    return _0x4d4498.tenantAccessToken;
  }
  const { token: _0x52347d, expire: _0x516271 } = await i.getTenantAccessToken(
    _0x3990da,
    _0x5d3fcc,
  );
  Zt.set(_0x3990da, {
    tenantAccessToken: _0x52347d,
    expiresAt: Date.now() + _0x516271 * 1000,
  });
  return _0x52347d;
}
async function tr(_0x308e0c, _0x53d2c4, _0x41cc0e, _0x580202) {
  Yt.set(_0x308e0c, {
    sessionId: _0x41cc0e,
    appId: _0x308e0c,
    appSecret: _0x53d2c4,
    modelId: _0x580202,
  });
  await er(_0x308e0c, _0x53d2c4);
  await i.startFeishuClient(_0x308e0c, _0x53d2c4, () =>
    er(_0x308e0c, _0x53d2c4),
  );
  console.log(
    "[FeishuBridge] registered app=" +
      _0x308e0c +
      " session=" +
      _0x41cc0e +
      ", client started",
  );
}
function rr() {
  if (!pr) {
    return;
  }
  const _0x1eb017 = pr.getSettings();
  const _0x1079f9 = _0x1eb017?.feishuBots ?? {};
  const _0x458117 = Object.keys(_0x1079f9).length;
  console.log(
    "[FeishuBridge] restoreFeishuBots: found " + _0x458117 + " bot(s)",
  );
  if (_0x458117) {
    for (const [_0x393288, _0x2807ba] of Object.entries(_0x1079f9)) {
      if (_0x2807ba?.sessionId && _0x2807ba?.appSecret) {
        tr(
          _0x393288,
          _0x2807ba.appSecret,
          _0x2807ba.sessionId,
          _0x2807ba.modelId,
        ).catch((_0x1345e2) => {
          console.error(
            "[FeishuBridge] restore failed for " + _0x393288 + ":",
            _0x1345e2.message,
          );
        });
      }
    }
  }
}
i.setFeishuOnMessageCallback(async (_0x277b0c) => {
  console.log(
    "[FeishuBridge] onMessage: app_id=" +
      _0x277b0c.app_id +
      " msg_type=" +
      _0x277b0c.msg_type +
      ' text="' +
      (_0x277b0c.text || "").slice(0, 60) +
      '" chat_id=' +
      _0x277b0c.chat_id,
  );
  const {
    app_id: _0x3aac95,
    chat_id: _0x516a23,
    from_user_id: _0x1fc785,
    msg_type: _0x468e14,
    text: _0x738461,
    image_b64: _0x29c584,
  } = _0x277b0c;
  const _0x6b4639 = Yt.get(_0x3aac95);
  if (!_0x6b4639) {
    console.warn("[FeishuBridge] unknown app_id=" + _0x3aac95 + ", dropping");
    return;
  }
  const {
    sessionId: _0x259e9a,
    appId: _0x5bc431,
    appSecret: _0x4c8d2f,
  } = _0x6b4639;
  if (!pr) {
    console.warn("[FeishuBridge] agentRuntime not ready");
    return;
  }
  const _0x3ec5c7 = await er(_0x5bc431, _0x4c8d2f);
  const _0x1d7218 = {
    appId: _0x5bc431,
    tenantAccessToken: _0x3ec5c7,
    chatId: _0x516a23,
  };
  Xt.set(_0x259e9a, _0x1d7218);
  let _0x3042ef = "";
  let _0x24d8f2 = "";
  if (_0x468e14 === 1 && _0x738461) {
    _0x3042ef = _0x738461;
  } else if (_0x468e14 === 2 && _0x29c584) {
    _0x24d8f2 = Gt(_0x29c584);
    if (_0x277b0c.text) {
      _0x3042ef = _0x277b0c.text;
    }
  } else {
    _0x3042ef = _0x468e14 === 4 ? _0x738461 || Rt(Fe) : _0x738461 || Rt(Le);
  }
  if (_0x3042ef.trim() === "/new") {
    console.log(
      "[FeishuBridge] /new command: clearing context for session=" + _0x259e9a,
    );
    pr.clearSessionContext(_0x259e9a);
    try {
      await i.sendMessage$2(_0x3ec5c7, _0x516a23, Rt(Be));
    } catch (_0x2a70e0) {
      console.error("[FeishuBridge] /new reply failed:", _0x2a70e0);
    }
    return;
  }
  let _0x4d509a = Ht.get(_0x259e9a);
  if (!_0x4d509a) {
    _0x4d509a = {
      texts: [],
      images: [],
      from_user_id: String(_0x1fc785),
      context_token: "",
      token: "",
    };
    Ht.set(_0x259e9a, _0x4d509a);
  }
  if (_0x3042ef) {
    _0x4d509a.texts.push(_0x3042ef);
  }
  if (_0x24d8f2) {
    _0x4d509a.images.push(_0x24d8f2);
  }
  _0x4d509a.from_user_id = String(_0x1fc785);
  const _0x39b348 = zt.get(_0x259e9a);
  if (_0x39b348) {
    clearTimeout(_0x39b348);
  }
  zt.set(
    _0x259e9a,
    setTimeout(() => hr(_0x259e9a), Ot),
  );
  console.log(
    "[FeishuBridge] debounce: session=" +
      _0x259e9a +
      " buffered=" +
      _0x4d509a.texts.length +
      "t+" +
      _0x4d509a.images.length +
      "i",
  );
});
const sr = new Map();
const or = new Map();
const nr = new Map();
function ar(_0x321ef4) {
  sr.set(_0x321ef4.id, _0x321ef4);
  i.saveAccount(_0x321ef4);
  i.startEmailMonitor(_0x321ef4).catch((_0x526a6e) => {
    console.warn(
      "[EmailBridge] startEmailMonitor error for " + _0x321ef4.email + ":",
      _0x526a6e.message,
    );
  });
  console.log(
    "[EmailBridge] registered account=" +
      _0x321ef4.email +
      " session=" +
      _0x321ef4.sessionId +
      ", monitor started",
  );
}
function ir() {
  const _0x388936 = i.getAllAccounts();
  console.log(
    "[EmailBridge] restoreEmailAccounts: found " +
      _0x388936.length +
      " account(s) from email.db",
  );
  if (_0x388936.length) {
    for (const _0xa8786 of _0x388936) {
      if (_0xa8786?.email && _0xa8786?.password && _0xa8786?.sessionId) {
        sr.set(_0xa8786.id, _0xa8786);
        i.startEmailMonitor(_0xa8786).catch((_0x3107de) => {
          console.warn(
            "[EmailBridge] startEmailMonitor error for " + _0xa8786.email + ":",
            _0x3107de.message,
          );
        });
        console.log(
          "[EmailBridge] restored account=" +
            _0xa8786.email +
            " session=" +
            _0xa8786.sessionId,
        );
      }
    }
    if (pr && _0x388936.length > 0) {
      const _0x59a57c = pr.getSettings();
      const _0xc46631 = _0x59a57c?.emailBindings ?? [];
      const _0x55f437 = new Set(
        _0xc46631.map((_0x330be9) => _0x330be9.accountId),
      );
      let _0x20b2e1 = !1;
      const _0x1617d0 = [..._0xc46631];
      for (const _0x47a14f of _0x388936) {
        if (!_0x55f437.has(_0x47a14f.id)) {
          _0x20b2e1 = true;
          _0x1617d0.push({
            accountId: _0x47a14f.id,
            email: _0x47a14f.email,
            displayName: _0x47a14f.displayName || _0x47a14f.email,
            preset: _0x47a14f.preset,
            sessionId: _0x47a14f.sessionId,
            status: "offline",
            boundAt: Date.parse(_0x47a14f.createdAt) || Date.now(),
            unreadCount: 0,
            sentFolder: _0x47a14f.sentFolder,
            draftsFolder: _0x47a14f.draftsFolder,
            trashFolder: _0x47a14f.trashFolder,
          });
        }
      }
      const _0x5748ed = {
        emailBindings: _0x1617d0,
      };
      if (_0x20b2e1) {
        pr.setSettings(_0x5748ed);
        console.log(
          "[EmailBridge] synced " +
            _0x1617d0.length +
            " emailBindings to settings (was " +
            _0xc46631.length +
            ")",
        );
      }
    }
  } else {
    (function () {
      if (!pr) {
        return;
      }
      const _0x441c68 = pr.getSettings() || {};
      const _0x18f4a1 = _0x441c68.emailAccounts ?? {};
      const _0x6b2ef1 = Object.keys(_0x18f4a1).length;
      if (_0x6b2ef1) {
        console.log(
          "[EmailBridge] migrating " +
            _0x6b2ef1 +
            " account(s) from settings to email.db",
        );
        for (const [, _0x258b20] of Object.entries(_0x18f4a1)) {
          if (_0x258b20?.email && _0x258b20?.password && _0x258b20?.sessionId) {
            ar(_0x258b20);
          }
        }
        delete _0x441c68.emailAccounts;
        pr.setSettings(_0x441c68);
        console.log(
          "[EmailBridge] migration complete, cleaned emailAccounts from settings",
        );
      }
    })();
  }
}
const cr = new Map();
const lr = new Map();
i.setOnEmailMessageCallback((_0x3f58df) => {
  const {
    accountId: _0x5a0503,
    sessionId: _0x27c155,
    email: _0x26822a,
  } = _0x3f58df;
  const _0x318963 = sr.get(_0x5a0503);
  if (!_0x318963) {
    return;
  }
  i.upsertEmails(_0x5a0503, "INBOX", [_0x26822a]);
  or.set(_0x27c155, {
    accountId: _0x5a0503,
    email: _0x318963.email,
    fromAddress: _0x26822a.from.address,
    subject: _0x26822a.subject,
    messageId: _0x26822a.messageId,
  });
  let _0x242669 = cr.get(_0x27c155);
  const _0x44d29b = {
    accountId: _0x5a0503,
    emails: [],
  };
  if (!_0x242669) {
    _0x242669 = _0x44d29b;
    cr.set(_0x27c155, _0x242669);
  }
  _0x242669.emails.push(_0x26822a);
  const _0x5a0dac = lr.get(_0x27c155);
  if (_0x5a0dac) {
    clearTimeout(_0x5a0dac);
  }
  lr.set(
    _0x27c155,
    setTimeout(
      () =>
        (function (_0x553672) {
          lr.delete(_0x553672);
          const _0x41df6c = cr.get(_0x553672);
          if (!_0x41df6c || _0x41df6c.emails.length === 0) {
            return;
          }
          cr.delete(_0x553672);
          const { accountId: _0x5085a6, emails: _0x9132b } = _0x41df6c;
          const _0x43a6dc = sr.get(_0x5085a6);
          const _0x446a5f = {
            sessionId: _0x553672,
            accountId: _0x5085a6,
            emails: _0x9132b,
          };
          if (mr && !mr.isDestroyed()) {
            mr.webContents.send("email:newMail", _0x446a5f);
          }
          if (e.Notification.isSupported()) {
            const _0x3f8281 = _0x9132b.length;
            const _0xca3d28 = _0x9132b[_0x9132b.length - 1];
            const _0x3af319 =
              _0x3f8281 === 1
                ? "" +
                  (_0xca3d28.from?.name || _0xca3d28.from?.address || Rt(C))
                : Rt(x, {
                    count: _0x3f8281,
                  });
            const _0x4cdd64 =
              _0x3f8281 === 1
                ? _0xca3d28.subject || Rt(q)
                : _0x9132b
                    .map((_0x3bb767) => _0x3bb767.subject || Rt(q))
                    .slice(0, 3)
                    .join("、");
            const _0x5adf40 = new e.Notification({
              title: _0x3af319,
              body: _0x4cdd64,
            });
            _0x5adf40.on("click", () => {
              mr?.show();
              mr?.focus();
            });
            _0x5adf40.show();
          }
          console.log(
            "[EmailBridge] flushed: session=" +
              _0x553672 +
              " emails=" +
              _0x9132b.length +
              " account=" +
              (_0x43a6dc?.email || _0x5085a6),
          );
        })(_0x27c155),
      5000,
    ),
  );
  console.log(
    "[EmailBridge] debounce: session=" +
      _0x27c155 +
      " buffered=" +
      _0x242669.emails.length +
      " from=" +
      _0x26822a.from.address +
      ' subject="' +
      _0x26822a.subject +
      '"',
  );
});
i.setOnEmailStatusCallback((_0x182575, _0x3b46e8, _0x37ea11) => {
  const _0x1c94a1 = sr.get(_0x182575);
  if (_0x1c94a1) {
    _0x1c94a1.status = _0x3b46e8;
  }
  i.updateAccountStatus(_0x182575, _0x3b46e8, _0x37ea11);
  if (mr && !mr.isDestroyed()) {
    mr.webContents.send("email:statusChange", {
      accountId: _0x182575,
      status: _0x3b46e8,
      error: _0x37ea11,
    });
  }
  console.log(
    "[EmailBridge] status: account=" +
      _0x182575 +
      " → " +
      _0x3b46e8 +
      (_0x37ea11 ? " (" + _0x37ea11 + ")" : ""),
  );
});
const ur = new Map();
const dr = new Set();
function hr(_0x250fea) {
  zt.delete(_0x250fea);
  const _0x3788f8 = Ht.get(_0x250fea);
  if (!_0x3788f8) {
    return;
  }
  Ht.delete(_0x250fea);
  const _0x294764 = _0x3788f8.texts.filter(Boolean).join("\n");
  const _0x3c6bd8 = _0x3788f8.images;
  if (!_0x294764 && !_0x3c6bd8.length) {
    return;
  }
  const _0xe2978e = {
    from_user_id: _0x3788f8.from_user_id,
    context_token: _0x3788f8.context_token,
    token: _0x3788f8.token,
  };
  if (Wt.has(_0x250fea)) {
    Wt.set(_0x250fea, _0xe2978e);
  }
  const _0x2e491f = Xt.has(_0x250fea);
  const _0x232f85 = Kt.has(_0x250fea);
  const _0x4a9dec = Wt.has(_0x250fea);
  console.log(
    "[ChannelBridge] flush: session=" +
      _0x250fea +
      " channel=" +
      (_0x2e491f
        ? "feishu"
        : _0x232f85
          ? "telegram"
          : _0x4a9dec
            ? "wechat"
            : "unknown") +
      ' text="' +
      _0x294764.slice(0, 60) +
      '" images=' +
      _0x3c6bd8.length,
  );
  if (mr && !mr.isDestroyed()) {
    mr.webContents.send("wechat:newMessage", {
      sessionId: _0x250fea,
      role: "user",
      content: _0x294764,
      images: _0x3c6bd8.length ? _0x3c6bd8 : undefined,
    });
    console.log(
      "[ChannelBridge] wechat:newMessage sent to renderer for UI display: session=" +
        _0x250fea,
    );
  }
  (function (_0x16c7c1, _0x40a5cf, _0x399566) {
    let _0x44db8b = ur.get(_0x16c7c1);
    if (!_0x44db8b) {
      _0x44db8b = [];
      ur.set(_0x16c7c1, _0x44db8b);
    }
    _0x44db8b.push({
      text: _0x40a5cf,
      images: _0x399566,
    });
    console.log(
      "[ChannelBridge] enqueue: session=" +
        _0x16c7c1 +
        " queueLen=" +
        _0x44db8b.length +
        " active=" +
        dr.has(_0x16c7c1),
    );
    if (!dr.has(_0x16c7c1)) {
      (async function (_0x10f18f) {
        if (!dr.has(_0x10f18f)) {
          dr.add(_0x10f18f);
          try {
            while (true) {
              const _0x2a4dfa = ur.get(_0x10f18f);
              if (!_0x2a4dfa || _0x2a4dfa.length === 0) {
                break;
              }
              const _0x362f01 = _0x2a4dfa.shift();
              if (_0x2a4dfa.length === 0) {
                ur.delete(_0x10f18f);
              }
              await gr(_0x10f18f, _0x362f01.text, _0x362f01.images);
            }
          } finally {
            dr.delete(_0x10f18f);
          }
        }
      })(_0x16c7c1);
    }
  })(_0x250fea, _0x294764, _0x3c6bd8.length ? _0x3c6bd8 : undefined);
}
async function gr(_0x47fb7d, _0x439bf9, _0x226067) {
  if (Ar !== "running") {
    console.warn(
      "[ChannelBridge] account switch paused writers, dropping message for session=" +
        _0x47fb7d,
    );
    return;
  }
  if (!pr) {
    console.warn(
      "[ChannelBridge] executeChannelChat: agentRuntime not ready, dropping message for session=" +
        _0x47fb7d,
    );
    return;
  }
  const _0x9ee566 = Date.now();
  while (po.has(_0x47fb7d) && Date.now() - _0x9ee566 < 60000) {
    await new Promise((_0x2561cf) => setTimeout(_0x2561cf, 500));
  }
  if (po.has(_0x47fb7d)) {
    console.warn(
      "[ChannelBridge] session=" +
        _0x47fb7d +
        " still active after 60s wait, proceeding anyway",
    );
  }
  const _0x410ec3 = ds.get(_0x47fb7d);
  if (_0x410ec3) {
    console.log(
      "[ChannelBridge] aborting active auto-turn for session=" +
        _0x47fb7d.slice(0, 8) +
        " before channel chat",
    );
    _0x410ec3.abort();
    pr.abortActiveQuery(_0x47fb7d, "auto-turn");
    const _0x1ece10 = Date.now();
    while (ds.has(_0x47fb7d) && Date.now() - _0x1ece10 < 2000) {
      await new Promise((_0x5a7ecf) => setTimeout(_0x5a7ecf, 50));
    }
  }
  let _0x10a35c;
  if (us.has(_0x47fb7d)) {
    clearTimeout(us.get(_0x47fb7d));
    us.delete(_0x47fb7d);
  }
  hs.reset(_0x47fb7d);
  for (const [, _0x45868d] of Bt) {
    if (_0x45868d.sessionId === _0x47fb7d) {
      _0x10a35c = _0x45868d.modelId;
      break;
    }
  }
  if (!_0x10a35c) {
    for (const [, _0x275fee] of Vt) {
      if (_0x275fee.sessionId === _0x47fb7d) {
        _0x10a35c = _0x275fee.modelId;
        break;
      }
    }
  }
  if (!_0x10a35c) {
    for (const [, _0x9a7d63] of Yt) {
      if (_0x9a7d63.sessionId === _0x47fb7d) {
        _0x10a35c = _0x9a7d63.modelId;
        break;
      }
    }
  }
  const _0x4e6588 = Wt.get(_0x47fb7d);
  const _0x6dc655 = Kt.get(_0x47fb7d);
  const _0x1e8b08 = or.get(_0x47fb7d);
  const _0x353587 = Xt.get(_0x47fb7d);
  console.log(
    "[ChannelBridge] ▶ chat: session=" +
      _0x47fb7d +
      " model=" +
      _0x10a35c +
      ' text="' +
      _0x439bf9.slice(0, 80) +
      '" images=' +
      (_0x226067?.length ?? 0) +
      " wechat=" +
      !!_0x4e6588 +
      " telegram=" +
      !!_0x6dc655 +
      " feishu=" +
      !!_0x353587,
  );
  po.add(_0x47fb7d);
  if (mr && !mr.isDestroyed()) {
    mr.webContents.send("agent:stream", {
      type: "channel_chat_start",
      sessionId: _0x47fb7d,
      userMessage: _0x439bf9,
      userImages: _0x226067,
    });
  }
  try {
    const _0x13d508 = _0x4e6588 ? () => Wt.get(_0x47fb7d) : undefined;
    const _0x4e6379 = _0x353587 ? Yt.get(_0x353587.appId) : undefined;
    const _0xc23f05 = _0x4e6379
      ? async () => {
          try {
            const _0x539a03 = await er(_0x4e6379.appId, _0x4e6379.appSecret);
            const _0x34de36 = Xt.get(_0x47fb7d);
            if (_0x34de36) {
              _0x34de36.tenantAccessToken = _0x539a03;
            }
            return _0x539a03;
          } catch (_0x5a2938) {
            console.error(
              "[ChannelBridge] refreshFeishuToken failed:",
              _0x5a2938.message,
            );
            return null;
          }
        }
      : undefined;
    const _0x49e5fd = pr.chat(_0x47fb7d, _0x439bf9, _0x10a35c, {
      images: _0x226067,
      wechatContext: _0x4e6588,
      getLatestWechatContext: _0x13d508,
      telegramContext: _0x6dc655,
      emailContext: _0x1e8b08,
      feishuContext: _0x353587
        ? {
            tenantAccessToken: _0x353587.tenantAccessToken,
            chatId: _0x353587.chatId,
          }
        : undefined,
      refreshFeishuToken: _0xc23f05,
    });
    let _0x1aebf4 = [];
    let _0x4bf467 = null;
    const _0x1e86d0 = 32;
    const _0x511ca9 = () => {
      _0x4bf467 = null;
      if (_0x1aebf4.length !== 0) {
        if (mr && !mr.isDestroyed()) {
          if (_0x1aebf4.length === 1) {
            mr.webContents.send("agent:stream", _0x1aebf4[0]);
          } else {
            mr.webContents.send("agent:stream-batch", _0x1aebf4);
          }
          _0x1aebf4 = [];
        } else {
          _0x1aebf4 = [];
        }
      }
    };
    const _0x262a5c = (_0x16d9d8) => {
      const _0x3e5e80 = {
        ..._0x16d9d8,
      };
      _0x3e5e80.sessionId = _0x47fb7d;
      const _0x3c57ff = ks(_0x3e5e80);
      if (
        _0x16d9d8.type === "text" ||
        _0x16d9d8.type === "reasoning" ||
        (_0x16d9d8.type === "subagent_chunk" &&
          (_0x16d9d8.subEventType === "text" ||
            _0x16d9d8.subEventType === "reasoning" ||
            _0x16d9d8.subEventType === "tool_input_delta"))
      ) {
        _0x1aebf4.push(_0x3c57ff);
        _0x4bf467 ||= setTimeout(_0x511ca9, _0x1e86d0);
      } else {
        if (_0x1aebf4.length > 0) {
          _0x511ca9();
        }
        if (_0x4bf467) {
          clearTimeout(_0x4bf467);
          _0x4bf467 = null;
        }
        if (mr && !mr.isDestroyed()) {
          mr.webContents.send("agent:stream", _0x3c57ff);
        }
      }
    };
    let _0x3d9efe = 0;
    for await (const _0x1fdc6c of _0x49e5fd) {
      _0x3d9efe++;
      if (
        _0x3d9efe <= 3 ||
        _0x1fdc6c.type === "error" ||
        _0x1fdc6c.type === "done"
      ) {
        console.log(
          "[ChannelBridge] chunk#" + _0x3d9efe + " type=" + _0x1fdc6c.type,
          _0x1fdc6c.type === "error" ? _0x1fdc6c.content : "",
        );
      }
      if (_0x1fdc6c.type !== "open_channel_bind") {
        _0x262a5c(_0x1fdc6c);
      } else if (mr && !mr.isDestroyed()) {
        mr.webContents.send("channel:openBind", {
          channel: _0x1fdc6c.channel,
        });
      }
    }
    if (_0x4bf467) {
      clearTimeout(_0x4bf467);
      _0x4bf467 = null;
    }
    _0x511ca9();
    console.log(
      "[ChannelBridge] ✓ chat done: session=" +
        _0x47fb7d +
        " chunks=" +
        _0x3d9efe,
    );
    try {
      const { jsonDb: _0x3998eb } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x12be65) => _0x12be65.jsondb);
      const _0x32c936 = [..._0x3998eb.getMessages(_0x47fb7d, 50)]
        .reverse()
        .find((_0x347895) => _0x347895.role === "assistant");
      if (_0x32c936?.content) {
        const _0x28d658 = i.extractSessionPreview(_0x32c936.content);
        if (_0x28d658) {
          _0x3998eb.patchSessionMetadataSilent(_0x47fb7d, {
            lastPreview: _0x28d658,
          });
          if (mr && !mr.isDestroyed()) {
            mr.webContents.send("session:previewUpdated", {
              sessionId: _0x47fb7d,
              preview: _0x28d658,
            });
          }
        }
      }
    } catch (_0x1ec086) {
      console.warn("[ChannelBridge] failed to persist lastPreview:", _0x1ec086);
    }
  } catch (_0x5a19eb) {
    console.error(
      "[ChannelBridge] ✗ chat error: session=" + _0x47fb7d,
      _0x5a19eb,
    );
  } finally {
    po.delete(_0x47fb7d);
    if (mr && !mr.isDestroyed()) {
      mr.webContents.send("agent:stream", {
        type: "channel_chat_end",
        sessionId: _0x47fb7d,
      });
    }
  }
}
if (process.argv.includes("--mcp-server")) {
  process.env.ALICE_MCP_MODE = "1";
  const t = new i.AgentRuntime();
  t.initialize()
    .then(() => t.createMCPServer())
    .then(() => {
      console.error("[Alice MCP Server] Ready. Listening on stdio.");
      process.stdin.resume();
    })
    .catch((_0x2d39ca) => {
      console.error("[Alice MCP Server] Init failed:", _0x2d39ca);
      process.exit(1);
    });
  e.app.on("ready", () => {});
}
let mr = null;
let pr = null;
let yr = !1;
let wr = null;
let fr = !1;
let kr = [];
let vr = null;
let Sr = null;
const br = new Promise((_0x33eedb) => {
  Sr = _0x33eedb;
});
let Pr = null;
async function $r(_0x4b724d) {
  await br;
  if (pr) {
    return pr;
  }
  const _0x46c5bd = Pr instanceof Error ? Pr.message : String(Pr ?? "未知原因");
  throw new Error(
    "AgentRuntime 初始化失败，" + _0x4b724d + " 无法执行：" + _0x46c5bd,
  );
}
let jr = null;
let Mr = !1;
let Dr = !1;
let Ar = "running";
let _r = !1;
function Tr(_0x5a81c3, _0x7b3542) {
  return new Promise((_0x5634c0, _0x2e2bd9) => {
    setTimeout(
      () => _0x2e2bd9(new Error("account_switch_writer_timeout:" + _0x7b3542)),
      _0x5a81c3,
    );
  });
}
async function Ir(_0x29df46) {
  if (!_r) {
    try {
      e.app.relaunch();
      _r = !0;
      Mr = !0;
      console.log("[AccountSwitch] 受控重启已调度: " + _0x29df46);
      setTimeout(() => e.app.exit(0), 250);
    } catch (_0x4e69c2) {
      console.error("[AccountSwitch] 调度受控重启失败，Runtime 保持停止:", {
        reason: _0x29df46,
        error: _0x4e69c2,
        stack: _0x4e69c2 instanceof Error ? _0x4e69c2.stack : undefined,
      });
      throw _0x4e69c2;
    }
  }
}
async function Cr() {
  if (Ar !== "running") {
    throw new Error("account_switch_writers_not_running:" + Ar);
  }
  Ar = "pausing";
  try {
    await Promise.race([br, Tr(15000, "runtime_ready")]);
    if (!pr) {
      throw new Error("account_switch_runtime_unavailable");
    }
    await pr.abortAndDrainActiveQueries(15000);
    c.stopCloudSync();
    c.stopBadgeSync("account-change");
    i.stopAllMonitors();
    i.stopAllTgMonitors();
    i.stopAllFeishuClients();
    i.stopAllEmailMonitors();
    for (const _0xb82bf8 of zt.values()) {
      clearTimeout(_0xb82bf8);
    }
    zt.clear();
    for (const _0x2a624b of lr.values()) {
      clearTimeout(_0x2a624b);
    }
    lr.clear();
    ur.clear();
    for (const _0xf00faf of us.values()) {
      clearTimeout(_0xf00faf);
    }
    us.clear();
    for (const _0x540dec of ds.values()) {
      _0x540dec.abort();
    }
    hs.clear();
    try {
      const { getScheduleManager: _0x35450f } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x5be18d) => _0x5be18d.manager$1);
      _0x35450f().stop();
    } catch (_0x48db0f) {
      const _0x42e814 = {
        error: _0x48db0f,
        stack: _0x48db0f instanceof Error ? _0x48db0f.stack : undefined,
      };
      console.error("[AccountSwitch] 停止定时任务失败:", _0x42e814);
      throw _0x48db0f;
    }
    globalThis.__alicePersonaSystem?.shutdown?.();
    pr.getProcessManager()?.destroy();
    await Promise.race([
      pr.dispose({
        skipQueryDrain: !0,
      }),
      Tr(15000, "runtime_dispose"),
    ]);
    const { jsonDb: _0x2d30e6 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x3a67d4) => _0x3a67d4.jsondb);
    await Promise.race([_0x2d30e6.flush(), Tr(8000, "jsondb_flush")]);
    _0x2d30e6.close();
    (
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x2682d2) => _0x2682d2.state)
    ).closePersonaDb();
    (
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x52bc9d) => _0x52bc9d.db)
    ).closePocketDb();
    (
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x3243f5) => _0x3243f5.db$1)
    ).closeReadingDb();
    (
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x21cca2) => _0x21cca2.db$2)
    ).closeEmailDb();
    (
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x4a73ef) => _0x4a73ef.memory_kv)
    ).closeMemoryKvDb();
    Ar = "paused";
    console.log("[AccountSwitch] 本地 writer 已全部暂停并关闭");
  } catch (_0x1ee64f) {
    Ar = "failed";
    console.error("[AccountSwitch] 暂停本地 writer 失败，禁止开始隔离:", {
      error: _0x1ee64f,
      stack: _0x1ee64f instanceof Error ? _0x1ee64f.stack : undefined,
    });
    throw _0x1ee64f;
  }
}
i.registerAppWindowCaptureProvider(async function () {
  if (!mr || mr.isDestroyed()) {
    throw new Error("Alice 主窗口不存在或已关闭");
  }
  if (!mr.isVisible() || mr.isMinimized()) {
    throw new Error("Alice 主窗口当前不可见，请先恢复窗口");
  }
  const _0x3777dd = await mr.webContents.capturePage();
  if (_0x3777dd.isEmpty()) {
    throw new Error("Alice 主窗口截图为空");
  }
  const _0x4d7fd6 = _0x3777dd.getSize();
  return {
    png: _0x3777dd.toPNG(),
    width: _0x4d7fd6.width,
    height: _0x4d7fd6.height,
  };
});
const xr = new c.StartupPresentationClient({
  aliceDataDir: i.getAliceDir(),
  fetcher: (_0x426595, _0x545acc) => e.net.fetch(_0x426595, _0x545acc),
  decodeImage: function (_0x4fbe87) {
    try {
      const _0x5bc38b = e.nativeImage.createFromBuffer(_0x4fbe87);
      if (_0x5bc38b.isEmpty()) {
        return null;
      }
      const _0x3bec8f = _0x5bc38b.getSize();
      if (_0x3bec8f.width > 0 && _0x3bec8f.height > 0) {
        return _0x3bec8f;
      } else {
        return null;
      }
    } catch (_0x1feb95) {
      console.warn("[StartupPresentation] 图片解码失败:", _0x1feb95);
      return null;
    }
  },
});
const qr = xr.getCurrent();
let Er;
function Rr() {
  i.startupProfiler.mark("startup_presentation_refresh_started");
  xr.refresh({
    deviceId: i.getDeviceId(),
    version: e.app.getVersion(),
    platform: process.platform,
    arch: process.arch,
    locale: c.readStartupPresentationUiLanguage(i.getAliceDir()),
  })
    .then((_0x41511b) => {
      i.startupProfiler.mark(
        "startup_presentation_refresh_" + _0x41511b.status,
      );
      if (_0x41511b.changed && _0x41511b.snapshot) {
        Er = _0x41511b.snapshot;
        if (!!mr && !mr.isDestroyed() && !mr.webContents.isDestroyed()) {
          mr.webContents.send(
            "startup-presentation:updated",
            _0x41511b.snapshot,
          );
        }
      }
    })
    .catch((_0x54a7e8) => {
      console.warn(
        "[StartupPresentation] 未捕获刷新异常，继续使用预置或旧缓存:",
        _0x54a7e8,
      );
    });
}
i.startupProfiler.mark("startup_presentation_cache_read");
console.log(
  "[StartupPresentation] 启动缓存:",
  qr ? "revision " + qr.revision : "builtin",
);
const Fr = t.join(i.getAliceDir(), ".instances");
const _0xeeacc9 = {
  recursive: !0,
};
r.mkdirSync(Fr, _0xeeacc9);
let Lr = 1;
let Br = "";
function Wr() {
  if (Br) {
    try {
      r.unlinkSync(Br);
    } catch {}
    Br = "";
  }
}
function Nr() {
  if (Lr > 1) {
    return " (" + Lr + ")";
  } else {
    return "";
  }
}
if (
  process.env.ALICE_MCP_MODE !== "1" &&
  !process.argv.includes("--mcp-server") &&
  !St
) {
  Lr = (function () {
    const _0x13ad16 = new Set();
    try {
      for (const _0x33bda2 of r.readdirSync(Fr)) {
        const _0x142edb = /^instance-(\d+)\.lock$/.exec(_0x33bda2);
        if (_0x142edb) {
          const _0x33afca = t.join(Fr, _0x33bda2);
          try {
            const _0x47c4f1 = parseInt(
              r.readFileSync(_0x33afca, "utf-8").trim(),
              10,
            );
            if (_0x47c4f1 && !isNaN(_0x47c4f1)) {
              try {
                process.kill(_0x47c4f1, 0);
                _0x13ad16.add(parseInt(_0x142edb[1], 10));
              } catch {
                try {
                  r.unlinkSync(_0x33afca);
                } catch {}
              }
            }
          } catch {
            try {
              r.unlinkSync(_0x33afca);
            } catch {}
          }
        }
      }
    } catch {}
    let _0x58d135 = 1;
    while (_0x13ad16.has(_0x58d135)) {
      _0x58d135++;
    }
    const _0x2b16a3 = t.join(Fr, "instance-" + _0x58d135 + ".lock");
    r.writeFileSync(_0x2b16a3, String(process.pid), "utf-8");
    Br = _0x2b16a3;
    return _0x58d135;
  })();
  if (Lr > 1) {
    console.log("[Alice] Multi-instance mode: instance #" + Lr);
  }
}
e.app.commandLine.appendSwitch("js-flags", "--max-old-space-size=4096");
const Ur = "CommandOrControl+Shift+Space";
const Or = "CommandOrControl+Shift+N";
function zr(_0x4d9fdd, _0x5ab454, _0x11fa5a = !0) {
  e.globalShortcut.unregisterAll();
  if (!_0x11fa5a) {
    console.log("[Hotkey] Global hotkeys disabled by user");
    return {
      showOk: !0,
      newOk: !0,
    };
  }
  const _0x3d44bd = _0x4d9fdd || Ur;
  const _0x216f39 = _0x5ab454 || Or;
  const _0x1966fb = e.globalShortcut.register(_0x3d44bd, () => {
    if (mr && !mr.isDestroyed()) {
      if (mr.isVisible() && mr.isFocused()) {
        c.hideWindowWithoutBlackSpace(mr);
      } else {
        c.cancelPendingWindowHide(mr);
        if (mr.isMinimized()) {
          mr.restore();
        }
        mr.show();
        mr.focus();
      }
    } else {
      os();
    }
  });
  if (!_0x1966fb) {
    console.warn(
      "[Hotkey] Failed to register show-window hotkey: " + _0x3d44bd,
    );
  }
  const _0x2d6587 = e.globalShortcut.register(_0x216f39, () => {
    if (!mr || mr.isDestroyed()) {
      os();
      mr?.once("ready-to-show", () => {
        mr?.webContents.send("new-session");
      });
    } else {
      if (mr.isMinimized()) {
        mr.restore();
      }
      mr.show();
      mr.focus();
      mr.webContents.send("new-session");
    }
  });
  if (!_0x2d6587) {
    console.warn(
      "[Hotkey] Failed to register new-session hotkey: " + _0x216f39,
    );
  }
  return {
    showOk: _0x1966fb,
    newOk: _0x2d6587,
  };
}
function Hr(_0x2729bb, _0x2accc2) {
  const _0x185466 = (_0x6a89e8) => {
    const [_0x5b26a1, ..._0x46f72f] = _0x6a89e8.split("-");
    return {
      parts: _0x5b26a1.split(".").map(Number),
      hotfixNum:
        _0x46f72f.length > 0 ? parseInt(_0x46f72f[_0x46f72f.length - 1]) : -1,
    };
  };
  const _0x3bf7ab = _0x185466(_0x2729bb);
  const _0x15934f = _0x185466(_0x2accc2);
  for (let _0x553021 = 0; _0x553021 < 3; _0x553021++) {
    const _0x13c8ca =
      (_0x3bf7ab.parts[_0x553021] ?? 0) - (_0x15934f.parts[_0x553021] ?? 0);
    if (_0x13c8ca !== 0) {
      return _0x13c8ca > 0;
    }
  }
  return _0x3bf7ab.hotfixNum > _0x15934f.hotfixNum;
}
let Gr = !1;
let Vr = !1;
let Kr = {};
async function Jr(_0x33b384, _0x35e7c4, _0x5bd8a1) {
  if (Gr) {
    console.log("[AsarHotfix] 已有下载任务进行中，跳过");
    return;
  }
  Gr = !0;
  console.log("[AsarHotfix] 开始下载 " + _0x33b384);
  mr?.webContents.send("updater:status", {
    type: "hotfix-downloading",
    version: _0x33b384,
    percent: 0,
  });
  const _0x4a560b = t.join(s.tmpdir(), "alice-hotfix-" + Date.now() + ".asar");
  const _0x31a8f8 = await e.net.fetch(_0x35e7c4);
  if (!_0x31a8f8.ok) {
    throw new Error(
      Rt(R, {
        status: _0x31a8f8.status,
      }),
    );
  }
  if (!_0x31a8f8.body) {
    throw new Error(Rt(F));
  }
  const _0x29d355 = r.createWriteStream(_0x4a560b);
  const _0x572232 = parseInt(
    _0x31a8f8.headers.get("content-length") ?? "0",
    10,
  );
  let _0x48a97b = 0;
  const _0x3c8625 = _0x31a8f8.body.getReader();
  await new Promise((_0x502810, _0xdf962a) => {
    _0x29d355.once("finish", _0x502810);
    _0x29d355.once("error", _0xdf962a);
    (async () => {
      try {
        while (true) {
          const { done: _0x4db471, value: _0x2e9485 } = await _0x3c8625.read();
          if (_0x4db471) {
            _0x29d355.end();
            break;
          }
          _0x29d355.write(Buffer.from(_0x2e9485));
          _0x48a97b += _0x2e9485.byteLength;
          if (_0x572232 > 0) {
            mr?.webContents.send("updater:status", {
              type: "hotfix-downloading",
              version: _0x33b384,
              percent: Math.round((_0x48a97b / _0x572232) * 100),
            });
          }
        }
      } catch (_0x18195a) {
        _0xdf962a(_0x18195a);
      }
    })();
  });
  console.log("[AsarHotfix] 校验 SHA-512...");
  const _0x3f518a = await ((_0x1b121b = _0x4a560b),
  new Promise((_0x13df99, _0x41411b) => {
    const _0xe3bce9 = a.createHash("sha512");
    const _0xc170e2 = r.createReadStream(_0x1b121b);
    _0xc170e2.on("data", (_0x5ac439) => _0xe3bce9.update(_0x5ac439));
    _0xc170e2.on("end", () => _0x13df99(_0xe3bce9.digest("base64")));
    _0xc170e2.on("error", _0x41411b);
  }));
  var _0x1b121b;
  if (_0x3f518a !== _0x5bd8a1) {
    r.unlinkSync(_0x4a560b);
    throw new Error(
      Rt(L, {
        expected: _0x5bd8a1,
        actual: _0x3f518a,
      }),
    );
  }
  const _0x40bba9 = e.app.getAppPath();
  const _0x3694fb = _0x40bba9 + ".bak";
  console.log(
    "[AsarHotfix] 替换 " + _0x40bba9 + "（备份到 " + _0x3694fb + "）",
  );
  try {
    r.copyFileSync(_0x40bba9, _0x3694fb);
    console.log("[AsarHotfix] 旧 asar 已备份");
    r.copyFileSync(_0x4a560b, _0x40bba9);
    console.log("[AsarHotfix] 新 asar 已写入");
    try {
      r.unlinkSync(_0x4a560b);
    } catch {}
  } catch (_0xfd680d) {
    console.error("[AsarHotfix] 替换失败，尝试回滚:", _0xfd680d.message);
    try {
      if (r.existsSync(_0x3694fb)) {
        r.copyFileSync(_0x3694fb, _0x40bba9);
        console.log("[AsarHotfix] 已从备份回滚");
      }
    } catch (_0x2339df) {
      console.error(
        "[AsarHotfix] 回滚也失败，应用可能需要重新安装:",
        _0x2339df.message,
      );
    }
    try {
      r.unlinkSync(_0x4a560b);
    } catch {}
    throw _0xfd680d;
  }
  console.log("[AsarHotfix] ✅ 热更 " + _0x33b384 + " 已就绪，等待重启");
  Gr = !1;
  mr?.webContents.send("updater:status", {
    type: "hotfix-ready",
    version: _0x33b384,
  });
}
async function Qr() {
  if (process.env.ALICE_VENDOR_NETWORK_DISABLED === "1") return null;
  try {
    const _0x6a4aaa = await e.net.fetch(
      "https://vendor-disabled.invalid/releases/latest.json?t=" + Date.now(),
    );
    if (!_0x6a4aaa.ok) {
      return null;
    }
    const _0x59eed6 = await _0x6a4aaa.json();
    if (!_0x59eed6.hotfix || !_0x59eed6.hotfixAsar || !_0x59eed6.hotfixSha512) {
      return null;
    }
    if (_0x59eed6.hotfixChannel === "debug" && !Vr) {
      console.log("[AsarHotfix] 热更仅限 debug 设备，跳过");
      return null;
    }
    const _0x9d9407 = e.app.getVersion();
    if (Hr(_0x59eed6.hotfix, _0x9d9407)) {
      return {
        hotfix: _0x59eed6.hotfix,
        asarUrl: _0x59eed6.hotfixAsar,
        sha512: _0x59eed6.hotfixSha512,
      };
    } else {
      return null;
    }
  } catch {
    return null;
  }
}
async function Yr() {
  try {
    const _0x12da89 = await Qr();
    return (
      !!_0x12da89 &&
      (Jr(_0x12da89.hotfix, _0x12da89.asarUrl, _0x12da89.sha512).catch(
        (_0x548fd7) => {
          Gr = !1;
          console.warn("[AsarHotfix] 热更失败:", _0x548fd7.message);
          mr?.webContents.send("updater:status", {
            type: "error",
            message: Rt(E, {
              message: _0x548fd7.message,
            }),
          });
        },
      ),
      !0)
    );
  } catch (_0xda2845) {
    console.warn("[AsarHotfix] 热更检查失败:", _0xda2845.message);
    return !1;
  }
}
e.ipcMain.on("pageViews:sync", (_0x2b9d4b, _0x2c5b86) => {
  Kr = _0x2c5b86 || {};
});
e.ipcMain.on("events:track", (_0x2bcead, _0x139202) => {
  if (_0x139202?.name) {
    i.trackEvent(_0x139202.name, _0x139202.props);
  }
});
let Xr = 0;
const Zr = (
  process.env.ALICE_BADGE_SERVER_URL || "https://vendor-disabled.invalid"
).replace(/\/+$/, "");
let es = null;
let ts = null;
async function rs() {
  if (process.env.ALICE_VENDOR_NETWORK_DISABLED === "1") return true;
  const _0x493fa4 = Date.now();
  if (_0x493fa4 - Xr < 1800000) {
    return !0;
  }
  try {
    const _0x26e29b = i.getDeviceId();
    const _0x5b0c91 = e.app.getVersion();
    const _0x5ba7f0 = process.platform;
    const _0x5737dd = process.arch;
    const _0x2be150 =
      Zr +
      "/api/version?device_id=" +
      encodeURIComponent(_0x26e29b) +
      "&version=" +
      encodeURIComponent(_0x5b0c91) +
      "&platform=" +
      encodeURIComponent(_0x5ba7f0) +
      "&arch=" +
      encodeURIComponent(_0x5737dd);
    console.log("[AdminCheckIn] 请求:", _0x2be150);
    const _0x178dc4 = {};
    const _0xd3e489 = c.getMiyangAccessToken();
    if (_0xd3e489) {
      _0x178dc4.Authorization = "Bearer " + _0xd3e489;
      console.log("[AdminCheckIn] 已附带米羊 JWT");
    }
    const _0x1c2a82 = {
      method: "GET",
      headers: _0x178dc4,
    };
    const _0x44652a = await e.net.fetch(_0x2be150, _0x1c2a82);
    if (!_0x44652a.ok) {
      console.warn("[AdminCheckIn] 响应错误:", _0x44652a.status);
      return !1;
    }
    const _0x160f59 = await _0x44652a.json();
    if (!_0x160f59.ok) {
      return !1;
    }
    Xr = _0x493fa4;
    try {
      const _0x1853fb = await e.net.fetch(
        "https://vendor-disabled.invalid/api/activation/check?deviceId=" + _0x26e29b,
      );
      if (_0x1853fb.ok) {
        const _0x2835bc = await _0x1853fb.json();
        Vr = !!_0x2835bc.activated;
      }
    } catch {}
    if (_0x160f59.hot_update) {
      es = _0x160f59.hot_update;
      console.log("[AdminCheckIn] 热更版本:", _0x160f59.hot_update.hot_version);
    }
    if (_0x160f59.asar_hotfix) {
      const {
        hotfix_version: _0x35606c,
        asar_url: _0x27a715,
        sha512: _0x18c1b0,
      } = _0x160f59.asar_hotfix;
      if (Hr(_0x35606c, e.app.getVersion())) {
        console.log(
          "[AdminCheckIn] 发现 asar 热更 " + _0x35606c + "，触发下载",
        );
        Jr(_0x35606c, _0x27a715, _0x18c1b0).catch((_0x25b4ee) => {
          console.warn("[AdminCheckIn] asar 热更失败:", _0x25b4ee.message);
        });
      }
    }
    if (_0x160f59.ops_command) {
      ts = _0x160f59.ops_command;
      console.log(
        "[AdminCheckIn] 运营指令 command_id:",
        _0x160f59.ops_command.command_id,
        ", actions:",
        (_0x160f59.ops_command.actions || [])
          .map((_0xf83b8b) => _0xf83b8b.type)
          .join(","),
      );
    }
    const _0x1823e8 = _0x160f59.outfit_grants;
    if (Array.isArray(_0x1823e8) && _0x1823e8.length > 0) {
      console.log("[AdminCheckIn] 收到 " + _0x1823e8.length + " 条外观 grant");
      Promise.resolve()
        .then(() => require("./chunks/OYf0NcKY.js"))
        .then((_0x5d9ed4) => _0x5d9ed4.outfitGrant)
        .then(({ deliverOutfitGrant: _0x303e6b }) => {
          for (const _0x5d2037 of _0x1823e8) {
            _0x303e6b(_0x5d2037);
          }
        })
        .catch((_0x33b49f) => {
          console.error("[AdminCheckIn] 外观送达模块加载失败:", _0x33b49f);
        });
    }
    const _0x26974a = _0x160f59.device_secret;
    if (typeof _0x26974a == "string" && _0x26974a) {
      try {
        const { saveDeviceSecret: _0x45e151 } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x4b3f92) => _0x4b3f92.usageReporter);
        _0x45e151(_0x26974a);
      } catch (_0x3d566f) {
        console.warn(
          "[AdminCheckIn] 设备密钥保存失败（上报将降级为 legacy）:",
          _0x3d566f?.message,
        );
      }
    }
    if (
      Array.isArray(_0x160f59.badge_grants) &&
      _0x160f59.badge_grants.length > 0
    ) {
      const _0x12b7a9 = await c.ingestDeviceBadgeGrants(
        _0x160f59.badge_grants,
        _0x26e29b,
      );
      console.log(
        "[AdminCheckIn] 勋章设备试发 ingest=" +
          _0x12b7a9.ingested.length +
          " skipped=" +
          _0x12b7a9.skipped.length,
      );
    }
    const _0x1bc3f8 = {
      min_required_version: _0x160f59.min_required_version || "0.0.0",
      popup: _0x160f59.popup || null,
      current_version: _0x5b0c91,
      hot_update: _0x160f59.hot_update || null,
      idea_notifications: _0x160f59.idea_notifications || [],
      survey_available: _0x160f59.survey_available || null,
      survey_unclaimed_rewards: _0x160f59.survey_unclaimed_rewards || [],
      survey_rewards: _0x160f59.survey_rewards || [],
      ops_command: _0x160f59.ops_command || null,
    };
    mr?.webContents.send("admin:checkInResult", _0x1bc3f8);
    console.log(
      "[AdminCheckIn] 成功, min_version:",
      _0x160f59.min_required_version,
      ", popup:",
      _0x160f59.popup?.title || "无",
      ", hot:",
      _0x160f59.hot_update?.hot_version || "无",
      ", asar_hotfix:",
      _0x160f59.asar_hotfix?.hotfix_version || "无",
      ", idea_notif:",
      (_0x160f59.idea_notifications || []).length,
    );
    try {
      if (pr) {
        const { collectUsageSnapshot: _0x55e7a2, reportUsage: _0x2f8344 } =
          await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x5e08c9) => _0x5e08c9.usageReporter);
        const { getGlobalOTel: _0x589b92 } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x2b587b) => _0x2b587b.collector);
        const { jsonDb: _0x5f5112 } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x3fb8e6) => _0x3fb8e6.jsondb);
        const { screen: _0x439a26 } = await Promise.resolve().then(() =>
          u(require("electron")),
        );
        const _0x84dff2 = _0x589b92();
        const _0x271b9b = pr.getLLMLogger();
        if (_0x84dff2 && _0x271b9b) {
          let _0xaa05c = "";
          try {
            const _0x5235df = _0x439a26.getPrimaryDisplay();
            const _0x33e8c3 = _0x5235df.size;
            const _0x5809bd = _0x5235df.scaleFactor || 1;
            _0xaa05c =
              Math.round(_0x33e8c3.width * _0x5809bd) +
              "x" +
              Math.round(_0x33e8c3.height * _0x5809bd);
          } catch {}
          let _0x1bbea6 = 0;
          try {
            const { getAliceDir: _0x34641a } = await Promise.resolve()
              .then(() => require("./chunks/taH-CJ6-.js"))
              .then((_0x483f3e) => _0x483f3e.paths);
            const _0x1f2a9d = t.join(_0x34641a(), "alice.db");
            if (r.existsSync(_0x1f2a9d)) {
              const _0x31207d = r.statSync(_0x1f2a9d);
              _0x1bbea6 = Math.floor(
                (Date.now() - _0x31207d.birthtimeMs) / 86400000,
              );
            }
          } catch {}
          const _0x14b23b = () => {
            try {
              const _0x2a9bea = _0x5f5112.getRawDb?.();
              if (_0x2a9bea) {
                const _0x3f2e0d = _0x2a9bea
                  .prepare("SELECT COUNT(*) as cnt FROM messages")
                  .get();
                return _0x3f2e0d?.cnt ?? 0;
              }
            } catch {}
            return 0;
          };
          let _0x3164b6 = [];
          try {
            const _0x3dee4f = pr.getSettings().enabledModels;
            if (Array.isArray(_0x3dee4f)) {
              _0x3164b6 = _0x3dee4f
                .map((_0x3e19f8) =>
                  typeof _0x3e19f8 == "string"
                    ? _0x3e19f8
                    : _0x3e19f8?.id || "",
                )
                .filter(Boolean);
            }
          } catch {}
          const _0x2fea42 = _0x5f5112.getRawDb?.();
          const _0x176530 = (() => {
            const _0x5d8117 = new Date(new Date().getTime() + 28800000);
            _0x5d8117.setUTCHours(0, 0, 0, 0);
            return _0x5d8117.getTime() - 28800000;
          })();
          let _0xee30ff = 0;
          try {
            if (_0x2fea42) {
              const _0x4c6c16 = _0x2fea42
                .prepare(
                  "SELECT COUNT(*) as cnt FROM sessions WHERE archived = 0 AND created_at >= ?",
                )
                .get(_0x176530);
              _0xee30ff = _0x4c6c16?.cnt ?? 0;
            }
          } catch {}
          let _0x48e17b = 0;
          try {
            if (_0x2fea42) {
              const _0x4f6a59 = _0x2fea42
                .prepare(
                  "SELECT COUNT(*) as cnt FROM sessions WHERE archived = 0 AND created_at < ? AND updated_at >= ?",
                )
                .get(_0x176530, _0x176530);
              _0x48e17b = _0x4f6a59?.cnt ?? 0;
            }
          } catch {}
          let _0x60c1d1 = 0;
          try {
            if (_0x2fea42) {
              const _0x842d45 = _0x2fea42
                .prepare(
                  "SELECT COUNT(*) as cnt FROM messages WHERE role = 'user' AND created_at >= ?",
                )
                .get(_0x176530);
              _0x60c1d1 = _0x842d45?.cnt ?? 0;
            }
          } catch {}
          let _0x216c56 = 0;
          try {
            if (_0x2fea42) {
              const _0x10e3c2 = _0x2fea42
                .prepare(
                  "SELECT COUNT(*) as cnt FROM moments WHERE created_at >= ?",
                )
                .get(_0x176530);
              _0x216c56 = _0x10e3c2?.cnt ?? 0;
            }
          } catch {}
          let _0x441c89 = 0;
          try {
            const { getAliceDir: _0x19673c } = await Promise.resolve()
              .then(() => require("./chunks/taH-CJ6-.js"))
              .then((_0x1b7cd8) => _0x1b7cd8.paths);
            const _0x3ca550 = t.join(
              _0x19673c(),
              "user-memory",
              "emotion.json",
            );
            if (r.existsSync(_0x3ca550)) {
              const _0x683d4d = JSON.parse(r.readFileSync(_0x3ca550, "utf-8"));
              if (Array.isArray(_0x683d4d)) {
                _0x441c89 = _0x683d4d.filter(
                  (_0x127e33) => (_0x127e33.createdAt || 0) >= _0x176530,
                ).length;
              }
            }
          } catch {}
          let _0x21329f = 0;
          try {
            if (_0x2fea42) {
              const _0x1406e0 = _0x2fea42
                .prepare(
                  "SELECT COUNT(*) as cnt FROM alice_letters WHERE created_at >= ?",
                )
                .get(_0x176530);
              _0x21329f = _0x1406e0?.cnt ?? 0;
            }
          } catch {}
          let _0x10f126 = !0;
          try {
            const { readMomentsConfig: _0x2df7d4 } = await Promise.resolve()
              .then(() => require("./chunks/taH-CJ6-.js"))
              .then((_0x1a7b18) => _0x1a7b18.momentsConfig);
            _0x10f126 = _0x2df7d4().enablePocket;
          } catch {}
          let _0x54e5b9 = 0;
          let _0x6fc98d = 0;
          let _0x475706 = 0;
          const _0x426234 = _0x21329f;
          try {
            if (_0x2fea42) {
              const _0x5b9cc1 = _0x2fea42
                .prepare(
                  "SELECT COUNT(*) as cnt FROM alice_letters WHERE reply_body IS NOT NULL AND TRIM(reply_body) != ''",
                )
                .get();
              _0x54e5b9 = _0x5b9cc1?.cnt ?? 0;
              const _0x2754fc = _0x2fea42
                .prepare(
                  "SELECT COUNT(*) as cnt FROM alice_letters WHERE reply_body IS NOT NULL AND TRIM(reply_body) != '' AND reply_at >= ?",
                )
                .get(_0x176530);
              _0x6fc98d = _0x2754fc?.cnt ?? 0;
              const _0x49537b = _0x2fea42
                .prepare("SELECT COUNT(*) as cnt FROM alice_letters")
                .get();
              _0x475706 = _0x49537b?.cnt ?? 0;
            }
          } catch {}
          let _0x2dd2bb = 0;
          try {
            if (_0x2fea42) {
              const _0x3767a3 = _0x2fea42
                .prepare(
                  "SELECT AVG(turns) as avg FROM (SELECT COUNT(*) as turns FROM messages WHERE role = 'user' GROUP BY session_id)",
                )
                .get();
              _0x2dd2bb = Math.round((_0x3767a3?.avg ?? 0) * 10) / 10;
            }
          } catch {}
          let _0x4f7357 = 0;
          try {
            if (_0x2fea42) {
              const _0x75eb00 = _0x176530 - 518400000;
              const _0x4c7238 = _0x2fea42
                .prepare(
                  "SELECT COUNT(DISTINCT strftime('%Y-%m-%d', created_at/1000, 'unixepoch', '+8 hours')) as cnt FROM messages WHERE role = 'user' AND created_at >= ?",
                )
                .get(_0x75eb00);
              _0x4f7357 = _0x4c7238?.cnt ?? 0;
            }
          } catch {}
          let _0x28206d = 0;
          try {
            if (_0x2fea42) {
              const _0x1eb1c0 = _0x2fea42
                .prepare(
                  "SELECT DISTINCT strftime('%Y-%m-%d', created_at/1000, 'unixepoch', '+8 hours') as d FROM messages WHERE role = 'user' ORDER BY d DESC LIMIT 90",
                )
                .all();
              if (_0x1eb1c0 && _0x1eb1c0.length > 0) {
                const _0x9abd98 = new Date(Date.now() + 28800000)
                  .toISOString()
                  .slice(0, 10);
                let _0x42de6b = 0;
                let _0x3d1134 = new Date(_0x9abd98 + "T00:00:00Z");
                const _0x4f67e2 = new Set(
                  _0x1eb1c0.map((_0xb9d723) => _0xb9d723.d),
                );
                for (let _0x939638 = 0; _0x939638 < 90; _0x939638++) {
                  const _0x162a52 = _0x3d1134.toISOString().slice(0, 10);
                  if (!_0x4f67e2.has(_0x162a52)) {
                    break;
                  }
                  _0x42de6b++;
                  _0x3d1134.setUTCDate(_0x3d1134.getUTCDate() - 1);
                }
                _0x28206d = _0x42de6b;
              }
            }
          } catch {}
          let _0x5a299c = {};
          try {
            const _0x3b5b83 = _0x84dff2.getFeatureFirstUse?.();
            if (_0x3b5b83 && typeof _0x3b5b83 == "object") {
              _0x5a299c = _0x3b5b83;
            }
          } catch {}
          const _0x49fbe4 = _0x55e7a2({
            appVersion: _0x5b0c91,
            platform: _0x5ba7f0,
            arch: _0x5737dd,
            logger: _0x271b9b,
            otel: _0x84dff2,
            getSessionCount: () => _0x5f5112.listSessions().length,
            getTotalMessageCount: _0x14b23b,
            screenResolution: _0xaa05c,
            installedDays: _0x1bbea6,
            modelsInSettings: _0x3164b6,
            pageViewsToday: Kr,
            sessionsToday: _0xee30ff,
            sessionsReusedToday: _0x48e17b,
            messagesToday: _0x60c1d1,
            momentsToday: _0x216c56,
            diaryEntriesToday: _0x441c89,
            lettersToday: _0x21329f,
            avgTurnsPerSession: _0x2dd2bb,
            activeDaysLast7: _0x4f7357,
            consecutiveActiveDays: _0x28206d,
            featureFirstUse: _0x5a299c,
            momentsLifeEnabled: _0x10f126,
            userReplyTotal: _0x54e5b9,
            userReplyToday: _0x6fc98d,
            aliceLetterTotal: _0x475706,
            aliceLetterToday: _0x426234,
            events: [],
          });
          (async () => {
            for (let _0x58bfd6 = 0; _0x58bfd6 < 5; _0x58bfd6++) {
              let _0x4241fc = i.peekEvents(2000);
              while (
                _0x4241fc.length > 100 &&
                JSON.stringify(_0x4241fc).length > 900000
              ) {
                _0x4241fc = _0x4241fc.slice(
                  0,
                  Math.floor(_0x4241fc.length / 2),
                );
              }
              _0x49fbe4.events = _0x4241fc;
              if (
                !(await _0x2f8344(_0x49fbe4, {
                  bypassThrottle: _0x58bfd6 > 0,
                  retries: _0x58bfd6 === 0 ? 3 : 1,
                }))
              ) {
                break;
              }
              i.ackEvents(_0x4241fc.map((_0xb12402) => _0xb12402.id));
              if (i.getQueueSize() === 0) {
                break;
              }
              await new Promise((_0x2bf718) => setTimeout(_0x2bf718, 500));
            }
          })().catch((_0x173404) => {
            console.warn(
              "[AdminCheckIn] usage 分批上报异常:",
              _0x173404?.message,
            );
          });
        }
      }
    } catch (_0x2087a9) {
      console.warn("[AdminCheckIn] usage report skipped:", _0x2087a9.message);
    }
    Rr();
    return !0;
  } catch (_0xad87a5) {
    console.warn("[AdminCheckIn] 失败:", _0xad87a5.message);
    return !1;
  }
}
function ss() {
  const _0x154f77 =
    process.platform === "darwin"
      ? "icon.icns"
      : process.platform === "win32"
        ? "icon.ico"
        : "icon.png";
  const _0x3d4c39 = [
    t.join(__dirname, "../../resources/" + _0x154f77),
    t.join(__dirname, "../../../resources/" + _0x154f77),
    t.join(process.resourcesPath ?? "", _0x154f77),
  ];
  for (const _0x52b2b7 of _0x3d4c39) {
    if (r.existsSync(_0x52b2b7)) {
      return _0x52b2b7;
    }
  }
}
function os() {
  if (mr && !mr.isDestroyed()) {
    mr.show();
    mr.focus();
    return;
  }
  const _0x4f3712 = ss();
  const _0x151d7c = _0x4f3712
    ? e.nativeImage.createFromPath(_0x4f3712)
    : undefined;
  const _0x5c545f = process.platform === "darwin";
  let _0x4b9a93 = !0;
  try {
    const _0x5c2735 = i.jsonDb.getSettings();
    if (_0x5c2735?.vibrancyEnabled === false) {
      _0x4b9a93 = false;
    }
  } catch {}
  const _0x60a77 = {
    titleBarStyle: "hiddenInset",
    ...(_0x4b9a93
      ? {
          vibrancy: "sidebar",
          visualEffectState: "active",
          backgroundColor: "#00000000",
        }
      : {
          backgroundColor: "#F5F3EE",
        }),
  };
  const _0x4d9886 = {
    backgroundColor: "#FAFAF7",
    autoHideMenuBar: !0,
  };
  mr = new e.BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    title: "Alice" + Nr(),
    ...(_0x5c545f ? _0x60a77 : _0x4d9886),
    show: !1,
    ...(_0x151d7c && !_0x151d7c.isEmpty()
      ? {
          icon: _0x151d7c,
        }
      : {}),
    webPreferences: {
      preload: t.join(__dirname, "../preload/index.cjs"),
      contextIsolation: !0,
      nodeIntegration: !1,
      sandbox: !1,
      webviewTag: !0,
      backgroundThrottling: !1,
      additionalArguments: ["--instance-id=" + Lr],
    },
  });
  e.nativeTheme.themeSource = "light";
  mr.once("ready-to-show", () => {
    mr?.show();
  });
  mr.on("focus", () => {
    _t();
    c.triggerBadgeSync("focus");
  });
  c.setLangProvider(qt);
  c.setAccountSwitchWriterLifecycle({
    pauseLocalWriters: Cr,
    resumeOldAccount: () => Ir("rollback"),
    resumeCommittedAccount: () => Ir("committed"),
  });
  c.initMiyangAuth(mr);
  c.initBadgeSync({
    mainWindow: mr,
    getJwt: () => c.getMiyangAccessToken(),
    getUserId: () => c.getMiyangUserId(),
    serverUrl: Zr,
  })
    .then(() => c.triggerBadgeSync("startup"))
    .catch((_0x2029fb) => {
      console.warn(
        "[BadgeSync] 初始化失败:",
        _0x2029fb instanceof Error ? _0x2029fb.message : String(_0x2029fb),
      );
    });
  c.configureTrustedWebController({
    getAccessToken: c.getMiyangAccessToken,
    refreshAccessToken: c.refreshMiyangAccessTokenForTrustedWeb,
    invalidateAuthentication: c.invalidateMiyangAuthenticationForTrustedWeb,
    getDeviceId: i.getDeviceId,
    getAppVersion: () => e.app.getVersion(),
    getAnalysisAccessMode: Et,
    getParentWindow: () => mr,
    getLabels: () => ({
      back: Rt(M),
      refresh: Rt(D),
      close: Rt(A),
      windowTitle: Rt(j),
    }),
    onLoginRequired: () => c.startMiyangLogin(qt()),
  });
  c.setKeystoreAccessors(
    async (_0xdc1b79, _0x438387) => {
      (await $r("keystoreSet")).keystoreSet(_0xdc1b79, _0x438387);
    },
    async (_0x4e305e) =>
      _0x4e305e === "deepseek"
        ? null
        : (await $r("keystoreGetDecrypted")).keystoreGetDecrypted(_0x4e305e),
  );
  Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x60fed3) => _0x60fed3.travelJournal)
    .then(
      ({
        setJournalJwtProvider: _0x2b72cc,
        setJournalReadyNotifier: _0x57507e,
      }) => {
        _0x2b72cc(() => c.getMiyangAccessToken());
        _0x57507e((_0x43c6eb, _0x5b8546, _0x385ece) => {
          try {
            const _0x5db7de = {
              tripId: _0x43c6eb,
              date: _0x5b8546,
              title: _0x385ece,
            };
            mr.webContents.send("travel:journalReady", _0x5db7de);
            console.log(
              "[Main] 已通知前端游记就绪: " +
                _0x385ece +
                " (" +
                _0x5b8546 +
                ")",
            );
          } catch (_0x5435de) {
            console.warn("[Main] 发送游记就绪通知失败:", _0x5435de);
          }
        });
      },
    )
    .catch(() => {});
  Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x877644) => _0x877644.XueaiCourseService)
    .then(({ setXueaiCourseTokenProvider: _0x11468c }) => {
      _0x11468c(() => c.getMiyangAccessToken());
    })
    .catch(() => {});
  Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x117e5a) => _0x117e5a.miyangToken)
    .then(({ setContentSubmitTokenProvider: _0x1f3335 }) => {
      _0x1f3335(() => c.getMiyangAccessToken());
    })
    .catch(() => {});
  c.setMainWindow(mr);
  const _0x37ae9d = async () => {
    if (Ar === "running") {
      try {
        const { migrateLocalJournalsToCos: _0x123135 } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x104fbf) => _0x104fbf.travelJournal);
        const _0x28275a = await _0x123135(() => c.getMiyangAccessToken());
        if (_0x28275a.total > 0) {
          console.log(
            "[Init] 游记迁移: " +
              _0x28275a.success +
              "/" +
              _0x28275a.total +
              " 成功, " +
              _0x28275a.failed +
              " 失败",
          );
        }
      } catch (_0x462093) {
        console.warn("[Init] 游记迁移异常:", _0x462093?.message ?? _0x462093);
      }
    }
  };
  c.setOnAuthEvent((_0x13bbcd) => {
    if (_0x13bbcd === "login") {
      c.stopBadgeSync();
      c.startCloudSync(() => c.getMiyangAccessToken(), c.getMiyangUserId());
      c.triggerBadgeSync("login");
      c.provisionMiyangAutoKey();
      setTimeout(_0x37ae9d, 10000);
      c.clearTrustedWebSession()
        .then(() => c.resumePendingTrustedWebAction())
        .catch((_0x4e00bc) =>
          console.error("[TrustedWeb] 登录后恢复网页动作失败:", _0x4e00bc),
        );
    } else if (_0x13bbcd === "logout") {
      c.stopCloudSync();
      c.stopBadgeSync("logout");
      pr?.keystoreSet("miyang", "");
      c.clearPendingTrustedWebAction();
      c.clearTrustedWebSession();
    } else if (_0x13bbcd === "login-cancelled") {
      c.clearPendingTrustedWebAction();
    }
  });
  if (c.getMiyangAccessToken()) {
    c.startCloudSync(() => c.getMiyangAccessToken(), c.getMiyangUserId());
    c.provisionMiyangAutoKey();
    setTimeout(async () => {
      if (Ar === "running") {
        try {
          await To();
        } catch (_0x1f966a) {
          console.warn("[Init] backfill 异常:", _0x1f966a);
        }
        await _0x37ae9d();
      }
    }, 15000);
  }
  if (process.env.ELECTRON_RENDERER_URL) {
    const _0x3902b2 = new URL(process.env.ELECTRON_RENDERER_URL);
    if (bt) {
      _0x3902b2.searchParams.set("qa", "medals");
      _0x3902b2.searchParams.set(
        "modal",
        process.env.ALICE_BADGE_QA_MODAL || "none",
      );
      if (process.env.ALICE_BADGE_QA_PRESENTATION === "1") {
        _0x3902b2.searchParams.set("presentation", "1");
      }
      const _0x1f6cea = process.env.ALICE_BADGE_QA_CAPTURE;
      if (_0x1f6cea) {
        mr.webContents.once("did-finish-load", () => {
          setTimeout(async () => {
            try {
              const _0x1ce38b = await mr?.webContents.capturePage();
              if (_0x1ce38b) {
                r.writeFileSync(_0x1f6cea, _0x1ce38b.toPNG());
              }
              console.log("[BadgeQA] client screenshot: " + _0x1f6cea);
            } catch (_0x4c545b) {
              console.error("[BadgeQA] capture failed:", _0x4c545b);
            }
          }, 3200);
        });
      }
    } else {
      mr.webContents.once("did-finish-load", () => {
        mr?.webContents.openDevTools({
          mode: "detach",
        });
      });
    }
    mr.loadURL(_0x3902b2.toString());
  } else {
    mr.loadFile(t.join(__dirname, "../renderer/index.html"));
  }
  mr.on("close", (_0xed27) => {
    if (bt) {
      Mr = !0;
      setImmediate(() => e.app.quit());
      return;
    }
    if (
      !Mr &&
      !(_0xed27.preventDefault(),
      c.hideWindowWithoutBlackSpace(mr),
      Dr || !e.Notification.isSupported())
    ) {
      Dr = true;
      new e.Notification({
        title: Rt(_),
        body: process.platform === "darwin" ? Rt(T) : Rt(I),
        silent: true,
      }).show();
    }
  });
  mr.on("closed", () => {
    mr = null;
    Mt = null;
  });
  mr.webContents.on("render-process-gone", (_0x330784, _0x206de0) => {
    console.error(
      "[Main] render-process-gone: reason=" +
        _0x206de0.reason +
        " exitCode=" +
        _0x206de0.exitCode,
    );
    if (
      _0x206de0.reason === "crashed" ||
      _0x206de0.reason === "oom" ||
      _0x206de0.reason === "killed"
    ) {
      e.dialog
        .showMessageBox({
          type: "error",
          title: "Alice 遇到了问题",
          message:
            "渲染进程异常退出 (" +
            _0x206de0.reason +
            ")，即将重新加载。\n如果频繁出现，请联系开发者。",
          buttons: ["重新加载", "退出"],
        })
        .then(({ response: _0x5a4bcd }) => {
          if (_0x5a4bcd === 0 && mr && !mr.isDestroyed()) {
            mr.webContents.reload();
          } else {
            e.app.quit();
          }
        });
    }
  });
  mr.webContents.on("unresponsive", () => {
    console.error(
      "[Main] webContents unresponsive — renderer may be stuck in long synchronous work",
    );
  });
  mr.webContents.on("responsive", () => {
    console.log("[Main] webContents responsive again");
  });
  const _0x52d267 = new Set();
  if (process.env.ELECTRON_RENDERER_URL) {
    try {
      _0x52d267.add(new URL(process.env.ELECTRON_RENDERER_URL).origin);
    } catch {}
  }
  const _0x1316fc = new Set(["http:", "https:", "mailto:"]);
  const _0x433386 = (_0x1cd7e6) => {
    try {
      const _0x3ee39a = new URL(_0x1cd7e6);
      if (
        _0x3ee39a.protocol === "file:" ||
        _0x3ee39a.protocol === "alice-page:" ||
        _0x3ee39a.protocol === "alice-img:" ||
        _0x3ee39a.protocol === "alice-file:"
      ) {
        return !0;
      }
      if (_0x52d267.has(_0x3ee39a.origin)) {
        return !0;
      }
    } catch {}
    return !1;
  };
  const _0x2a0374 = (_0x233ece) => {
    try {
      const _0x1f59ef = new URL(_0x233ece);
      return _0x1316fc.has(_0x1f59ef.protocol);
    } catch {
      return !1;
    }
  };
  const _0x2ad70c = (_0x202231) => {
    let _0x7473d0 = _0x202231;
    try {
      _0x7473d0 = new URL(_0x202231).hostname;
    } catch {}
    const _0x4c3d04 = {
      width: 1000,
      height: 720,
      parent: mr,
      title: _0x7473d0,
      autoHideMenuBar: !0,
      fullscreenable: !1,
      webPreferences: {},
    };
    _0x4c3d04.webPreferences.contextIsolation = !0;
    _0x4c3d04.webPreferences.nodeIntegration = !1;
    _0x4c3d04.webPreferences.sandbox = !0;
    _0x4c3d04.webPreferences.session = mr.webContents.session;
    const _0x50abd7 = new e.BrowserWindow(_0x4c3d04);
    _0x50abd7.loadURL(_0x202231);
    _0x50abd7.webContents.on("page-title-updated", (_0x55763e, _0x2aaffe) => {
      _0x50abd7.setTitle(_0x2aaffe);
    });
    _0x50abd7.webContents.setWindowOpenHandler(({ url: _0x3504d0 }) => {
      if (c.shouldApplyMiyangWebPolicy(_0x3504d0)) {
        c.openTrustedWebAction({
          id: "compat-window-open-" + Date.now(),
          url: _0x3504d0,
          source: "activity",
        });
      } else if (_0x2a0374(_0x3504d0)) {
        _0x50abd7.loadURL(_0x3504d0);
      } else {
        console.warn(
          "[Security] Blocked compatibility popup navigation with unsafe protocol",
        );
      }
      return {
        action: "deny",
      };
    });
    _0x50abd7.webContents.on("will-navigate", (_0x53aec6, _0x56c723) => {
      if (c.shouldApplyMiyangWebPolicy(_0x56c723)) {
        _0x53aec6.preventDefault();
        c.openTrustedWebAction({
          id: "compat-navigation-" + Date.now(),
          url: _0x56c723,
          source: "activity",
        });
      }
    });
    console.log("[Navigation] 已打开兼容内置浏览器窗口");
  };
  mr.webContents.on("will-navigate", (_0x2aa699, _0x1f6a02) => {
    if (!_0x433386(_0x1f6a02)) {
      _0x2aa699.preventDefault();
      if (c.shouldApplyMiyangWebPolicy(_0x1f6a02)) {
        c.openTrustedWebAction({
          id: "main-navigation-" + Date.now(),
          url: _0x1f6a02,
          source: "activity",
        });
      } else if (_0x2a0374(_0x1f6a02)) {
        _0x2ad70c(_0x1f6a02);
      } else {
        console.warn(
          "[Security] Blocked main-window navigation with unsafe protocol",
        );
      }
    }
  });
  mr.webContents.setWindowOpenHandler(({ url: _0x238c49 }) => {
    if (!_0x433386(_0x238c49)) {
      if (c.shouldApplyMiyangWebPolicy(_0x238c49)) {
        c.openTrustedWebAction({
          id: "main-window-open-" + Date.now(),
          url: _0x238c49,
          source: "activity",
        });
      } else if (_0x2a0374(_0x238c49)) {
        _0x2ad70c(_0x238c49);
      } else {
        console.warn(
          "[Security] Blocked main-window open with unsafe protocol",
        );
      }
    }
    return {
      action: "deny",
    };
  });
  const _0x58b475 = new Set([
    "media",
    "clipboard-read",
    "clipboard-write",
    "clipboard-sanitized-write",
  ]);
  mr.webContents.session.setPermissionRequestHandler(
    (_0x3327c1, _0x48143a, _0x5fad6e) => {
      if (_0x58b475.has(_0x48143a)) {
        console.log("[Permission] 授权 " + _0x48143a + " 权限请求");
        _0x5fad6e(true);
      } else {
        _0x5fad6e(false);
      }
    },
  );
  const _0x104bfa = (_0x56a832, _0x2cad98) => {
    if (!mr || mr.isDestroyed()) {
      return;
    }
    const _0x60d8a = mr.webContents.session;
    if (_0x56a832 && _0x2cad98 === "all") {
      _0x60d8a
        .setProxy({
          proxyRules: _0x56a832,
        })
        .then(() => {
          console.log(
            "[Proxy] Electron session proxy set: " + _0x56a832 + " (mode=all)",
          );
        })
        .catch((_0x436722) => {
          console.error(
            "[Proxy] Failed to set Electron session proxy:",
            _0x436722.message,
          );
        });
    } else {
      _0x60d8a
        .setProxy({
          proxyRules: "",
        })
        .then(() => {
          console.log(
            "[Proxy] Electron session proxy cleared (mode=" +
              _0x2cad98 +
              ", proxyUrl=" +
              (_0x56a832 ?? "none") +
              ")",
          );
        })
        .catch((_0x4c894d) => {
          console.error(
            "[Proxy] Failed to clear Electron session proxy:",
            _0x4c894d.message,
          );
        });
    }
  };
  i.onProxyChange(_0x104bfa);
  i.onProxyChange(async (_0x1d5f69, _0x380064) => {
    const {
      getClipProxyStatus: _0x40b190,
      isClipProxyReady: _0xaa2d06,
      stopClipProxy: _0x5d6015,
      startClipProxy: _0x2a3559,
      CLIPROXY_PORT: _0x2be1e0,
    } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x4a400a) => _0x4a400a.manager$2);
    const { writeClipProxyConfig: _0x573abf } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x429813) => _0x429813.config);
    if (_0x40b190().stage === "running" && _0xaa2d06()) {
      console.log(
        "[ClipProxy] 代理变更 → 重启 CLIProxy (proxy=" +
          (_0x1d5f69 ?? "none") +
          ")",
      );
      _0x5d6015();
      _0x573abf({
        port: _0x2be1e0,
        accounts: {},
        proxyUrl: _0x1d5f69 ?? "",
      });
      await _0x2a3559((_0x10b5c2) => {
        mr?.webContents.send("cliproxy:status", _0x10b5c2);
      });
    }
  });
  mr.__applyElectronSessionProxy = _0x104bfa;
  mr.webContents.once("did-finish-load", () => {
    i.startupProfiler.mark("first_frame");
    if (Er) {
      mr?.webContents.send("startup-presentation:updated", Er);
    }
    i.setLogForwarder((_0x30962e, _0xc17972) => {
      const _0x442a33 = {
        level: _0x30962e,
        msg: _0xc17972,
      };
      if (mr && !mr.isDestroyed()) {
        mr.webContents.send("main-process-log", _0x442a33);
      }
    });
    const _0x25cd17 = i.getClipProxyStatus();
    if (_0x25cd17.stage === "running") {
      mr?.webContents.send("cliproxy:status", _0x25cd17);
    } else {
      (async function () {
        if (i.isClipProxyReady()) {
          console.log("[ClipProxy] 检测到已下载，自动启动...");
          i.writeClipProxyConfig({
            port: i.CLIPROXY_PORT,
            proxyUrl: await Ro(),
          });
          await i.startClipProxy((_0x4518ed) => {
            mr?.webContents.send("cliproxy:status", _0x4518ed);
          });
        }
      })().catch((_0x256277) =>
        console.error("[ClipProxy] 自动启动失败:", _0x256277.message),
      );
    }
  });
  const _0x232c5b = e.Menu.buildFromTemplate([
    {
      label: Rt(m),
      submenu: [
        {
          role: "about",
          label: Rt(p),
        },
        {
          type: "separator",
        },
        {
          label: Rt(y),
          accelerator: "CmdOrCtrl+,",
          click: () => mr?.webContents.send("navigate", "/settings"),
        },
        {
          type: "separator",
        },
        {
          role: "hide",
        },
        {
          label: Rt(w),
          accelerator: "CmdOrCtrl+Q",
          click: () =>
            mr && !mr.isDestroyed() && mr.isVisible()
              ? is
                ? (ls(),
                  (Mr = !0),
                  mr?.webContents.send("app:quit-confirmed"),
                  void e.app.quit())
                : ((is = !0),
                  mr?.webContents.send("app:quit-confirm"),
                  console.log(
                    "[App] Cmd+Q intercepted — waiting for user confirmation (5s)",
                  ),
                  void (cs = setTimeout(() => {
                    if (is) {
                      ls();
                      mr?.webContents.send("app:quit-cancel");
                      console.log(
                        "[App] Quit confirmation timed out — cancelled",
                      );
                    }
                  }, 5000)))
              : ((Mr = !0), void e.app.quit()),
        },
      ],
    },
    {
      label: Rt(f),
      submenu: [
        {
          role: "undo",
        },
        {
          role: "redo",
        },
        {
          type: "separator",
        },
        {
          role: "cut",
        },
        {
          role: "copy",
        },
        {
          role: "paste",
        },
        {
          role: "selectAll",
        },
      ],
    },
    {
      label: Rt(k),
      submenu: [
        {
          label: Rt(v),
          accelerator: "CmdOrCtrl+N",
          click: () => mr?.webContents.send("new-session"),
        },
      ],
    },
    {
      label: Rt(S),
      submenu: [
        {
          label: Rt(b),
          accelerator: "CmdOrCtrl+W",
          click: () => {
            const _0x3eac64 = e.BrowserWindow.getFocusedWindow();
            if (!_0x3eac64 || _0x3eac64 === mr || _0x3eac64.isDestroyed()) {
              mr?.webContents.send("ide:closeActiveTab");
            } else {
              _0x3eac64.close();
            }
          },
        },
        {
          type: "separator",
        },
        {
          role: "minimize",
        },
        {
          role: "zoom",
        },
        {
          type: "separator",
        },
        {
          role: "front",
        },
      ],
    },
    {
      label: Rt(P),
      submenu: [
        {
          label: Rt($),
          click: () => {
            require("electron").shell.openExternal(
              "https://github.com/itshen/Alice",
            );
          },
        },
      ],
    },
  ]);
  if (process.platform === "win32") {
    e.Menu.setApplicationMenu(null);
  } else {
    e.Menu.setApplicationMenu(_0x232c5b);
  }
  if (jr && !jr.isDestroyed()) {
    jr.destroy();
    jr = null;
  }
  const _0x573c83 = (function () {
    if (process.platform === "darwin") {
      const _0x3b0876 = [
        t.join(__dirname, "../../resources/icons/trayTemplate.png"),
        t.join(__dirname, "../../../resources/icons/trayTemplate.png"),
        t.join(process.resourcesPath ?? "", "icons/trayTemplate.png"),
      ];
      for (const _0x14a219 of _0x3b0876) {
        if (r.existsSync(_0x14a219)) {
          return _0x14a219;
        }
      }
    }
    const _0x1f9e5b = ss();
    if (_0x1f9e5b) {
      return _0x1f9e5b;
    }
    const _0x1f3926 = t.join(
      e.app.getAppPath(),
      "..",
      process.platform === "win32" ? "icon.ico" : "icon.png",
    );
    if (r.existsSync(_0x1f3926)) {
      return _0x1f3926;
    }
    console.warn("[Tray] No tray icon found, tray will not be created");
  })();
  console.log(
    "[Tray] Icon path:",
    _0x573c83,
    "| exists:",
    !!_0x573c83 && r.existsSync(_0x573c83),
  );
  if (_0x573c83) {
    try {
      let _0x6d1560;
      if (process.platform === "darwin") {
        _0x6d1560 = e.nativeImage.createFromPath(_0x573c83);
      } else {
        _0x6d1560 = e.nativeImage.createFromPath(_0x573c83);
        if (!_0x6d1560.isEmpty()) {
          _0x6d1560 = _0x6d1560.resize({
            width: 16,
            height: 16,
          });
        }
      }
      if (_0x6d1560.isEmpty()) {
        console.error(
          "[Tray] Failed to load tray icon image (empty), skipping tray creation",
        );
      } else {
        jr = new e.Tray(_0x6d1560);
        jr.setToolTip("Alice" + Nr() + " - Curiouser and curiouser.");
        if (Lr > 1 && process.platform === "darwin") {
          jr.setTitle(" #" + Lr, {
            fontType: "monospacedDigit",
          });
        }
        const _0x4707be = e.Menu.buildFromTemplate([
          {
            label: Rt(d),
            click: () => {
              mr?.show();
              mr?.focus();
            },
          },
          {
            label: Rt(h),
            click: () => {
              mr?.show();
              mr?.webContents.send("new-session");
            },
          },
          {
            type: "separator",
          },
          {
            label: Rt(g),
            click: () => {
              Mr = !0;
              e.app.quit();
            },
          },
        ]);
        jr.setContextMenu(_0x4707be);
        jr.on("click", () => {
          mr?.show();
          mr?.focus();
        });
        console.log("[Tray] System tray created successfully");
      }
    } catch (_0x246612) {
      console.error("[Tray] Failed to create system tray:", _0x246612);
    }
  }
}
if (process.defaultApp) {
  e.app.setAsDefaultProtocolClient("alice", process.execPath, [
    t.resolve(process.argv[1]),
  ]);
} else {
  e.app.setAsDefaultProtocolClient("alice");
}
if (St || e.app.isReady()) {
  console.error(
    "[Main] ⚠️ 跳过 registerSchemesAsPrivileged：duplicateEvaluation=" +
      St +
      ", appReady=" +
      e.app.isReady() +
      "。alice-img / alice-file / alice-page 协议在本次求值中未注册。",
  );
} else {
  e.protocol.registerSchemesAsPrivileged([
    {
      scheme: "alice-img",
      privileges: {
        standard: true,
        secure: true,
        supportFetchAPI: true,
        bypassCSP: true,
      },
    },
    {
      scheme: "alice-file",
      privileges: {
        standard: true,
        secure: true,
        supportFetchAPI: true,
        bypassCSP: true,
      },
    },
    {
      scheme: "alice-page",
      privileges: {
        standard: true,
        secure: true,
        supportFetchAPI: true,
        bypassCSP: false,
        stream: true,
      },
    },
  ]);
}
e.app.whenReady().then(async () => {
  const _0x28b876 = {
    yIfKT: function (_0x1fcc17, _0x28176c) {
      return _0x1fcc17(_0x28176c);
    },
    jdMGo: "resume",
    doawL: "[werewolf:setModelPrefs] 失败:",
    cUndU: "[reading:manualGenerateNote] 扣费失败:",
    yrGPU: function (_0x218485, _0x25efff) {
      return _0x218485(_0x25efff);
    },
    ryeIr: "app.asar",
    vkqoU: "app.asar.unpacked",
    bswjd: "alice-file://local/",
    dWafR: function (_0x2856a3, _0x1d76d1) {
      return _0x2856a3 + _0x1d76d1;
    },
    ujBTb: "updater:status",
    kjXJV: "intermediate",
    ybYiu: "RAQDd",
    OcorQ: "not-available",
    PcwvA: "downloading",
    KfKGw: "error",
    XXgHL: "[Updater] 自动更新已关闭，跳过启动检查",
    mvTaM: function (_0x528b0d) {
      return _0x528b0d();
    },
    Nktmc: "LFLhY",
    AVuYO: function (_0x117862, _0x3e6174, _0x4799e3) {
      return _0x117862(_0x3e6174, _0x4799e3);
    },
    lWssc: "XSwQb",
    kuOvC: "[Alice] Dock icon set from dynamic avatar (rounded):",
    TWGnL: "[Alice] Failed to load dynamic avatar for dock:",
    guDjP: function (_0x365644, _0x46a47f) {
      return _0x365644 === _0x46a47f;
    },
    HbWxo: "sUXoC",
    ptBDF: "[Alice] Failed to set dock icon:",
    VEhZv: "[Alice] No icon.icns found",
    jHYDM: function (_0x2c5b56, _0x32b36c) {
      return _0x2c5b56(_0x32b36c);
    },
    gZsMj: function (_0x8949ba, _0x427c72) {
      return _0x8949ba(_0x427c72);
    },
    Qhbss: "MemorySyncService not initialized",
    IieNB: function (_0x249c05, _0x4fa722) {
      return _0x249c05 === _0x4fa722;
    },
    vVnyU: "running",
    QKEVl: function (_0x294cee) {
      return _0x294cee();
    },
    vEBMp: "[PocketDB] LLM 补全衣橱字段失败:",
    zdOku: "[weread:searchBooks] error:",
    AwKUo: function (_0x4ec991, _0x1c3e8b) {
      return _0x4ec991(_0x1c3e8b);
    },
    hpAcC: function (_0x91497a, _0x367039) {
      return _0x91497a === _0x367039;
    },
    zYRVi: "KwIrm",
    oKBVO: function (_0x59683a, _0xb7de25) {
      return _0x59683a !== _0xb7de25;
    },
    SaJvP: "solid",
    QnaVl: "dark",
    gUXML: "lavender",
    QezjR: "rosegold",
    yKbCR: function (_0x33d6f7, _0x2cd3dc) {
      return _0x33d6f7 == _0x2cd3dc;
    },
    PLkVW: "session:created",
    esrrT: "agent:stream",
    TpKNm: function (_0x134e53, _0x68cc0d) {
      return _0x134e53 === _0x68cc0d;
    },
    bdLHH: "view",
    IpHZg: function (_0x30b038, _0x532183, _0x2164c0) {
      return _0x30b038(_0x532183, _0x2164c0);
    },
    HYCqK: "closed",
    vRkIP: "askUser:request",
    MtSgW: "[AvatarCrop] Pushed avatar:updated to renderer",
    aVeBV: ".zip",
    LoPxY: "user",
    stijB: "critical",
    VWYQE: "high",
    UvHwC: function (_0xec38e3, _0x2755a3, _0x5ab4af) {
      return _0xec38e3(_0x2755a3, _0x5ab4af);
    },
    Doygn: function (_0x456c90, _0x2916ee, _0x194e05, _0x3a3e67, _0x6181d0) {
      return _0x456c90(_0x2916ee, _0x194e05, _0x3a3e67, _0x6181d0);
    },
    ELmgU: "darwin",
    IDOba: "[Alice] preventSleep 启动处理失败:",
    RDxcC: function (_0x72da43, _0x48955f) {
      return _0x72da43 !== _0x48955f;
    },
    RozMg: "mSUPJ",
    tAXti: "utf8",
    myqRD: function (_0x27648b, _0x6585c9) {
      return _0x27648b > _0x6585c9;
    },
    pSird: "ZfMVl",
    YHfYF: "uABmP",
    DvDCY: "dVlap",
    yEwSH: "oGEmB",
    ZeCim: function (_0x37e7b5) {
      return _0x37e7b5();
    },
    GzrzD: "init_start",
    YfYYP: "[main] setGlobalLLMLogger 失败:",
    GELUv: function (_0x1b5709) {
      return _0x1b5709();
    },
    WqPve: "iAMlj",
    McpGl: "[ChannelBridge] initial restore skipped (cipher not ready):",
    DyhxF: function (_0x5be6b3) {
      return _0x5be6b3?.();
    },
    ITUDu: "vichF",
    xgPeb: "did-finish-load",
    JIEeM: function (_0xd9c708, _0x153883) {
      return _0xd9c708 === _0x153883;
    },
    izakq: "pNogD",
    NsGxl: "Ipxyn",
    jLnWL: "[Main] AgentRuntime 初始化失败，依赖它的功能将不可用:",
    MJxdO: "number",
    lJJEC: function (_0x6e5f75, _0x3193ac) {
      return _0x6e5f75 !== _0x3193ac;
    },
    ZaSTR: "system",
    UfQpo: "both",
    RARnB: "ide:closeActiveTab",
    FKlLQ: function (_0x49d61c) {
      return _0x49d61c();
    },
    lAbOY: "child_process",
    ihmEL: "powershell",
    VqDPP: "-NoProfile",
    LGtjQ: function (_0xb6aa4c, _0x500407) {
      return _0xb6aa4c(_0x500407);
    },
    TJcHF: "keaPP",
    eRLHe: function (_0x574a14) {
      return _0x574a14();
    },
    URLDf: function (_0x16710c, _0x47ce56) {
      return _0x16710c > _0x47ce56;
    },
    lAybJ: function (_0x58f055, _0x35efa0) {
      return _0x58f055(_0x35efa0);
    },
    WzVsf: function (_0x395039, _0x110fd9, _0x318a16, _0x7c3106) {
      return _0x395039(_0x110fd9, _0x318a16, _0x7c3106);
    },
    jfHgk: "zqTCP",
    CPjCv: "[AutoBackup] skipped: conversation active",
    FYqux: "[AutoBackup] starting scheduled backup...",
    bpmBt: "[AutoBackup] startup tmp cleanup failed:",
    XmDXs: function (_0x4576e1, _0x1f2b5a, _0x32f550) {
      return _0x4576e1(_0x1f2b5a, _0x32f550);
    },
    ZfbHE: "[DailyUptimeTracker] 初始化失败，运行时长暂不累计:",
    Veaty: "usage",
    soseY: "KbUFS",
    Fymzu: function (_0x3e3f7a, _0x50bb53) {
      return _0x3e3f7a(_0x50bb53);
    },
    zAzdb: function (_0x2b491b, _0x254754) {
      return _0x2b491b > _0x254754;
    },
    xvlFG: function (_0x5e92bf, _0x5e2288) {
      return _0x5e92bf * _0x5e2288;
    },
    XbPcm: function (_0x10e812, _0x31ea38) {
      return _0x10e812 - _0x31ea38;
    },
    Zuvps: "app_open",
    HCIQp: "ZNDJh",
    vduwG: "YhFVs",
    WvvWy: "update.zip",
    DHrvr: ".exe",
    muQVt: "sQLOG",
    rVgKT: "NKXWv",
    woPie: "alice-img",
    mwytS: "[Alice] Office HTML 渲染器注册失败（pptx_html_create 将不可用）:",
    kWGYX: "app_ready",
    noWrV: "checking-for-update",
    MMPGw: "update-not-available",
    hufeE: "download-progress",
    rgQBH: "update-downloaded",
    rXaez: "RstBf",
    wCyux: "IDZhs",
    NRjGU: function (_0x234f06, _0x1f068d) {
      return _0x234f06 !== _0x1f068d;
    },
    jXCLU: "swvhu",
    BnAqt: function (_0x2f6e3a, _0x11a037) {
      return _0x2f6e3a + _0x11a037;
    },
    FQacG: "[Startup] Early auto-unlock: ",
    lSINA: "succeeded",
    cSfLA: function (_0x837a62, _0x20bd07, _0x25cc00) {
      return _0x837a62(_0x20bd07, _0x25cc00);
    },
    SJCKB: "emergency_old_key.cache",
    iZrkU: function (_0x29e65d) {
      return _0x29e65d();
    },
    MJMfd: "master_key.cache",
    GbBbm: "utf-8",
    xVYiE: function (_0x3e56ce, _0x131825, _0x557eee) {
      return _0x3e56ce(_0x131825, _0x557eee);
    },
    uikxu: function (_0x46aa58) {
      return _0x46aa58();
    },
    cwFzN: "key_meta.json",
    XEsBa: function (_0x520595, _0x22a815) {
      return _0x520595 === _0x22a815;
    },
    gJigq: "[Startup] key_meta consistency check failed:",
    WSicm: function (_0x474606, _0x390c70) {
      return _0x474606 === _0x390c70;
    },
    jYKzX: function (_0x4c19b1, _0x55d67d) {
      return _0x4c19b1(_0x55d67d);
    },
    uiRZt: function (_0x3d0c68) {
      return _0x3d0c68();
    },
    ezAhZ: function (_0xa3db3f, _0x3e8d8e) {
      return _0xa3db3f > _0x3e8d8e;
    },
    AnHZA: function (_0x5f47e2, _0x1c226c) {
      return _0x5f47e2 > _0x1c226c;
    },
    NsyEs: function (_0xac6436, _0x249b54) {
      return _0xac6436 > _0x249b54;
    },
    okhkw: "CrEcX",
    FQDIu: function (_0x3671e1) {
      return _0x3671e1();
    },
    MTGGb: "[Calendar] warmup triggered (calendarEnabled=true)",
    JskLt: "[Calendar] warmup skipped (calendarEnabled=false)",
    ZliNb: "[Reminder] scheduler wired and started",
    BlEKp: "[Reminder] failed to start scheduler:",
    GqpBg: function (_0x24a696, _0x255f4c) {
      return _0x24a696 === _0x255f4c;
    },
    mEUFD: "jJgqN",
    URjDm: function (_0x39f3f3, _0x2d73c6) {
      return _0x39f3f3 === _0x2d73c6;
    },
  };
  if (_0x28b876.guDjP("1", process.env.ALICE_MCP_MODE)) {
    return;
  }
  if (St) {
    return;
  }
  _0x28b876.ZeCim(Rr);
  if (!Ct) {
    Ct = true;
    e.powerMonitor.on(_0x28b876.jdMGo, xt);
  }
  try {
    const { setAppStartTime: _0x46a1dc } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x3b9287) => _0x3b9287.usageReporter);
    _0x46a1dc(Date.now());
    const { getDailyUptimeTracker: _0x79aecc } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x41a184) => _0x41a184.DailyUptimeTracker);
    const _0x5f3bf0 = _0x28b876.GELUv(_0x79aecc);
    if (_0x5f3bf0) {
      (function (_0x3bf3cb) {
        if ($t) {
          return;
        }
        Pt = _0x3bf3cb;
        const _0x23e290 = _0x3bf3cb.getSnapshot();
        const _0x2dcf54 = {
          dateKey: _0x23e290.localCurrentDate,
        };
        jt = new i.WellbeingReminderController(_0x2dcf54);
        Dt = new i.SycophancyReminderController();
        $t = setInterval(() => {
          try {
            _0x28b876.yIfKT(_t, _0x3bf3cb.tick());
          } catch (_0x14045f) {
            console.warn("[DailyUptimeTracker] 定时结算失败:", _0x14045f);
          }
        }, 60000);
        $t.unref?.();
        e.powerMonitor.on("suspend", Tt);
        e.powerMonitor.on(_0x28b876.jdMGo, It);
      })(_0x5f3bf0);
    }
  } catch (_0x112d78) {
    console.warn(_0x28b876.ZfbHE, _0x112d78);
  }
  try {
    i.initEventTracker();
    const _0x16e948 = t.join(i.getAliceDir(), _0x28b876.Veaty, "last-open");
    let _0x49b2c3 = -1;
    try {
      if (_0x28b876.soseY === "KbUFS") {
        if (r.existsSync(_0x16e948)) {
          const _0x150e07 = _0x28b876.Fymzu(
            Number,
            r.readFileSync(_0x16e948, _0x28b876.tAXti).trim(),
          );
          if (_0x28b876.zAzdb(_0x150e07, 0)) {
            _0x49b2c3 =
              Math.round(
                _0x28b876.xvlFG(
                  _0x28b876.XbPcm(Date.now(), _0x150e07) / 3600000,
                  10,
                ),
              ) / 10;
          }
        }
        const _0x9f8753 = {
          recursive: !0,
        };
        r.mkdirSync(t.join(i.getAliceDir(), "usage"), _0x9f8753);
        r.writeFileSync(_0x16e948, String(Date.now()), _0x28b876.tAXti);
      } else {
        _0x290dc1.error(_0x28b876.doawL, _0x430c8e?.message ?? _0x19ad53);
        return {
          priorities: [],
          updatedAt: 0,
        };
      }
    } catch {}
    i.trackEvent(
      _0x28b876.Zuvps,
      _0x49b2c3 >= 0
        ? {
            gap_hours: _0x49b2c3,
          }
        : {},
    );
  } catch (_0x10f548) {
    console.warn("[EventTracker] 初始化失败，行为事件暂不采集:", _0x10f548);
  }
  try {
    const _0x24524a = t.join(e.app.getPath("cache"), "alice-updater");
    if (r.existsSync(_0x24524a)) {
      if (_0x28b876.HCIQp === _0x28b876.vduwG) {
        _0x2708c2.warn(_0x28b876.cUndU, _0x2fa453);
      } else {
        const _0x4c7d2d = t.join(_0x24524a, _0x28b876.WvvWy);
        if (r.existsSync(_0x4c7d2d)) {
          r.unlinkSync(_0x4c7d2d);
          console.log("[Updater] 已清理残留安装包 update.zip");
        }
        const _0x4231a5 = t.join(_0x24524a, "pending");
        if (r.existsSync(_0x4231a5)) {
          const _0x5e6d2c = r.readdirSync(_0x4231a5);
          for (const _0x182265 of _0x5e6d2c) {
            if (
              _0x182265.endsWith(_0x28b876.aVeBV) ||
              _0x182265.endsWith(".dmg") ||
              _0x182265.endsWith(_0x28b876.DHrvr) ||
              _0x182265.endsWith(".nupkg")
            ) {
              try {
                if (_0x28b876.muQVt === "wLrpW") {
                  _0x3d36e2.error(
                    "[werewolf] 清理已结束残留档失败:",
                    _0x1a0d6a,
                  );
                } else {
                  r.unlinkSync(t.join(_0x4231a5, _0x182265));
                  console.log("[Updater] 已清理 pending 安装包: " + _0x182265);
                }
              } catch {}
            }
          }
        }
      }
    }
  } catch (_0x1f1423) {
    if (_0x28b876.guDjP(_0x28b876.rVgKT, "NKXWv")) {
      console.warn("[Updater] 清理安装包缓存时出错（不影响启动）:", _0x1f1423);
    } else {
      const _0x328fb2 = _0x5a82ba?.getProcessManager();
      return !!_0x328fb2 && _0x328fb2.kill(_0x5a04ab);
    }
  }
  e.protocol.handle(_0x28b876.woPie, (_0x226f27) => {
    const _0x4234ae = _0x28b876.yrGPU(
      decodeURIComponent,
      _0x226f27.url.replace("alice-img://local/", ""),
    );
    const _0x3712db = t
      .join(__dirname, "../renderer")
      .replace(_0x28b876.ryeIr, _0x28b876.vkqoU);
    const _0x45459e = t.join(_0x3712db, _0x4234ae);
    if (r.existsSync(_0x45459e)) {
      return e.net.fetch(o.pathToFileURL(_0x45459e).href);
    } else {
      console.warn("[alice-img] 文件不存在: " + _0x45459e);
      return new Response(null, {
        status: 404,
      });
    }
  });
  e.protocol.handle("alice-file", (_0x49c4c2) => {
    const _0x1d5b90 = _0x49c4c2.url.replace(_0x28b876.bswjd, "").split("?")[0];
    const _0x4e6a4c = decodeURIComponent(_0x1d5b90);
    const _0x461815 = /^[A-Za-z]:[\\/]/.test(_0x4e6a4c)
      ? t.normalize(_0x4e6a4c)
      : t.normalize(
          _0x4e6a4c.startsWith("/")
            ? _0x4e6a4c
            : _0x28b876.dWafR("/", _0x4e6a4c),
        );
    if (r.existsSync(_0x461815)) {
      return e.net.fetch(o.pathToFileURL(_0x461815).href);
    } else {
      console.warn("[alice-file] 文件不存在: " + _0x461815);
      return new Response(null, {
        status: 404,
      });
    }
  });
  i.initFileLogger();
  try {
    const { registerOfficeHtmlRenderer: _0x1c00b1 } = await Promise.resolve()
      .then(() => require("./chunks/OYf0NcKY.js"))
      .then((_0x5b2832) => _0x5b2832.officeHtmlRenderer);
    _0x1c00b1();
  } catch (_0x1a52eb) {
    console.warn(_0x28b876.mwytS, _0x1a52eb);
  }
  i.startupProfiler.mark(_0x28b876.kWGYX);
  if (!process.env.ELECTRON_RENDERER_URL) {
    kt.setFeedURL({
      provider: "generic",
      url: "https://vendor-disabled.invalid/releases/",
    });
    kt.autoDownload = false;
    kt.autoInstallOnAppQuit = false;
    kt.on(_0x28b876.noWrV, () => {
      mr?.webContents.send(_0x28b876.ujBTb, {
        type: "checking",
      });
    });
    kt.on("update-available", (_0x15129a) => {
      if (_0x28b876.ybYiu !== _0x28b876.ybYiu) {
        _0xa38b0d.error(
          "[werewolf:getProfileMeta] 失败:",
          _0x2b931f?.message ?? _0x26e8a6,
        );
        return {
          matchesAnalyzed: 0,
          skillLevel: _0x28b876.kjXJV,
          updatedAt: null,
          hasProfile: false,
        };
      } else {
        const _0x29f12f = {
          type: "available",
          version: _0x15129a.version,
          releaseDate: _0x15129a.releaseDate,
        };
        mr?.webContents.send(_0x28b876.ujBTb, _0x29f12f);
        kt.downloadUpdate().catch((_0xf67fc9) => {
          console.warn("[Updater] download failed:", _0xf67fc9.message);
          mr?.webContents.send("updater:status", {
            type: "error",
            message: _0xf67fc9.message,
          });
        });
      }
    });
    kt.on(_0x28b876.MMPGw, () => {
      mr?.webContents.send(_0x28b876.ujBTb, {
        type: _0x28b876.OcorQ,
      });
    });
    kt.on(_0x28b876.hufeE, (_0x5a7f60) => {
      mr?.webContents.send(_0x28b876.ujBTb, {
        type: _0x28b876.PcwvA,
        percent: Math.round(_0x5a7f60.percent),
        transferred: _0x5a7f60.transferred,
        total: _0x5a7f60.total,
      });
    });
    kt.on(_0x28b876.rgQBH, (_0x9697ce) => {
      const _0x4f0b82 = {
        type: "ready",
        version: _0x9697ce.version,
      };
      mr?.webContents.send(_0x28b876.ujBTb, _0x4f0b82);
    });
    kt.on("error", (_0x443f15) => {
      console.warn("[Updater] error:", _0x443f15.message);
      mr?.webContents.send(_0x28b876.ujBTb, {
        type: _0x28b876.KfKGw,
        message: _0x443f15.message,
      });
    });
    setTimeout(async () => {
      const _0x5e2a67 = pr?.getSettings()?.disableAutoUpdate;
      if (_0x5e2a67) {
        console.log(_0x28b876.XXgHL);
      } else if (!(await _0x28b876.mvTaM(Yr))) {
        kt.checkForUpdates().catch((_0x1b0981) => {
          console.warn("[Updater] check failed:", _0x1b0981.message);
        });
      }
    }, 10000);
  }
  (function () {
    const _0x471445 = [15000, 30000, 60000, 120000, 300000];
    let _0x372730 = 0;
    const _0x20496a = async () => {
      if (_0x28b876.Nktmc !== "JiNRw") {
        if (!(await rs())) {
          _0x372730++;
          if (_0x372730 >= _0x471445.length) {
            console.warn(
              "[AdminCheckIn] 首次签到连续失败，转由 3 小时周期轮询兜底",
            );
          } else {
            console.log(
              "[AdminCheckIn] 首次签到未成功，" +
                _0x471445[_0x372730] / 1000 +
                "s 后重试",
            );
            setTimeout(() => {
              _0x20496a();
            }, _0x471445[_0x372730]);
          }
        }
      } else {
        _0x202ca7.warn(
          "[session:delete] group cleanup failed: session=" +
            _0x55d8c6.slice(0, 8),
          _0x3cd162,
        );
      }
    };
    _0x28b876.AVuYO(
      setTimeout,
      () => {
        _0x20496a();
      },
      _0x471445[0],
    );
    _0x28b876.AVuYO(
      setInterval,
      () => {
        rs();
      },
      10800000,
    );
  })();
  if (process.platform === "darwin") {
    const _0xc61d8e = async (_0x4e6948 = !0) => {
      if (_0x4e6948) {
        try {
          const {
            getCurrentAvatarPath: _0x2caa21,
            buildDockIconBuffer: _0x5c7ecb,
          } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x104a09) => _0x104a09.avatarCrop);
          const _0x1f60fe = _0x28b876.yrGPU(_0x2caa21, 512);
          if (_0x1f60fe) {
            if (_0x28b876.lWssc === "nCnVM") {
              if (_0x76182c.has(_0x52bb36)) {
                _0x5e602c.warn(
                  "[Permission] directory request " +
                    _0x44cec1 +
                    " timed out, denying: " +
                    _0x78ff56,
                );
                _0x558638(false);
              }
            } else {
              const _0x41ab0b = await _0x5c7ecb(_0x1f60fe, 512);
              if (_0x41ab0b) {
                const _0x4c5118 = e.nativeImage.createFromBuffer(_0x41ab0b);
                if (!_0x4c5118.isEmpty()) {
                  e.app.dock?.setIcon(_0x4c5118);
                  console.log(_0x28b876.kuOvC, _0x1f60fe);
                  return;
                }
              }
            }
          }
        } catch (_0x16ec4e) {
          console.warn(_0x28b876.TWGnL, _0x16ec4e);
        }
      }
      const _0x9eea01 = ss();
      if (_0x9eea01) {
        try {
          const _0x389b11 = e.nativeImage.createFromPath(_0x9eea01);
          if (!_0x389b11.isEmpty()) {
            e.app.dock?.setIcon(_0x389b11);
            console.log("[Alice] Dock icon set from default icon.icns");
          }
        } catch (_0x5d70c3) {
          if (_0x28b876.guDjP(_0x28b876.HbWxo, "sUXoC")) {
            console.warn(_0x28b876.ptBDF, _0x5d70c3);
          } else {
            _0x28422e.error(
              "[backup:restore] failed to restore " + _0x11b184 + ":",
              _0x542869,
            );
            throw _0x4ea5a8;
          }
        }
      } else {
        console.warn(_0x28b876.VEhZv);
      }
    };
    globalThis.__aliceSetDockIcon = _0xc61d8e;
    await _0x28b876.gZsMj(_0xc61d8e, !0);
  }
  if (!i.keyManager.hasKeyMeta()) {
    try {
      if (_0x28b876.rXaez !== "WDeYy") {
        const _0x4e8903 = i.keyManager.setup();
        i.keyManager.cacheKeyToSafeStorage(_0x4e8903.masterKey);
        try {
          if (_0x28b876.wCyux === "WMtFq") {
            _0x1fbead?.webContents.send("new-session");
          } else {
            const { jsonDb: _0xd2ef48 } = await Promise.resolve()
              .then(() => require("./chunks/taH-CJ6-.js"))
              .then((_0x7149d9) => _0x7149d9.jsondb);
            _0xd2ef48.migrateToEncrypted();
            const { migrateMemoryKvToEncrypted: _0x508151 } =
              await Promise.resolve()
                .then(() => require("./chunks/taH-CJ6-.js"))
                .then((_0x1dcce1) => _0x1dcce1.memory_kv);
            _0x508151();
            const { migrateUserMemoryToEncrypted: _0x5178cd } =
              await Promise.resolve()
                .then(() => require("./chunks/taH-CJ6-.js"))
                .then((_0x55ec41) => _0x55ec41.migrateUserMemory);
            _0x5178cd();
            i.keyManager.markMigrated();
          }
        } catch (_0x59bc12) {
          console.warn(
            "[Startup] 首启迁移失败（密钥已建好，不阻断启动）:",
            _0x59bc12,
          );
        }
        console.log("[Startup] 新用户静默建钥完成（无密码，随机主密钥已缓存）");
      } else {
        const _0x524e35 = _0x28b876.AVuYO(_0x5ebad1, _0x4cc6f9, _0x1d159c);
        const _0x317c6b = {
          recursive: !0,
          force: !0,
        };
        const _0x7c8f05 = {
          force: !0,
        };
        if (_0x28b876.jHYDM(_0x3ea6a2, _0x296322).isDirectory()) {
          _0x882165(_0x157241, _0x524e35, _0x317c6b);
        } else {
          _0x1d31f3(_0x4f2709, _0x524e35, _0x7c8f05);
        }
      }
    } catch (_0x314a32) {
      console.error(
        "[Startup] 静默建钥失败，cipher 未就绪，后续写入会以明文落盘:",
        _0x314a32,
      );
    }
  }
  if (i.keyManager.hasKeyMeta() && !i.keyManager.isUnlocked()) {
    if (_0x28b876.NRjGU(_0x28b876.jXCLU, "SwgPi")) {
      const _0x1ff895 = i.keyManager.tryAutoUnlock();
      console.log(
        _0x28b876.BnAqt(
          _0x28b876.FQacG,
          _0x1ff895 ? _0x28b876.lSINA : "failed (will retry via IPC)",
        ),
      );
      if (!_0x1ff895) {
        try {
          const {
            existsSync: _0x1540b8,
            readFileSync: _0x41a539,
            writeFileSync: _0x5aa679,
          } = await Promise.resolve().then(() => u(require("fs")));
          const { join: _0x363128 } = await Promise.resolve().then(() =>
            u(require("path")),
          );
          const { getAliceDir: _0x6ffad } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x17fddb) => _0x17fddb.paths);
          const { AliceCipher: _0x21eb47 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x5b250a) => _0x5b250a.cipher$1);
          const _0x49f13d = _0x28b876.cSfLA(
            _0x363128,
            _0x6ffad(),
            _0x28b876.SJCKB,
          );
          const _0x18fe82 = _0x28b876.XmDXs(
            _0x363128,
            _0x28b876.iZrkU(_0x6ffad),
            _0x28b876.MJMfd,
          );
          if (_0x28b876.yrGPU(_0x1540b8, _0x49f13d) && _0x1540b8(_0x18fe82)) {
            const _0x5dee55 = JSON.parse(
              _0x28b876.AVuYO(_0x41a539, _0x49f13d, _0x28b876.GbBbm),
            );
            const _0x21b68e = _0x28b876
              .xVYiE(_0x41a539, _0x18fe82, _0x28b876.GbBbm)
              .trim();
            const _0x2f4d1e = [];
            if (_0x5dee55.oldKeyMeta?.salt) {
              _0x2f4d1e.push({
                label: "emergency_old",
                salt: _0x5dee55.oldKeyMeta.salt,
              });
            }
            for (const { label: _0x4712d9, salt: _0x591ead } of _0x2f4d1e) {
              const _0x391f7a = Buffer.from(_0x591ead, "base64");
              const _0x261a71 = new _0x21eb47();
              try {
                _0x261a71.init(_0x21b68e, _0x391f7a);
                const _0x10c4f8 = _0x261a71.createKeyCheck();
                const _0x358a41 = i.keyManager.getKeyMeta();
                if (_0x358a41) {
                  const _0x33da75 = {
                    ..._0x358a41,
                  };
                  _0x33da75.salt = _0x591ead;
                  _0x33da75.key_check = _0x10c4f8;
                  const _0x4f1537 = _0x33da75;
                  _0x28b876.AVuYO(
                    _0x5aa679,
                    _0x363128(_0x28b876.uikxu(_0x6ffad), _0x28b876.cwFzN),
                    JSON.stringify(_0x4f1537, null, 2),
                  );
                  if (i.keyManager.tryAutoUnlock()) {
                    if (_0x28b876.XEsBa("xNawg", "xNawg")) {
                      console.log(
                        "[Startup] key_meta salt mismatch auto-fixed using " +
                          _0x4712d9 +
                          ", unlocked successfully",
                      );
                      break;
                    } else {
                      return {
                        sessions: [
                          ...(_0x16b56e?.listSessions() ?? []),
                          ...(_0x105ec6?.listArchivedSessions() ?? []),
                        ],
                        groupWorkdirs: _0x51965b.jsonDb
                          .listGroups()
                          .map((_0x1e89af) => _0x1e89af.workdir)
                          .filter((_0x27cbba) => !!_0x27cbba),
                      };
                    }
                  }
                }
              } catch {
              } finally {
                _0x261a71.lock();
              }
            }
          }
        } catch (_0x5145ec) {
          console.warn(_0x28b876.gJigq, _0x5145ec);
        }
      }
    } else {
      const _0x146eee = _0x1c81b9.getStats().sizeBytes;
      _0x3cd985.clear();
      const _0x23206e = _0x514ba6.getStats().sizeBytes;
      _0x526bd2 = _0x3de473.max(0, _0x146eee - _0x23206e);
    }
  }
  os();
  const { registerWardrobeChangedListener: _0x441696 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x5ae99b) => _0x5ae99b.wardrobeEvents);
  const { pushWardrobeChangedToRenderer: _0x3c844d } = await Promise.resolve()
    .then(() => require("./chunks/OYf0NcKY.js"))
    .then((_0x2962b3) => _0x2962b3.wardrobeNotify);
  _0x441696(_0x3c844d);
  const { registerMomentsChangedListener: _0x7f7c07 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x2c08b3) => _0x2c08b3.momentsEvents);
  const { pushMomentsChangedToRenderer: _0x290ebf } = await Promise.resolve()
    .then(() => require("./chunks/OYf0NcKY.js"))
    .then((_0x3f42ac) => _0x3f42ac.momentsNotify);
  _0x7f7c07(_0x290ebf);
  try {
    if (_0x28b876.WSicm("bBHXX", "SXArV")) {
      const _0x487e65 = _0x279bfa?.getMemorySyncService();
      if (!_0x487e65) {
        throw new _0x9999d7(_0x28b876.Qhbss);
      }
      return _0x487e65.enableWithToken(_0x1c5d7a);
    } else {
      const {
        registerUserPostDraftsListener: _0x4a6f51,
        initUserPostSystem: _0x587e63,
      } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x50ce65) => _0x50ce65.userPost);
      _0x28b876.jYKzX(_0x4a6f51, () => {
        for (const _0x6a750 of e.BrowserWindow.getAllWindows()) {
          if (!_0x6a750.isDestroyed()) {
            try {
              _0x6a750.webContents.send("userPost:draftsChanged", {});
            } catch {}
          }
        }
      });
      _0x587e63();
    }
  } catch (_0x782a4) {
    console.error("[Main] 用户发帖系统初始化失败:", _0x782a4);
  }
  try {
    const {
      migrateWardrobeToWorldFacts: _0x144592,
      enrichMigratedWardrobe: _0xd8652c,
    } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x42346a) => _0x42346a.db);
    const { repairLocalWardrobeImages: _0x259aa4 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x5ea771) => _0x5ea771.wardrobeImageSync);
    const { repairOfficialOutfitsFromMailbox: _0x3e4c88 } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x169044) => _0x169044.giftedOutfit);
    const _0x17f8fd = _0x28b876.uiRZt(_0x144592);
    if (_0x28b876.ezAhZ(_0x17f8fd.migrated, 0)) {
      console.log(
        "[PocketDB] 衣橱增量同步到WorldFacts: " + _0x17f8fd.migrated + " 条",
      );
    }
    const _0x38e35d = _0x3e4c88();
    if (
      _0x28b876.zAzdb(_0x38e35d.repaired, 0) ||
      _0x28b876.AnHZA(_0x38e35d.errors, 0)
    ) {
      console.log(
        "[PocketDB] 官方外观恢复: repaired=" +
          _0x38e35d.repaired +
          ", skipped=" +
          _0x38e35d.skipped +
          ", errors=" +
          _0x38e35d.errors,
      );
    }
    const _0x429d85 = _0x28b876.uiRZt(_0x259aa4);
    if (
      _0x429d85.repaired > 0 ||
      _0x28b876.URLDf(_0x429d85.seedMigrated, 0) ||
      _0x28b876.NsyEs(_0x429d85.missing, 0)
    ) {
      console.log(
        "[PocketDB] 衣柜图片恢复: 找回 " +
          _0x429d85.repaired +
          "，种子迁移 " +
          _0x429d85.seedMigrated +
          "，待重生 " +
          _0x429d85.missing,
      );
    }
    _0x28b876.xVYiE(
      setTimeout,
      async () => {
        if (_0x28b876.IieNB(_0x28b876.vVnyU, Ar)) {
          try {
            const _0x39d75b = await _0x28b876.QKEVl(_0xd8652c);
            if (_0x39d75b.enriched > 0) {
              console.log(
                "[PocketDB] LLM 补全衣橱字段: " + _0x39d75b.enriched + " 件",
              );
            }
          } catch (_0x4ce4b4) {
            console.warn(_0x28b876.vEBMp, _0x4ce4b4);
          }
        }
      },
      15000,
    );
  } catch (_0x1c31df) {
    if (_0x28b876.okhkw !== "CrEcX") {
      _0x270aed.error(_0x28b876.zdOku, _0x1fed8a.message);
      return {
        ok: !1,
        error: _0x166412.message,
      };
    } else {
      console.warn("[PocketDB] 衣橱迁移失败:", _0x1c31df);
    }
  }
  c.setupSelfEvolutionIpc(
    () => mr,
    () => pr,
  );
  const { jsonDb: _0x191c0e } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x55481d) => _0x55481d.jsondb);
  const _0x44f170 = _0x191c0e.getSettings();
  const _0x591195 = _0x44f170?.globalHotkey;
  const _0x1a7580 = !1 !== _0x591195?.enabled;
  zr(
    _0x591195?.show ?? _0x44f170?.hotkeyShow,
    _0x591195?.newSession ?? _0x44f170?.hotkeyNewSession,
    _0x1a7580,
  );
  console.log(
    "[Hotkey] Global hotkeys " + (_0x1a7580 ? "registered" : "disabled"),
  );
  (async function () {
    const _0x2fa82a = {
      QHWNh: "gtjtN",
      UNfyl: "avatar:updated",
      VAxfH: _0x28b876.MtSgW,
      iIkQn: function (_0x24f007, _0x46169d) {
        return _0x28b876.yKbCR(_0x24f007, _0x46169d);
      },
      UqqYY: "function",
      IyCyA: _0x28b876.aVeBV,
      jxamX: ".nupkg",
      WoZXa: "moRma",
      XIHya: "[DynamicCover] Pushed cover:updated to renderer",
      AwnjL: _0x28b876.LoPxY,
      rbndq: "permission-classifier",
      ewilw: "text",
      oANrx: function (_0x9620cb, _0x1183a1) {
        return _0x9620cb === _0x1183a1;
      },
      hoehW: _0x28b876.stijB,
      xyHbh: _0x28b876.VWYQE,
      ilfHs: "permission:request",
      pcxZi: function (_0x38d36c, _0x4eefc1, _0x3ff0ae) {
        return _0x28b876.UvHwC(_0x38d36c, _0x4eefc1, _0x3ff0ae);
      },
      SoMOY: function (_0x69238d, _0x4542f7, _0x185cbe, _0x53701f, _0x140264) {
        return _0x28b876.Doygn(
          _0x69238d,
          _0x4542f7,
          _0x185cbe,
          _0x53701f,
          _0x140264,
        );
      },
      GbPKj: function (_0x4274cd, _0x5b7351) {
        return _0x4274cd(_0x5b7351);
      },
      dvTlY: _0x28b876.ELmgU,
      HooAR: "qTQxM",
      xGGOk: _0x28b876.IDOba,
      dOSzd: function (_0x39af9d, _0x4e037a) {
        return _0x28b876.RDxcC(_0x39af9d, _0x4e037a);
      },
      twGLa: _0x28b876.RozMg,
      ixAmN: function (_0x57d61d, _0x59acd2) {
        return _0x57d61d(_0x59acd2);
      },
      EKOHD: function (_0x2a7a14) {
        return _0x2a7a14();
      },
      taRSx: _0x28b876.tAXti,
      Nhnvz: "process:status",
      sTYfF: "[WechatBridge] 语音识别异常:",
      BqLuO: function (_0x26cb0d, _0x5e11e8) {
        return _0x28b876.myqRD(_0x26cb0d, _0x5e11e8);
      },
      MgoXc: _0x28b876.pSird,
      hJTan: _0x28b876.YHfYF,
      uafuM: _0x28b876.DvDCY,
      pxjUY: _0x28b876.yEwSH,
      lhuSm: function (_0x3557dc, _0x249ec4) {
        return _0x3557dc - _0x249ec4;
      },
      bYywV: "agent:stream",
      UcpPl: "[PersonaSystem] 过期信件检查失败:",
      nRPvp: "zpRhE",
      cTKOt: function (_0x19ac41, _0x267f8d) {
        return _0x28b876.yrGPU(_0x19ac41, _0x267f8d);
      },
      pqiEm: "JCZfj",
      cuYPG: "AuCqg",
      NYouj: "msMTE",
      MXOjb: function (_0x211ec6) {
        return _0x28b876.ZeCim(_0x211ec6);
      },
      SgFvs: "[WorldSim] 回退启动也失败:",
      VFmtx: "agent:ready",
    };
    i.startupProfiler.mark(_0x28b876.GzrzD);
    pr = new i.AgentRuntime();
    await pr.initialize();
    await _recoveredInstallDeepSeekSecurityGuard(pr);
    globalThis.__agentRuntime = pr;
    try {
      const { setGlobalLLMLogger: _0x292622 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x29c4e4) => _0x29c4e4.logger);
      _0x292622(pr.getLLMLogger());
    } catch (_0x2b294e) {
      console.error(_0x28b876.YfYYP, _0x2b294e);
    }
    globalThis.__aliceEmotionSystem = pr._aliceEmotionSystem;
    globalThis.__aliceAvatarUpdatedNotifier = () => {
      if (_0x2fa82a.QHWNh === "gtjtN") {
        for (const _0x33349a of e.BrowserWindow.getAllWindows()) {
          try {
            _0x33349a.webContents.send(_0x2fa82a.UNfyl);
          } catch {}
        }
        console.log(_0x2fa82a.VAxfH);
        if (process.platform === "darwin") {
          const _0x134d5a = globalThis.__aliceSetDockIcon;
          if (_0x2fa82a.iIkQn(_0x2fa82a.UqqYY, typeof _0x134d5a)) {
            _0x134d5a(true).catch((_0x11adca) =>
              console.warn(
                "[AvatarCrop] Failed to update dock icon:",
                _0x11adca,
              ),
            );
          }
        }
      } else {
        _0x2878bf.warn(
          "[Startup] 首启迁移失败（密钥已建好，不阻断启动）:",
          _0x42b226,
        );
      }
    };
    globalThis.__aliceCoverUpdatedNotifier = (_0x2d06a8) => {
      const _0x5e3dbc = {
        ZmujY: "[Updater] 已清理残留安装包 update.zip",
        sZUTf: "pending",
        bnCSB: _0x2fa82a.IyCyA,
        qmnQz: ".dmg",
        pHPNp: _0x2fa82a.jxamX,
      };
      const _0x18716d = _0x5e3dbc;
      for (const _0x141bbc of e.BrowserWindow.getAllWindows()) {
        try {
          if (_0x2fa82a.WoZXa !== "vczGi") {
            _0x141bbc.webContents.send("cover:updated", _0x2d06a8);
          } else {
            const _0x307449 = _0x334bfb.join(_0x326c04, "update.zip");
            if (_0x1604ea.existsSync(_0x307449)) {
              _0x3be8c7.unlinkSync(_0x307449);
              _0x284da9.log(NgCxJY.ZmujY);
            }
            const _0x123fcb = _0x291e09.join(_0x38db74, NgCxJY.sZUTf);
            if (_0x1dcf38.existsSync(_0x123fcb)) {
              const _0x2aa2a8 = _0x31537a.readdirSync(_0x123fcb);
              for (const _0x40dcea of _0x2aa2a8) {
                if (
                  _0x40dcea.endsWith(NgCxJY.bnCSB) ||
                  _0x40dcea.endsWith(NgCxJY.qmnQz) ||
                  _0x40dcea.endsWith(".exe") ||
                  _0x40dcea.endsWith(NgCxJY.pHPNp)
                ) {
                  try {
                    _0x314f95.unlinkSync(_0x309fdf.join(_0x123fcb, _0x40dcea));
                    _0x2d8e1c.log(
                      "[Updater] 已清理 pending 安装包: " + _0x40dcea,
                    );
                  } catch {}
                }
              }
            }
          }
        } catch {}
      }
      console.log(_0x2fa82a.XIHya);
    };
    globalThis.__aliceMomentsVisibilityUpdatedNotifier = (_0x11d800) => {
      const _0x48a223 = {
        TFRdD: function (_0x6f57cd, _0x56c5fa) {
          return _0x28b876.AwKUo(_0x6f57cd, _0x56c5fa);
        },
      };
      if (_0x28b876.hpAcC("KwIrm", _0x28b876.zYRVi)) {
        for (const _0x5a8dca of e.BrowserWindow.getAllWindows()) {
          try {
            if (_0x28b876.oKBVO("ksdhW", "PExVG")) {
              _0x5a8dca.webContents.send("pocket:visibilityChanged", {
                visibilityDays: _0x11d800,
              });
            } else {
              for (const _0x3d0caa of _0x635212?.listSessions?.() ?? []) {
                _0x4189b5.set(_0x3d0caa.id, _0x3d0caa.title || "对话");
              }
            }
          } catch {}
        }
        const _0xc823c3 = _0x11d800 === null ? "永久" : _0x11d800 + "天";
        console.log(
          "[MomentsVisibility] Pushed pocket:visibilityChanged (" +
            _0xc823c3 +
            ") to renderer",
        );
      } else {
        _0x48a223.TFRdD(_0x4a0f82, _0x5548aa)?.minimize();
      }
    };
    pr.setOnSettingsChanged((_0x3c9a0c) => {
      if (
        _0x3c9a0c.theme &&
        [
          "glass",
          _0x28b876.SaJvP,
          _0x28b876.QnaVl,
          "green",
          "champagne",
          _0x28b876.gUXML,
          _0x28b876.QezjR,
          "custom",
        ].includes(_0x3c9a0c.theme)
      ) {
        for (const _0x49021e of e.BrowserWindow.getAllWindows()) {
          try {
            _0x49021e.webContents.send(
              "settings:themeChanged",
              _0x3c9a0c.theme,
            );
          } catch {}
        }
      }
      if (_0x28b876.yKbCR("string", typeof _0x3c9a0c.customThemeCSS)) {
        for (const _0x7de917 of e.BrowserWindow.getAllWindows()) {
          try {
            _0x7de917.webContents.send(
              "customTheme:changed",
              _0x3c9a0c.customThemeCSS,
            );
          } catch {}
        }
      }
    });
    pr.setAskPermissionFn(async (_0x153665, _0x45fd6f, _0x2a7299) => {
      if (!mr || mr.isDestroyed()) {
        return !0;
      }
      const { classifyWithLLM: _0x4405a7 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0xf0b8d9) => _0xf0b8d9.classifier);
      const _0x12aad1 = pr
        ? async (_0x1dd458) => {
            const _0x1b79e3 = pr.llm;
            const _0x577fda = pr.settings;
            const _0x542856 =
              _0x577fda?.permissionClassifierModelId ??
              _0x577fda?.lightModelId ??
              (_0x577fda?.defaultModelId || pr?.getEffectiveModelId?.() || "");
            let _0x28c0d6 = "";
            const _0x1782cc = {
              role: _0x2fa82a.AwnjL,
              content: _0x1dd458,
            };
            const _0x425b52 = {
              caller: _0x2fa82a.rbndq,
            };
            for await (const _0x2fa3b7 of _0x1b79e3.stream(
              _0x542856,
              [_0x1782cc],
              [],
              undefined,
              _0x425b52,
            )) {
              if (_0x2fa82a.ewilw === _0x2fa3b7.type && _0x2fa3b7.content) {
                _0x28c0d6 += _0x2fa3b7.content;
              }
            }
            return _0x28c0d6;
          }
        : undefined;
      const _0x482bd1 = await _0x2fa82a.SoMOY(
        _0x4405a7,
        _0x153665,
        _0x45fd6f,
        _0x2a7299,
        _0x12aad1,
      );
      return new Promise((_0x537f1e) => {
        const _0x66dc0 =
          "perm_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
        let _0x132a6d;
        $s.set(_0x66dc0, _0x537f1e);
        if (_0x2fa82a.oANrx("darwin", process.platform)) {
          const _0xaed756 =
            _0x2fa82a.hoehW === _0x482bd1.risk ||
            _0x2fa82a.xyHbh === _0x482bd1.risk
              ? _0x2fa82a.hoehW
              : "informational";
          _0x132a6d = e.app.dock?.bounce(_0xaed756);
        }
        const _0x44ede4 = {
          id: _0x66dc0,
          tool: _0x153665,
          description: _0x45fd6f,
          command: _0x2a7299,
          risk: _0x482bd1,
        };
        mr.webContents.send(_0x2fa82a.ilfHs, _0x44ede4);
        const _0x185bf9 = _0x2fa82a.pcxZi(
          setTimeout,
          () => {
            if ($s.has(_0x66dc0)) {
              $s.delete(_0x66dc0);
              js.delete(_0x66dc0);
              mr?.removeListener("closed", _0x4487cc);
              console.warn(
                "[Permission] setAskPermissionFn request " +
                  _0x66dc0 +
                  " timed out, denying",
              );
              _0x537f1e(false);
            }
          },
          Ms,
        );
        js.set(_0x66dc0, _0x185bf9);
        const _0x4487cc = () => {
          if ($s.has(_0x66dc0)) {
            clearTimeout(_0x185bf9);
            $s.delete(_0x66dc0);
            js.delete(_0x66dc0);
            _0x537f1e(false);
          }
        };
        mr?.once("closed", _0x4487cc);
        const _0x4848fa = _0x537f1e;
        $s.set(_0x66dc0, (_0x3e91b7) => {
          clearTimeout(_0x185bf9);
          $s.delete(_0x66dc0);
          js.delete(_0x66dc0);
          mr?.removeListener("closed", _0x4487cc);
          if (process.platform === "darwin" && _0x132a6d !== undefined) {
            e.app.dock?.cancelBounce(_0x132a6d);
          }
          _0x4848fa(_0x3e91b7);
        });
      });
    });
    pr.setAskDirectoryAccessFn(
      async (_0x21963a, _0x2427fc) =>
        !!mr &&
        !mr.isDestroyed() &&
        new Promise((_0x1a7647) => {
          const _0x78fbe8 = {
            MOnbh: function (_0x559e2e, _0x1c48fa) {
              return _0x2fa82a.GbPKj(_0x559e2e, _0x1c48fa);
            },
            FCRRD: _0x2fa82a.dvTlY,
            CHuZC: function (_0x2a1a15, _0x3f4c6f) {
              return _0x2a1a15 !== _0x3f4c6f;
            },
          };
          const _0x286da0 =
            "dir_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
          let _0x597753;
          if (_0x2fa82a.oANrx("darwin", process.platform)) {
            _0x597753 = e.app.dock?.bounce("informational");
          }
          const _0x39e5b7 = _0x2fa82a.pcxZi(
            setTimeout,
            () => {
              if (Ds.has(_0x286da0)) {
                console.warn(
                  "[Permission] directory request " +
                    _0x286da0 +
                    " timed out, denying: " +
                    _0x21963a,
                );
                _0x4ac117(false);
              }
            },
            Ms,
          );
          const _0x3738cd = () => {
            if (Ds.has(_0x286da0)) {
              _0x78fbe8.MOnbh(_0x4ac117, false);
            }
          };
          const _0x4ac117 = (_0x1e3ee0) => {
            clearTimeout(_0x39e5b7);
            Ds.delete(_0x286da0);
            mr?.removeListener("closed", _0x3738cd);
            if (
              _0x78fbe8.FCRRD === process.platform &&
              _0x78fbe8.CHuZC(undefined, _0x597753)
            ) {
              e.app.dock?.cancelBounce(_0x597753);
            }
            _0x1a7647(_0x1e3ee0);
          };
          const _0x9bd4dd = {
            dir: _0x21963a,
            resolve: _0x4ac117,
          };
          Ds.set(_0x286da0, _0x9bd4dd);
          mr?.once("closed", _0x3738cd);
          mr.webContents.send(_0x2fa82a.ilfHs, {
            id: _0x286da0,
            kind: "directory",
            tool: _0x2427fc,
            directory: _0x21963a,
            description: _0x21963a,
          });
        }),
    );
    pr.setSessionCreatedFn((_0x310b30) => {
      const _0x3de551 = {
        sessionId: _0x310b30,
      };
      if (mr && !mr.isDestroyed()) {
        mr.webContents.send(_0x28b876.PLkVW, _0x3de551);
        console.log(
          "[Schedule] pushed session:created → " + _0x310b30.slice(0, 8),
        );
      }
    });
    pr.setScheduleChunkFn((_0x356d15, _0x122cca) => {
      const _0x374529 = {
        ..._0x122cca,
      };
      _0x374529.sessionId = _0x356d15;
      if (mr && !mr.isDestroyed()) {
        mr.webContents.send(_0x28b876.esrrT, _0x28b876.yrGPU(ks, _0x374529));
      }
    });
    pr.setGetWechatContextFn((_0xeab2b9) => Wt.get(_0xeab2b9));
    pr.setGetAnyWechatContextFn(() => {
      for (const _0x26965c of Wt.values()) {
        if (_0x26965c.from_user_id) {
          return _0x26965c;
        }
      }
    });
    pr.setSkillImprovementFn((_0x5043ca) => {
      const _0x416bbf = {
        QLPzY: function (_0x132bb6, _0x34702d, _0x5e3735) {
          return _0x2fa82a.pcxZi(_0x132bb6, _0x34702d, _0x5e3735);
        },
      };
      if (_0x2fa82a.HooAR === _0x2fa82a.HooAR) {
        if (mr && !mr.isDestroyed()) {
          mr.webContents.send("agent:skillImprovement", _0x5043ca);
        }
      } else {
        tXQGSr.QLPzY(
          _0x22c77d,
          () =>
            _0x186b11(
              new _0xf77a0("account_switch_writer_timeout:" + _0x1721ce),
            ),
          _0x415f40,
        );
      }
    });
    pr.getLLMLogger().onCallEvent((_0x5d1e88) => {
      if (_0x2fa82a.dOSzd("MrNVT", "MrNVT")) {
        _0x30b6d3.warn(_0x2fa82a.xGGOk, _0x110af7);
      } else if (mr && !mr.isDestroyed()) {
        mr.webContents.send("llmlog:call_event", _0x5d1e88);
      }
    });
    pr.setAskUserFn(async (_0x335bb3, _0x523730, _0x311eb6, _0xaa1ab4) =>
      !mr || mr.isDestroyed()
        ? [Rt(oe)]
        : new Promise((_0x179160) => {
            const _0x29205f = {
              nKCkk: function (_0x346a47, _0x39983b, _0x1c262c) {
                return _0x28b876.AVuYO(_0x346a47, _0x39983b, _0x1c262c);
              },
              qIxAG: function (_0x1a4071, _0x547b3d) {
                return _0x28b876.TpKNm(_0x1a4071, _0x547b3d);
              },
              xxJun: "BpyfL",
              txUaR: function (_0x2947f9, _0x55f745) {
                return _0x28b876.yIfKT(_0x2947f9, _0x55f745);
              },
              JvrLL: _0x28b876.bdLHH,
              JOGOj: "[werewolf] onView 投影/推送失败:",
            };
            const _0x35e150 =
              "ask_" +
              Date.now() +
              "_" +
              Math.random().toString(36).slice(2, 8);
            const _0x58b90c = () => {
              As.delete(_0x35e150);
              const _0x54df24 = _s.get(_0x35e150);
              if (_0x54df24) {
                clearTimeout(_0x54df24);
                _s.delete(_0x35e150);
              }
              mr?.removeListener("closed", _0x455dcf);
            };
            const _0x455dcf = () => {
              const _0x2f08e8 = {
                OTADn: function (_0x1474bc, _0x6d4acb, _0x15840d) {
                  return _0x29205f.nKCkk(_0x1474bc, _0x6d4acb, _0x15840d);
                },
              };
              if (_0x29205f.qIxAG(_0x29205f.xxJun, _0x29205f.xxJun)) {
                _0x58b90c();
                _0x29205f.txUaR(_0x179160, [Rt(oe)]);
              } else {
                _0x78df28.kill("SIGTERM");
                _0x2f08e8.OTADn(
                  _0x622846,
                  () => {
                    try {
                      _0x5b78a9.kill("SIGKILL");
                    } catch {}
                  },
                  3000,
                );
                return !0;
              }
            };
            As.set(_0x35e150, (_0x21507e) => {
              if (_0x2fa82a.twGLa === "mSUPJ") {
                _0x58b90c();
                _0x2fa82a.ixAmN(_0x179160, _0x21507e);
              } else {
                try {
                  const _0x3efaa5 = _0x485fff.projectGameView(_0x2dde5d, null);
                  const _0x19d6dd = {
                    kind: _0x29205f.JvrLL,
                    view: _0x3efaa5,
                  };
                  _0x1600eb?.webContents.send("werewolf:stream", _0x19d6dd);
                } catch (_0x2c99ac) {
                  _0x2996d1.error(_0x29205f.JOGOj, _0x2c99ac);
                }
              }
            });
            const _0x2a1eb6 = _0x28b876.IpHZg(
              setTimeout,
              () => {
                if (As.has(_0x35e150)) {
                  console.warn(
                    "[AskUser] Request " +
                      _0x35e150 +
                      " timed out after 5min, skipping",
                  );
                  _0x2fa82a.EKOHD(_0x58b90c);
                  if (mr && !mr.isDestroyed()) {
                    mr.webContents.send("askUser:timeout", {
                      id: _0x35e150,
                      sessionId: _0xaa1ab4,
                    });
                  }
                  _0x2fa82a.GbPKj(_0x179160, [Rt(oe)]);
                }
              },
              Ts,
            );
            _s.set(_0x35e150, _0x2a1eb6);
            mr?.once(_0x28b876.HYCqK, _0x455dcf);
            mr.webContents.send(_0x28b876.vRkIP, {
              id: _0x35e150,
              question: _0x335bb3,
              options: _0x523730,
              allowMultiple: _0x311eb6,
              sessionId: _0xaa1ab4,
            });
          }),
    );
    try {
      _0x28b876.QKEVl(Ut);
      _0x28b876.GELUv(Qt);
      rr();
      _0x28b876.mvTaM(ir);
    } catch (_0x5e3153) {
      if (_0x28b876.WqPve !== _0x28b876.WqPve) {
        const _0x22014 = _0x3fb43f();
        if (_0x433358.existsSync(_0x22014)) {
          return _0x347a44.parse(
            _0x18a6a9.readFileSync(_0x22014, _0x2fa82a.taRSx),
          );
        } else {
          return {};
        }
      } else {
        console.warn(_0x28b876.McpGl, _0x5e3153);
      }
    }
    pr.setEmitConsole((_0x3b3fde, _0x138d1c) => {
      if (mr && !mr.isDestroyed()) {
        mr.webContents.send("console:" + _0x3b3fde, _0x138d1c);
      }
    });
    const _0x5c6c8e = new i.ProcessManager();
    pr.setProcessManager(_0x5c6c8e);
    _0x5c6c8e.onSpawned((_0x4568e0) => {
      if (mr && !mr.isDestroyed()) {
        mr.webContents.send("process:spawned", _0x4568e0);
      }
    });
    _0x5c6c8e.onOutput((_0x1b87da, _0x2a7494, _0x34f2ba) => {
      const _0x297295 = {
        taskId: _0x1b87da,
        chunk: _0x2a7494,
        totalBytes: _0x34f2ba,
      };
      if (mr && !mr.isDestroyed()) {
        mr.webContents.send("process:output", _0x297295);
      }
    });
    _0x5c6c8e.onStatus((_0x167874, _0xa4e110, _0x2e2240) => {
      const _0x3f612 = {
        taskId: _0x167874,
        status: _0xa4e110,
        exitCode: _0x2e2240,
      };
      if (mr && !mr.isDestroyed()) {
        mr.webContents.send(_0x2fa82a.Nhnvz, _0x3f612);
      }
    });
    i.startupProfiler.mark("init_end");
    _0x28b876.DyhxF(Sr);
    try {
      if (_0x28b876.ITUDu === "vichF") {
        const _0x30cc56 = pr.getSettings();
        const _0x2e803e = {
          preventLidSleep: !1,
        };
        if (_0x30cc56?.preventSleep) {
          eo(true);
          console.log("[Alice] preventSleep（阻止空闲休眠）已自动恢复");
        }
        if (_0x30cc56?.preventLidSleep) {
          if (await _0x28b876.ZeCim(so)) {
            await no(_0x28b876.gZsMj(ro, _0x30cc56?.preventSleepLidDuration));
            console.log("[Alice] preventLidSleep 免密自动恢复（白名单已安装）");
          } else {
            await pr.setSettings(_0x2e803e);
            console.log(
              "[Alice] preventLidSleep 已复位（白名单未就绪，需重新授权开启）",
            );
          }
        }
      } else {
        const _0x4750f0 = {
          force: !0,
        };
        _0x1d4a46(_0x4572d5, _0x4750f0);
      }
    } catch (_0x5abf1a) {
      console.warn(_0x28b876.IDOba, _0x5abf1a);
    }
    pr.setIsSessionBusyFn((_0x11ce81) => po.has(_0x11ce81));
    pr.setIsAnySessionActiveFn(() => po.size > 0);
    setTimeout(async () => {
      try {
        if (_0x2fa82a.oANrx("VoHnr", "oGvjf")) {
          const _0x34a154 = {
            ok: !1,
            error: _0x5849e7.message,
          };
          return _0x34a154;
        } else {
          const { tokenManager: _0x606805 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x4303a9) => _0x4303a9.tokens);
          if (_0x2fa82a.BqLuO(_0x606805.listTokens().length, 0)) {
            if (_0x2fa82a.MgoXc === _0x2fa82a.hJTan) {
              const _0x2fd720 = {
                ok: !1,
                error: _0x2cb53d.message,
                accounts: {},
              };
              return _0x2fd720;
            } else {
              const { mcpHttpServer: _0x1933c3 } = await Promise.resolve()
                .then(() => require("./chunks/taH-CJ6-.js"))
                .then((_0x325e64) => _0x325e64.httpServer);
              if (!_0x1933c3.isRunning()) {
                const _0x553f37 = await _0x1933c3.start();
                console.log(
                  "[Open] MCP HTTP Server started on port " + _0x553f37,
                );
              }
            }
          }
        }
      } catch (_0x12e3e0) {
        if (_0x2fa82a.dOSzd(_0x2fa82a.uafuM, _0x2fa82a.pxjUY)) {
          console.warn(
            "[Open] Failed to auto-start MCP HTTP server:",
            _0x12e3e0.message,
          );
        } else {
          _0x73a81a.error(seEufE.sTYfF, _0x2d8e46.message);
          _0x1f093c = _0x4384b9(_0x2ec618);
        }
      }
    }, 2000);
    setTimeout(async () => {
      const _0x14df54 = {
        AWDMK: function (_0x516b98, _0x33144c) {
          return _0x516b98(_0x33144c);
        },
        MnZqh: function (_0x2af393, _0x49c643) {
          return _0x2fa82a.GbPKj(_0x2af393, _0x49c643);
        },
        gXGze: function (
          _0x26e4c6,
          _0x175741,
          _0x41fe62,
          _0x12d1a0,
          _0x210f50,
        ) {
          return _0x26e4c6(_0x175741, _0x41fe62, _0x12d1a0, _0x210f50);
        },
        Buqdg: function (_0x3d7a49, _0x3e0735) {
          return _0x2fa82a.lhuSm(_0x3d7a49, _0x3e0735);
        },
        CTGmG: function (_0x40e046) {
          return _0x40e046();
        },
        FxhqL: function (_0x506df0, _0x2526db) {
          return _0x2fa82a.BqLuO(_0x506df0, _0x2526db);
        },
        wSuAr: _0x2fa82a.bYywV,
        wMtyF: _0x2fa82a.UcpPl,
      };
      try {
        if (_0x2fa82a.nRPvp === "zpRhE") {
          const { seedInitialMemories: _0x5aed82 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x581bbf) => _0x581bbf.seed);
          _0x2fa82a.EKOHD(_0x5aed82);
        } else {
          _0x5ac5da.error(
            "[ChannelBridge] ✗ chat error: session=" + _0x579b0f,
            _0x2eb629,
          );
        }
      } catch (_0x3fb2e2) {
        console.warn("[PocketSeed] 种子数据注入失败:", _0x3fb2e2);
      }
      try {
        const { initializeReferences: _0x1c49d6 } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x592c22) => _0x592c22.references);
        _0x2fa82a.EKOHD(_0x1c49d6);
      } catch (_0x2ce7a4) {
        console.warn("[PocketRef] 参考图初始化失败:", _0x2ce7a4);
      }
      try {
        try {
          const { setAppVersion: _0x18d1c0 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x261cdf) => _0x261cdf.catchup);
          _0x2fa82a.cTKOt(_0x18d1c0, e.app.getVersion());
        } catch (_0xe09376) {
          if (_0x2fa82a.pqiEm === _0x2fa82a.cuYPG) {
            const _0x5dbd25 = _0x2e4dfe.join(_0x226862, _0x11e3cb.name);
            if (
              _0x3e9feb.isFile() &&
              !_0x14df54.AWDMK(_0x4d1372, _0x1d9ac4.name)
            ) {
              try {
                const _0x4ae6af = _0x2a65fc.statSync(_0x5dbd25);
                _0x4633c6.push({
                  name: _0x1ec7c4.name,
                  path: _0x5dbd25,
                  size: _0x4ae6af.size,
                  mtime: _0x4ae6af.mtimeMs,
                  type: _0x14df54.MnZqh(_0x421f60, _0x46a0bb.name),
                  source: _0x27993d,
                  sessionId: _0x278212?.sessionId,
                  sessionTitle: _0x4e14a8?.sessionTitle,
                });
              } catch {}
            } else if (_0x2a54ca.isDirectory() && _0x3df07f > 0) {
              _0x14df54.gXGze(
                _0x520bb9,
                _0x5dbd25,
                _0x274166,
                _0x14df54.Buqdg(_0x1324f1, 1),
                _0x25fe64,
              );
            }
          } else {
            console.warn(
              "[PersonaSystem] 注入 app 版本号失败（版本自愈重排将跳过）:",
              _0xe09376,
            );
          }
        }
        const { getAlicePersonaSystem: _0x613fd3 } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x537823) => _0x537823.PersonaSystem);
        const _0x1e5926 = _0x2fa82a.EKOHD(_0x613fd3);
        await _0x1e5926.init();
        globalThis.__alicePersonaSystem = _0x1e5926;
        console.log("[PersonaSystem] Alice 生活系统已启动（含朋友圈子系统）");
        setTimeout(async () => {
          try {
            const { getUnreadLetters: _0x266822 } = await Promise.resolve()
              .then(() => require("./chunks/taH-CJ6-.js"))
              .then((_0x21701d) => _0x21701d.proactive);
            const _0x176488 = _0x14df54.CTGmG(_0x266822);
            if (_0x14df54.FxhqL(_0x176488.length, 0)) {
              console.log(
                "[PersonaSystem] 检测到 " +
                  _0x176488.length +
                  " 封过期未读信件，推送通知",
              );
              mr?.webContents.send(_0x14df54.wSuAr, {
                type: "persona_overdue_letters",
                count: _0x176488.length,
              });
            }
          } catch (_0x4d738d) {
            console.warn(_0x14df54.wMtyF, _0x4d738d);
          }
        }, 3000);
      } catch (_0x49d37a) {
        if (_0x2fa82a.NYouj === "msMTE") {
          console.warn("[PersonaSystem] 启动失败，回退到独立引擎:", _0x49d37a);
          try {
            const { startEngine: _0x545f58 } = await Promise.resolve()
              .then(() => require("./chunks/taH-CJ6-.js"))
              .then((_0x3b7c24) => _0x3b7c24.engine$1);
            _0x2fa82a.MXOjb(_0x545f58);
          } catch (_0x326ae9) {
            console.warn(_0x2fa82a.SgFvs, _0x326ae9);
          }
        } else {
          try {
            return _0x10ca1f.__agentRuntime?.getSettings?.() ?? {};
          } catch {
            return {};
          }
        }
      }
    }, 5000);
    if (mr?.webContents.isLoading()) {
      mr.webContents.once(_0x28b876.xgPeb, () => {
        mr?.webContents.send(_0x2fa82a.VFmtx);
        if (ns) {
          const _0x260266 = ns;
          ns = null;
          setTimeout(() => as(_0x260266), 2000);
        }
      });
    } else {
      mr?.webContents.send("agent:ready");
      if (ns) {
        const _0x2281c4 = ns;
        ns = null;
        setTimeout(() => as(_0x2281c4), 2000);
      }
    }
    if (mr && !mr.isDestroyed()) {
      if (_0x28b876.JIEeM(_0x28b876.izakq, _0x28b876.NsGxl)) {
        _0x27e917.warn(
          "[NukeAliceDir] Step1 abort auto-turn failed (non-fatal) " +
            _0x2fa82a.EKOHD(_0x4d16c2) +
            ":",
          _0x5809b7,
        );
      } else {
        const _0xbdc7af = mr.__applyElectronSessionProxy;
        if (typeof _0xbdc7af == "function") {
          _0xbdc7af(i.getProxyUrl(), i.getProxyMode());
        }
      }
    }
  })().catch((_0x3c1b56) => {
    Pr = _0x3c1b56;
    console.error(_0x28b876.jLnWL, _0x3c1b56);
    Sr?.();
  });
  _0x28b876.FQDIu(qo);
  Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x2c2ac7) => _0x2c2ac7.agentCli)
    .then((_0x597248) => _0x597248.detectAgentClis())
    .catch((_0x30af64) =>
      console.warn("[AgentCli] 启动探测失败:", _0x30af64?.message),
    );
  const { jsonDb: _0x4b2357 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0xdf709) => _0xdf709.jsondb);
  const _0x270b08 = _0x4b2357.getSettings();
  if (_0x270b08?.calendarEnabled !== false) {
    i.calendarService.warmup();
    console.log(_0x28b876.MTGGb);
  } else {
    console.log(_0x28b876.JskLt);
  }
  i.calendarService.onTaskComplete((_0x671101) => {
    const _0xbbb204 = {
      type: "calendar_callback",
      taskId: _0x671101.taskId,
      action: _0x671101.action,
      success: _0x671101.success,
      message: _0x671101.message,
      uid: _0x671101.uid,
      calendar: _0x671101.calendar,
    };
    mr?.webContents.send("agent:stream", _0xbbb204);
  });
  try {
    const { getReminderScheduler: _0x1b172b } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x412667) => _0x412667.reminderScheduler);
    const {
      showReminderWindow: _0x21283b,
      configureReminderWindow: _0x3dbcbe,
    } = await Promise.resolve()
      .then(() => require("./chunks/OYf0NcKY.js"))
      .then((_0x2149b2) => _0x2149b2.reminderWindow);
    _0x3dbcbe(() => mr);
    const _0x4c2245 = _0x1b172b();
    _0x4c2245.configure(
      () => {
        const _0x34b72b = _0x4b2357.getSettings();
        const _0x21d5b6 = {
          enabled: !0 === _0x34b72b?.calendarReminderEnabled,
          leadMinutes:
            _0x28b876.MJxdO == typeof _0x34b72b?.calendarReminderLeadMinutes
              ? _0x34b72b.calendarReminderLeadMinutes
              : 15,
          method: _0x34b72b?.calendarReminderMethod || "both",
          calendarEnabled: !1 !== _0x34b72b?.calendarEnabled,
        };
        return _0x21d5b6;
      },
      (_0x25079c, _0x1b46fc) => {
        const _0x3cd12c = _0x25079c.startTimeStr;
        const _0x439f88 = {
          title: _0x25079c.title,
          time: _0x3cd12c,
        };
        if (
          !_0x28b876.lJJEC(_0x28b876.ZaSTR, _0x1b46fc) ||
          _0x28b876.UfQpo === _0x1b46fc
        ) {
          if (e.Notification.isSupported()) {
            new e.Notification({
              title: _0x28b876.AwKUo(Rt, gt),
              body: _0x28b876.AVuYO(Rt, ft, _0x439f88),
            }).show();
          }
        }
        if (
          !_0x28b876.RDxcC("floating", _0x1b46fc) ||
          !_0x28b876.RDxcC("both", _0x1b46fc)
        ) {
          _0x28b876.AVuYO(_0x21283b, _0x25079c, {
            remindTitle: _0x28b876.AwKUo(Rt, gt),
            inMinutes: _0x28b876.gZsMj(Rt, mt),
            atTime: _0x28b876.gZsMj(Rt, pt),
            gotIt: _0x28b876.jHYDM(Rt, yt),
            openAlice: Rt(wt),
          });
        }
      },
    );
    _0x4c2245.start();
    console.log(_0x28b876.ZliNb);
  } catch (_0xd4ebc1) {
    console.error(_0x28b876.BlEKp, _0xd4ebc1?.message);
  }
  try {
    if (_0x28b876.GqpBg("xpXdP", _0x28b876.mEUFD)) {
      const _0x13cf56 = _0x3955c8.BrowserWindow.getFocusedWindow();
      if (!_0x13cf56 || _0x13cf56 === _0x475124 || _0x13cf56.isDestroyed()) {
        _0x156f06?.webContents.send(HnFAiZ.RARnB);
      } else {
        _0x13cf56.close();
      }
    } else {
      const { getTodoSyncService: _0x2b7c7e } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x30e4be) => _0x30e4be.sync);
      const _0x4785b0 = _0x2b7c7e();
      _0x4785b0.configure(() => {
        const _0x33108a = _0x4b2357.getSettings();
        const _0x184978 = {
          calendarEnabled: !1 !== _0x33108a?.calendarEnabled,
        };
        return _0x184978;
      });
      _0x4785b0.start();
    }
  } catch (_0x217a25) {
    if (_0x28b876.URjDm("TeooB", "iUByX")) {
      const { execFile: _0xfc9b22 } = _0x567d03(_0x28b876.lAbOY);
      _0xfc9b22(
        _0x28b876.ihmEL,
        [
          _0x28b876.VqDPP,
          "-Command",
          _0x206e17.buildWinElevateCommand(_0x19d7ae),
        ],
        {
          timeout: 120000,
        },
        (_0x9fccb4, _0x5b3848, _0x86ec85) => {
          if (_0x9fccb4) {
            _0x1400b0(
              new _0x40893d(
                "UAC elevation failed: " + (_0x86ec85 || _0x9fccb4.message),
              ),
            );
          } else {
            _0x28b876.FKlLQ(_0x577276);
          }
        },
      );
    } else {
      console.error(
        "[TodoSync] failed to start scheduler:",
        _0x217a25?.message,
      );
    }
  }
  (async () => {
    if (_0x28b876.TJcHF === "keaPP") {
      try {
        const { todoService: _0x475b72 } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x3a1854) => _0x3a1854.service);
        const _0x243b9b = await _0x475b72.adoptOrphanAliceEvents();
        if (_0x243b9b > 0) {
          console.log(
            "[Startup] 已收编 " + _0x243b9b + " 条 Alice 日历裸事件为待办",
          );
        }
      } catch (_0x11a5a9) {
        console.warn(
          "[Startup] adoptOrphanAliceEvents 失败:",
          _0x11a5a9?.message,
        );
      }
    } else {
      const _0x11d5d4 = _0x28b876.LGtjQ(_0x45e04c, _0x20e57c);
      _0x47cc7b = _0x11d5d4.size;
      _0x225fd1 = _0x11d5d4.mtime.toLocaleString("zh-CN");
    }
  })();
  (function () {
    const _0x2aaaaf = {
      SNcDb: function (_0x19ea23) {
        return _0x19ea23();
      },
      uasSX: function (_0x32c973) {
        return _0x28b876.eRLHe(_0x32c973);
      },
      GEbra: function (_0x813443, _0x501df6) {
        return _0x28b876.URLDf(_0x813443, _0x501df6);
      },
      ZgeBh: function (_0xc12496, _0x230568) {
        return _0x28b876.lAybJ(_0xc12496, _0x230568);
      },
      PNUoU: function (_0x26e7ce, _0x171603, _0x2b0e9a, _0x501d27) {
        return _0x28b876.WzVsf(_0x26e7ce, _0x171603, _0x2b0e9a, _0x501d27);
      },
      FHldQ: _0x28b876.jfHgk,
      lNfDV: function (_0x39bb07, _0x116cf9) {
        return _0x39bb07 === _0x116cf9;
      },
      xzqgC: _0x28b876.CPjCv,
      edSwh: _0x28b876.FYqux,
      PBLfX: "[AutoBackup] scheduler error:",
    };
    const _0xe6bc80 = async () => {
      const _0x3f8fd0 = {
        XXxlv: function (_0x56a2af) {
          return _0x2aaaaf.SNcDb(_0x56a2af);
        },
        GSWio: function (_0xa1174b) {
          return _0x2aaaaf.uasSX(_0xa1174b);
        },
        hFKSD: function (_0x2b3635, _0x32e6f6) {
          return _0x2aaaaf.GEbra(_0x2b3635, _0x32e6f6);
        },
        ruioO: "[AccountSwitch] 调度受控重启失败，Runtime 保持停止:",
        CDVkR: function (_0x4daab6, _0x4612f4) {
          return _0x2aaaaf.ZgeBh(_0x4daab6, _0x4612f4);
        },
        xXFmX: function (_0x2f0f07, _0x4200b3) {
          return _0x2f0f07(_0x4200b3);
        },
        ZCUpu: function (_0x231b0f, _0x4f8373) {
          return _0x2aaaaf.ZgeBh(_0x231b0f, _0x4f8373);
        },
        QHeiI: "qIoKR",
        BIIsI: "itzpg",
        nFfGA: function (_0x34885f, _0x5900b3, _0x22ec36, _0x103d12) {
          return _0x2aaaaf.PNUoU(_0x34885f, _0x5900b3, _0x22ec36, _0x103d12);
        },
        ZNoZd: "[AutoBackup] zip failed:",
        FyLCJ: _0x2aaaaf.FHldQ,
      };
      try {
        const { jsonDb: _0x32ce05 } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x308efd) => _0x308efd.jsondb);
        const _0x2aaabe = _0x32ce05.getSettings();
        if (_0x2aaaaf.lNfDV(!1, _0x2aaabe?.autoBackupEnabled)) {
          return;
        }
        if (
          (function () {
            const _0xead5a2 = _0x3f8fd0.XXxlv(mo);
            if (!r.existsSync(_0xead5a2)) {
              return !1;
            }
            const _0xe3ba2a = _0x3f8fd0.GSWio(yo);
            return _0x3f8fd0.hFKSD(
              r
                .readdirSync(_0xead5a2)
                .filter(
                  (_0x1606d5) =>
                    (_0x1606d5.startsWith("auto-") ||
                      _0x1606d5.startsWith("alice-backup-")) &&
                    _0x1606d5.includes(_0xe3ba2a),
                ).length,
              0,
            );
          })()
        ) {
          return;
        }
        if (po.size > 0) {
          console.log(_0x2aaaaf.xzqgC);
          return;
        }
        const _0x395fc5 =
          typeof _0x2aaabe?.autoBackupKeepCount == "number"
            ? Math.max(1, _0x2aaabe.autoBackupKeepCount)
            : 7;
        console.log(_0x2aaaaf.edSwh);
        await (async function (_0x2b4d7f) {
          return c.runAccountMemoryControlOperation(
            "backup_create",
            async () => {
              const _0x492ae5 = {
                buMmn: _0x3f8fd0.ruioO,
                HjsbK: function (_0x4fa24d, _0x5513ac) {
                  return _0x4fa24d instanceof _0x5513ac;
                },
              };
              const _0x4f003f = _0x492ae5;
              const { jsonDb: _0x53d367 } = await Promise.resolve()
                .then(() => require("./chunks/taH-CJ6-.js"))
                .then((_0x4f6e74) => _0x4f6e74.jsondb);
              const _0x289c97 = i.getAliceDir();
              i.writeBackupMemoryScopeMarker(c.getMiyangUserId(), _0x289c97);
              const _0x28e0a9 = _0x3f8fd0.GSWio(mo);
              const _0x236da8 = {
                recursive: !0,
              };
              r.mkdirSync(_0x28e0a9, _0x236da8);
              const _0x21cdb3 = new Date();
              const _0x41977c = (_0x1149d7) =>
                String(_0x1149d7).padStart(2, "0");
              const _0x27932c =
                _0x21cdb3.getFullYear() +
                "-" +
                _0x3f8fd0.CDVkR(_0x41977c, _0x21cdb3.getMonth() + 1) +
                "-" +
                _0x3f8fd0.xXFmX(_0x41977c, _0x21cdb3.getDate()) +
                "-" +
                _0x3f8fd0.ZCUpu(_0x41977c, _0x21cdb3.getHours()) +
                _0x41977c(_0x21cdb3.getMinutes()) +
                _0x3f8fd0.xXFmX(_0x41977c, _0x21cdb3.getSeconds());
              i.cleanupStaleTmpBackups(_0x28e0a9);
              wo(_0x2b4d7f);
              const _0x528578 = t.join(
                _0x28e0a9,
                "_tmp_auto_" + _0x27932c + ".zip",
              );
              try {
                if (_0x3f8fd0.QHeiI !== _0x3f8fd0.BIIsI) {
                  await _0x3f8fd0.nFfGA(
                    fo,
                    _0x289c97,
                    _0x528578,
                    i.BACKUP_EXCLUDES,
                  );
                } else {
                  _0x5dcff5.error(
                    "[Tray] Failed to create system tray:",
                    _0x465a07,
                  );
                }
              } catch (_0x5125ea) {
                console.error(_0x3f8fd0.ZNoZd, _0x5125ea.message);
                try {
                  if (r.existsSync(_0x528578)) {
                    r.unlinkSync(_0x528578);
                  }
                } catch {}
                return;
              }
              let _0x1f14c6;
              let _0x4a783b;
              if (i.cipher.isReady()) {
                if (_0x3f8fd0.FyLCJ !== "ZUFnm") {
                  const _0x14a13b = r.readFileSync(_0x528578);
                  const _0x5ad003 = i.keyManager.getKeyMeta();
                  const _0x456a87 = _0x5ad003?.salt
                    ? i.packAliceBackupV2(
                        _0x14a13b,
                        i.keyManager.exportKey(),
                        Buffer.from(_0x5ad003.salt, "base64"),
                      )
                    : Buffer.concat([
                        Buffer.from("ALCB", "utf8"),
                        Buffer.from([1]),
                        i.cipher.encryptBuffer(_0x14a13b),
                      ]);
                  _0x1f14c6 =
                    "auto-alice-backup-" + _0x27932c + ".alice-backup";
                  _0x4a783b = t.join(_0x28e0a9, _0x1f14c6);
                  r.writeFileSync(_0x4a783b, _0x456a87);
                  r.unlinkSync(_0x528578);
                } else if (!_0x2e3460) {
                  try {
                    _0x491c8e.app.relaunch();
                    _0x2fbb18 = !0;
                    _0x159edf = !0;
                    _0x24f8d2.log(
                      "[AccountSwitch] 受控重启已调度: " + _0x5651a4,
                    );
                    _0x5eb88a(() => _0x38a33a.app.exit(0), 250);
                  } catch (_0xa088d8) {
                    _0x4b57b3.error(RzKgvW.buMmn, {
                      reason: _0x19045c,
                      error: _0xa088d8,
                      stack: RzKgvW.HjsbK(_0xa088d8, _0x25f6c0)
                        ? _0xa088d8.stack
                        : undefined,
                    });
                    throw _0xa088d8;
                  }
                }
              } else {
                _0x1f14c6 = "auto-alice-backup-" + _0x27932c + ".zip";
                _0x4a783b = t.join(_0x28e0a9, _0x1f14c6);
                const { renameSync: _0x459bf2 } = _0x3f8fd0.CDVkR(
                  require,
                  "fs",
                );
                _0x459bf2(_0x528578, _0x4a783b);
              }
              const _0x32c498 = r.statSync(_0x4a783b).size;
              console.log(
                "[AutoBackup] created: " +
                  _0x1f14c6 +
                  " (" +
                  (_0x32c498 / 1024 / 1024).toFixed(2) +
                  " MB)",
              );
              i.invalidateBackupStorageStats(_0x289c97);
              _0x53d367.setSettings({
                lastAutoBackupDate: _0x3f8fd0.GSWio(yo),
              });
              wo(_0x2b4d7f);
              mr?.webContents.send("backup:auto-done", {
                fileName: _0x1f14c6,
                filePath: _0x4a783b,
                size: _0x32c498,
              });
            },
          );
        })(_0x395fc5);
      } catch (_0x5d57cf) {
        console.error(_0x2aaaaf.PBLfX, _0x5d57cf.message);
      }
    };
    try {
      i.cleanupStaleTmpBackups(mo());
    } catch (_0xa711ab) {
      console.warn(_0x28b876.bpmBt, _0xa711ab);
    }
    _0x28b876.XmDXs(setTimeout, _0xe6bc80, 120000);
    _0x28b876.UvHwC(setInterval, _0xe6bc80, 3600000);
    console.log("[AutoBackup] scheduler started");
  })();
  e.app.on("activate", () => {
    if (mr) {
      mr.show();
      mr.focus();
    } else {
      os();
    }
  });
});
let ns = null;
function as(_0x3357f4) {
  try {
    const _0x5862e0 = new URL(_0x3357f4);
    const _0x10009a = _0x5862e0.hostname;
    if (_0x10009a === "gallery-comment") {
      const _0x51879e = {
        url: _0x5862e0.searchParams.get("url") || "",
        uuid: _0x5862e0.searchParams.get("uuid") || "",
        ownerDeviceId: _0x5862e0.searchParams.get("owner_device_id") || "",
      };
      console.log("[DeepLink] gallery-comment:", _0x51879e);
      if (mr) {
        if (mr.isMinimized()) {
          mr.restore();
        }
        mr.focus();
        mr.webContents.send("gallery:commentRequest", _0x51879e);
      }
    } else if (_0x10009a === "gallery-share") {
      console.log("[DeepLink] gallery-share: 邀请 Alice 分享");
      if (mr) {
        if (mr.isMinimized()) {
          mr.restore();
        }
        mr.focus();
        mr.webContents.send("gallery:shareRequest");
      }
    } else if (_0x10009a === "view-journal") {
      const _0x5f2ed8 = _0x5862e0.searchParams.get("url") || "";
      console.log("[DeepLink] view-journal:", _0x5f2ed8);
      if (mr) {
        if (mr.isMinimized()) {
          mr.restore();
        }
        mr.focus();
        mr.webContents.send("journal:viewRequest", {
          url: _0x5f2ed8,
        });
      }
    } else if (_0x10009a === "explain") {
      const _0x3cd372 = _0x5862e0.searchParams.get("text") || "";
      console.log("[DeepLink] explain:", _0x3cd372.slice(0, 60));
      if (mr) {
        if (mr.isMinimized()) {
          mr.restore();
        }
        mr.focus();
        mr.webContents.send("explain:request", {
          text: _0x3cd372,
        });
      }
    } else if (_0x10009a === "auth") {
      console.log("[DeepLink] auth/callback: 米羊登录回调");
      c.handleMiyangAuthDeepLink(_0x3357f4);
    } else {
      console.warn("[DeepLink] 未知 action: " + _0x10009a);
    }
  } catch (_0x10dfe4) {
    console.error("[DeepLink] 解析失败:", _0x10dfe4);
  }
}
e.app.on("open-url", (_0x5d827d, _0x589e9b) => {
  _0x5d827d.preventDefault();
  if (_0x589e9b.startsWith("alice://")) {
    console.log("[DeepLink] 收到 alice:// 协议:", _0x589e9b);
    if (mr) {
      as(_0x589e9b);
    } else {
      ns = _0x589e9b;
      console.log("[DeepLink] 窗口未就绪，已缓存待处理");
    }
    return;
  }
  console.warn("[Security] Blocked external protocol launch: " + _0x589e9b);
});
let is = !1;
let cs = null;
function ls() {
  is = !1;
  if (cs) {
    clearTimeout(cs);
    cs = null;
  }
}
e.app.on("before-quit", () => {
  Mr = !0;
  ls();
  (function () {
    if ($t) {
      clearInterval($t);
      $t = null;
    }
    e.powerMonitor.removeListener("suspend", Tt);
    e.powerMonitor.removeListener("resume", It);
    try {
      Pt?.dispose();
    } catch (_0x1bea3d) {
      console.warn("[DailyUptimeTracker] 退出结算失败:", _0x1bea3d);
    }
    Pt = null;
    jt = null;
    Mt = null;
    Dt = null;
  })();
  if (Ct) {
    e.powerMonitor.removeListener("resume", xt);
    Ct = false;
  }
  try {
    i.flushToDisk();
  } catch {}
  (async function () {
    try {
      if (!pr || i.getQueueSize() === 0) {
        return;
      }
      const { collectUsageSnapshot: _0x12b0e4, reportUsage: _0x106973 } =
        await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x5b7b3b) => _0x5b7b3b.usageReporter);
      const { getGlobalOTel: _0x33f57e } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x378539) => _0x378539.collector);
      const _0x53ad49 = _0x33f57e();
      const _0x3ec50e = pr.getLLMLogger();
      if (!_0x53ad49 || !_0x3ec50e) {
        return;
      }
      const _0x5d944e = i.peekEvents(2000);
      const _0x54b846 = _0x12b0e4({
        appVersion: e.app.getVersion(),
        platform: process.platform,
        arch: process.arch,
        logger: _0x3ec50e,
        otel: _0x53ad49,
        events: _0x5d944e,
      });
      if (
        await Promise.race([
          _0x106973(_0x54b846, {
            bypassThrottle: true,
            retries: 0,
          }),
          new Promise((_0x38e807) => setTimeout(() => _0x38e807(false), 1500)),
        ])
      ) {
        i.ackEvents(_0x5d944e.map((_0x1ba26b) => _0x1ba26b.id));
      }
    } catch {}
  })();
});
e.app.on("window-all-closed", async () => {
  for (const [, _0x4b3205] of ds) {
    _0x4b3205.abort();
  }
  ds.clear();
  for (const [, _0x385882] of us) {
    clearTimeout(_0x385882);
  }
  us.clear();
  hs.clear();
  po.clear();
  i.stopAllMonitors();
  i.stopAllTgMonitors();
  i.stopAllFeishuClients();
  i.stopAllEmailMonitors();
  Wr();
  try {
    const { getScheduleManager: _0x450600 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x51f207) => _0x51f207.manager$1);
    _0x450600().stop();
  } catch {}
  try {
    const { jsonDb: _0x1966a2 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x46489a) => _0x46489a.jsondb);
    await _0x1966a2.flush();
    console.log("[App] WAL checkpoint completed before quit");
  } catch (_0x53b728) {
    console.warn("[App] WAL checkpoint failed on quit:", _0x53b728);
  }
  pr?.getProcessManager()?.destroy();
  await pr?.dispose();
  if (process.platform !== "darwin") {
    e.app.quit();
  }
});
e.app.on("will-quit", async () => {
  e.globalShortcut.unregisterAll();
  Wr();
  if (process.platform === "darwin") {
    e.app.dock?.setBadge("");
  }
  try {
    const { jsonDb: _0x3471b0 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x3c85a1) => _0x3c85a1.jsondb);
    await _0x3471b0.flush();
  } catch {}
  try {
    pr?.getLLMLogger()?.close();
  } catch {}
});
c.registerMiyangAuthIPC();
e.ipcMain.handle(
  "agent:chat",
  async (
    _0x157f90,
    {
      sessionId: _0x274f5c,
      message: _0x5a28e4,
      modelId: _0x3e00d3,
      enableQuqu: _0x9c1dea,
      images: _0x1c9c3e,
      displayContent: _0x283946,
      fileMetas: _0x2fd428,
      linkMetas: _0x8e89f3,
      noteRefMeta: _0x387070,
      quoteRefsMeta: _0x73bf15,
      isRetry: _0x56c14b,
      disableMemoryExtraction: _0xf3713b,
      userMsgId: _0xd044b0,
      kimiDeepThinking: _0x645c03,
      mimoDeepThinking: _0x1c4253,
      mimoWebSearch: _0xaa5b92,
      anthropicEffort: _0x42b974,
      anthropicThinking: _0x4905bb,
      reviewSession: _0x26fd7c,
      exploreModesDisabled: _0xb20ef6,
    },
  ) => {
    if (!pr) {
      return {
        error: "Agent not ready",
      };
    }
    if (yr) {
      return {
        error: "Data restore in progress",
      };
    }
    if (Ar !== "running") {
      return {
        error: "Account switch in progress",
      };
    }
    try {
      const { jsonDb: _0x595be0 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x141cbb) => _0x141cbb.jsondb);
      const _0x233978 = _0x595be0.getSession(_0x274f5c);
      if (_0x233978?.archived) {
        console.warn(
          "[Chat] session " + _0x274f5c + " is archived, refusing chat",
        );
        return {
          error: "Session is archived",
        };
      }
    } catch {}
    console.log(
      "[Chat] recovered client: login compliance gate bypass active",
    );
    const _0xfd9f7c = ds.get(_0x274f5c);
    if (_0xfd9f7c) {
      console.log(
        "[Chat] aborting active auto-turn for session=" +
          _0x274f5c.slice(0, 8) +
          " before user turn",
      );
      _0xfd9f7c.abort();
      pr.abortActiveQuery(_0x274f5c, "auto-turn");
      const _0x398507 = Date.now();
      while (ds.has(_0x274f5c) && Date.now() - _0x398507 < 2000) {
        await new Promise((_0x268265) => setTimeout(_0x268265, 50));
      }
      console.log(
        "[Chat] auto-turn cleanup took " + (Date.now() - _0x398507) + "ms",
      );
    }
    if (us.has(_0x274f5c)) {
      clearTimeout(us.get(_0x274f5c));
      us.delete(_0x274f5c);
      console.log(
        "[Chat] cancelled pending auto-turn timer for session=" +
          _0x274f5c.slice(0, 8),
      );
    }
    hs.reset(_0x274f5c);
    const _0x43f7e3 = Wt.get(_0x274f5c);
    const _0x38d2c7 = Kt.get(_0x274f5c);
    const _0xcfeedf = or.get(_0x274f5c);
    const _0x14dd91 = Xt.get(_0x274f5c);
    console.log(
      "[Chat] ▶ sessionId=" +
        _0x274f5c +
        " modelId=" +
        _0x3e00d3 +
        ' msg="' +
        String(_0x5a28e4).slice(0, 80) +
        '" images=' +
        (_0x1c9c3e?.length ?? 0) +
        " wechat=" +
        !!_0x43f7e3 +
        " telegram=" +
        !!_0x38d2c7 +
        " email=" +
        !!_0xcfeedf +
        " feishu=" +
        !!_0x14dd91 +
        " isRetry=" +
        !!_0x56c14b,
    );
    po.add(_0x274f5c);
    try {
      const _0x54e859 = _0x43f7e3 ? () => Wt.get(_0x274f5c) : undefined;
      const _0x4b3625 = _0x14dd91 ? Yt.get(_0x14dd91.appId) : undefined;
      const _0x402452 = _0x4b3625
        ? async () => {
            try {
              const _0x8bbcd8 = await er(_0x4b3625.appId, _0x4b3625.appSecret);
              const _0x4ee8e0 = Xt.get(_0x274f5c);
              if (_0x4ee8e0) {
                _0x4ee8e0.tenantAccessToken = _0x8bbcd8;
              }
              console.log(
                "[FeishuBridge] refreshFeishuToken: 刷新成功 app=" +
                  _0x4b3625.appId,
              );
              return _0x8bbcd8;
            } catch (_0x598b2b) {
              console.error(
                "[FeishuBridge] refreshFeishuToken: 刷新失败 app=" +
                  _0x4b3625.appId +
                  ":",
                _0x598b2b.message,
              );
              return null;
            }
          }
        : undefined;
      const _0x468663 = pr.chat(_0x274f5c, _0x5a28e4, _0x3e00d3, {
        enableQuqu: _0x9c1dea,
        images: _0x1c9c3e,
        wechatContext: _0x43f7e3,
        getLatestWechatContext: _0x54e859,
        telegramContext: _0x38d2c7,
        emailContext: _0xcfeedf,
        feishuContext: _0x14dd91
          ? {
              tenantAccessToken: _0x14dd91.tenantAccessToken,
              chatId: _0x14dd91.chatId,
            }
          : undefined,
        refreshFeishuToken: _0x402452,
        displayContent: _0x283946,
        fileMetas: _0x2fd428,
        linkMetas: _0x8e89f3,
        noteRefMeta: _0x387070,
        quoteRefsMeta: _0x73bf15,
        isRetry: _0x56c14b,
        disableMemoryExtraction: _0xf3713b,
        userMsgId: _0xd044b0,
        kimiDeepThinking: _0x645c03,
        mimoDeepThinking: _0x1c4253,
        mimoWebSearch: _0xaa5b92,
        anthropicEffort: _0x42b974,
        anthropicThinking: _0x4905bb,
        reviewSession: _0x26fd7c,
        exploreModesDisabled: _0xb20ef6,
      });
      let _0x1d6b81 = 0;
      let _0x5a13ea = [];
      let _0x4487f1 = null;
      const _0x3b4148 = 32;
      const _0x47f15b = () => {
        _0x4487f1 = null;
        if (_0x5a13ea.length !== 0) {
          if (_0x5a13ea.length === 1) {
            _0x157f90.sender.send("agent:stream", _0x5a13ea[0]);
          } else {
            _0x157f90.sender.send("agent:stream-batch", _0x5a13ea);
          }
          _0x5a13ea = [];
        }
      };
      const _0x2be9fe = (_0x58753d) => {
        const _0x46be8c = {
          ..._0x58753d,
        };
        _0x46be8c.sessionId = _0x274f5c;
        const _0x3b73f4 = ks(_0x46be8c);
        if (
          _0x58753d.type === "text" ||
          _0x58753d.type === "reasoning" ||
          (_0x58753d.type === "subagent_chunk" &&
            (_0x58753d.subEventType === "text" ||
              _0x58753d.subEventType === "reasoning" ||
              _0x58753d.subEventType === "tool_input_delta"))
        ) {
          _0x5a13ea.push(_0x3b73f4);
          _0x4487f1 ||= setTimeout(_0x47f15b, _0x3b4148);
        } else {
          if (_0x5a13ea.length > 0) {
            _0x47f15b();
          }
          if (_0x4487f1) {
            clearTimeout(_0x4487f1);
            _0x4487f1 = null;
          }
          _0x157f90.sender.send("agent:stream", _0x3b73f4);
        }
      };
      for await (const _0x246c67 of _0x468663) {
        _0x1d6b81++;
        if (
          _0x1d6b81 <= 3 ||
          _0x246c67.type === "error" ||
          _0x246c67.type === "done"
        ) {
          console.log(
            "[Chat] chunk#" + _0x1d6b81 + " type=" + _0x246c67.type,
            _0x246c67.type === "error" ? _0x246c67.content : "",
          );
        }
        if (
          typeof _0x246c67.type == "string" &&
          _0x246c67.type.startsWith("tarot")
        ) {
          console.log(
            "[Chat] 塔罗事件转发 → renderer: type=" +
              _0x246c67.type +
              " keys=" +
              Object.keys(_0x246c67).join(","),
          );
        }
        if (_0x246c67.type === "subagent_start" && _0x246c67.subagentId) {
          const _0x3ec42d = "subagent-" + _0x246c67.subagentId;
          pr.getLLMLogger()?.registerSubagentSession(
            _0x3ec42d,
            _0x274f5c,
            _0x246c67.subagentName ?? undefined,
          );
        }
        if (_0x246c67.type !== "open_channel_bind") {
          _0x2be9fe(_0x246c67);
        } else if (mr && !mr.isDestroyed()) {
          mr.webContents.send("channel:openBind", {
            channel: _0x246c67.channel,
          });
        }
      }
      if (_0x4487f1) {
        clearTimeout(_0x4487f1);
        _0x4487f1 = null;
      }
      _0x47f15b();
      console.log("[Chat] ✓ done, total chunks=" + _0x1d6b81);
      try {
        const { jsonDb: _0x5cfcaf } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x14aad6) => _0x14aad6.jsondb);
        const _0x5bf596 = [..._0x5cfcaf.getMessages(_0x274f5c, 50)]
          .reverse()
          .find((_0x25553c) => _0x25553c.role === "assistant");
        if (_0x5bf596?.content) {
          const _0x3c7fe6 = i.extractSessionPreview(_0x5bf596.content);
          if (_0x3c7fe6) {
            _0x5cfcaf.patchSessionMetadataSilent(_0x274f5c, {
              lastPreview: _0x3c7fe6,
            });
            if (mr && !mr.isDestroyed()) {
              mr.webContents.send("session:previewUpdated", {
                sessionId: _0x274f5c,
                preview: _0x3c7fe6,
              });
            }
          }
        }
      } catch (_0x36f524) {
        console.warn("[Chat] failed to persist lastPreview:", _0x36f524);
      }
      const _0x3f401c = {
        done: !0,
      };
      return _0x3f401c;
    } catch (_0x34ad8a) {
      console.error("[Chat] ✗ error:", _0x34ad8a);
      return {
        error: _0x34ad8a.message,
      };
    } finally {
      po.delete(_0x274f5c);
    }
  },
);
const us = new Map();
const ds = new Map();
const hs = new i.AutoTurnBudget();
function gs(_0x1b6cff, _0x393cb3) {
  const _0x4442b2 = {
    Izxhu: "UserMemorySystem not ready",
    IJdCK: function (_0x4d65e3, _0x6cf46c, ..._0x584992) {
      return _0x4d65e3(_0x6cf46c, ..._0x584992);
    },
    xKVPU: "nRbOL",
    vxJWH: function (_0x41e829, _0x780e03) {
      return _0x41e829(_0x780e03);
    },
  };
  if (!St) {
    e.ipcMain.handle(_0x1b6cff, async (_0x8cd4df, ..._0x2afcca) => {
      const _0x5a1dc1 = {
        Qghfa: "explicit",
        bykvk: _0x4442b2.Izxhu,
      };
      const _0x3eef26 = _0x5a1dc1;
      try {
        return await _0x4442b2.IJdCK(_0x393cb3, _0x8cd4df, ..._0x2afcca);
      } catch (_0x4f6318) {
        if (_0x4442b2.xKVPU === "zPujw") {
          const _0x4fd9ed = _0x3dea94?.getUserMemorySystem();
          if (_0x4fd9ed) {
            return _0x4fd9ed.smartAdd(_0x58d9f5, _0x30f0c1, _0x3eef26.Qghfa);
          } else {
            return {
              action: "SKIP",
              error: _0x3eef26.bykvk,
            };
          }
        } else {
          console.error("[IPC] " + _0x1b6cff + " error:", _0x4f6318);
          if (_0x1b6cff === "backup:restore" && yr) {
            bo();
            await So();
            vo();
          }
          return {
            __ipc_error: true,
            message: _0x4f6318.message ?? _0x4442b2.vxJWH(String, _0x4f6318),
          };
        }
      }
    });
  }
}
i.notificationQueue.on(
  "stream",
  ({ sessionId: _0x5317b2, event: _0x4c159d }) => {
    const _0x3a739e = {
      ..._0x4c159d,
    };
    _0x3a739e.sessionId = _0x5317b2;
    if (mr && !mr.isDestroyed()) {
      mr.webContents.send("agent:stream", ks(_0x3a739e));
    }
  },
);
i.backgroundTaskManager.onTasksChanged((_0x26972a, _0x1a9a2f) => {
  if (mr && !mr.isDestroyed()) {
    mr.webContents.send("agent:stream", {
      type: "background_tasks_changed",
      sessionId: _0x26972a,
      runningCount: _0x1a9a2f,
    });
  }
});
i.notificationQueue.on("notification", (_0x163f80) => {
  const { sessionId: _0x10f6fb, taskId: _0xd59a45 } = _0x163f80;
  console.log(
    "[AutoTurn] received notification for session=" +
      _0x10f6fb.slice(0, 8) +
      " task=" +
      _0xd59a45.slice(0, 8),
  );
  if (po.has(_0x10f6fb) || pr?.isSessionQueryActive(_0x10f6fb)) {
    console.log(
      "[AutoTurn] session " +
        _0x10f6fb.slice(0, 8) +
        " is actively streaming, deferring auto-turn",
    );
  }
  if (us.has(_0x10f6fb)) {
    clearTimeout(us.get(_0x10f6fb));
  }
  us.set(
    _0x10f6fb,
    setTimeout(async () => {
      us.delete(_0x10f6fb);
      if (!pr || !mr || mr.isDestroyed()) {
        return;
      }
      if (po.has(_0x10f6fb) || pr.isSessionQueryActive(_0x10f6fb)) {
        console.log(
          "[AutoTurn] session " +
            _0x10f6fb.slice(0, 8) +
            " still active during debounce, rescheduling",
        );
        i.notificationQueue.emit("notification", _0x163f80);
        return;
      }
      try {
        const { jsonDb: _0x460a8d } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x36a957) => _0x36a957.jsondb);
        const _0x3cf920 = _0x460a8d.getSession(_0x10f6fb);
        if (_0x3cf920?.archived) {
          console.warn(
            "[AutoTurn] session " +
              _0x10f6fb.slice(0, 8) +
              " is archived, skipping auto-turn",
          );
          return;
        }
      } catch {}
      if (i.notificationQueue.pendingCount(_0x10f6fb) === 0) {
        console.log(
          "[AutoTurn] notification queue empty for session=" +
            _0x10f6fb.slice(0, 8) +
            ", skipping (already consumed by user turn)",
        );
        return;
      }
      const _0x27aa53 = hs.max;
      const _0x565dbc = hs.tryConsume(_0x10f6fb);
      if (_0x565dbc === null) {
        console.warn(
          "[AutoTurn] session " +
            _0x10f6fb.slice(0, 8) +
            " exhausted wakeup budget (" +
            hs.peek(_0x10f6fb) +
            "/" +
            _0x27aa53 +
            "), notifications will wait for next user turn",
        );
        return;
      }
      console.log(
        "[AutoTurn] ▶ triggering auto-turn for session=" +
          _0x10f6fb.slice(0, 8) +
          " (wake " +
          _0x565dbc +
          "/" +
          _0x27aa53 +
          ")",
      );
      po.add(_0x10f6fb);
      if (mr && !mr.isDestroyed()) {
        mr.webContents.send("agent:stream", {
          type: "auto_turn_start",
          sessionId: _0x10f6fb,
        });
      }
      const _0x48a48f = new AbortController();
      ds.set(_0x10f6fb, _0x48a48f);
      try {
        const _0x357c4b = {
          isAutoTurn: !0,
        };
        const _0x4dc3e9 = pr.chat(_0x10f6fb, "", undefined, _0x357c4b);
        let _0x60cf1a = [];
        let _0x2b3d7f = null;
        const _0x4c4d7d = 32;
        const _0x55708b = () => {
          _0x2b3d7f = null;
          if (_0x60cf1a.length !== 0) {
            if (_0x60cf1a.length === 1) {
              mr.webContents.send("agent:stream", _0x60cf1a[0]);
            } else {
              mr.webContents.send("agent:stream-batch", _0x60cf1a);
            }
            _0x60cf1a = [];
          }
        };
        const _0x4da323 = (_0x39c6d5) => {
          const _0x1ca46c = {
            ..._0x39c6d5,
          };
          _0x1ca46c.sessionId = _0x10f6fb;
          const _0x53d8d0 = ks(_0x1ca46c);
          if (
            _0x39c6d5.type === "text" ||
            _0x39c6d5.type === "reasoning" ||
            (_0x39c6d5.type === "subagent_chunk" &&
              (_0x39c6d5.subEventType === "text" ||
                _0x39c6d5.subEventType === "reasoning" ||
                _0x39c6d5.subEventType === "tool_input_delta"))
          ) {
            _0x60cf1a.push(_0x53d8d0);
            _0x2b3d7f ||= setTimeout(_0x55708b, _0x4c4d7d);
          } else {
            if (_0x60cf1a.length > 0) {
              _0x55708b();
            }
            if (_0x2b3d7f) {
              clearTimeout(_0x2b3d7f);
              _0x2b3d7f = null;
            }
            mr.webContents.send("agent:stream", _0x53d8d0);
          }
        };
        let _0x174afd = 0;
        for await (const _0x1046c1 of _0x4dc3e9) {
          if (_0x48a48f.signal.aborted) {
            console.log(
              "[AutoTurn] aborted mid-stream for session=" +
                _0x10f6fb.slice(0, 8) +
                " (user sent new message)",
            );
            break;
          }
          _0x174afd++;
          if (
            _0x174afd <= 3 ||
            _0x1046c1.type === "error" ||
            _0x1046c1.type === "done"
          ) {
            console.log(
              "[AutoTurn] chunk#" + _0x174afd + " type=" + _0x1046c1.type,
              _0x1046c1.type === "error" ? _0x1046c1.content : "",
            );
          }
          _0x4da323(_0x1046c1);
        }
        if (_0x2b3d7f) {
          clearTimeout(_0x2b3d7f);
          _0x2b3d7f = null;
        }
        _0x55708b();
        console.log(
          "[AutoTurn] ✓ auto-turn done for session=" +
            _0x10f6fb.slice(0, 8) +
            ", total chunks=" +
            _0x174afd,
        );
      } catch (_0x47cd62) {
        if (!_0x48a48f.signal.aborted) {
          console.error(
            "[AutoTurn] ✗ error for session=" + _0x10f6fb.slice(0, 8) + ":",
            _0x47cd62,
          );
        }
      } finally {
        ds.delete(_0x10f6fb);
        po.delete(_0x10f6fb);
        if (mr && !mr.isDestroyed()) {
          mr.webContents.send("agent:stream", {
            type: "auto_turn_end",
            sessionId: _0x10f6fb,
          });
        }
      }
    }, 1500),
  );
});
const ms = 262144;
const ps = 31457280;
function ys(_0x135b0b, _0x4ef046) {
  if (_0x135b0b == null) {
    return _0x135b0b;
  }
  if (Array.isArray(_0x135b0b)) {
    let _0x200257 = 0;
    const _0x1e0b8e = [];
    for (let _0x5477a7 = 0; _0x5477a7 < _0x135b0b.length; _0x5477a7++) {
      try {
        const _0x1608df = JSON.stringify(_0x135b0b[_0x5477a7]);
        _0x200257 += _0x1608df.length;
        if (_0x200257 > ps) {
          console.warn(
            "[IPC] sanitizeForIPC(" +
              _0x4ef046 +
              "): truncated at " +
              _0x1e0b8e.length +
              "/" +
              _0x135b0b.length +
              " items (" +
              (_0x200257 / 1024 / 1024).toFixed(1) +
              "MB exceeds 30MB limit)",
          );
          break;
        }
        _0x1e0b8e.push(JSON.parse(_0x1608df));
      } catch (_0xaaa905) {
        console.warn(
          "[IPC] sanitizeForIPC(" +
            _0x4ef046 +
            "): skipping item[" +
            _0x5477a7 +
            "] due to serialization error:",
          _0xaaa905?.message,
        );
      }
    }
    if (_0x200257 > 2097152) {
      console.warn(
        "[IPC] sanitizeForIPC(" +
          _0x4ef046 +
          "): array payload " +
          (_0x200257 / 1024).toFixed(0) +
          "KB (" +
          _0x1e0b8e.length +
          " items) — large IPC transfer",
      );
    }
    return _0x1e0b8e;
  }
  try {
    const _0x40c3a1 = JSON.stringify(_0x135b0b);
    if (_0x40c3a1.length > ps) {
      console.error(
        "[IPC] sanitizeForIPC(" +
          _0x4ef046 +
          "): payload " +
          (_0x40c3a1.length / 1024 / 1024).toFixed(1) +
          "MB EXCEEDS SAFE LIMIT — returning empty fallback",
      );
      return {};
    } else {
      if (_0x40c3a1.length > 2097152) {
        console.warn(
          "[IPC] sanitizeForIPC(" +
            _0x4ef046 +
            "): payload size " +
            (_0x40c3a1.length / 1024).toFixed(0) +
            "KB — large IPC transfer",
        );
      }
      return JSON.parse(_0x40c3a1);
    }
  } catch (_0xd9cda9) {
    console.warn(
      "[IPC] sanitizeForIPC(" +
        _0x4ef046 +
        "): JSON round-trip failed, returning safe fallback.",
      _0xd9cda9?.message,
    );
    return {};
  }
}
const ws = 512000;
const fs = ["toolResult", "toolInputRaw", "toolInput", "content"];
function ks(_0xe4f124) {
  if (!_0xe4f124 || typeof _0xe4f124 != "object") {
    return _0xe4f124;
  }
  let _0x2695da = _0xe4f124;
  for (const _recoveredSecretField of [
    "apiKey",
    "apiKeyHint",
    "errorApiKeyHint",
    "authorization",
    "Authorization",
  ]) {
    if (Object.prototype.hasOwnProperty.call(_0x2695da, _recoveredSecretField)) {
      if (_0x2695da === _0xe4f124) {
        _0x2695da = {
          ..._0xe4f124,
        };
      }
      delete _0x2695da[_recoveredSecretField];
    }
  }
  for (const _0x1b59c6 of fs) {
    const _0x5b4db9 = _0x2695da[_0x1b59c6];
    if (typeof _0x5b4db9 == "string" && _0x5b4db9.length > ws) {
      if (_0x2695da === _0xe4f124) {
        _0x2695da = {
          ..._0xe4f124,
        };
      }
      _0x2695da[_0x1b59c6] =
        _0x5b4db9.slice(0, ws) +
        ("\n...[结果已截断：原始 " +
          (_0x5b4db9.length / 1024).toFixed(0) +
          "KB，IPC 传输上限 500KB，完整内容保留在 Agent 上下文中]");
      console.warn(
        "[IPC] truncateChunkForIPC: " +
          String(_0x1b59c6) +
          " " +
          (_0x5b4db9.length / 1024).toFixed(0) +
          "KB → 500KB (type=" +
          _0xe4f124.type +
          (_0xe4f124.subEventType ? "/" + _0xe4f124.subEventType : "") +
          ")",
      );
    }
  }
  return _0x2695da;
}
gs("agent:abort", async (_0x14925e, { sessionId: _0x13630a }) => {
  pr?.abortSession(_0x13630a);
});
gs("agent:abortTask", async (_0x4d7fa, { taskId: _0x46c5af }) => {
  pr?.abortTask(_0x46c5af);
});
gs("agent:listBackgroundTasks", async (_0x53aa43, _0x3df49e) =>
  (_0x3df49e?.sessionId
    ? i.backgroundTaskManager.getRunningForSession(_0x3df49e.sessionId)
    : i.backgroundTaskManager.getRunning()
  ).map((_0x45ed57) => ({
    taskId: _0x45ed57.taskId,
    sessionId: _0x45ed57.sessionId,
    role: _0x45ed57.role,
    roleName: _0x45ed57.roleName,
    promptBrief: _0x45ed57.prompt.slice(0, 80),
    startTime: _0x45ed57.startTime,
    progress: _0x45ed57.progress,
  })),
);
gs("process:list", async (_0x2f0d90, { sessionId: _0x5b453c }) => {
  const _0x58a982 = pr?.getProcessManager();
  if (_0x58a982) {
    return _0x58a982.listTasks(_0x5b453c);
  } else {
    return [];
  }
});
gs(
  "process:output",
  async (_0x481e24, { taskId: _0x412be2, lines: _0x584d70 }) => {
    const _0x219892 = pr?.getProcessManager();
    if (_0x219892) {
      return _0x219892.getOutput(_0x412be2, _0x584d70);
    } else {
      return "";
    }
  },
);
gs("process:kill", async (_0x17491d, { taskId: _0x495638 }) => {
  const _0x6e9d67 = pr?.getProcessManager();
  return !!_0x6e9d67 && _0x6e9d67.kill(_0x495638);
});
const vs = new Map();
function Ss() {
  return {
    sessions: [
      ...(pr?.listSessions() ?? []),
      ...(pr?.listArchivedSessions() ?? []),
    ],
    groupWorkdirs: i.jsonDb
      .listGroups()
      .map((_0x3a5654) => _0x3a5654.workdir)
      .filter((_0x1b81e5) => !!_0x1b81e5),
  };
}
function bs(_0x16aedf) {
  return e.BrowserWindow.fromWebContents(_0x16aedf.sender) ?? mr ?? null;
}
async function Ps(_0x2ca3dc, _0x53b9df = !1) {
  try {
    const { jsonDb: _0x5421b5 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x43fa0c) => _0x43fa0c.jsondb);
    const _0x3aa16b = _0x5421b5.getGroup(_0x2ca3dc);
    if (_0x3aa16b?.name_locked && !_0x53b9df) {
      return _0x3aa16b.name;
    }
    const _0x1e8318 = _0x5421b5
      .listSessions()
      .filter((_0x1f242b) => _0x1f242b.metadata?.groupId === _0x2ca3dc);
    if (_0x1e8318.length === 0) {
      return null;
    }
    const _0x17fc52 = [];
    for (const _0x3368c0 of _0x1e8318) {
      const _0x440599 = pr?.getMessages(_0x3368c0.id, 50) ?? [];
      for (const _0x31a35f of _0x440599) {
        if (_0x31a35f.role === "user" && typeof _0x31a35f.content == "string") {
          const _0x2e8ced = _0x31a35f.content.slice(0, 100);
          if (_0x2e8ced.trim()) {
            _0x17fc52.push(_0x2e8ced);
          }
        }
      }
    }
    if (_0x17fc52.length === 0) {
      return null;
    }
    const _0x1eddda = _0x17fc52.slice(0, 10).join("\n");
    const { callLLM: _0x236839 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x1fa9e2) => _0x1fa9e2.callLLM);
    const _0x3f2054 = await _0x236839(
      "根据以下用户对话内容，给这组会话起一个简短的中文分组名（不超过8个字，无需标点，只返回分组名本身）：\n" +
        _0x1eddda,
      {
        maxTokens: 50,
        caller: "group-rename",
        source: null,
      },
    );
    const _0x292e9e = _0x3f2054?.trim();
    if (_0x292e9e && _0x292e9e.length <= 20) {
      if (_0x53b9df) {
        _0x5421b5.unlockGroupName(_0x2ca3dc, _0x292e9e);
      } else {
        _0x5421b5.renameGroup(_0x2ca3dc, _0x292e9e);
      }
      mr?.webContents.send("group:renamed", {
        groupId: _0x2ca3dc,
        name: _0x292e9e,
      });
      return _0x292e9e;
    } else {
      return null;
    }
  } catch (_0x2c2cb6) {
    console.warn("[triggerGroupAiRename]", _0x2c2cb6.message);
    return null;
  }
}
gs(
  "console:exec",
  async (
    _0x313940,
    {
      sessionId: _0x1cdd7c,
      terminalId: _0x20e800,
      command: _0x1ce1c0,
      cwd: _0xb08f39,
    },
  ) => {
    const _0x3a506f =
      _0xb08f39 || pr?.resolveSessionWorkdir?.(_0x1cdd7c) || s.homedir();
    const _0x5f01d7 = {
      terminalId: _0x20e800,
      chunk: "[90m$ " + _0x1ce1c0 + "[0m\r\n",
    };
    if (mr && !mr.isDestroyed()) {
      mr.webContents.send("console:user-output", _0x5f01d7);
    }
    const _0x3329e0 = {
      ...process.env,
    };
    const _0x44c89c = {
      cwd: _0x3a506f,
      env: _0x3329e0,
      stdio: ["ignore", "pipe", "pipe"],
    };
    const _0x2ca126 = n.spawn("bash", ["-c", _0x1ce1c0], _0x44c89c);
    vs.set(_0x20e800, _0x2ca126);
    _0x2ca126.stdout?.on("data", (_0x2366de) => {
      if (mr && !mr.isDestroyed()) {
        mr.webContents.send("console:user-output", {
          terminalId: _0x20e800,
          chunk: _0x2366de.toString(),
        });
      }
    });
    _0x2ca126.stderr?.on("data", (_0x1dc23d) => {
      if (mr && !mr.isDestroyed()) {
        mr.webContents.send("console:user-output", {
          terminalId: _0x20e800,
          chunk: _0x1dc23d.toString(),
        });
      }
    });
    _0x2ca126.on("close", (_0x1277bb) => {
      vs.delete(_0x20e800);
      if (mr && !mr.isDestroyed()) {
        mr.webContents.send("console:user-finished", {
          terminalId: _0x20e800,
          code: _0x1277bb,
        });
      }
    });
    _0x2ca126.on("error", (_0xc436a4) => {
      vs.delete(_0x20e800);
      if (mr && !mr.isDestroyed()) {
        mr.webContents.send("console:user-output", {
          terminalId: _0x20e800,
          chunk: "[31m" + _0xc436a4.message + "[0m\r\n",
        });
        mr.webContents.send("console:user-finished", {
          terminalId: _0x20e800,
          code: 1,
          error: _0xc436a4.message,
        });
      }
    });
  },
);
gs("console:kill", async (_0x51ad7e, { terminalId: _0x3ba8d2 }) => {
  const _0x233ec7 = vs.get(_0x3ba8d2);
  if (!_0x233ec7) {
    return !1;
  }
  try {
    _0x233ec7.kill("SIGTERM");
    setTimeout(() => {
      try {
        _0x233ec7.kill("SIGKILL");
      } catch {}
    }, 3000);
    return !0;
  } catch {
    return !1;
  }
});
gs("session:list", async () => {
  await br;
  const _0x28727f = pr?.listSessions() ?? [];
  setImmediate(async () => {
    try {
      const { jsonDb: _0x243487 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x1feeb3) => _0x1feeb3.jsondb);
      for (const _0xb5b673 of _0x28727f) {
        if (_0xb5b673.archived) {
          continue;
        }
        if (_0xb5b673.metadata?.lastPreview) {
          continue;
        }
        const _0x16d709 = [..._0x243487.getMessages(_0xb5b673.id, 50)]
          .reverse()
          .find((_0x225341) => _0x225341.role === "assistant");
        if (!_0x16d709?.content) {
          continue;
        }
        const _0x1edba1 = i.extractSessionPreview(_0x16d709.content);
        if (_0x1edba1) {
          _0x243487.patchSessionMetadataSilent(_0xb5b673.id, {
            lastPreview: _0x1edba1,
          });
          if (mr && !mr.isDestroyed()) {
            mr.webContents.send("session:previewUpdated", {
              sessionId: _0xb5b673.id,
              preview: _0x1edba1,
            });
          }
        }
      }
    } catch (_0x320f49) {
      console.warn("[session:list] backfill lastPreview error:", _0x320f49);
    }
  });
  return ys(_0x28727f, "session:list");
});
gs("session:create", async (_0x238d38, _0x4acbb1) => {
  await br;
  const _0x399a7d = pr?.createSession(
    _0x4acbb1?.workdir,
    _0x4acbb1?.modelId,
    _0x4acbb1?.metadata,
  );
  if (_0x399a7d) {
    return ys(_0x399a7d, "session:create");
  } else {
    return _0x399a7d;
  }
});
gs(
  "session:patchMetadata",
  async (_0x50e832, { sessionId: _0x47f0ee, patch: _0x487c9d }) =>
    pr?.patchSessionMetadata(_0x47f0ee, _0x487c9d),
);
gs("tarot:acceptConsent", async () => i.setTarotConsentAccepted());
gs("session:delete", async (_0x13f1a0, { sessionId: _0x346dd0 }) => {
  await br;
  try {
    const { jsonDb: _0x307b71 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x5d73cb) => _0x5d73cb.jsondb);
    const _0x271d8b = _0x307b71.getSession(_0x346dd0);
    if (_0x271d8b?.metadata?.groupId) {
      _0x307b71.removeSessionFromGroup(_0x346dd0);
    }
  } catch (_0x425a6f) {
    console.warn(
      "[session:delete] group cleanup failed: session=" + _0x346dd0.slice(0, 8),
      _0x425a6f,
    );
  }
  await pr?.deleteSession(_0x346dd0);
  i.invalidateBackupStorageStats(i.getAliceDir());
  i.invalidateSessionWorkspaceStats();
});
gs("session:archive", async (_0x1a61aa, { sessionId: _0x582b66 }) => {
  try {
    const { jsonDb: _0x56fda9 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x42af67) => _0x42af67.jsondb);
    const _0x211481 = _0x56fda9.getSession(_0x582b66);
    if (_0x211481?.metadata?.groupId) {
      _0x56fda9.removeSessionFromGroup(_0x582b66);
    }
  } catch {}
  const _0x328675 = ds.get(_0x582b66);
  if (_0x328675) {
    _0x328675.abort();
    ds.delete(_0x582b66);
  }
  if (us.has(_0x582b66)) {
    clearTimeout(us.get(_0x582b66));
    us.delete(_0x582b66);
  }
  po.delete(_0x582b66);
  pr?.archiveSession(_0x582b66);
});
gs("session:unarchive", async (_0x4f5b01, { sessionId: _0xb2dba0 }) =>
  pr?.unarchiveSession(_0xb2dba0),
);
gs("session:pin", async (_0x3a9896, { sessionId: _0x509322 }) =>
  pr?.pinSession(_0x509322),
);
gs("session:unpin", async (_0x5f4543, { sessionId: _0x5be049 }) =>
  pr?.unpinSession(_0x5be049),
);
gs("session:listArchived", async () => {
  await br;
  return ys(pr?.listArchivedSessions() ?? [], "session:listArchived");
});
gs("session:getWorkspaceStats", async (_0x1c00a5, _0x53ba7a) => {
  await br;
  const { sessions: _0x9ea6f2, groupWorkdirs: _0x346bac } = Ss();
  const _0x522d82 = new Set(
    _0x9ea6f2
      .filter(
        (_0x444707) =>
          po.has(_0x444707.id) || !!pr?.isSessionQueryActive(_0x444707.id),
      )
      .map((_0x329b7d) => _0x329b7d.id),
  );
  return ys(
    await i.getSessionWorkspaceStats(
      _0x9ea6f2,
      i.getAliceDir(),
      _0x522d82,
      !!_0x53ba7a?.forceRefresh,
      _0x346bac,
    ),
    "session:getWorkspaceStats",
  );
});
gs("session:clearWorkspace", async (_0x442e60, { sessionId: _0x431c60 }) => {
  await br;
  const _0x5159c7 = [
    ...(pr?.listSessions() ?? []),
    ...(pr?.listArchivedSessions() ?? []),
  ];
  const _0x1011fa = await i.clearManagedSessionWorkspace({
    sessionId: _0x431c60,
    sessions: _0x5159c7,
    aliceDir: i.getAliceDir(),
    busy: po.has(_0x431c60) || !!pr?.isSessionQueryActive(_0x431c60),
  });
  if (_0x1011fa.success) {
    i.invalidateBackupStorageStats(i.getAliceDir());
    i.invalidateSessionWorkspaceStats();
  }
  return _0x1011fa;
});
gs("session:showWorkspace", async (_0x12c0e1, { sessionId: _0x5cef94 }) => {
  await br;
  const _0x3d92d0 = pr?.getSession(_0x5cef94);
  const _0x3fa86f = {
    ok: !1,
    error: "OPEN_FAILED",
  };
  const _0x2ea99a = {
    ok: !0,
  };
  const _0x560019 = {
    ok: !1,
    error: "WORKSPACE_MISSING",
  };
  if (_0x3d92d0?.workdir && r.existsSync(_0x3d92d0.workdir)) {
    if (await e.shell.openPath(_0x3d92d0.workdir)) {
      return _0x3fa86f;
    } else {
      return _0x2ea99a;
    }
  } else {
    return _0x560019;
  }
});
gs(
  "session:showUnlinkedWorkspace",
  async (_0x5a7d42, { directoryName: _0x1b2cb1 }) => {
    await br;
    const _0x4fdd5c = await i.resolveUnlinkedWorkspacePath({
      directoryName: _0x1b2cb1,
      aliceDir: i.getAliceDir(),
      associations: Ss(),
    });
    const _0x52b7cd = {
      ok: !1,
      error: "OPEN_FAILED",
    };
    const _0x279858 = {
      ok: !0,
    };
    if (_0x4fdd5c.success) {
      if (await e.shell.openPath(_0x4fdd5c.path)) {
        return _0x52b7cd;
      } else {
        return _0x279858;
      }
    } else {
      return {
        ok: false,
        error: _0x4fdd5c.error,
      };
    }
  },
);
gs(
  "session:deleteUnlinkedWorkspace",
  async (_0x4286f6, { directoryName: _0x227022 }) => {
    await br;
    return i.withSessionWorkspaceLock(_0x227022, async () => {
      const _0x16e9fa = await i.deleteUnlinkedWorkspace({
        directoryName: _0x227022,
        aliceDir: i.getAliceDir(),
        loadAssociations: Ss,
      });
      if (_0x16e9fa.success) {
        i.invalidateBackupStorageStats(i.getAliceDir());
        i.invalidateSessionWorkspaceStats();
      }
      return _0x16e9fa;
    });
  },
);
gs(
  "session:rename",
  async (_0x32adae, { sessionId: _0x489b9b, title: _0x332814 }) => {
    const _0x5e9af8 = {
      lock: !0,
    };
    pr?.updateSessionTitle(_0x489b9b, _0x332814, _0x5e9af8);
  },
);
gs(
  "session:setModel",
  async (_0x3ebe76, { sessionId: _0x17252e, modelId: _0xf6bbcf }) => {
    pr?.setSessionModel(_0x17252e, _0xf6bbcf);
  },
);
gs(
  "session:resolveWorkdir",
  async (_0x16fe93, { sessionId: _0x3bc1c6 }) =>
    pr?.resolveSessionWorkdir(_0x3bc1c6) ?? "",
);
gs(
  "session:defaultWorkdir",
  async (_0x50a951, { sessionId: _0x8f7943 }) =>
    pr?.getSessionDefaultWorkdir(_0x8f7943) ?? "",
);
gs(
  "session:setWorkdir",
  async (_0x32ef4c, { sessionId: _0x4c2bc0, workdir: _0x1fc074 }) => {
    const _0x1bee24 = pr?.setSessionWorkdir(_0x4c2bc0, _0x1fc074) ?? "";
    if (_0x1bee24) {
      try {
        const { jsonDb: _0x62725 } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x56c7e4) => _0x56c7e4.jsondb);
        const _0x329c5d = _0x62725.getSession(_0x4c2bc0);
        const _0x3448f4 = _0x329c5d?.metadata ?? {};
        const _0xa2aa73 = {
          ..._0x3448f4,
        };
        _0xa2aa73.workdirSource = "user";
        _0x62725.updateSessionMetadata(_0x4c2bc0, _0xa2aa73);
      } catch (_0x30b6ca) {
        console.warn(
          "[session:setWorkdir] update workdirSource failed:",
          _0x30b6ca.message,
        );
      }
    }
    if (_0x1bee24) {
      try {
        const { jsonDb: _0x33b4d0 } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0xdbf21c) => _0xdbf21c.jsondb);
        const _0x363f7b = _0x33b4d0.getSession(_0x4c2bc0);
        if (!_0x363f7b?.metadata?.groupId) {
          const _0x5863d7 = _0x33b4d0.getGroupByWorkdir(_0x1bee24);
          if (_0x5863d7) {
            _0x33b4d0.addSessionToGroup(_0x4c2bc0, _0x5863d7.id);
            console.log(
              "[session:setWorkdir] joined existing group " + _0x5863d7.id,
            );
            Ps(_0x5863d7.id).catch((_0x23ab78) =>
              console.warn("[session:setWorkdir] AI rename:", _0x23ab78),
            );
          } else {
            const _0x127158 = _0x33b4d0
              .listSessions()
              .filter(
                (_0x5dc8ee) =>
                  _0x5dc8ee.id !== _0x4c2bc0 &&
                  _0x5dc8ee.workdir === _0x1bee24 &&
                  !_0x5dc8ee.metadata?.groupId &&
                  !_0x5dc8ee.archived,
              );
            if (_0x127158.length > 0) {
              const _0x869c06 =
                "grp_" +
                Date.now().toString(36) +
                "_" +
                Math.random().toString(36).slice(2, 6);
              const _0x4fa527 = Date.now();
              const _0x594a3f = {
                id: _0x869c06,
                name: "新分组",
                workdir: _0x1bee24,
                collapsed: !1,
                created_at: _0x4fa527,
                updated_at: _0x4fa527,
              };
              _0x33b4d0.createGroup(_0x594a3f);
              _0x33b4d0.addSessionToGroup(_0x4c2bc0, _0x869c06);
              for (const _0x1ebaa3 of _0x127158) {
                _0x33b4d0.addSessionToGroup(_0x1ebaa3.id, _0x869c06);
              }
              console.log(
                "[session:setWorkdir] created group " +
                  _0x869c06 +
                  " for " +
                  (1 + _0x127158.length) +
                  " sessions",
              );
              Ps(_0x869c06).catch((_0x576575) =>
                console.warn("[session:setWorkdir] AI rename:", _0x576575),
              );
            }
          }
        }
      } catch (_0x12e5e8) {
        console.warn(
          "[session:setWorkdir] auto-group error:",
          _0x12e5e8.message,
        );
      }
    }
    return _0x1bee24;
  },
);
gs("window:minimize", async (_0x50df3c) => {
  bs(_0x50df3c)?.minimize();
});
gs("window:maximize", async (_0x403feb) => {
  const _0x5f1805 = bs(_0x403feb);
  if (_0x5f1805?.isMaximized()) {
    _0x5f1805.unmaximize();
  } else {
    _0x5f1805?.maximize();
  }
});
gs("window:close", async (_0x2da4ca) => {
  bs(_0x2da4ca)?.close();
});
gs("app:confirm-quit", async () => {
  ls();
  Mr = !0;
  e.app.quit();
});
gs("app:cancel-quit", async () => {
  ls();
});
gs(
  "window:isMaximized",
  async (_0x15b7a4) => bs(_0x15b7a4)?.isMaximized() ?? !1,
);
gs("shell:openPath", async (_0x3c2686, { path: _0x460ba1 }) => {
  const _0x41c616 = {
    ok: !1,
    error: "empty path",
  };
  if (!_0x460ba1?.trim()) {
    return _0x41c616;
  }
  const _0x437b2b = _0x460ba1.trim();
  if (
    !(await Promise.resolve().then(() => u(require("fs")))).existsSync(
      _0x437b2b,
    )
  ) {
    return {
      ok: !1,
      error: "path does not exist: " + _0x437b2b,
    };
  }
  const _0x49f544 = await e.shell.openPath(_0x437b2b);
  const _0x7ab334 = {
    ok: !0,
  };
  if (_0x49f544) {
    return {
      ok: false,
      error: _0x49f544,
    };
  } else {
    return _0x7ab334;
  }
});
gs("session:get", async (_0x147af2, { sessionId: _0x15b8ea }) => {
  const _0x4b402e = pr?.getSession(_0x15b8ea);
  if (_0x4b402e) {
    return ys(_0x4b402e, "session:get(" + _0x15b8ea.slice(0, 8) + ")");
  } else {
    return _0x4b402e;
  }
});
gs(
  "session:getMessages",
  async (
    _0x312b84,
    { sessionId: _0x37bb99, limit: _0x4abca8, offset: _0x14c1bf },
  ) => {
    const _0x1b7339 =
      pr?.getMessages(_0x37bb99, _0x4abca8 ?? 200, _0x14c1bf ?? 0) ?? [];
    const _0xdfdb17 = _0x1b7339.filter(
      (_0x3e68e8) =>
        _0x3e68e8.role === "tool" &&
        _0x3e68e8.metadata?.name === "image_gen" &&
        !_0x3e68e8.metadata.savedPaths?.length,
    );
    if (_0xdfdb17.length > 0) {
      for (const _0x289288 of _0xdfdb17) {
        const _0x3d2080 = (
          typeof _0x289288.content == "string" ? _0x289288.content : ""
        ).match(/已保存至[：:](\/[^\n\\"]+|[A-Za-z]:[^\n\\"]+)/);
        if (_0x3d2080) {
          _0x289288.metadata.savedPaths = _0x3d2080[1]
            .split("、")
            .map((_0x240cb8) => _0x240cb8.trim())
            .filter(Boolean);
        }
      }
      const _0x1e068c = _0xdfdb17.filter(
        (_0x2976c3) => !_0x2976c3.metadata.savedPaths?.length,
      );
      if (_0x1e068c.length > 0) {
        const _0x107280 = pr?.getSession(_0x37bb99);
        const _0x24eabf = _0x107280?.workdir
          ? t.join(_0x107280.workdir, "images")
          : "";
        if (_0x24eabf && r.existsSync(_0x24eabf)) {
          try {
            const _0x34a488 = r
              .readdirSync(_0x24eabf)
              .filter((_0x1fdc4b) =>
                /\.(png|jpg|jpeg|webp|gif)$/i.test(_0x1fdc4b),
              )
              .map((_0x1a7ee2) => ({
                name: _0x1a7ee2,
                path: t.join(_0x24eabf, _0x1a7ee2),
                stat: r.statSync(t.join(_0x24eabf, _0x1a7ee2)),
              }))
              .sort(
                (_0x5d00ab, _0x335169) =>
                  _0x5d00ab.stat.mtimeMs - _0x335169.stat.mtimeMs,
              );
            const _0x15f169 = new Set(
              _0x1b7339
                .filter((_0xe6788f) => _0xe6788f.metadata?.savedPaths?.length)
                .flatMap((_0x4775ee) => _0x4775ee.metadata.savedPaths),
            );
            const _0x261d53 = _0x34a488.filter(
              (_0x552813) => !_0x15f169.has(_0x552813.path),
            );
            let _0x175f64 = 0;
            for (const _0x594a2c of _0x1e068c) {
              if (_0x175f64 < _0x261d53.length) {
                _0x594a2c.metadata.savedPaths = [_0x261d53[_0x175f64].path];
                _0x594a2c.metadata.imageMimeType = _0x261d53[
                  _0x175f64
                ].name.endsWith(".png")
                  ? "image/png"
                  : "image/jpeg";
                _0x175f64++;
              }
            }
          } catch {}
        }
      }
    }
    const _0x45d00a = (function (_0x39515f) {
      const _0x2070aa = t.join(i.getAliceDir(), "img-cache");
      let _0x377a14 = !1;
      return _0x39515f.map((_0x524330) => {
        if (
          !Array.isArray(_0x524330.metadata?.images) ||
          _0x524330.metadata.images.length === 0
        ) {
          return _0x524330;
        }
        let _0x8e3a3 = !1;
        for (const _0x3ac5a6 of _0x524330.metadata.images) {
          if (
            typeof _0x3ac5a6 == "string" &&
            _0x3ac5a6.startsWith("data:") &&
            _0x3ac5a6.length > ms
          ) {
            _0x8e3a3 = !0;
            break;
          }
        }
        if (!_0x8e3a3) {
          return _0x524330;
        }
        if (!_0x377a14) {
          try {
            const _0x15eb3f = {
              recursive: !0,
            };
            r.mkdirSync(_0x2070aa, _0x15eb3f);
          } catch {}
          _0x377a14 = !0;
        }
        const _0x595dbf = _0x524330.metadata.images.map((_0x4b020c) => {
          if (
            typeof _0x4b020c != "string" ||
            !_0x4b020c.startsWith("data:") ||
            _0x4b020c.length <= ms
          ) {
            return _0x4b020c;
          }
          const _0x4e5e19 = a
            .createHash("md5")
            .update(_0x4b020c.slice(0, 1024) + _0x4b020c.length)
            .digest("hex")
            .slice(0, 12);
          const _0x190898 = _0x4b020c.match(/^data:image\/(\w+);base64,/);
          const _0x264ca9 =
            _0x4e5e19 +
            "." +
            (_0x190898?.[1] === "jpeg" ? "jpg" : (_0x190898?.[1] ?? "png"));
          const _0x328f01 = t.join(_0x2070aa, _0x264ca9);
          if (!r.existsSync(_0x328f01)) {
            try {
              const _0x14ef8c = _0x4b020c.replace(/^data:[^;]+;base64,/, "");
              r.writeFileSync(_0x328f01, Buffer.from(_0x14ef8c, "base64"));
            } catch (_0x2a63c6) {
              console.warn(
                "[stripLargeImages] failed to write " + _0x264ca9 + ":",
                _0x2a63c6.message,
              );
              return _0x4b020c;
            }
          }
          return "alice-file://local" + _0x328f01;
        });
        const _0x1cc325 = {
          ..._0x524330,
        };
        _0x1cc325.metadata = {
          ..._0x524330.metadata,
        };
        _0x1cc325.metadata.images = _0x595dbf;
        return _0x1cc325;
      });
    })(_0x1b7339);
    return ys(_0x45d00a, "session:getMessages(" + _0x37bb99.slice(0, 8) + ")");
  },
);
gs(
  "session:getMessageCount",
  async (_0x4f29e2, { sessionId: _0x505223 }) =>
    pr?.getMessageCount(_0x505223) ?? 0,
);
gs(
  "session:searchSessionIds",
  async (_0xe386a9, { keyword: _0x445a5e }) =>
    pr?.searchSessionIds(_0x445a5e ?? "") ?? [],
);
gs(
  "session:insertMessage",
  async (
    _0x302085,
    { sessionId: _0x3c7846, role: _0x11b49d, content: _0x33575b },
  ) => pr?.insertMessage(_0x3c7846, _0x11b49d, _0x33575b),
);
gs(
  "session:insertMessageRaw",
  async (
    _0x171bc3,
    {
      sessionId: _0x44b7bf,
      role: _0xc79172,
      content: _0x5a528f,
      tokens: _0x2dc549,
      metadata: _0x4000bd,
    },
  ) =>
    pr?.insertMessageRaw(_0x44b7bf, _0xc79172, _0x5a528f, _0x2dc549, _0x4000bd),
);
gs(
  "session:fork",
  async (
    _0x941825,
    {
      sourceSessionId: _0x2688f8,
      title: _0x27173f,
      userMsgCount: _0x160d82,
      shareWorkspace: _0x3d2b74,
    },
  ) => {
    if (!pr) {
      throw new Error("Agent runtime not ready");
    }
    const _0x535b0d = pr.getSession(_0x2688f8);
    if (!_0x535b0d) {
      throw new Error("Source session not found");
    }
    const _0x5d7a18 = {
      ephemeral: !0,
    };
    const _0x43d6f0 = pr.resolveSessionWorkdir(_0x2688f8);
    const _0x2618a1 = _0x535b0d.title ?? "新话题";
    const _0x252554 = _0x27173f ?? _0x2618a1 + " (分支)";
    const _0x57e5e8 = _0x535b0d.model_id ?? undefined;
    const _0x271e17 = _0x535b0d.metadata?.ephemeral ? _0x5d7a18 : undefined;
    const _0x2e4b88 = pr.createSession(undefined, _0x57e5e8, _0x271e17);
    pr.updateSessionTitle(_0x2e4b88.id, _0x252554);
    _0x2e4b88.title = _0x252554;
    if (_0x3d2b74 && _0x43d6f0) {
      pr.setSessionWorkdir(_0x2e4b88.id, _0x43d6f0);
    }
    const _0x4e7841 = pr.resolveSessionWorkdir(_0x2e4b88.id);
    if (_0x160d82 != null) {
      const _0x4564bf = pr.getMessages(_0x2688f8) ?? [];
      let _0x59599c = 0;
      let _0x950d8c = _0x4564bf.length;
      for (let _0x3f9784 = 0; _0x3f9784 < _0x4564bf.length; _0x3f9784++) {
        if (_0x4564bf[_0x3f9784].role === "user") {
          _0x59599c++;
        }
        if (_0x59599c > _0x160d82) {
          _0x950d8c = _0x3f9784;
          break;
        }
      }
      console.log(
        "[session:fork] source=" +
          _0x4564bf.length +
          " DB msgs, userMsgCount=" +
          _0x160d82 +
          ", cutIdx=" +
          _0x950d8c,
      );
      let _0x2be80b = _0x950d8c;
      while (_0x2be80b > 0) {
        const _0x1bf992 = _0x4564bf[_0x2be80b - 1];
        if (_0x1bf992.role === "assistant") {
          let _0x4da3b0 = [];
          try {
            const _0x5a81ae =
              typeof _0x1bf992.metadata == "string"
                ? JSON.parse(_0x1bf992.metadata)
                : _0x1bf992.metadata;
            if (
              Array.isArray(_0x5a81ae?.tool_calls) &&
              _0x5a81ae.tool_calls.length > 0
            ) {
              _0x4da3b0 = _0x5a81ae.tool_calls
                .map((_0x519135) => _0x519135.id)
                .filter(Boolean);
            }
          } catch {}
          if (_0x4da3b0.length > 0) {
            const _0x1c2947 = new Set();
            for (let _0x23d69d = 0; _0x23d69d < _0x2be80b - 1; _0x23d69d++) {
              const _0x2e9743 = _0x4564bf[_0x23d69d];
              if (_0x2e9743.role === "tool") {
                try {
                  const _0x443958 =
                    typeof _0x2e9743.metadata == "string"
                      ? JSON.parse(_0x2e9743.metadata)
                      : _0x2e9743.metadata;
                  if (_0x443958?.tool_call_id) {
                    _0x1c2947.add(_0x443958.tool_call_id);
                  }
                } catch {}
              }
            }
            if (!_0x4da3b0.every((_0x23099d) => _0x1c2947.has(_0x23099d))) {
              console.log(
                "[session:fork] trimming orphan tool_calls assistant msg at idx=" +
                  (_0x2be80b - 1),
              );
              _0x2be80b--;
              continue;
            }
          }
        }
        break;
      }
      if (_0x2be80b !== _0x950d8c) {
        console.log(
          "[session:fork] cutIdx adjusted " +
            _0x950d8c +
            " → " +
            _0x2be80b +
            " to remove orphan tool_calls",
        );
      }
      for (let _0x2120b3 = 0; _0x2120b3 < _0x2be80b; _0x2120b3++) {
        const _0x2b405b = _0x4564bf[_0x2120b3];
        pr.insertMessageRaw(
          _0x2e4b88.id,
          _0x2b405b.role,
          _0x2b405b.content ?? "",
          _0x2b405b.tokens,
          _0x2b405b.metadata,
        );
      }
    } else {
      pr.copyMessages(_0x2688f8, _0x2e4b88.id);
    }
    const _0x4b007b = _0x2e4b88.id;
    (async () => {
      try {
        const _0xa07589 = {
          forkId: _0x4b007b,
          phase: "done",
          percent: 100,
        };
        if (_0x3d2b74) {
          mr?.webContents.send("fork:progress", _0xa07589);
          return;
        }
        const _0x138e2b = await Promise.resolve().then(() => u(require("fs")));
        const _0x4c130d = await Promise.resolve().then(() =>
          u(require("fs/promises")),
        );
        const _0x228197 = await Promise.resolve().then(() =>
          u(require("path")),
        );
        const _0x52db5b = {
          forkId: _0x4b007b,
          phase: "done",
          percent: 100,
        };
        if (!_0x138e2b.existsSync(_0x43d6f0)) {
          mr?.webContents.send("fork:progress", _0x52db5b);
          return;
        }
        const _0x5ac926 = [];
        const _0x1b024a = async (_0x43189c) => {
          const _0x11c55b = {
            withFileTypes: !0,
          };
          const _0x2ef15b = await _0x4c130d.readdir(_0x43189c, _0x11c55b);
          for (const _0x4174ab of _0x2ef15b) {
            const _0x3144dc = _0x228197.join(_0x43189c, _0x4174ab.name);
            if (_0x4174ab.isDirectory()) {
              await _0x1b024a(_0x3144dc);
            } else if (_0x4174ab.isFile()) {
              _0x5ac926.push(_0x3144dc);
            }
          }
        };
        const _0x3e7853 = {
          forkId: _0x4b007b,
          phase: "done",
          percent: 100,
        };
        await _0x1b024a(_0x43d6f0);
        if (_0x5ac926.length === 0) {
          mr?.webContents.send("fork:progress", _0x3e7853);
          return;
        }
        mr?.webContents.send("fork:progress", {
          forkId: _0x4b007b,
          phase: "copying",
          percent: 0,
          total: _0x5ac926.length,
          copied: 0,
        });
        let _0x573fe1 = 0;
        const _0x58042a = [];
        for (const _0x3c1447 of _0x5ac926) {
          const _0x2f196c = _0x228197.relative(_0x43d6f0, _0x3c1447);
          const _0x587444 = _0x228197.join(_0x4e7841, _0x2f196c);
          const _0x55f9a0 = {
            recursive: !0,
          };
          await _0x4c130d.mkdir(_0x228197.dirname(_0x587444), _0x55f9a0);
          try {
            await _0x4c130d.copyFile(_0x3c1447, _0x587444);
          } catch (_0x329774) {
            _0x58042a.push(_0x2f196c);
            console.warn(
              "[Fork] skip locked file: " +
                _0x2f196c +
                " (" +
                (_0x329774.code ?? _0x329774.message) +
                ")",
            );
            continue;
          }
          _0x573fe1++;
          const _0x483931 = Math.round((_0x573fe1 / _0x5ac926.length) * 100);
          if (_0x573fe1 % 5 == 0 || _0x573fe1 === _0x5ac926.length) {
            mr?.webContents.send("fork:progress", {
              forkId: _0x4b007b,
              phase: "copying",
              percent: _0x483931,
              total: _0x5ac926.length,
              copied: _0x573fe1,
            });
          }
        }
        if (_0x58042a.length > 0) {
          console.log(
            "[Fork] completed with " +
              _0x58042a.length +
              " skipped file(s): " +
              _0x58042a.slice(0, 5).join(", ") +
              (_0x58042a.length > 5 ? "..." : ""),
          );
        }
        mr?.webContents.send("fork:progress", {
          forkId: _0x4b007b,
          phase: "done",
          percent: 100,
        });
      } catch (_0x243987) {
        console.error("[Fork] copyWorkspace error:", _0x243987.message);
        mr?.webContents.send("fork:progress", {
          forkId: _0x4b007b,
          phase: "error",
          error: _0x243987.message,
        });
      }
    })();
    if (_0x3d2b74) {
      const _0x3b456a =
        _0x43d6f0 || pr.resolveSessionWorkdir(_0x2e4b88.id) || null;
      console.log(
        "[session:fork] auto-group: shareWorkspace=" +
          _0x3d2b74 +
          " groupWorkdir=" +
          _0x3b456a,
      );
      try {
        const { jsonDb: _0x4aff0a } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x9e7d4f) => _0x9e7d4f.jsondb);
        const _0x26f9cc = _0x4aff0a.getSession(_0x2688f8);
        const _0x5b4bea = _0x26f9cc?.metadata?.groupId;
        if (_0x5b4bea) {
          _0x4aff0a.addSessionToGroup(_0x2e4b88.id, _0x5b4bea);
          console.log("[session:fork] added to existing group " + _0x5b4bea);
        } else {
          const _0x2bcc9b = _0x3b456a
            ? _0x4aff0a.getGroupByWorkdir(_0x3b456a)
            : null;
          if (_0x2bcc9b) {
            _0x4aff0a.addSessionToGroup(_0x2e4b88.id, _0x2bcc9b.id);
            if (!_0x26f9cc?.metadata?.groupId) {
              _0x4aff0a.addSessionToGroup(_0x2688f8, _0x2bcc9b.id);
            }
            console.log(
              "[session:fork] added to workdir group " + _0x2bcc9b.id,
            );
          } else {
            const _0x304f32 =
              "grp_" +
              Date.now().toString(36) +
              "_" +
              Math.random().toString(36).slice(2, 6);
            const _0x419845 = Date.now();
            const _0x3ea7a = {
              id: _0x304f32,
              name: "新分组",
              workdir: _0x3b456a,
              collapsed: !1,
              created_at: _0x419845,
              updated_at: _0x419845,
            };
            _0x4aff0a.createGroup(_0x3ea7a);
            _0x4aff0a.addSessionToGroup(_0x2688f8, _0x304f32);
            _0x4aff0a.addSessionToGroup(_0x2e4b88.id, _0x304f32);
            console.log("[session:fork] created new group " + _0x304f32);
            Ps(_0x304f32).catch((_0x597c18) =>
              console.warn("[session:fork] AI group rename failed:", _0x597c18),
            );
          }
        }
      } catch (_0x4a5095) {
        console.warn(
          "[session:fork] auto-group failed:",
          _0x4a5095.message,
          _0x4a5095.stack,
        );
      }
    }
    return ys(
      {
        session: pr.getSession(_0x2e4b88.id) ?? _0x2e4b88,
        forkId: _0x4b007b,
      },
      "session:fork",
    );
  },
);
gs(
  "group:create",
  async (_0x201aa7, { name: _0x1de55e, workdir: _0x58e2ee }) => {
    const { jsonDb: _0x46d525 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x19d062) => _0x19d062.jsondb);
    const _0xadcb85 =
      "grp_" +
      Date.now().toString(36) +
      "_" +
      Math.random().toString(36).slice(2, 6);
    const _0x1929ad = Date.now();
    return _0x46d525.createGroup({
      id: _0xadcb85,
      name: _0x1de55e ?? "新分组",
      workdir: _0x58e2ee ?? null,
      collapsed: !1,
      created_at: _0x1929ad,
      updated_at: _0x1929ad,
    });
  },
);
gs("group:list", async () => {
  const { jsonDb: _0x24cbb2 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x49af2b) => _0x49af2b.jsondb);
  return ys(_0x24cbb2.listGroups(), "group:list");
});
gs(
  "group:rename",
  async (_0x39ca3e, { groupId: _0x980bae, name: _0x267443 }) => {
    const { jsonDb: _0x5b3d21 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x33cc38) => _0x33cc38.jsondb);
    _0x5b3d21.renameGroup(_0x980bae, _0x267443, !0);
  },
);
gs(
  "group:collapse",
  async (_0x203ab7, { groupId: _0x589660, collapsed: _0x1b6c5c }) => {
    const { jsonDb: _0x2ee041 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2343ce) => _0x2343ce.jsondb);
    _0x2ee041.setGroupCollapsed(_0x589660, _0x1b6c5c);
  },
);
gs("group:dissolve", async (_0x41bab3, { groupId: _0x2b52d1 }) => {
  const { jsonDb: _0x39b30d } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x4ffaee) => _0x4ffaee.jsondb);
  _0x39b30d.dissolveGroup(_0x2b52d1);
});
gs(
  "group:addSession",
  async (_0x18eb93, { groupId: _0x51dd59, sessionId: _0x4fec24 }) => {
    const { jsonDb: _0x1c4b88 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x423d05) => _0x423d05.jsondb);
    _0x1c4b88.addSessionToGroup(_0x4fec24, _0x51dd59);
    Ps(_0x51dd59).catch((_0x23e5ad) =>
      console.warn("[group:addSession] AI rename failed:", _0x23e5ad),
    );
  },
);
gs("group:removeSession", async (_0x383f42, { sessionId: _0x5550a3 }) => {
  const { jsonDb: _0x408595 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x58bd83) => _0x58bd83.jsondb);
  _0x408595.removeSessionFromGroup(_0x5550a3);
});
gs("group:regenerateName", async (_0x9fa17c, { groupId: _0x1f0381 }) => {
  const _0x12b9e2 = await Ps(_0x1f0381, !0);
  return {
    ok: _0x12b9e2 != null,
    name: _0x12b9e2,
  };
});
gs("wechat:requestQrCode", async () => {
  try {
    const _0x5d1f3c = await i.requestQrCode();
    const _0x5bd564 = {
      ok: !0,
      qrcodeId: _0x5d1f3c.qrcodeId,
      qrcodeImgB64: _0x5d1f3c.qrcodeImgB64,
    };
    return _0x5bd564;
  } catch (_0x262b87) {
    console.error("[WechatBind] requestQrCode error:", _0x262b87.message);
    return {
      ok: !1,
      error: _0x262b87.message,
    };
  }
});
gs("wechat:pollQrStatus", async (_0xcbf6b5, { qrcodeId: _0x3e78fa }) => {
  try {
    return {
      ok: !0,
      ...(await i.pollQrCodeStatus(_0x3e78fa)),
    };
  } catch (_0x31ae7f) {
    console.error("[WechatBind] pollQrStatus error:", _0x31ae7f.message);
    return {
      ok: !1,
      status: "error",
      error: _0x31ae7f.message,
    };
  }
});
gs("wechat:clearQrSession", async (_0x533dcb, { qrcodeId: _0x342d23 }) => {
  i.clearSession(_0x342d23);
  return {
    ok: !0,
  };
});
gs(
  "wechat:registerBot",
  async (
    _0x3c04f7,
    {
      botId: _0x24e749,
      sessionId: _0x17fb0e,
      token: _0x1cefea,
      modelId: _0x45c18c,
    },
  ) => {
    Nt(_0x24e749, _0x17fb0e, _0x1cefea, _0x45c18c);
    if (pr) {
      const _0x1705ca = pr.getSettings();
      const _0x5b7d07 = {
        ...(_0x1705ca?.wechatBots ?? {}),
      };
      const _0x24e3ca = {
        sessionId: _0x17fb0e,
        token: _0x1cefea,
        modelId: _0x45c18c,
      };
      _0x5b7d07[_0x24e749] = _0x24e3ca;
      pr.setSettings({
        wechatBots: _0x5b7d07,
      });
      console.log("[WechatBridge] persisted bot=" + _0x24e749 + " to settings");
    }
    const _0x311dd1 = {
      ok: !0,
    };
    return _0x311dd1;
  },
);
gs("wechat:unregisterBot", async (_0x37460e, { botId: _0x57cc1f }) => {
  const _0x1c4957 = Bt.get(_0x57cc1f);
  if (_0x1c4957) {
    Wt.delete(_0x1c4957.sessionId);
  }
  Bt.delete(_0x57cc1f);
  i.stopMonitor(_0x57cc1f);
  console.log(
    "[WechatBridge] unregistered bot=" + _0x57cc1f + ", monitor stopped",
  );
  if (pr) {
    const _0x16a8f2 = pr.getSettings();
    const _0x2b0859 = {
      ...(_0x16a8f2?.wechatBots ?? {}),
    };
    delete _0x2b0859[_0x57cc1f];
    pr.setSettings({
      wechatBots: _0x2b0859,
    });
  }
  const _0x33cf27 = {
    ok: !0,
  };
  return _0x33cf27;
});
gs(
  "wechat:sendReply",
  async (
    _0x5d25f4,
    {
      from_user_id: _0x40cfa1,
      context_token: _0x21090b,
      token: _0x32acc7,
      text: _0x272be1,
    },
  ) => {
    try {
      const _0x3befca = {
        text: _0x272be1,
      };
      const _0x4ee5d1 = {
        type: 1,
        text_item: _0x3befca,
      };
      await i.sendMessage(_0x32acc7, {
        msg: {
          from_user_id: "",
          to_user_id: _0x40cfa1,
          client_id: "alice_" + Date.now(),
          message_type: 2,
          message_state: 2,
          context_token: _0x21090b || "",
          item_list: [_0x4ee5d1],
        },
        base_info: {
          channel_version: "1.0.2",
        },
      });
      console.log(
        "[WechatBridge] reply sent to " +
          _0x40cfa1 +
          ": " +
          _0x272be1.slice(0, 60),
      );
    } catch (_0x346856) {
      console.error("[WechatBridge] sendmessage failed:", _0x346856);
    }
  },
);
gs("telegram:verifyToken", async (_0x2ac327, { token: _0x4d6ed7 }) => {
  try {
    const _0x2fa09a = pr?.getSettings()?.proxyUrl;
    i.setProxyUrl(_0x2fa09a || undefined);
    return {
      ok: !0,
      bot: await i.getMe(_0x4d6ed7),
    };
  } catch (_0x1fd5f2) {
    console.error("[TelegramBridge] verifyToken failed:", _0x1fd5f2.message);
    return {
      ok: !1,
      error: _0x1fd5f2.message,
    };
  }
});
gs(
  "telegram:registerBot",
  async (
    _0x37018b,
    {
      botId: _0x506985,
      sessionId: _0x5b494a,
      token: _0x89439b,
      modelId: _0x420872,
    },
  ) => {
    Jt(_0x506985, _0x5b494a, _0x89439b, _0x420872);
    if (pr) {
      const _0x54c457 = pr.getSettings() || {};
      const _0x3aff1d = _0x54c457.telegramBots ?? {};
      const _0x5c3e8f = {
        sessionId: _0x5b494a,
        token: _0x89439b,
        modelId: _0x420872,
      };
      _0x3aff1d[_0x506985] = _0x5c3e8f;
      pr.setSettings({
        ..._0x54c457,
        telegramBots: _0x3aff1d,
      });
      console.log("[TelegramBridge] persisted bot=" + _0x506985);
    }
    const _0xf6637c = {
      ok: !0,
    };
    return _0xf6637c;
  },
);
gs("telegram:unregisterBot", async (_0x2c5377, { botId: _0x4f91f8 }) => {
  const _0x50edb8 = Vt.get(_0x4f91f8);
  if (_0x50edb8) {
    Kt.delete(_0x50edb8.sessionId);
  }
  Vt.delete(_0x4f91f8);
  i.stopTgMonitor(_0x4f91f8);
  if (pr) {
    const _0x36828e = pr.getSettings() || {};
    const _0x2f6f7f = _0x36828e.telegramBots ?? {};
    delete _0x2f6f7f[_0x4f91f8];
    pr.setSettings({
      ..._0x36828e,
      telegramBots: _0x2f6f7f,
    });
    console.log("[TelegramBridge] unregistered & removed bot=" + _0x4f91f8);
  }
});
gs(
  "telegram:sendReply",
  async (
    _0x4faf7a,
    { token: _0x8a7d09, chatId: _0x2bc025, text: _0x133bd9 },
  ) => {
    try {
      await i.sendMessage$1(_0x8a7d09, _0x2bc025, _0x133bd9);
      console.log(
        "[TelegramBridge] reply sent to chat=" +
          _0x2bc025 +
          ": " +
          _0x133bd9.slice(0, 60),
      );
    } catch (_0x51cfda) {
      console.error("[TelegramBridge] sendMessage failed:", _0x51cfda);
    }
  },
);
gs("feishu:copyAvatarToDownloads", async () => {
  const _0x42aa63 = "avatars/avatar_512.png";
  const _0x47203c = process.env.ELECTRON_RENDERER_URL
    ? t.join(__dirname, "../../src/public", _0x42aa63)
    : t
        .join(__dirname, "../renderer", _0x42aa63)
        .replace("app.asar", "app.asar.unpacked");
  if (!r.existsSync(_0x47203c)) {
    return {
      ok: !1,
      error: "头像文件不存在: " + _0x47203c,
    };
  }
  const _0x5e48af = e.app.getPath("downloads");
  const _0x2d7c57 = {
    recursive: !0,
  };
  if (!r.existsSync(_0x5e48af)) {
    r.mkdirSync(_0x5e48af, _0x2d7c57);
  }
  const _0xcc3ed0 = t.join(_0x5e48af, "Alice_Avatar.png");
  r.copyFileSync(_0x47203c, _0xcc3ed0);
  console.log("[FeishuBridge] avatar copied to:", _0xcc3ed0);
  return {
    ok: !0,
    path: _0xcc3ed0,
  };
});
gs("util:readFileAsBase64", async (_0x4f7adc, { filePath: _0x341e65 }) => {
  try {
    const _0x411f90 = _0x341e65.replace(/^~/, e.app.getPath("home"));
    if (r.existsSync(_0x411f90)) {
      return r.readFileSync(_0x411f90).toString("base64");
    } else {
      return null;
    }
  } catch {
    return null;
  }
});
gs(
  "feishu:verifyApp",
  async (_0x50e2f4, { appId: _0x1c58cd, appSecret: _0xa6fd17 }) => {
    try {
      const _0x23d665 = await er(_0x1c58cd, _0xa6fd17);
      const _0x3d655d = await i.getBotInfo(_0x23d665);
      const _0x19aa9e = {
        ok: !0,
        appName: _0x3d655d.app_name,
        openId: _0x3d655d.open_id,
      };
      return _0x19aa9e;
    } catch (_0x3244ba) {
      console.error("[FeishuBridge] verifyApp failed:", _0x3244ba.message);
      return {
        ok: !1,
        error: _0x3244ba.message,
      };
    }
  },
);
gs(
  "feishu:registerBot",
  async (
    _0x15bf1c,
    {
      appId: _0x11c10b,
      appSecret: _0x34e31f,
      sessionId: _0x595a1e,
      modelId: _0x2b6e41,
    },
  ) => {
    try {
      await tr(_0x11c10b, _0x34e31f, _0x595a1e, _0x2b6e41);
      if (pr) {
        const _0x1a65eb = pr.getSettings() || {};
        const _0x3f47bc = _0x1a65eb.feishuBots ?? {};
        const _0x2a8de7 = {
          appSecret: _0x34e31f,
          sessionId: _0x595a1e,
          modelId: _0x2b6e41,
        };
        _0x3f47bc[_0x11c10b] = _0x2a8de7;
        pr.setSettings({
          ..._0x1a65eb,
          feishuBots: _0x3f47bc,
        });
        console.log("[FeishuBridge] persisted app=" + _0x11c10b);
      }
      const _0x33f9f7 = {
        ok: !0,
      };
      return _0x33f9f7;
    } catch (_0x1fe54f) {
      console.error("[FeishuBridge] registerBot failed:", _0x1fe54f.message);
      return {
        ok: !1,
        error: _0x1fe54f.message,
      };
    }
  },
);
gs("feishu:unregisterBot", async (_0x141d3b, { appId: _0x25dba2 }) => {
  const _0x4e8186 = Yt.get(_0x25dba2);
  if (_0x4e8186) {
    Xt.delete(_0x4e8186.sessionId);
  }
  Yt.delete(_0x25dba2);
  i.stopFeishuClient(_0x25dba2);
  Zt.delete(_0x25dba2);
  if (pr) {
    const _0x2f9ab9 = pr.getSettings() || {};
    const _0x7a4f9e = _0x2f9ab9.feishuBots ?? {};
    delete _0x7a4f9e[_0x25dba2];
    pr.setSettings({
      ..._0x2f9ab9,
      feishuBots: _0x7a4f9e,
    });
    console.log("[FeishuBridge] unregistered & removed app=" + _0x25dba2);
  }
});
gs("email:verifyAccount", async (_0x3c790f, _0x233d70) =>
  i.verifyAccount(_0x233d70),
);
gs("email:bindAccount", async (_0x39b78e, _0x13faed) => {
  if (!pr) {
    throw new Error("agentRuntime not ready");
  }
  const _0x359ee4 = i.createEmailAccount(_0x13faed);
  ar(_0x359ee4);
  return {
    accountId: _0x359ee4.id,
    sessionId: _0x359ee4.sessionId,
    sentFolder: _0x359ee4.sentFolder,
    draftsFolder: _0x359ee4.draftsFolder,
    trashFolder: _0x359ee4.trashFolder,
  };
});
gs("email:unbindAccount", async (_0x376212, _0x5b0adc) => {
  await i.stopEmailMonitor(_0x5b0adc);
  sr.delete(_0x5b0adc);
  for (const [_0x507416, _0x2dab83] of or) {
    if (_0x2dab83.accountId === _0x5b0adc) {
      or.delete(_0x507416);
    }
  }
  i.deleteAccount(_0x5b0adc);
  console.log(
    "[EmailBridge] unbound account=" +
      _0x5b0adc +
      ", data purged from email.db",
  );
});
gs("email:getList", async (_0xa3e8b3, _0x4ef40c, _0x1a139e) => {
  const _0x228aff = sr.get(_0x4ef40c);
  if (!_0x228aff) {
    throw new Error("邮箱账号 " + _0x4ef40c + " 未找到");
  }
  const _0x3a37cc = {
    ...(_0x1a139e || {}),
  };
  const _0x36ab2d = _0x3a37cc;
  let _0x532c31 = _0x36ab2d.folder || "INBOX";
  if (_0x532c31 === "__SENT__") {
    _0x532c31 = _0x228aff.sentFolder || "Sent";
  }
  _0x36ab2d.folder = _0x532c31;
  const _0xc8f269 =
    _0x36ab2d.unreadOnly || _0x36ab2d.flaggedOnly || _0x36ab2d.query;
  const _0x42dc92 = i.getCachedEmails(_0x4ef40c, _0x532c31, {
    limit: _0x36ab2d.limit,
    offset: _0x36ab2d.offset,
    unreadOnly: _0x36ab2d.unreadOnly,
    flaggedOnly: _0x36ab2d.flaggedOnly,
    query: _0x36ab2d.query,
  });
  const _0x92131c = _0x36ab2d.limit || 50;
  const _0x49cc70 = _0x42dc92.length >= _0x92131c;
  if (_0x42dc92.length > 0 && (!_0xc8f269 || _0x49cc70)) {
    i.fetchEmailList(_0x228aff, _0x36ab2d)
      .then((_0x45a7ef) => {
        i.upsertEmails(_0x4ef40c, _0x532c31, _0x45a7ef);
        if (_0x45a7ef.length > 0) {
          const _0x1f7b6f = Math.max(
            ..._0x45a7ef.map((_0x544b9a) => _0x544b9a.uid),
          );
          i.updateSyncState(_0x4ef40c, _0x532c31, _0x1f7b6f, _0x45a7ef.length);
        }
        const _0x383579 = {
          accountId: _0x4ef40c,
          folder: _0x532c31,
        };
        if (mr && !mr.isDestroyed()) {
          mr.webContents.send("email:listUpdated", _0x383579);
        }
      })
      .catch((_0x541f89) => {
        console.warn(
          "[EmailBridge] bg sync failed for " + _0x532c31 + ":",
          _0x541f89.message,
        );
      });
    return _0x42dc92;
  }
  const _0x5c73ad = await i.fetchEmailList(_0x228aff, _0x36ab2d);
  i.upsertEmails(_0x4ef40c, _0x532c31, _0x5c73ad);
  if (_0x5c73ad.length > 0) {
    const _0x4f37ee = Math.max(..._0x5c73ad.map((_0x3eaa40) => _0x3eaa40.uid));
    i.updateSyncState(_0x4ef40c, _0x532c31, _0x4f37ee, _0x5c73ad.length);
  }
  return _0x5c73ad;
});
gs("email:getDetail", async (_0xd53c0c, _0x319dcc, _0x17f0b9, _0x456ac5) => {
  const _0x40bb54 = sr.get(_0x319dcc);
  if (!_0x40bb54) {
    throw new Error("邮箱账号 " + _0x319dcc + " 未找到");
  }
  const _0x1ae767 = _0x456ac5 || "INBOX";
  const _0x235b39 = i.getCachedEmailDetail(_0x319dcc, _0x1ae767, _0x17f0b9);
  if (_0x235b39) {
    return _0x235b39;
  }
  const _0x26fb71 = await i.fetchEmailDetail(_0x40bb54, _0x17f0b9, _0x1ae767);
  if (_0x26fb71) {
    i.cacheEmailDetail(_0x319dcc, _0x1ae767, _0x26fb71);
  }
  return _0x26fb71;
});
gs("email:search", async (_0x28069b, _0x479b34, _0x4a01c0, _0x42eb4e) => {
  const _0x11a82f = sr.get(_0x479b34);
  if (!_0x11a82f) {
    throw new Error("邮箱账号 " + _0x479b34 + " 未找到");
  }
  const _0x53d53a = i.searchCachedEmails(_0x479b34, _0x4a01c0, _0x42eb4e);
  if (_0x53d53a.length >= 10) {
    return _0x53d53a;
  }
  const _0x4c6c83 = await i.searchEmails(_0x11a82f, _0x4a01c0, _0x42eb4e);
  if (_0x4c6c83.length > 0) {
    i.upsertEmails(_0x479b34, _0x42eb4e || "INBOX", _0x4c6c83);
  }
  return _0x4c6c83;
});
gs("email:markRead", async (_0x5b9d3b, _0x2885dd, _0x118757, _0x5baa81) => {
  const _0x3094b1 = sr.get(_0x2885dd);
  if (!_0x3094b1) {
    throw new Error("邮箱账号 " + _0x2885dd + " 未找到");
  }
  const _0x28b392 = _0x5baa81 || "INBOX";
  for (const _0x4c4570 of _0x118757) {
    i.markEmailRead(_0x2885dd, _0x28b392, _0x4c4570);
  }
  await i.markAsRead(_0x3094b1, _0x118757, _0x28b392);
});
gs("email:delete", async (_0x587820, _0x4bde15, _0x32e977, _0x3c1b66) => {
  const _0x30c49d = sr.get(_0x4bde15);
  if (!_0x30c49d) {
    throw new Error("邮箱账号 " + _0x4bde15 + " 未找到");
  }
  const _0x20571e = _0x3c1b66 || "INBOX";
  i.removeEmail(_0x4bde15, _0x20571e, _0x32e977);
  await i.deleteEmail(_0x30c49d, _0x32e977, _0x20571e);
});
gs("email:getFolders", async (_0xc68b01, _0x4f72c7, _0x5e8588) => {
  const _0x16b419 = sr.get(_0x4f72c7);
  if (!_0x16b419) {
    throw new Error("邮箱账号 " + _0x4f72c7 + " 未找到");
  }
  const _0x121453 = nr.get(_0x4f72c7);
  if (!_0x5e8588 && _0x121453 && Date.now() - _0x121453.ts < 259200000) {
    return _0x121453.folders;
  }
  const _0x196def = await i.fetchFolders(_0x16b419);
  nr.set(_0x4f72c7, {
    folders: _0x196def,
    ts: Date.now(),
  });
  return _0x196def;
});
gs("email:getFolderCounts", async (_0x178829, _0x6c583a, _0x14a9ec) => {
  const _0xef88f2 = sr.get(_0x6c583a);
  if (!_0xef88f2) {
    throw new Error("邮箱账号 " + _0x6c583a + " 未找到");
  }
  const _0x240a32 = i.getCachedFolderCounts(_0x6c583a);
  const _0x124568 = Object.keys(_0x240a32).length > 0;
  const _0x459f23 = i
    .fetchFolderCounts(_0xef88f2, _0x14a9ec || [])
    .then((_0x3719cb) => {
      i.saveFolderCounts(_0x6c583a, _0x3719cb);
      mr?.webContents.send("email:folderCountsUpdated", {
        accountId: _0x6c583a,
        counts: _0x3719cb,
      });
      return _0x3719cb;
    })
    .catch((_0x1874b8) => {
      console.warn("[email] bg fetchFolderCounts failed:", _0x1874b8);
      return null;
    });
  if (_0x124568) {
    return _0x240a32;
  } else {
    return (await _0x459f23) || {};
  }
});
gs("email:exportAsFile", async (_0x238660, _0x56d6c1, _0x1d71a5, _0xca6dc3) => {
  const _0x31fb39 = sr.get(_0x56d6c1);
  if (!_0x31fb39) {
    throw new Error("邮箱账号 " + _0x56d6c1 + " 未找到");
  }
  const _0x2890d4 = _0xca6dc3 || "INBOX";
  let _0x2193b9 = i.getCachedEmailDetail(_0x56d6c1, _0x2890d4, _0x1d71a5);
  if (!_0x2193b9) {
    _0x2193b9 = await i.fetchEmailDetail(_0x31fb39, _0x1d71a5, _0x2890d4);
    if (_0x2193b9) {
      i.cacheEmailDetail(_0x56d6c1, _0x2890d4, _0x2193b9);
    }
  }
  if (!_0x2193b9) {
    throw new Error("邮件 uid=" + _0x1d71a5 + " 未找到");
  }
  let _0x44bc29 = _0x2193b9.bodyText || "";
  if (!_0x44bc29.trim() && _0x2193b9.bodyHtml) {
    const { markdown: _0x40b90a } = i.htmlToMarkdownGeneric(
      _0x2193b9.bodyHtml,
      "",
    );
    _0x44bc29 = _0x40b90a;
  }
  const _0x3669d7 = [];
  _0x3669d7.push("# " + (_0x2193b9.subject || "(无主题)"));
  _0x3669d7.push("");
  _0x3669d7.push(
    "- **发件人**: " +
      (_0x2193b9.from.name
        ? _0x2193b9.from.name + " <" + _0x2193b9.from.address + ">"
        : _0x2193b9.from.address),
  );
  _0x3669d7.push(
    "- **收件人**: " +
      _0x2193b9.to
        .map((_0x33cdcc) =>
          _0x33cdcc.name
            ? _0x33cdcc.name + " <" + _0x33cdcc.address + ">"
            : _0x33cdcc.address,
        )
        .join(", "),
  );
  if (_0x2193b9.cc?.length) {
    _0x3669d7.push(
      "- **抄送**: " +
        _0x2193b9.cc
          .map((_0x3456e0) =>
            _0x3456e0.name
              ? _0x3456e0.name + " <" + _0x3456e0.address + ">"
              : _0x3456e0.address,
          )
          .join(", "),
    );
  }
  _0x3669d7.push(
    "- **日期**: " + new Date(_0x2193b9.date).toLocaleString("zh-CN"),
  );
  _0x3669d7.push("- **邮箱**: " + _0x31fb39.email);
  if (_0x2193b9.attachments?.length) {
    _0x3669d7.push(
      "- **附件**: " +
        _0x2193b9.attachments.map((_0x38164e) => _0x38164e.filename).join(", "),
    );
  }
  _0x3669d7.push("");
  _0x3669d7.push("---");
  _0x3669d7.push("");
  _0x3669d7.push(_0x44bc29 || "(无正文)");
  const _0x1bb276 = _0x3669d7.join("\n");
  const _0x20e60e = (_0x2193b9.subject || "email")
    .replace(/[/\\:*?"<>|]/g, "_")
    .slice(0, 60);
  const _0x49a971 = t.join(
    i.getEmailAttachmentsDir(),
    _0x20e60e + "_" + _0x1d71a5 + ".md",
  );
  r.writeFileSync(_0x49a971, _0x1bb276, "utf-8");
  return {
    path: _0x49a971,
    subject: _0x2193b9.subject,
    from: _0x2193b9.from,
    email: _0x31fb39.email,
    displayName: _0x31fb39.displayName || _0x31fb39.email,
  };
});
gs("email:getUnreadCount", async (_0xeb77f9, _0x46c60f) => {
  const _0x36c4fc = sr.get(_0x46c60f);
  if (!_0x36c4fc) {
    throw new Error("邮箱账号 " + _0x46c60f + " 未找到");
  }
  return i.getUnreadCount(_0x36c4fc);
});
gs(
  "email:downloadAttachment",
  async (_0x4af9f8, _0xd3a6be, _0x356ed1, _0x28a6c0) => {
    const _0x36b624 = sr.get(_0xd3a6be);
    if (!_0x36b624) {
      throw new Error("邮箱账号 " + _0xd3a6be + " 未找到");
    }
    const _0x5cadca = await i.downloadAttachment(
      _0x36b624,
      _0x356ed1,
      _0x28a6c0,
    );
    if (!_0x5cadca) {
      throw new Error("附件 " + _0x28a6c0 + " 未找到");
    }
    const _0x24918b = i.getEmailAttachmentsDir();
    const _0x5a4b62 = t.join(_0x24918b, "email-" + _0x356ed1 + "-" + _0x28a6c0);
    r.writeFileSync(_0x5a4b62, _0x5cadca.data);
    console.log("[EmailBridge] attachment saved: " + _0x5a4b62);
    return _0x5a4b62;
  },
);
gs("email:getPresets", async () => {
  const { EMAIL_PRESETS: _0xdc21cb } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x192983) => _0x192983.presets);
  return _0xdc21cb;
});
gs(
  "session:truncateMessagesFrom",
  async (
    _0x4cfbfd,
    { sessionId: _0x101e47, fromCreatedAt: _0x4fea42, fromId: _0x271e0c },
  ) => pr?.truncateMessagesFrom(_0x101e47, _0x4fea42, _0x271e0c),
);
gs(
  "session:updateMessageContent",
  async (
    _0x5dcfc2,
    { messageId: _0xab6bed, content: _0x4fce50, metadata: _0x19c44c },
  ) => {
    const _0x2addd9 = {
      ok: !1,
    };
    if (!pr) {
      return _0x2addd9;
    }
    const _0x5c5bb7 = pr.memStore?.updateMessageContent(
      _0xab6bed,
      _0x4fce50,
      _0x19c44c,
    );
    const _0x54ff77 = {
      ok: !!_0x5c5bb7,
    };
    return _0x54ff77;
  },
);
e.ipcMain.handle(
  "session:readSubagentResult",
  async (_0x3a9059, { subagentId: _0x23b944 }) => {
    try {
      const { readFileSync: _0x395bc9 } = await Promise.resolve().then(() =>
        u(require("fs")),
      );
      const { getSubagentResultFile: _0x8ec29c } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x9d23aa) => _0x9d23aa.paths);
      const _0x59ea2e = _0x395bc9(_0x8ec29c(_0x23b944), "utf-8");
      const _0x5aad7d = JSON.parse(_0x59ea2e);
      console.log(
        "[IPC] session:readSubagentResult ✓ subagentId=" +
          _0x23b944?.slice(0, 8) +
          " status=" +
          _0x5aad7d?.status +
          " size=" +
          (_0x59ea2e.length / 1024).toFixed(0) +
          "KB",
      );
      return ys(
        _0x5aad7d,
        "readSubagentResult(" + _0x23b944?.slice(0, 8) + ")",
      );
    } catch (_0x38a3be) {
      if (_0x38a3be?.code !== "ENOENT") {
        console.error(
          "[IPC] session:readSubagentResult error:",
          _0x38a3be?.message,
        );
      }
      return null;
    }
  },
);
e.ipcMain.handle(
  "session:saveSubagentMessages",
  async (_0x1e2dbd, { subagentId: _0x91283d, messages: _0x2d078b }) => {
    try {
      const { writeFileSync: _0x9e112a } = await Promise.resolve().then(() =>
        u(require("fs")),
      );
      const { join: _0x710ddb } = await Promise.resolve().then(() =>
        u(require("path")),
      );
      const { getSubagentResultsDir: _0x2bf0a8 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x550af9) => _0x550af9.paths);
      const _0x4fcacb = {
        messages: _0x2d078b,
      };
      _0x9e112a(
        _0x710ddb(_0x2bf0a8(), _0x91283d + "-messages.json"),
        JSON.stringify(_0x4fcacb, null, 2),
        "utf-8",
      );
      console.log(
        "[IPC] session:saveSubagentMessages ✓ subagentId=" +
          _0x91283d?.slice(0, 8) +
          " msgCount=" +
          _0x2d078b?.length,
      );
      return {
        ok: !0,
      };
    } catch (_0x1c3a5c) {
      console.error(
        "[IPC] session:saveSubagentMessages error:",
        _0x1c3a5c?.message,
      );
      return {
        ok: !1,
      };
    }
  },
);
e.ipcMain.handle(
  "session:loadSubagentMessages",
  async (_0x568442, { subagentId: _0x49de1f }) => {
    try {
      const { readFileSync: _0x3943cf } = await Promise.resolve().then(() =>
        u(require("fs")),
      );
      const { join: _0x2091ec } = await Promise.resolve().then(() =>
        u(require("path")),
      );
      const { getSubagentResultsDir: _0x30d6e } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x52a0f7) => _0x52a0f7.paths);
      const _0x5d78ea = _0x3943cf(
        _0x2091ec(_0x30d6e(), _0x49de1f + "-messages.json"),
        "utf-8",
      );
      const _0x23e2fa = JSON.parse(_0x5d78ea);
      console.log(
        "[IPC] session:loadSubagentMessages ✓ subagentId=" +
          _0x49de1f?.slice(0, 8) +
          " msgCount=" +
          _0x23e2fa?.messages?.length +
          " size=" +
          (_0x5d78ea.length / 1024).toFixed(0) +
          "KB",
      );
      return ys(
        _0x23e2fa,
        "loadSubagentMessages(" + _0x49de1f?.slice(0, 8) + ")",
      );
    } catch (_0x20f93b) {
      if (_0x20f93b?.code !== "ENOENT") {
        console.error(
          "[IPC] session:loadSubagentMessages error:",
          _0x20f93b?.message,
        );
      }
      return null;
    }
  },
);
e.ipcMain.handle(
  "session:updateTaskToolResult",
  async (
    _0x1bd97d,
    { sessionId: _0x203ea0, taskId: _0x4b94fb, result: _0x437b90 },
  ) => {
    const _0x21babd = {
      ok: !1,
      reason: "no runtime",
    };
    if (!pr) {
      return _0x21babd;
    }
    try {
      const _0x1e5106 = pr.updateTaskToolResult(
        _0x203ea0,
        _0x4b94fb,
        _0x437b90,
      );
      console.log(
        "[IPC] session:updateTaskToolResult " +
          (_0x1e5106 ? "✓" : "✗") +
          " sid=" +
          _0x203ea0?.slice(0, 8) +
          " taskId=" +
          _0x4b94fb?.slice(0, 8) +
          " len=" +
          _0x437b90?.length,
      );
      return {
        ok: _0x1e5106,
      };
    } catch (_0x5bd150) {
      console.error("[IPC] session:updateTaskToolResult error:", _0x5bd150);
      return {
        ok: !1,
        reason: _0x5bd150?.message,
      };
    }
  },
);
e.ipcMain.handle(
  "session:generateTitle",
  async (
    _0x37be75,
    { sessionId: _0x3955c9, userMessage: _0x3fa552, force: _0x535825 },
  ) => {
    if (!pr) {
      return null;
    }
    try {
      const { jsonDb: _0x41ffa6 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x2beaf6) => _0x2beaf6.jsondb);
      const _0x44af66 = _0x41ffa6.getSession(_0x3955c9);
      if (_0x44af66?.archived) {
        console.warn("[Title] session " + _0x3955c9 + " is archived, skipping");
        return null;
      }
      if (!0 === _0x44af66?.metadata?.title_locked && !_0x535825) {
        console.log(
          "[Title] session " +
            _0x3955c9 +
            " title is user-locked, skipping auto generation",
        );
        return null;
      }
    } catch {}
    try {
      let _0x191c2e = await pr.generateSessionTitle(_0x3fa552, _0x3955c9);
      console.log(
        "[Title] generateSessionTitle result for " +
          _0x3955c9 +
          ": " +
          JSON.stringify(_0x191c2e),
      );
      if (!_0x191c2e) {
        const _0x4d1b20 = (_0x3fa552 ?? "").trim();
        if (_0x4d1b20) {
          _0x191c2e = [..._0x4d1b20].slice(0, 20).join("");
          if ([..._0x4d1b20].length > 20) {
            _0x191c2e += "…";
          }
        } else {
          const _0x4f9f8e = new Date();
          _0x191c2e =
            "新对话 " +
            String(_0x4f9f8e.getHours()).padStart(2, "0") +
            ":" +
            String(_0x4f9f8e.getMinutes()).padStart(2, "0");
        }
        console.log(
          "[Title] LLM fallback title for " +
            _0x3955c9 +
            ': "' +
            _0x191c2e +
            '"',
        );
      }
      const _0x220ddf = {
        unlock: !0,
      };
      if (_0x191c2e) {
        pr.updateSessionTitle(
          _0x3955c9,
          _0x191c2e,
          _0x535825 ? _0x220ddf : undefined,
        );
        if (mr && !mr.isDestroyed()) {
          mr.webContents.send("session:titleUpdated", {
            sessionId: _0x3955c9,
            title: _0x191c2e,
          });
          console.log(
            "[Title] pushed session:titleUpdated → " +
              _0x3955c9 +
              ': "' +
              _0x191c2e +
              '"',
          );
        }
      }
      return {
        title: _0x191c2e,
      };
    } catch (_0x3550c9) {
      console.error("[Title] Failed:", _0x3550c9);
      return null;
    }
  },
);
e.ipcMain.handle(
  "suggestions:generate",
  async (_0xc47720, { workdir: _0x88f07a } = {}) => {
    if (!pr) {
      return null;
    }
    try {
      return await pr.generateSuggestions(_0x88f07a);
    } catch (_0x2b3855) {
      console.error("[Suggestions] Failed:", _0x2b3855);
      return null;
    }
  },
);
const $s = new Map();
const js = new Map();
const Ms = 60000;
const Ds = new Map();
e.ipcMain.handle(
  "novel:getProgress",
  async (_0x1e848e, { workdir: _0x57c4ae }) => {
    try {
      const { loadNovelState: _0x510978 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x71013e) => _0x71013e.state$1);
      const _0x12742c = await _0x510978(_0x57c4ae);
      if (!_0x12742c) {
        return null;
      }
      const _0x7b473b = Object.values(_0x12742c.chapters).filter(
        (_0x54fdaa) =>
          _0x54fdaa.status === "final" ||
          _0x54fdaa.status === "passed" ||
          _0x54fdaa.status === "drafted",
      ).length;
      const _0x2d9608 = Object.values(_0x12742c.chapters).filter(
        (_0x38f34e) => _0x38f34e.status === "writing",
      ).length;
      return {
        title: _0x12742c.title,
        phase: _0x12742c.phase,
        totalChapters: _0x12742c.totalChapters,
        chapters: Object.entries(_0x12742c.chapters)
          .map(([_0x1cd0cd, _0x59c9d1]) => ({
            number: parseInt(_0x1cd0cd),
            status: _0x59c9d1.status,
            wordCount: _0x59c9d1.wordCount,
            title: _0x59c9d1.title,
          }))
          .sort((_0x4b6d5e, _0xc19bf4) => _0x4b6d5e.number - _0xc19bf4.number),
        stats: {
          completedChapters: _0x7b473b,
          totalWordCount: _0x12742c.stats.totalWordCount,
          regexFixCount: _0x12742c.stats.regexFixCount,
          illustrationCount: _0x12742c.stats.illustrationCount,
        },
        narrativeStructure: _0x12742c.narrativeStructure,
        currentActivity:
          _0x2d9608 > 0 ? _0x2d9608 + " chapters were in progress" : undefined,
        isRunning: !1,
        readerPath: _0x57c4ae + "/chapters",
      };
    } catch (_0x3ee513) {
      console.error("[novel:getProgress] Error:", _0x3ee513);
      return null;
    }
  },
);
e.ipcMain.handle(
  "shell:openExternal",
  async (_0x1eb845, { url: _0x44f174, preferSystemBrowser: _0x393fe3 }) => {
    const _0xde1680 = ["https:", "http:", "mailto:"];
    let _0x5a8d72;
    try {
      _0x5a8d72 = new URL(_0x44f174);
      if (c.shouldApplyMiyangWebPolicy(_0x44f174)) {
        if (_0x393fe3 === true && c.canOpenBrandUrlInSystemBrowser(_0x44f174)) {
          await e.shell.openExternal(_0x5a8d72.toString());
          console.log(
            "[openExternal] 品牌域名按调用方要求交给系统浏览器: host=" +
              _0x5a8d72.hostname,
          );
          return {
            ok: true,
          };
        } else {
          return c.openTrustedWebAction({
            id: "open-external-" + Date.now(),
            url: _0x44f174,
            source: "activity",
          });
        }
      }
      if (!_0xde1680.includes(_0x5a8d72.protocol)) {
        console.warn(
          "[Security] Blocked openExternal with disallowed protocol: " +
            _0x5a8d72.protocol,
        );
        return {
          ok: !1,
          reason: "invalid_url",
        };
      }
    } catch {
      console.warn("[Security] Blocked openExternal with invalid URL");
      return {
        ok: !1,
        reason: "invalid_url",
      };
    }
    await e.shell.openExternal(_0x5a8d72.toString());
    console.log(
      "[openExternal] 已交给系统浏览器: protocol=" +
        _0x5a8d72.protocol +
        " host=" +
        _0x5a8d72.hostname,
    );
    return {
      ok: !0,
    };
  },
);
e.ipcMain.handle("shell:openInPopup", async (_0x2a5933, { url: _0x3c4f58 }) => {
  if (c.shouldApplyMiyangWebPolicy(_0x3c4f58)) {
    return c.openTrustedWebAction({
      id: "open-popup-" + Date.now(),
      url: _0x3c4f58,
      source: "settings",
    });
  }
  const _0x2f9332 = ["https:", "http:"];
  let _0x4b604f;
  try {
    _0x4b604f = new URL(_0x3c4f58);
    if (!_0x2f9332.includes(_0x4b604f.protocol)) {
      console.warn(
        "[Security] Blocked openInPopup with disallowed protocol: " +
          _0x4b604f.protocol,
      );
      return {
        ok: !1,
        reason: "invalid_url",
      };
    }
  } catch {
    console.warn("[Security] Blocked openInPopup with invalid URL");
    return {
      ok: !1,
      reason: "invalid_url",
    };
  }
  const _0x2fdcca = {
    ok: !1,
    reason: "window_create_failed",
  };
  if (!mr || mr.isDestroyed()) {
    return _0x2fdcca;
  }
  let _0x50216e = _0x3c4f58;
  try {
    _0x50216e = new URL(_0x3c4f58).hostname;
  } catch {}
  const _0x320451 = {
    width: 1000,
    height: 720,
    parent: mr,
    title: _0x50216e,
    autoHideMenuBar: !0,
    fullscreenable: !1,
    webPreferences: {},
  };
  _0x320451.webPreferences.contextIsolation = !0;
  _0x320451.webPreferences.nodeIntegration = !1;
  _0x320451.webPreferences.sandbox = !0;
  _0x320451.webPreferences.session = mr.webContents.session;
  const _0x37a876 = new e.BrowserWindow(_0x320451);
  _0x37a876.loadURL(_0x4b604f.toString());
  _0x37a876.webContents.on("page-title-updated", (_0x2b0dc6, _0x35cba1) => {
    _0x37a876.setTitle(_0x35cba1);
  });
  _0x37a876.webContents.setWindowOpenHandler(({ url: _0x5aa874 }) => {
    if (c.shouldApplyMiyangWebPolicy(_0x5aa874)) {
      c.openTrustedWebAction({
        id: "legacy-popup-window-open-" + Date.now(),
        url: _0x5aa874,
        source: "activity",
      });
    } else if (
      (function (_0xd72f7d) {
        try {
          return ["https:", "http:"].includes(new URL(_0xd72f7d).protocol);
        } catch {
          return false;
        }
      })(_0x5aa874)
    ) {
      _0x37a876.loadURL(_0x5aa874);
    } else {
      console.warn(
        "[Security] Blocked legacy popup navigation to unsafe protocol",
      );
    }
    return {
      action: "deny",
    };
  });
  _0x37a876.webContents.on("will-navigate", (_0x25a7b3, _0x1aaf5c) => {
    if (c.shouldApplyMiyangWebPolicy(_0x1aaf5c)) {
      _0x25a7b3.preventDefault();
      c.openTrustedWebAction({
        id: "legacy-popup-navigation-" + Date.now(),
        url: _0x1aaf5c,
        source: "activity",
      });
    }
  });
  console.log("[openInPopup] 已打开兼容子窗口: host=" + _0x4b604f.hostname);
  return {
    ok: !0,
  };
});
e.ipcMain.handle("trustedWeb:open", async (_0x477d96, _0x595a5c) => {
  const _0x1a203f = new Set([
    "letter",
    "server_popup",
    "chat_card",
    "notification",
    "activity",
    "settings",
  ]);
  if (
    _0x595a5c &&
    typeof _0x595a5c.id == "string" &&
    typeof _0x595a5c.url == "string" &&
    _0x1a203f.has(_0x595a5c.source)
  ) {
    return c.openTrustedWebAction(_0x595a5c);
  } else {
    return {
      ok: false,
      reason: "invalid_url",
    };
  }
});
e.ipcMain.handle("net:fetchText", async (_0x3b96f9, { url: _0x4f852b }) => {
  try {
    const _0x22704e = new URL(_0x4f852b);
    if (!["https:", "http:"].includes(_0x22704e.protocol)) {
      return {
        error: "forbidden protocol",
      };
    }
    const _0x1829b0 = await fetch(_0x4f852b);
    if (_0x1829b0.ok) {
      return {
        text: await _0x1829b0.text(),
      };
    } else {
      return {
        error: "HTTP " + _0x1829b0.status,
      };
    }
  } catch (_0x4aabf5) {
    const _0x1f3f74 = {
      error: _0x4aabf5.message ?? "fetch failed",
    };
    return _0x1f3f74;
  }
});
e.ipcMain.handle(
  "image:saveToDownloads",
  async (
    _0x49119a,
    { base64: _0x30c37d, srcPath: _0x5a2484, filename: _0x5035fb },
  ) => {
    const _0x5b62fd = e.app.getPath("downloads");
    const _0x56057c = {
      recursive: !0,
    };
    if (!r.existsSync(_0x5b62fd)) {
      r.mkdirSync(_0x5b62fd, _0x56057c);
    }
    const _0x255773 = _0x5035fb.replace(/[/\\:*?"<>|]/g, "_");
    const _0x5b741f = t.join(_0x5b62fd, _0x255773);
    if (_0x5a2484) {
      if (!r.existsSync(_0x5a2484)) {
        throw new Error("源文件不存在: " + _0x5a2484);
      }
      const _0x570ce9 = r.readFileSync(_0x5a2484);
      r.writeFileSync(_0x5b741f, _0x570ce9);
    } else {
      if (!_0x30c37d) {
        throw new Error(
          "image:saveToDownloads 需要 base64 或 srcPath 其中之一",
        );
      }
      {
        const _0x2351cb = Buffer.from(_0x30c37d, "base64");
        r.writeFileSync(_0x5b741f, _0x2351cb);
      }
    }
    console.log("[image:saveToDownloads] 已保存:", _0x5b741f);
    return _0x5b741f;
  },
);
e.ipcMain.handle(
  "image:showSaveDialog",
  async (
    _0x50ed70,
    { base64: _0x458e51, srcPath: _0x5ec910, filename: _0x1262e7 },
  ) => {
    if (!mr) {
      throw new Error("no window");
    }
    const _0x5b55b2 = {
      defaultPath: _0x1262e7,
      filters: [
        {
          name: "Images",
          extensions: ["png", "jpg", "jpeg", "webp"],
        },
      ],
    };
    const { canceled: _0x22a477, filePath: _0x5023eb } =
      await e.dialog.showSaveDialog(mr, _0x5b55b2);
    if (_0x22a477 || !_0x5023eb) {
      return null;
    }
    if (_0x5ec910) {
      if (!r.existsSync(_0x5ec910)) {
        throw new Error("源文件不存在: " + _0x5ec910);
      }
      r.writeFileSync(_0x5023eb, r.readFileSync(_0x5ec910));
    } else if (_0x458e51) {
      r.writeFileSync(_0x5023eb, Buffer.from(_0x458e51, "base64"));
    }
    return _0x5023eb;
  },
);
e.ipcMain.handle("image:resolve", async (_0x146297, _0x43b444) =>
  process.env.ELECTRON_RENDERER_URL
    ? "/" + _0x43b444
    : "alice-img://local/" + encodeURIComponent(_0x43b444),
);
gs("memoryComic:action", async (_0x556e5c, _0x4641c1) => {
  try {
    const { MemoryComicStore: _0x281699 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2e1582) => _0x2e1582.index$1);
    const { yamlPt: _0x1f4f80 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x511921) => _0x511921.index);
    const {
      createContextualToolResult: _0xb6ee63,
      createMemoryComicRunManagerForContext: _0x26a745,
    } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x56c5cb) => _0x56c5cb.memory_comic);
    const { resumeMemoryComicThroughPipeline: _0x6baa81 } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x28a073) => _0x28a073.memory_comic_stage);
    const _0x10b034 = new _0x281699();
    const _0x3a04c6 = _0x10b034.loadAggregate(_0x4641c1.runId);
    const _0x47d27f = {
      ok: !1,
      error: "run_not_found",
    };
    if (!_0x3a04c6) {
      return _0x47d27f;
    }
    const _0x2fab0d = await (async function (_0x5526ae) {
      const { MemoryComicStore: _0x39e612 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x55f996) => _0x55f996.index$1);
      const _0x545d0b = new _0x39e612().loadAggregate(_0x5526ae);
      if (!_0x545d0b) {
        throw new Error("Memory comic run not found");
      }
      const _0x12966b = pr?.resolveSessionWorkdir?.(_0x545d0b.run.sessionId);
      if (!_0x12966b) {
        throw new Error("Memory comic session workspace not found");
      }
      return {
        sessionId: _0x545d0b.run.sessionId,
        workdir: _0x12966b,
        requestPermission: async () => !0,
        getSettings: () => pr?.getSettings?.() ?? {},
        getKey: (_0x40b690) =>
          pr?.keystoreGetDecrypted?.(_0x40b690) ?? undefined,
        userMemorySystem: pr?.getUserMemorySystem?.(),
        emitEvent: (_0x1ed776) => {
          const _0x1d7f13 = {
            ..._0x1ed776,
          };
          _0x1d7f13.sessionId = _0x545d0b.run.sessionId;
          if (mr && !mr.isDestroyed()) {
            mr.webContents.send("agent:stream", _0x1d7f13);
          }
        },
      };
    })(_0x4641c1.runId);
    const _0x52eec2 = _0x26a745(_0x2fab0d, _0x3a04c6.run.topic, _0x10b034);
    if (_0x4641c1.action === "pause") {
      _0x52eec2.pause(_0x4641c1.runId);
    }
    if (_0x4641c1.action === "cancel") {
      _0x52eec2.cancel(_0x4641c1.runId);
    }
    if (_0x4641c1.action === "resume") {
      const _0x1effab = {
        runId: _0x4641c1.runId,
        context: _0x2fab0d,
        store: _0x10b034,
      };
      const _0x235719 = await _0x6baa81(_0x1effab);
      if (_0x235719.run.status === "completed") {
        const _0x3ece37 = await _0xb6ee63(
          _0x235719,
          _0x1f4f80("MEMORY_COMIC_RESULT_COMPLETED"),
          _0x2fab0d,
        );
        const _0x3bd702 =
          _0x3ece37.type === "success" ? _0x3ece37.metadata : undefined;
        const _0x6ede49 = _0x3bd702?.memoryComic;
        const _0x28642e = Array.isArray(_0x3bd702?.savedPaths)
          ? _0x3bd702.savedPaths
          : [];
        if (
          !_0x3bd702 ||
          !pr?.persistMemoryComicDelivery?.(
            _0x3a04c6.run.sessionId,
            _0x4641c1.runId,
            _0x3bd702,
          )
        ) {
          throw new Error(
            "Memory comic delivery metadata could not be persisted",
          );
        }
        const _0x47880e = {
          type: "memory_comic_completed",
          ..._0x6ede49,
        };
        _0x47880e.pages = _0x6ede49?.pages ?? [];
        _0x47880e.savedPaths = _0x28642e;
        _0x47880e.toolMetadata = _0x3bd702;
        _0x2fab0d.emitEvent(_0x47880e);
        return {
          ok: !0,
          status: _0x235719.run.status,
          memoryComic: _0x6ede49,
          savedPaths: _0x28642e,
          metadata: _0x3bd702,
        };
      }
    }
    return {
      ok: !0,
      status: _0x10b034.loadAggregate(_0x4641c1.runId)?.run.status,
    };
  } catch (_0x43a850) {
    console.error("[memoryComic:action] failed", _0x43a850);
    return {
      ok: !1,
      error: _0x43a850 instanceof Error ? _0x43a850.message : String(_0x43a850),
    };
  }
});
gs("memoryComic:exportPdf", async (_0x5cedff, _0x1e909b) => {
  const { MemoryComicStore: _0x318a74, buildMemoryComicPrintHtml: _0x1b883e } =
    await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x18d764) => _0x18d764.index$1);
  const _0x50ca67 = new _0x318a74().loadAggregate(_0x1e909b);
  const _0x477851 =
    _0x50ca67?.storyboard?.pages
      .map((_0x5b18b2) => _0x5b18b2.imagePath)
      .filter((_0x446df9) => Boolean(_0x446df9 && r.existsSync(_0x446df9))) ??
    [];
  const _0x4300b4 = {
    ok: !1,
    error: "pages_incomplete",
  };
  if (
    !_0x50ca67?.storyboard ||
    _0x477851.length !== _0x50ca67.storyboard.pages.length
  ) {
    return _0x4300b4;
  }
  const _0x10b19c = _0x50ca67.storyboard.title
    .replace(/[/\\:*?"<>|]/g, "_")
    .slice(0, 80);
  const _0x1ffb5a = {
    defaultPath: t.join(
      e.app.getPath("downloads"),
      (_0x10b19c || "memory-comic") + ".pdf",
    ),
    filters: [
      {
        name: "PDF",
        extensions: ["pdf"],
      },
    ],
  };
  const _0x544b56 = mr
    ? await e.dialog.showSaveDialog(mr, _0x1ffb5a)
    : await e.dialog.showSaveDialog(_0x1ffb5a);
  const _0x86f556 = {
    ok: !1,
    cancelled: !0,
  };
  if (_0x544b56.canceled || !_0x544b56.filePath) {
    return _0x86f556;
  }
  const _0x4a99a4 = t.join(_0x477851[0], "..", "print.html");
  r.writeFileSync(
    _0x4a99a4,
    _0x1b883e(_0x477851, _0x50ca67.storyboard.title),
    "utf8",
  );
  const _0x263997 = {
    sandbox: !0,
    contextIsolation: !0,
    nodeIntegration: !1,
  };
  const _0x5996cc = {
    show: !1,
    webPreferences: _0x263997,
  };
  const _0x18351b = new e.BrowserWindow(_0x5996cc);
  try {
    await _0x18351b.loadFile(_0x4a99a4);
    const _0x3b8d80 = {
      printBackground: !0,
      preferCSSPageSize: !0,
    };
    const _0x1b1b8f = await _0x18351b.webContents.printToPDF(_0x3b8d80);
    r.writeFileSync(_0x544b56.filePath, _0x1b1b8f);
    return {
      ok: !0,
      path: _0x544b56.filePath,
    };
  } catch (_0x3b486a) {
    console.error("[memoryComic:exportPdf] failed", _0x3b486a);
    return {
      ok: !1,
      error: _0x3b486a instanceof Error ? _0x3b486a.message : String(_0x3b486a),
    };
  } finally {
    if (!_0x18351b.isDestroyed()) {
      _0x18351b.destroy();
    }
  }
});
gs("memoryComic:share", async (_0x3b1e1f, _0x4e2105) => {
  const {
    MemoryComicStore: _0x5928ac,
    createMemoryComicPublicProjection: _0x23a9bb,
  } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x5b2fc7) => _0x5b2fc7.index$1);
  const _0x4efd47 = new _0x5928ac().loadAggregate(_0x4e2105);
  const _0x37885a = {
    ok: !1,
    error: "comic_not_completed",
  };
  if (!_0x4efd47?.storyboard || _0x4efd47.run.status !== "completed") {
    return _0x37885a;
  }
  const _0xc788f = _0x23a9bb(_0x4efd47);
  const _0x2f1230 = _0x4efd47.storyboard.pages
    .map((_0x3b505a) => _0x3b505a.imagePath)
    .filter((_0x515082) => Boolean(_0x515082 && r.existsSync(_0x515082)))
    .slice(0, 6);
  const _0x54176e = {
    ok: !1,
    error: "pages_missing",
  };
  if (_0x2f1230.length === 0) {
    return _0x54176e;
  } else {
    return {
      ok: true,
      intent: {
        runId: _0xc788f.runId,
        title: _0xc788f.title,
        topic: _0xc788f.topic,
        pageCount: _0xc788f.pageCount,
        pagePaths: _0x2f1230,
      },
    };
  }
});
e.ipcMain.handle(
  "world:debug",
  async (_0x411523, { action: _0x6dfc0d, params: _0x2f6f0c }) => {
    try {
      switch (_0x6dfc0d) {
        case "getActiveFacts": {
          const { getActiveFacts: _0x71636f } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x18202e) => _0x18202e.facts);
          return {
            ok: !0,
            data: _0x71636f(),
          };
        }
        case "getPendingFacts": {
          const { getPendingFacts: _0x4e09fe } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x2e0eeb) => _0x2e0eeb.facts);
          return {
            ok: !0,
            data: _0x4e09fe(),
          };
        }
        case "getAllFacts": {
          const { getAllFacts: _0x4a58b5 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x3210e7) => _0x3210e7.facts);
          return {
            ok: !0,
            data: _0x4a58b5(),
          };
        }
        case "getUpcomingEvents": {
          const { getUpcomingEvents: _0x212b41 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x39b728) => _0x39b728.clock);
          return {
            ok: !0,
            data: _0x212b41(),
          };
        }
        case "getVisitHistory": {
          const { getVisitHistory: _0x5852f2 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x1821c1) => _0x1821c1.venues);
          return {
            ok: !0,
            data: _0x5852f2(undefined, 20),
          };
        }
        case "getFavoriteVenues": {
          const { getFavoriteVenues: _0x2d6d6b } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x47d646) => _0x47d646.venues);
          return {
            ok: !0,
            data: _0x2d6d6b(10),
          };
        }
        case "getWorldPrompt": {
          const { buildWorldFactsPromptBlock: _0x2aef3d } =
            await Promise.resolve()
              .then(() => require("./chunks/taH-CJ6-.js"))
              .then((_0x35f749) => _0x35f749.WorldEngine);
          return {
            ok: !0,
            data: _0x2aef3d(),
          };
        }
        case "purchase": {
          const { purchase: _0x389883 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x329bd6) => _0x329bd6.WorldEngine);
          const { getBalance: _0x14e63e } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x1f538c) => _0x1f538c.db);
          return {
            ok: !0,
            data: _0x389883(_0x2f6f0c, _0x14e63e().balance),
          };
        }
        case "queryPrice": {
          const { queryPrice: _0x188407 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x2a2d6a) => _0x2a2d6a.price);
          return {
            ok: !0,
            data: _0x188407(_0x2f6f0c),
          };
        }
        case "extractFacts": {
          await br;
          const _0x3ff5ee = {
            temperature: 0.3,
            maxTokens: 500,
          };
          const {
            extractAliceFacts: _0x5377e1,
            commitExtractedFacts: _0x4c055e,
          } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x2e3c92) => _0x2e3c92.factExtractor);
          const _0x2bf054 = _0x2f6f0c?.messages ?? [];
          const { callLLM: _0x352c53 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x3e48f5) => _0x3e48f5.callLLM);
          const _0xf3b70e = await _0x5377e1(_0x2bf054, (_0x3abe8b) =>
            _0x352c53(_0x3abe8b, _0x3ff5ee),
          );
          return {
            ok: !0,
            data: {
              extracted: _0xf3b70e,
              committed: _0xf3b70e.length > 0 ? _0x4c055e(_0xf3b70e) : 0,
            },
          };
        }
        case "retireFact": {
          const { retireFact: _0x11de30, addFactEvent: _0x148f49 } =
            await Promise.resolve()
              .then(() => require("./chunks/taH-CJ6-.js"))
              .then((_0x50abe0) => _0x50abe0.facts);
          const _0x14e359 = _0x11de30(
            _0x2f6f0c?.id,
            _0x2f6f0c?.reason ?? "未知原因",
          );
          if (_0x14e359) {
            _0x148f49(
              _0x2f6f0c?.id,
              "status_change",
              "退役：" + (_0x2f6f0c?.reason ?? "未知原因"),
              "debug:gm",
            );
            return {
              ok: true,
              data: _0x14e359,
            };
          } else {
            return {
              ok: false,
              error: "事实不存在",
            };
          }
        }
        case "deleteFact": {
          const { deleteWardrobeMirrorForFact: _0x472853 } =
            await Promise.resolve()
              .then(() => require("./chunks/taH-CJ6-.js"))
              .then((_0x5e1158) => _0x5e1158.wardrobeImageSync);
          const { deleteFact: _0x199d5e } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x582dba) => _0x582dba.facts);
          _0x472853(_0x2f6f0c?.id);
          const _0x550e33 = _0x199d5e(_0x2f6f0c?.id);
          const _0x544270 = {
            ok: _0x550e33,
            error: _0x550e33 ? undefined : "事实不存在",
          };
          return _0x544270;
        }
        case "enrichFact": {
          await br;
          const { enrichFact: _0x1df700 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x5719d1) => _0x5719d1.factEnrich);
          const _0x541195 = await _0x1df700(_0x2f6f0c?.factId ?? _0x2f6f0c?.id);
          const _0x2fcffa = {
            ok: !_0x541195.error,
            data: _0x541195,
            error: _0x541195.error,
          };
          return _0x2fcffa;
        }
        case "addFact": {
          const { addFact: _0x28cd70 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x1a129b) => _0x1a129b.facts);
          return {
            ok: !0,
            data: _0x28cd70({
              category: _0x2f6f0c?.category ?? "possession",
              subject: _0x2f6f0c?.subject ?? "",
              description: _0x2f6f0c?.description ?? "",
              status: _0x2f6f0c?.status ?? "active",
              condition: _0x2f6f0c?.condition ?? "正常",
              acquiredAt: _0x2f6f0c?.acquiredAt ?? Date.now(),
              acquiredVia: _0x2f6f0c?.acquiredVia ?? "debug:manual",
              relatedMomentId: _0x2f6f0c?.relatedMomentId ?? null,
              realWorldPrice: _0x2f6f0c?.realWorldPrice ?? null,
              paidPrice: _0x2f6f0c?.paidPrice ?? null,
              deliveryAt: _0x2f6f0c?.deliveryAt ?? null,
              expiresAt: _0x2f6f0c?.expiresAt ?? null,
              metadata: _0x2f6f0c?.metadata ?? {},
            }),
          };
        }
        case "addFactEvent": {
          const { addFactEvent: _0x292e4e } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x22fd6b) => _0x22fd6b.facts);
          return {
            ok: !0,
            data: _0x292e4e(
              _0x2f6f0c?.factId,
              _0x2f6f0c?.type ?? "note",
              _0x2f6f0c?.content ?? "",
              _0x2f6f0c?.createdVia ?? "debug:manual",
              _0x2f6f0c?.updateCondition,
            ),
          };
        }
        case "getFactEvents": {
          const { getFactEvents: _0x5b3125 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x24759f) => _0x24759f.facts);
          return {
            ok: !0,
            data: _0x5b3125(_0x2f6f0c?.factId, _0x2f6f0c?.limit ?? 50),
          };
        }
        case "getRecentEvents": {
          const { getRecentEvents: _0x5a713d } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x3fb612) => _0x3fb612.facts);
          return {
            ok: !0,
            data: _0x5a713d(_0x2f6f0c?.limit ?? 20),
          };
        }
        case "worldTick": {
          const { worldTick: _0x5317c5 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x6e9d23) => _0x6e9d23.WorldEngine);
          _0x5317c5();
          return {
            ok: !0,
            data: "tick done",
          };
        }
        case "initWorldEngine": {
          const { initWorldEngine: _0x200551 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x5335d0) => _0x5335d0.WorldEngine);
          _0x200551();
          return {
            ok: !0,
            data: "initialized",
          };
        }
        default:
          const _0x41b7c9 = {
            ok: !1,
            error: "Unknown action: " + _0x6dfc0d,
          };
          return _0x41b7c9;
      }
    } catch (_0xa7689b) {
      return {
        ok: !1,
        error: _0xa7689b.message ?? String(_0xa7689b),
      };
    }
  },
);
e.ipcMain.handle(
  "permission:ask",
  async (
    _0x26cf8a,
    { tool: _0x3b1973, description: _0x59189a, command: _0x59767a },
  ) =>
    !!mr &&
    !mr.isDestroyed() &&
    new Promise((_0x2fb25f) => {
      const _0x4f2794 =
        "perm_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
      const _0x4d272b = (_0x5322e1) => {
        const _0x36c44f = js.get(_0x4f2794);
        if (_0x36c44f) {
          clearTimeout(_0x36c44f);
          js.delete(_0x4f2794);
        }
        $s.delete(_0x4f2794);
        mr?.removeListener("closed", _0x3bf486);
        _0x2fb25f(_0x5322e1);
      };
      $s.set(_0x4f2794, _0x4d272b);
      mr?.webContents.send("permission:request", {
        id: _0x4f2794,
        tool: _0x3b1973,
        description: _0x59189a,
        command: _0x59767a,
      });
      const _0x4fb52f = setTimeout(() => {
        if ($s.has(_0x4f2794)) {
          console.warn(
            "[Permission] Request " +
              _0x4f2794 +
              " timed out after " +
              Ms +
              "ms, denying",
          );
          _0x4d272b(false);
        }
      }, Ms);
      js.set(_0x4f2794, _0x4fb52f);
      const _0x3bf486 = () => {
        if ($s.has(_0x4f2794)) {
          _0x4d272b(false);
        }
      };
      mr?.once("closed", _0x3bf486);
    }),
);
e.ipcMain.on(
  "permission:respond",
  (_0x5ec70f, { id: _0x4b7c8b, allowed: _0x122d4c }) => {
    const _0x39b300 = $s.get(_0x4b7c8b);
    if (_0x39b300) {
      _0x39b300(_0x122d4c);
    }
  },
);
e.ipcMain.on(
  "permission:respondDirectory",
  async (
    _0x2c44c7,
    { id: _0x496f60, allowed: _0xf53fca, persist: _0x5923bd },
  ) => {
    const _0x49d36f = Ds.get(_0x496f60);
    if (_0x49d36f) {
      if (_0xf53fca && _0x5923bd && _0x49d36f.dir) {
        try {
          const _0x37000d = pr?.getSettings?.()?.extraAllowedPaths;
          const _0x538828 = Array.from(
            new Set([...(_0x37000d ?? []), _0x49d36f.dir]),
          );
          const _0x3c83fc = {
            extraAllowedPaths: _0x538828,
          };
          await pr?.setSettings(_0x3c83fc);
          console.log(
            "[Permission] directory persisted to whitelist: " + _0x49d36f.dir,
          );
        } catch (_0x3939e6) {
          console.error(
            "[Permission] failed to persist directory " +
              _0x49d36f.dir +
              " to settings:",
            _0x3939e6,
          );
        }
      }
      _0x49d36f.resolve(_0xf53fca);
    }
  },
);
const As = new Map();
const _s = new Map();
const Ts = 300000;
e.ipcMain.on(
  "askUser:respond",
  (_0x499781, { id: _0x3ab646, answers: _0x38fe96 }) => {
    const _0x1093e0 = As.get(_0x3ab646);
    if (_0x1093e0) {
      _0x1093e0(_0x38fe96);
    }
  },
);
gs(
  "keystore:set",
  async (_0x49627c, { providerId: _0x5286c4, key: _0x21648c }) => {
    pr?.keystoreSet(_0x5286c4, _0x21648c);
    return !0;
  },
);
gs(
  "keystore:get",
  async (_0x3f979e, { providerId: _0x51abfe }) => {
    if (_0x51abfe === "deepseek") {
      console.warn("[Alice Recovered] renderer access to the DeepSeek secret is blocked");
      return null;
    }
    return pr?.keystoreGetDecrypted(_0x51abfe) ?? null;
  },
);
gs("keystore:delete", async (_0x44a622, { providerId: _0x1afcd1 }) => {
  pr?.keystoreDelete(_0x1afcd1);
  return !0;
});
gs(
  "keystore:has",
  async (_0x49f88e, { providerId: _0x2fc467 }) =>
    pr?.keystoreGetDecrypted(_0x2fc467) != null,
);
gs("weread:openAndFetchKey", async () => {
  const { BrowserWindow: _0x5f452a } = await Promise.resolve().then(() =>
    u(require("electron")),
  );
  return new Promise((_0x2e6642) => {
    const _0x323aed = {
      contextIsolation: !0,
      nodeIntegration: !1,
      sandbox: !0,
    };
    const _0x1a4a09 = new _0x5f452a({
      width: 1000,
      height: 720,
      parent: mr ?? undefined,
      title: Rt($e),
      autoHideMenuBar: !0,
      fullscreenable: !1,
      webPreferences: _0x323aed,
    });
    let _0x3a71e1 = !1;
    let _0x5b5734 = null;
    const _0x20c380 = () => {
      if (_0x5b5734) {
        clearInterval(_0x5b5734);
        _0x5b5734 = null;
      }
    };
    const _0x2e6240 = (_0x538b5c) => {
      if (!_0x3a71e1) {
        _0x3a71e1 = true;
        _0x20c380();
        _0x2e6642(_0x538b5c);
      }
    };
    _0x1a4a09.on("closed", () => {
      if (!_0x3a71e1) {
        _0x3a71e1 = true;
        _0x20c380();
        _0x2e6642({
          ok: false,
          error: "cancelled",
        });
      }
    });
    _0x1a4a09.loadURL("https://weread.qq.com/r/weread-skills");
    _0x1a4a09.webContents.on("did-finish-load", () => {
      const _0x1ed0f1 = Rt(je).replace(/'/g, "\\'");
      _0x1a4a09.webContents
        .executeJavaScript(
          "\n        (function() {\n          if (document.getElementById('alice-weread-tip')) return;\n          var tip = document.createElement('div');\n          tip.id = 'alice-weread-tip';\n          tip.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99999;padding:10px 16px;background:#fff3cd;color:#856404;font-size:14px;text-align:center;border-bottom:1px solid #ffc107;font-family:-apple-system,sans-serif;';\n          tip.textContent = '" +
            _0x1ed0f1 +
            "';\n          document.body.prepend(tip);\n        })()\n      ",
        )
        .catch(() => {});
      _0x5b5734 = setInterval(async () => {
        if (_0x3a71e1 || _0x1a4a09.isDestroyed()) {
          _0x20c380();
        } else {
          try {
            if (
              (await _0x1a4a09.webContents.executeJavaScript(
                "\n        (function() {\n          var btn = document.querySelector('.wr_apikey_btnCopy');\n          if (!btn) return null;\n          btn.click();\n          return '__clicked__';\n        })()\n      ",
              )) === "__clicked__"
            ) {
              await new Promise((_0x50f417) => setTimeout(_0x50f417, 300));
              const { clipboard: _0x202669 } = await Promise.resolve().then(
                () => u(require("electron")),
              );
              const _0x249f75 = _0x202669.readText().trim();
              if (_0x249f75.startsWith("wrk-") && _0x249f75.length > 10) {
                console.log(
                  "[weread:openAndFetchKey] 通过复制按钮成功提取 API Key",
                );
                _0x2e6240({
                  ok: true,
                  key: _0x249f75,
                });
              }
            }
          } catch {}
        }
      }, 1500);
      setTimeout(() => {
        const _0x303445 = {
          ok: !1,
          error: "timeout",
        };
        if (!_0x3a71e1) {
          _0x2e6240(_0x303445);
        }
      }, 300000);
    });
  });
});
gs("weread:testKey", async (_0x48fdc7, { apiKey: _0x204265 }) => {
  try {
    const { WeReadService: _0x109ee7 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2dc12a) => _0x2dc12a.WeReadService);
    const _0x153532 = new _0x109ee7(_0x204265);
    const _0x510e74 = await _0x153532.getShelf();
    const _0x4822ea = (_0x510e74.books ?? []).length;
    const _0x2e162b = (_0x510e74.albums ?? []).length;
    return {
      ok: !0,
      bookCount: _0x4822ea,
      albumCount: _0x2e162b,
      total: _0x4822ea + _0x2e162b + (_0x510e74.mp ? 1 : 0),
    };
  } catch (_0x570863) {
    const _0x162b55 = {
      ok: !1,
      error: _0x570863.message,
    };
    return _0x162b55;
  }
});
gs("weread:getShelf", async () => {
  try {
    const _0x8c201f = pr?.keystoreGetDecrypted("weread");
    if (!_0x8c201f) {
      return {
        ok: !1,
        error: Rt(Q),
      };
    }
    const { WeReadService: _0x458cf7 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x4c2abb) => _0x4c2abb.WeReadService);
    const _0x2939c0 = new _0x458cf7(_0x8c201f);
    return {
      ok: !0,
      data: await _0x2939c0.getShelf(),
    };
  } catch (_0x4e2430) {
    const _0x534403 = {
      ok: !1,
      error: _0x4e2430.message,
    };
    return _0x534403;
  }
});
gs("weread:getNotebooks", async () => {
  try {
    const _0x2a5eb2 = pr?.keystoreGetDecrypted("weread");
    if (!_0x2a5eb2) {
      return {
        ok: !1,
        error: Rt(Q),
      };
    }
    const { WeReadService: _0x3482f1 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x3bc538) => _0x3bc538.WeReadService);
    const _0x922c6c = new _0x3482f1(_0x2a5eb2);
    const _0x196cac = [];
    let _0x3762c4;
    let _0x586666 = !0;
    while (_0x586666) {
      const _0x1ce14c = await _0x922c6c.getNotebooks(100, _0x3762c4);
      const _0xad0e44 = _0x1ce14c.books ?? [];
      _0x196cac.push(..._0xad0e44);
      _0x586666 = _0x1ce14c.hasMore === 1;
      if (_0x586666 && _0xad0e44.length > 0) {
        _0x3762c4 = _0xad0e44[_0xad0e44.length - 1].sort;
      }
    }
    const _0x1aff34 = {
      ok: !0,
      data: _0x196cac,
    };
    return _0x1aff34;
  } catch (_0x1082c0) {
    const _0x440a10 = {
      ok: !1,
      error: _0x1082c0.message,
    };
    return _0x440a10;
  }
});
gs("weread:getBookmarks", async (_0x5ea7bf, { bookId: _0x4706fd }) => {
  try {
    const _0x16ace6 = pr?.keystoreGetDecrypted("weread");
    if (!_0x16ace6) {
      return {
        ok: !1,
        error: Rt(Q),
      };
    }
    const { WeReadService: _0x3202b7 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x5f05cb) => _0x5f05cb.WeReadService);
    const _0x18564e = new _0x3202b7(_0x16ace6);
    const [_0x354033, _0x467920] = await Promise.all([
      _0x18564e.getBookmarks(_0x4706fd),
      _0x18564e.getMyReviews(_0x4706fd),
    ]);
    const _0x445ab5 = {
      ok: !0,
      bookmarks: _0x354033,
      reviews: _0x467920,
    };
    return _0x445ab5;
  } catch (_0x48a311) {
    const _0x2f3391 = {
      ok: !1,
      error: _0x48a311.message,
    };
    return _0x2f3391;
  }
});
gs("weread:getReadData", async (_0x58c7e9, { period: _0x2c941b }) => {
  try {
    const _0x40802e = pr?.keystoreGetDecrypted("weread");
    if (!_0x40802e) {
      return {
        ok: !1,
        error: Rt(Q),
      };
    }
    const { WeReadService: _0x2478fd } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x259b1a) => _0x259b1a.WeReadService);
    const _0x59ce47 = new _0x2478fd(_0x40802e);
    const _0x244507 = _0x2c941b || "overall";
    return {
      ok: !0,
      data: await _0x59ce47.getReadData(_0x244507),
    };
  } catch (_0x15f8a2) {
    const _0x382449 = {
      ok: !1,
      error: _0x15f8a2.message,
    };
    return _0x382449;
  }
});
gs(
  "weread:getBestBookmarks",
  async (_0x423b96, { bookId: _0x440bc3, bookTitle: _0x267962 }) => {
    try {
      const _0x357975 = pr?.keystoreGetDecrypted("weread");
      if (!_0x357975) {
        return {
          ok: !1,
          error: Rt(Q),
        };
      }
      const { WeReadService: _0x352217 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x25bc9a) => _0x25bc9a.WeReadService);
      const _0x3e46ff = new _0x352217(_0x357975);
      const _0x404f3a = await _0x3e46ff.resolveStoreBookId(
        _0x440bc3,
        _0x267962,
      );
      console.log(
        "[weread:getBestBookmarks] bookId=" +
          _0x440bc3 +
          " → resolved=" +
          _0x404f3a,
      );
      const _0x6306dc = await _0x3e46ff.getBestBookmarks(_0x404f3a);
      console.log(
        "[weread:getBestBookmarks] items=" +
          _0x6306dc?.items?.length +
          " totalCount=" +
          _0x6306dc?.totalCount,
      );
      return {
        ok: !0,
        data: _0x6306dc,
      };
    } catch (_0x53e142) {
      console.error("[weread:getBestBookmarks] error:", _0x53e142.message);
      return {
        ok: !1,
        error: _0x53e142.message,
      };
    }
  },
);
gs(
  "weread:generateNote",
  async (
    _0x165e31,
    {
      bookTitle: _0x197f52,
      text: _0x1575e5,
      source: _0xb1d0de,
      authorName: _0x4c8490,
    },
  ) => {
    try {
      const { callLLM: _0x3fac9b } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x251cac) => _0x251cac.callLLM);
      let _0x2de519;
      _0x2de519 =
        _0xb1d0de === "highlight"
          ? "你是用户的读书伙伴 Alice。用户正在读《" +
            _0x197f52 +
            '》，请围绕下面这段划线写一份简洁精炼的读书笔记（200-400字）。\n\n划线内容："' +
            _0x1575e5 +
            '"\n\n要求：\n1. 解读这段话的核心含义\n2. 结合书的主题做延伸思考\n3. 提炼出值得记住的要点\n4. 语气自然、有洞察力，像朋友间的分享'
          : "你是用户的读书伙伴 Alice。用户正在读《" +
            _0x197f52 +
            "》，看到了" +
            (_0x4c8490 ? _0x4c8490 + "的" : "一位书友的") +
            '书评。请围绕这条书评写一份读书笔记（200-400字）。\n\n书评内容："' +
            (_0x1575e5.length > 500
              ? _0x1575e5.slice(0, 500) + "…"
              : _0x1575e5) +
            '"\n\n要求：\n1. 提炼书评中的关键观点\n2. 补充你的理解和思考\n3. 帮用户形成自己的读书笔记\n4. 语气自然、有洞察力，像朋友间的分享';
      return {
        ok: !0,
        content: await _0x3fac9b(_0x2de519, {
          temperature: 0.7,
          maxTokens: 800,
          caller: "weread-note",
          source: null,
        }),
      };
    } catch (_0x57e8e4) {
      console.error("[weread:generateNote] error:", _0x57e8e4.message);
      return {
        ok: !1,
        error: _0x57e8e4.message,
      };
    }
  },
);
gs(
  "weread:getPublicReviews",
  async (
    _0x580ace,
    { bookId: _0x93eedf, listType: _0x31b759, bookTitle: _0x47dac7 },
  ) => {
    try {
      const _0x52aaa8 = pr?.keystoreGetDecrypted("weread");
      if (!_0x52aaa8) {
        return {
          ok: !1,
          error: Rt(Q),
        };
      }
      const { WeReadService: _0x562304 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x5cc9d8) => _0x5cc9d8.WeReadService);
      const _0x5979ec = new _0x562304(_0x52aaa8);
      const _0x392bbd = await _0x5979ec.resolveStoreBookId(
        _0x93eedf,
        _0x47dac7,
      );
      console.log(
        "[weread:getPublicReviews] bookId=" +
          _0x93eedf +
          " → resolved=" +
          _0x392bbd,
      );
      const _0x404c92 = await _0x5979ec.getPublicReviews(
        _0x392bbd,
        20,
        _0x31b759 ?? 0,
      );
      console.log(
        "[weread:getPublicReviews] reviews=" +
          _0x404c92?.reviews?.length +
          " reviewsCnt=" +
          _0x404c92?.reviewsCnt,
      );
      return {
        ok: !0,
        data: _0x404c92,
      };
    } catch (_0x14be2f) {
      console.error("[weread:getPublicReviews] error:", _0x14be2f.message);
      return {
        ok: !1,
        error: _0x14be2f.message,
      };
    }
  },
);
gs("weread:exportAllNotes", async () => {
  const _0x531c6e = pr?.keystoreGetDecrypted("weread");
  if (!_0x531c6e) {
    return {
      ok: !1,
      error: Rt(Q),
    };
  }
  const { WeReadService: _0x3c50a9 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x1b1fe9) => _0x1b1fe9.WeReadService);
  const { dialog: _0x1267d0 } = await Promise.resolve().then(() =>
    u(require("electron")),
  );
  const { writeFile: _0x982ec9 } = await Promise.resolve().then(() =>
    u(require("fs/promises")),
  );
  const _0x449db9 = new _0x3c50a9(_0x531c6e);
  const _0x4083b8 = (_0x38ebd8, _0x3bfd7a, _0x530703) => {
    const _0x5e62ba = {
      current: _0x38ebd8,
      total: _0x3bfd7a,
      bookTitle: _0x530703,
    };
    mr?.webContents.send("weread:exportProgress", _0x5e62ba);
  };
  try {
    _0x4083b8(0, 0, Rt(xe));
    const _0xea7557 = [];
    let _0x3a67c6;
    let _0x5333dc = !0;
    while (_0x5333dc) {
      const _0x10e963 = await _0x449db9.getNotebooks(100, _0x3a67c6);
      const _0x4f2bb0 = _0x10e963.books ?? [];
      _0xea7557.push(..._0x4f2bb0);
      _0x5333dc = _0x10e963.hasMore === 1;
      if (_0x5333dc && _0x4f2bb0.length > 0) {
        _0x3a67c6 = _0x4f2bb0[_0x4f2bb0.length - 1].sort;
      }
    }
    if (_0xea7557.length === 0) {
      return {
        ok: !1,
        error: Rt(Ie),
      };
    }
    const _0x79bcc0 = [];
    const _0x57c63c = _0xea7557.length;
    let _0x501656 = 0;
    for (let _0x4b3e9f = 0; _0x4b3e9f < _0xea7557.length; _0x4b3e9f++) {
      const _0x19e509 = _0xea7557[_0x4b3e9f];
      const _0x56b8e9 = _0x19e509.book ?? {};
      const _0x24569b =
        _0x56b8e9.title || Rt(Ae) + " (" + _0x19e509.bookId + ")";
      const _0x2792a6 = _0x56b8e9.author || Rt(_e);
      _0x4083b8(_0x4b3e9f + 1, _0x57c63c, _0x24569b);
      try {
        const [_0x595a59, _0x9c65c8] = await Promise.all([
          _0x449db9.getBookmarks(_0x19e509.bookId),
          _0x449db9.getMyReviews(_0x19e509.bookId, 200),
        ]);
        const _0x111b7b = _0x595a59.updated ?? [];
        const _0x46dbfa = _0x595a59.chapters ?? [];
        const _0x56b475 = new Map();
        for (const _0x44b366 of _0x46dbfa) {
          _0x56b475.set(_0x44b366.chapterUid, _0x44b366.title);
        }
        let _0x42a8a0 = _0x9c65c8.reviews ?? [];
        let _0x5f1bd1 = _0x9c65c8.synckey;
        let _0x458d77 = _0x9c65c8.hasMore === 1;
        while (_0x458d77) {
          const _0x24d918 = await _0x449db9.getMyReviews(
            _0x19e509.bookId,
            200,
            _0x5f1bd1,
          );
          const _0x120281 = _0x24d918.reviews ?? [];
          _0x42a8a0 = _0x42a8a0.concat(_0x120281);
          _0x5f1bd1 = _0x24d918.synckey;
          _0x458d77 = _0x24d918.hasMore === 1;
        }
        if (_0x111b7b.length === 0 && _0x42a8a0.length === 0) {
          continue;
        }
        const _0x573386 = [];
        _0x573386.push("## " + _0x24569b);
        _0x573386.push("> " + _0x2792a6);
        _0x573386.push("");
        const _0x41d7a3 = new Map();
        for (const _0x4150b6 of _0x111b7b) {
          const _0x189331 = _0x4150b6.chapterUid ?? 0;
          if (!_0x41d7a3.has(_0x189331)) {
            _0x41d7a3.set(_0x189331, []);
          }
          _0x41d7a3.get(_0x189331).push(_0x4150b6);
        }
        const _0x2995d0 = new Map();
        const _0x409d4c = [];
        for (const _0x3300f2 of _0x42a8a0) {
          const _0x3f2fd3 = _0x3300f2.review ?? _0x3300f2;
          const _0x345877 = _0x3f2fd3.abstract?.trim();
          if (_0x345877) {
            if (!_0x2995d0.has(_0x345877)) {
              _0x2995d0.set(_0x345877, []);
            }
            _0x2995d0.get(_0x345877).push(_0x3f2fd3);
          } else {
            _0x409d4c.push(_0x3f2fd3);
          }
        }
        const _0x541384 = [..._0x41d7a3.keys()].sort(
          (_0x20078f, _0x5976de) => _0x20078f - _0x5976de,
        );
        for (const _0x295180 of _0x541384) {
          const _0x2bd7d8 = _0x56b475.get(_0x295180) || Rt(Te);
          _0x573386.push("### " + _0x2bd7d8);
          _0x573386.push("");
          const _0x555761 = _0x41d7a3.get(_0x295180);
          _0x555761.sort(
            (_0x1f3d3d, _0x25e1f3) =>
              (_0x1f3d3d.createTime ?? 0) - (_0x25e1f3.createTime ?? 0),
          );
          for (const _0x4a5c8f of _0x555761) {
            const _0x5e34e7 = _0x4a5c8f.markText?.trim();
            if (!_0x5e34e7) {
              continue;
            }
            _0x573386.push("> " + _0x5e34e7.replace(/\n/g, "\n> "));
            _0x573386.push("");
            _0x501656++;
            const _0x2a33b8 = _0x2995d0.get(_0x5e34e7);
            if (_0x2a33b8) {
              for (const _0x572e5f of _0x2a33b8) {
                if (_0x572e5f.content?.trim()) {
                  _0x573386.push("**想法**: " + _0x572e5f.content.trim());
                  _0x573386.push("");
                  _0x501656++;
                }
              }
              _0x2995d0.delete(_0x5e34e7);
            }
          }
        }
        const _0x453a7f = [..._0x2995d0.values()].flat().concat(_0x409d4c);
        if (_0x453a7f.length > 0) {
          _0x573386.push("### 想法与书评");
          _0x573386.push("");
          for (const _0x256c1a of _0x453a7f) {
            if (_0x256c1a.abstract?.trim()) {
              _0x573386.push(
                "> " + _0x256c1a.abstract.trim().replace(/\n/g, "\n> "),
              );
              _0x573386.push("");
            }
            if (_0x256c1a.content?.trim()) {
              _0x573386.push("**想法**: " + _0x256c1a.content.trim());
              _0x573386.push("");
              _0x501656++;
            }
          }
        }
        _0x79bcc0.push(_0x573386.join("\n"));
      } catch (_0x45674e) {
        console.warn(
          "[weread:exportAllNotes] 跳过 " +
            _0x24569b +
            ": " +
            _0x45674e.message,
        );
        _0x79bcc0.push(
          "## " + _0x24569b + "\n\n> 导出失败: " + _0x45674e.message + "\n",
        );
      }
      if (_0x4b3e9f < _0xea7557.length - 1) {
        await new Promise((_0x58d515) => setTimeout(_0x58d515, 300));
      }
    }
    if (_0x79bcc0.length === 0) {
      return {
        ok: !1,
        error: Rt(Ce),
      };
    }
    const _0x2ea213 = new Date();
    const _0x4ad1cc =
      _0x2ea213.getFullYear() +
      "-" +
      String(_0x2ea213.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(_0x2ea213.getDate()).padStart(2, "0");
    const _0x5ac51d =
      [
        "# " + Rt(Me),
        "",
        "> " +
          Rt(De, {
            date: _0x4ad1cc,
          }),
        "> " + _0xea7557.length + " books, " + _0x501656 + " notes",
        "",
        "---",
        "",
      ].join("\n") + _0x79bcc0.join("\n---\n\n");
    const { filePath: _0x5a960a, canceled: _0x4ea651 } =
      await _0x1267d0.showSaveDialog(mr, {
        title: Rt(ne),
        defaultPath: "weread-notes_" + _0x4ad1cc + ".md",
        filters: [
          {
            name: "Markdown",
            extensions: ["md"],
          },
        ],
      });
    const _0xf4e953 = {
      ok: !1,
      error: "cancelled",
    };
    if (_0x4ea651 || !_0x5a960a) {
      return _0xf4e953;
    } else {
      await _0x982ec9(_0x5a960a, _0x5ac51d, "utf-8");
      console.log(
        "[weread:exportAllNotes] 导出完成: " +
          _0xea7557.length +
          " 本书, " +
          _0x501656 +
          " 条笔记 → " +
          _0x5a960a,
      );
      return {
        ok: true,
        bookCount: _0xea7557.length,
        noteCount: _0x501656,
        filePath: _0x5a960a,
      };
    }
  } catch (_0x670269) {
    console.error("[weread:exportAllNotes] error:", _0x670269.message);
    return {
      ok: !1,
      error: _0x670269.message,
    };
  }
});
gs("weread:searchBooks", async (_0x5e3dcb, { keyword: _0x55c853 }) => {
  try {
    const _0x3f8efc = pr?.keystoreGetDecrypted("weread");
    if (!_0x3f8efc) {
      return {
        ok: !1,
        error: Rt(Q),
      };
    }
    const { WeReadService: _0x3ff895 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2f0c54) => _0x2f0c54.WeReadService);
    const _0x266c61 = new _0x3ff895(_0x3f8efc);
    const _0x3ad2d2 = await _0x266c61.searchBooks(_0x55c853);
    const _0x26fc5e = [];
    const _0x3bba6e = new Set();
    for (const _0x5106ae of _0x3ad2d2.results ?? []) {
      for (const _0x763ce1 of _0x5106ae.books ?? []) {
        const _0xeb7518 = _0x763ce1.bookInfo ?? _0x763ce1;
        const _0x39ec68 = String(_0xeb7518.bookId ?? "");
        if (
          !!_0x39ec68 &&
          !_0x39ec68.startsWith("CB_") &&
          !_0x3bba6e.has(_0x39ec68)
        ) {
          _0x3bba6e.add(_0x39ec68);
          _0x26fc5e.push({
            bookId: _0x39ec68,
            title: _0xeb7518.title,
            author: _0xeb7518.author,
            cover: _0xeb7518.cover,
            intro: _0xeb7518.intro ?? _0xeb7518.desc ?? "",
            category: _0xeb7518.category ?? _0xeb7518.categoryName ?? "",
            publishTime: _0xeb7518.publishTime ?? "",
            rating: _0xeb7518.newRating ?? _0xeb7518.rating ?? 0,
            ratingCount: _0xeb7518.newRatingCount ?? _0xeb7518.ratingCount ?? 0,
          });
        }
      }
    }
    console.log(
      '[weread:searchBooks] keyword="' +
        _0x55c853 +
        '" results=' +
        _0x26fc5e.length,
    );
    return {
      ok: !0,
      books: _0x26fc5e,
    };
  } catch (_0xd10c58) {
    console.error("[weread:searchBooks] error:", _0xd10c58.message);
    return {
      ok: !1,
      error: _0xd10c58.message,
    };
  }
});
gs(
  "reading:addBookToAlice",
  async (_0x546a36, { title: _0x534eaa, reason: _0x111b0c }) => {
    try {
      const _0x4ec587 = {
        title: _0x534eaa,
        reason: _0x111b0c,
      };
      const { aliceAddBookTool: _0x46f7f8 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x5e57c3) => _0x5e57c3.alice_add_book);
      const _0x550b0c = await _0x46f7f8.execute(_0x4ec587, {});
      const _0x402d2d = {
        ok: _0x550b0c.type === "success",
        message: _0x550b0c.content ?? _0x550b0c.error,
      };
      return _0x402d2d;
    } catch (_0x58c835) {
      console.error("[reading:addBookToAlice] error:", _0x58c835.message);
      return {
        ok: !1,
        error: _0x58c835.message,
      };
    }
  },
);
gs("security:hasKey", async () => i.keyManager.hasKeyMeta());
gs(
  "security:setup",
  async (_0x3acd7f, { masterKey: _0x2e4099, isPassword: _0xd12746 }) => {
    const _0x4fa4c3 =
      _0x2e4099 && _0xd12746 ? i.passwordToMasterKey(_0x2e4099) : _0x2e4099;
    const _0x4dc254 = i.keyManager.setup(_0x4fa4c3);
    i.keyManager.cacheKeyToSafeStorage(_0x4dc254.masterKey);
    return {
      masterKey: _0x4dc254.masterKey,
      createdAt: _0x4dc254.keyMeta.created_at,
    };
  },
);
gs(
  "security:unlock",
  async (_0x230de9, { masterKey: _0x11e367, isPassword: _0x18b07d }) => {
    const _0x2a2334 = _0x18b07d ? i.passwordToMasterKey(_0x11e367) : _0x11e367;
    const _0x29a388 = i.keyManager.unlock(_0x2a2334);
    if (_0x29a388) {
      i.keyManager.cacheKeyToSafeStorage(_0x2a2334);
      await pr?.reloadSettingsFromDb();
      await pr?.reinitMemorySystems();
      Ut();
      Qt();
      rr();
      ir();
    }
    return _0x29a388;
  },
);
gs("security:autoUnlock", async () => {
  if (i.keyManager.isUnlocked()) {
    return !0;
  }
  const _0x915c68 = i.keyManager.tryAutoUnlock();
  if (_0x915c68) {
    await pr?.reloadSettingsFromDb();
    await pr?.reinitMemorySystems();
    Ut();
    Qt();
    rr();
    ir();
  }
  return _0x915c68;
});
gs("security:lock", async () => {
  i.keyManager.clearCachedKey();
  i.keyManager.lock();
  return !0;
});
gs("security:isUnlocked", async () => i.keyManager.isUnlocked());
gs("security:exportKey", async () => i.keyManager.exportKey());
gs("security:getKeyMeta", async () => i.keyManager.getKeyMeta());
gs("security:migrate", async () => {
  try {
    const {
      existsSync: _0x522780,
      mkdirSync: _0x30cc98,
      cpSync: _0x1a568a,
    } = await Promise.resolve().then(() => u(require("fs")));
    const { join: _0x3b4d10 } = await Promise.resolve().then(() =>
      u(require("path")),
    );
    const { getAliceDir: _0x2f65cd } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x56de99) => _0x56de99.paths);
    const _0x58a33e = _0x3b4d10(_0x2f65cd(), "user-memory");
    if (_0x522780(_0x58a33e)) {
      const _0x1f1e81 = new Date().toISOString().replace(/[:.]/g, "-");
      const _0xb1a29 = _0x3b4d10(
        _0x2f65cd(),
        "backups",
        "pre-migrate-" + _0x1f1e81,
        "user-memory",
      );
      const _0x19f5dc = {
        recursive: !0,
      };
      _0x30cc98(_0xb1a29, _0x19f5dc);
      _0x1a568a(_0x58a33e, _0xb1a29, {
        recursive: !0,
      });
      console.log(
        "[security:migrate] Pre-migration snapshot saved to " + _0xb1a29,
      );
    }
  } catch (_0x2f2a77) {
    console.warn(
      "[security:migrate] Failed to create pre-migration snapshot (continuing anyway):",
      _0x2f2a77.message,
    );
  }
  const { jsonDb: _0x3f5980 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x40feff) => _0x40feff.jsondb);
  const _0x3e5fb7 = _0x3f5980.migrateToEncrypted();
  const _0x263446 = pr?.getLLMLogger();
  const _0x157db5 = _0x263446?.migrateToEncrypted?.() ?? 0;
  const { migrateMemoryKvToEncrypted: _0x490393 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x3cb874) => _0x3cb874.memory_kv);
  const _0x530de2 = _0x490393();
  const { migrateUserMemoryToEncrypted: _0x52f0a4 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x451fdb) => _0x451fdb.migrateUserMemory);
  const _0x24c31e = _0x52f0a4();
  i.keyManager.markMigrated();
  return {
    ..._0x3e5fb7,
    llmLogs: _0x157db5,
    memoryKv: _0x530de2,
    ..._0x24c31e,
  };
});
gs("security:isMigrated", async () => i.keyManager.isMigrated());
gs("security:isPasswordBased", async () => i.keyManager.isPasswordBased());
gs("security:setPasswordHint", async (_0x280b80, { hint: _0xd6080b }) => {
  i.keyManager.setPasswordHint(_0xd6080b);
  return !0;
});
gs("security:getPasswordHint", async () => i.keyManager.getPasswordHint());
gs(
  "security:upgradeToPassword",
  async (_0x531560, { newPassword: _0x26d5b2 }) => {
    const { join: _0x464c0e } = await Promise.resolve().then(() =>
      u(require("path")),
    );
    const {
      existsSync: _0x15091c,
      writeFileSync: _0x3419aa,
      readFileSync: _0x314ad8,
      unlinkSync: _0x1de641,
    } = await Promise.resolve().then(() => u(require("fs")));
    const { getAliceDir: _0x47c33a } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x36a4ae) => _0x36a4ae.paths);
    const _0x3fbed7 = _0x464c0e(_0x47c33a(), "emergency_old_key.cache");
    let _0x21c745 = null;
    try {
      const _0x2c7179 = i.passwordToMasterKey(_0x26d5b2);
      const _0x26293a = i.keyManager.upgradeToPassword(
        _0x2c7179,
        i.getDeviceId(),
      );
      const {
        oldCipher: _0x149034,
        newCipher: _0x5af020,
        finalize: _0x84658f,
      } = _0x26293a;
      _0x21c745 = _0x26293a.rollback;
      try {
        const _0x257e7d = i.keyManager.exportKey();
        const { readFileSync: _0x411249 } = await Promise.resolve().then(() =>
          u(require("fs")),
        );
        const { join: _0x4b412d } = await Promise.resolve().then(() =>
          u(require("path")),
        );
        const _0x3da6a0 = _0x4b412d(_0x47c33a(), "key_meta.json");
        const _0x33a1b2 = _0x15091c(_0x3da6a0)
          ? _0x411249(_0x3da6a0, "utf-8")
          : "{}";
        _0x3419aa(
          _0x3fbed7,
          JSON.stringify(
            {
              oldMasterKey: _0x257e7d,
              oldKeyMeta: JSON.parse(_0x33a1b2),
            },
            null,
            2,
          ),
          {
            encoding: "utf-8",
            mode: 384,
          },
        );
        console.log(
          "[security:upgradeToPassword] Old key + key_meta backed up to emergency_old_key.cache",
        );
      } catch {}
      const { jsonDb: _0xff2dd1 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0xf071c6) => _0xf071c6.jsondb);
      const _0x4db00e = _0xff2dd1.reEncryptAll(
        _0x149034.decrypt,
        _0x5af020.encrypt,
      );
      const { reEncryptUserMemoryFiles: _0x10016e } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x1e30a8) => _0x1e30a8.migrateUserMemory);
      const _0x1f7de9 = _0x10016e({
        decrypt: _0x149034.decrypt,
        encrypt: _0x5af020.encrypt,
      });
      const _0x141d61 = pr?.getLLMLogger();
      const _0x27480e =
        _0x141d61?.reEncryptAll?.(_0x149034.decrypt, _0x5af020.encrypt) ?? 0;
      const { reEncryptMemoryKv: _0x53491b } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x481d85) => _0x481d85.memory_kv);
      const _0x229d38 = _0x53491b(_0x149034.decrypt, _0x5af020.encrypt);
      const _0x51a0f9 = pr?.getMemStore()?.vector;
      const _0x5be014 = _0x51a0f9
        ? await _0x51a0f9.reEncryptText({
            decrypt: _0x149034.decrypt,
            encrypt: _0x5af020.encrypt,
          })
        : {
            count: 0,
            failed: 0,
          };
      if (_0x1f7de9.failedFiles.length > 0 || _0x5be014.failed > 0) {
        throw new Error(
          "Re-encryption incomplete: " +
            _0x1f7de9.failedFiles.length +
            " user-memory file(s) and " +
            _0x5be014.failed +
            " vector row(s) failed. Aborting upgrade to avoid orphaned ciphertext. Failed files: " +
            _0x1f7de9.failedFiles.join(", "),
        );
      }
      _0x84658f();
      _0x21c745 = null;
      i.keyManager.cacheKeyToSafeStorage(_0x2c7179);
      try {
        if (_0x15091c(_0x3fbed7)) {
          const _0x14a6cc = JSON.parse(_0x314ad8(_0x3fbed7, "utf-8"));
          _0x14a6cc.keepUntil = Date.now() + 604800000;
          _0x3419aa(_0x3fbed7, JSON.stringify(_0x14a6cc, null, 2), {
            encoding: "utf-8",
            mode: 384,
          });
          console.log(
            "[security:upgradeToPassword] emergency_old_key.cache retained for 7 days (orphan recovery window)",
          );
        }
      } catch {}
      await pr?.reloadSettingsFromDb();
      await pr?.reinitMemorySystems();
      console.log("[security:upgradeToPassword] Done:", {
        dbStats: _0x4db00e,
        logCount: _0x27480e,
        kvCount: _0x229d38,
        userMemStats: _0x1f7de9,
        vectorStats: _0x5be014,
      });
      return {
        ok: !0,
        dbStats: _0x4db00e,
        logCount: _0x27480e,
        kvCount: _0x229d38,
        userMemStats: _0x1f7de9,
        vectorStats: _0x5be014,
      };
    } catch (_0x56a4ec) {
      console.error("[security:upgradeToPassword] Failed:", _0x56a4ec.message);
      if (_0x21c745) {
        try {
          _0x21c745();
          console.warn(
            "[security:upgradeToPassword] Rolled back key_meta.json due to error",
          );
        } catch (_0x3ed44f) {
          console.error(
            "[security:upgradeToPassword] Rollback also failed:",
            _0x3ed44f.message,
          );
        }
      }
      const _0xf6ab88 = {
        ok: !1,
        error: _0x56a4ec.message,
      };
      return _0xf6ab88;
    }
  },
);
gs("security:setPin", async (_0x33eb78, { pin: _0x2f36f8 }) => {
  i.keyManager.setPin(_0x2f36f8);
  return !0;
});
gs("security:verifyPin", async (_0x1d18bd, { pin: _0xf4477e }) =>
  i.keyManager.verifyPin(_0xf4477e),
);
gs("security:hasPin", async () => i.keyManager.hasPin());
gs("security:clearPin", async () => {
  i.keyManager.clearPin();
  return !0;
});
gs(
  "search:test",
  async (_0x5157c0, { backendId: _0x12ff48, key: _0x482efb }) => {
    try {
      let _0xfc6f13 = !1;
      const _0x4daebe = {
        "Content-Type": "application/json",
        "x-api-key": _0x482efb,
      };
      const _0x4026cd = {
        query: "test",
        max_results: 1,
        include_answer: !1,
        include_raw_content: !1,
        include_images: !1,
      };
      if (_0x12ff48 === "exa_search") {
        _0xfc6f13 = (
          await fetch("https://api.exa.ai/search", {
            method: "POST",
            headers: _0x4daebe,
            body: JSON.stringify({
              query: "test",
              numResults: 1,
              contents: {
                text: {
                  maxCharacters: 100,
                },
              },
            }),
            signal: AbortSignal.timeout(10000),
          })
        ).ok;
      } else if (_0x12ff48 === "miyang_search") {
        const _0x2c71f5 = {
          Authorization: "Bearer " + _0x482efb,
        };
        const _0x4a0997 = await fetch(
          "https://vendor-disabled.invalid/api/v1/websearch/simple-search?q=test",
          {
            headers: _0x2c71f5,
            signal: AbortSignal.timeout(15000),
          },
        );
        if (!_0x4a0997.ok) {
          const _0x36de2b = await _0x4a0997.text().catch(() => "");
          console.error(
            "[search:test] miyang_search failed: " +
              _0x4a0997.status +
              " " +
              _0x36de2b,
          );
        }
        _0xfc6f13 = _0x4a0997.ok;
      } else if (_0x12ff48 === "pipellm_search") {
        _0xfc6f13 = (
          await fetch(
            "https://api.pipellm.ai/v1/websearch/simple-search?q=test",
            {
              headers: {
                Authorization: "Bearer " + _0x482efb,
              },
              signal: AbortSignal.timeout(10000),
            },
          )
        ).ok;
      } else if (_0x12ff48 === "zhipu_search") {
        const _0x2cd984 = {
          "Content-Type": "application/json",
          Authorization: "Bearer " + _0x482efb,
        };
        const _0x46e0ac = await fetch(
          "https://open.bigmodel.cn/api/paas/v4/web_search",
          {
            method: "POST",
            headers: _0x2cd984,
            body: JSON.stringify({
              search_query: "test",
              search_engine: "search_std",
              search_intent: !1,
              count: 1,
            }),
            signal: AbortSignal.timeout(15000),
          },
        );
        if (!_0x46e0ac.ok) {
          const _0x50cae5 = await _0x46e0ac.text().catch(() => "");
          console.error(
            "[search:test] zhipu_search failed: " +
              _0x46e0ac.status +
              " " +
              _0x50cae5,
          );
        }
        _0xfc6f13 = _0x46e0ac.ok;
      } else if (_0x12ff48 === "tavily_search") {
        _0xfc6f13 = (
          await fetch("https://api.tavily.com/search", {
            method: "POST",
            headers: {
              Authorization: "Bearer " + _0x482efb,
              "Content-Type": "application/json",
            },
            body: JSON.stringify(_0x4026cd),
            signal: AbortSignal.timeout(30000),
          })
        ).ok;
      } else if (_0x12ff48 === "brave_search") {
        const _0x7abde = await fetch(
          "https://api.search.brave.com/res/v1/web/search?q=test&count=1",
          {
            headers: {
              Accept: "application/json",
              "Accept-Encoding": "gzip",
              "X-Subscription-Token": _0x482efb,
            },
            signal: AbortSignal.timeout(15000),
          },
        );
        if (!_0x7abde.ok) {
          const _0x3dc016 = await _0x7abde.text().catch(() => "");
          console.error(
            "[search:test] Brave failed: " + _0x7abde.status + " " + _0x3dc016,
          );
        }
        _0xfc6f13 = _0x7abde.ok;
      } else if (_0x12ff48 === "bing_search") {
        const _0x402709 = await fetch(
          "https://www.bing.com/search?q=test&count=3",
          {
            headers: {
              "User-Agent":
                "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
              Accept: "text/html,application/xhtml+xml",
              "Accept-Language": "en-US,en;q=0.9,zh-CN;q=0.8,zh;q=0.7",
            },
            signal: AbortSignal.timeout(10000),
          },
        );
        if (_0x402709.ok) {
          const _0x37b1b7 = await _0x402709.text();
          const _0x3d3744 = _0x37b1b7.toLowerCase();
          if (
            [
              "unusual traffic",
              "verify you are human",
              "captcha",
              "blocked",
            ].some((_0x387a90) => _0x3d3744.includes(_0x387a90))
          ) {
            console.error("[search:test] Bing anti-bot triggered");
            _0xfc6f13 = false;
          } else {
            _0xfc6f13 =
              /<li[^>]*class="[^"]*b_algo[^"]*"/i.test(_0x37b1b7) ||
              /<li[^>]*class="[^"]*b_result[^"]*"/i.test(_0x37b1b7) ||
              (_0x3d3744.includes('<ol id="b_results"') &&
                _0x3d3744.includes("<li"));
            if (!_0xfc6f13) {
              console.warn(
                "[search:test] Bing HTML has no b_algo/b_result, htmlLen=" +
                  _0x37b1b7.length +
                  ", has_b_results=" +
                  _0x3d3744.includes("b_results") +
                  ", has_li=" +
                  _0x3d3744.includes("<li"),
              );
            }
          }
        } else {
          console.error("[search:test] Bing failed: " + _0x402709.status);
          _0xfc6f13 = !1;
        }
      }
      console.log("[search:test] backend=" + _0x12ff48 + " ok=" + _0xfc6f13);
      return {
        ok: _0xfc6f13,
      };
    } catch (_0x56f3b1) {
      console.error(
        "[search:test] backend=" + _0x12ff48 + " error:",
        _0x56f3b1.message,
      );
      return {
        ok: !1,
        error: _0x56f3b1.message,
      };
    }
  },
);
gs(
  "tts:speak",
  async (
    _0x5e7f95,
    { voiceId: _0x330a12, text: _0x21759a, apiKey: _0x2ee686 },
  ) => {
    console.log("[TTS:speak] voice:", _0x330a12, "textLen:", _0x21759a?.length);
    const _0x1df622 =
      _0x21759a?.length > 500 ? _0x21759a.slice(0, 500) + "…" : _0x21759a;
    try {
      const _0x2fba2e = {
        Authorization: "Bearer " + _0x2ee686,
        "Content-Type": "application/json",
      };
      const _0x695aba = {
        input: _0x1df622,
        voice: _0x330a12,
      };
      const _0x552a7 = await fetch("https://api.marswave.ai/openapi/v1/tts", {
        method: "POST",
        headers: _0x2fba2e,
        body: JSON.stringify(_0x695aba),
        signal: AbortSignal.timeout(30000),
      });
      console.log(
        "[TTS:speak] status:",
        _0x552a7.status,
        "content-type:",
        _0x552a7.headers.get("content-type"),
      );
      if (!_0x552a7.ok) {
        const _0x16cf1e = await _0x552a7.text().catch(() => "");
        const _0x4c73da = {
          ok: !1,
          error: "HTTP " + _0x552a7.status + ": " + _0x16cf1e,
        };
        return _0x4c73da;
      }
      return {
        ok: !0,
        audioBase64: Buffer.from(await _0x552a7.arrayBuffer()).toString(
          "base64",
        ),
        format: "mp3",
      };
    } catch (_0x1b6620) {
      const _0x3433d8 = {
        ok: !1,
        error: _0x1b6620.message,
      };
      return _0x3433d8;
    }
  },
);
gs(
  "tts:test",
  async (
    _0x536027,
    { provider: _0x122ec2, voiceId: _0x3ffab2, apiKey: _0xc6dfd8 },
  ) => {
    console.log(
      "[TTS:test] provider:",
      _0x122ec2,
      "voice:",
      _0x3ffab2,
      "keyLen:",
      _0xc6dfd8?.length,
    );
    try {
      if (_0x122ec2 === "listenhub") {
        const _0x557195 = {
          Authorization: "Bearer " + _0xc6dfd8,
          "Content-Type": "application/json",
        };
        const _0x1a5630 = await fetch(
          "https://api.marswave.ai/openapi/v1/tts",
          {
            method: "POST",
            headers: _0x557195,
            body: JSON.stringify({
              input: "你好，我是苏墨，很高兴为你配音。",
              voice: _0x3ffab2,
            }),
            signal: AbortSignal.timeout(30000),
          },
        );
        console.log(
          "[TTS:test] ListenHub status:",
          _0x1a5630.status,
          "content-type:",
          _0x1a5630.headers.get("content-type"),
        );
        if (!_0x1a5630.ok) {
          const _0x3835aa = await _0x1a5630.text().catch(() => "");
          console.error("[TTS:test] ListenHub error:", _0x3835aa);
          return {
            ok: !1,
            error: "HTTP " + _0x1a5630.status + ": " + _0x3835aa,
          };
        }
        const _0x22d340 = Buffer.from(await _0x1a5630.arrayBuffer());
        console.log(
          "[TTS:test] ListenHub audio size:",
          _0x22d340.length,
          "bytes",
        );
        return {
          ok: !0,
          audioBase64: _0x22d340.toString("base64"),
          format: "mp3",
        };
      }
      const _0x3c6bd7 = {
        ok: !1,
        error: "未知服务商",
      };
      return _0x3c6bd7;
    } catch (_0x206540) {
      const _0x1b744f = {
        ok: !1,
        error: _0x206540.message,
      };
      return _0x1b744f;
    }
  },
);
gs(
  "tts:synthesize",
  async (
    _0x3af518,
    { text: _0xf54049, provider: _0x5f4b2d, voiceId: _0x371bc1 },
  ) => {
    console.log(
      "[TTS:synthesize] provider=" +
        _0x5f4b2d +
        " voice=" +
        _0x371bc1 +
        " textLen=" +
        _0xf54049.length,
    );
    try {
      const _0x2df275 =
        _0x5f4b2d === "dashscope_tts"
          ? "dashscope"
          : _0x5f4b2d === "xiaomi_tts"
            ? "xiaomi"
            : _0x5f4b2d;
      const _0x1cecd3 = pr?.keystoreGetDecrypted(_0x2df275);
      const _0x246414 = {
        ok: !1,
        error: "未配置 API Key",
      };
      if (!_0x1cecd3) {
        return _0x246414;
      }
      if (_0x5f4b2d === "listenhub") {
        const _0x19bf19 = {
          Authorization: "Bearer " + _0x1cecd3,
          "Content-Type": "application/json",
        };
        const _0x54ced1 = {
          input: _0xf54049,
          voice: _0x371bc1,
        };
        const _0x4ac96d = await fetch(
          "https://api.marswave.ai/openapi/v1/tts",
          {
            method: "POST",
            headers: _0x19bf19,
            body: JSON.stringify(_0x54ced1),
            signal: AbortSignal.timeout(60000),
          },
        );
        if (!_0x4ac96d.ok) {
          return {
            ok: !1,
            error:
              "HTTP " +
              _0x4ac96d.status +
              ": " +
              (await _0x4ac96d.text().catch(() => "")),
          };
        }
        const _0x2f48ac = Buffer.from(await _0x4ac96d.arrayBuffer());
        console.log(
          "[TTS:synthesize] ListenHub done, " + _0x2f48ac.length + " bytes",
        );
        return {
          ok: !0,
          audioBase64: _0x2f48ac.toString("base64"),
          format: "mp3",
        };
      }
      const _0x5f07f4 = {
        ok: !1,
        error: "未知 TTS 服务商",
      };
      return _0x5f07f4;
    } catch (_0xbab6b9) {
      console.error("[TTS:synthesize] error:", _0xbab6b9.message);
      return {
        ok: !1,
        error: _0xbab6b9.message,
      };
    }
  },
);
gs("tts:save", (_0x5ab305, { audioBase64: _0xff2f92, format: _0x5aea93 }) => {
  try {
    const _0x3c6b57 = e.app.getPath("downloads");
    const _0x4817c6 = {
      recursive: !0,
    };
    r.mkdirSync(_0x3c6b57, _0x4817c6);
    const _0x4fc711 =
      "tts-" +
      new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19) +
      "." +
      (_0x5aea93 || "mp3");
    const _0x46f8c4 = t.join(_0x3c6b57, _0x4fc711);
    r.writeFileSync(_0x46f8c4, Buffer.from(_0xff2f92, "base64"));
    console.log("[TTS:save] saved to " + _0x46f8c4);
    return {
      ok: !0,
      filePath: _0x46f8c4,
      filename: _0x4fc711,
    };
  } catch (_0x27117d) {
    const _0x5d2d34 = {
      ok: !1,
      error: _0x27117d.message,
    };
    return _0x5d2d34;
  }
});
let Is = Promise.resolve();
function Cs(_0x3a71c4) {
  const _0x597f7c = Is.then(_0x3a71c4, _0x3a71c4);
  Is = _0x597f7c.then(
    () => {},
    () => {},
  );
  return _0x597f7c;
}
let xs = !1;
function qs() {
  xs = !0;
}
function Es() {
  xs = !1;
}
function Rs() {
  return xs;
}
function Fs() {
  const _0x2c429a = pr?.listAvailableModelFullIds?.() ?? [];
  const _0x483644 = (pr?.getSettings?.() ?? {}).providers;
  if (_0x483644) {
    return _0x2c429a.filter((_0x341bc6) => {
      const _0x2e05f0 = _0x341bc6.indexOf("/");
      const _0xc4e02d =
        _0x2e05f0 !== -1 ? _0x341bc6.slice(0, _0x2e05f0) : _0x341bc6;
      return _0x483644[_0xc4e02d]?.enabled !== false;
    });
  } else {
    return _0x2c429a;
  }
}
async function Ls(_0x56a81c, _0x556336) {
  const _0x386634 = {
    onSpeakStart: (_0x3ef862) => {
      const _0x2f66df = {
        kind: "speak_start",
        seat: _0x3ef862,
      };
      mr?.webContents.send("werewolf:stream", _0x2f66df);
    },
    onSpeakChunk: (_0x5dce93, _0x5232e6, _0x24481a) => {
      const _0x1b3a97 = {
        kind: "chunk",
        seat: _0x5dce93,
        delta: _0x5232e6,
        full: _0x24481a,
      };
      mr?.webContents.send("werewolf:stream", _0x1b3a97);
    },
    onSpeakReset: (_0x39ac72) => {
      const _0x22635a = {
        kind: "reset",
        seat: _0x39ac72,
        delta: "",
        full: "",
      };
      mr?.webContents.send("werewolf:stream", _0x22635a);
    },
    onNightHint: (_0x2413ad) => {
      const _0x12b863 = {
        kind: "night_hint",
        msg: _0x2413ad,
      };
      mr?.webContents.send("werewolf:stream", _0x12b863);
    },
    onVoteStart: (_0x227ddc) => {
      const _0x31e373 = {
        kind: "vote_start",
        seat: _0x227ddc,
        timeoutMs: 25000,
      };
      mr?.webContents.send("werewolf:stream", _0x31e373);
    },
    onVoteCast: (_0x481623, _0x251ebc) => {
      mr?.webContents.send("werewolf:stream", {
        kind: "vote_cast",
        voterSeat: _0x481623,
        targetSeat: _0x251ebc,
      });
    },
    onPlayerEliminated: async (_0x153cb6) => {
      const _0xca96a9 = {
        kind: "player_eliminated",
        seat: _0x153cb6,
      };
      mr?.webContents.send("werewolf:stream", _0xca96a9);
      await new Promise((_0x1ac230) => setTimeout(_0x1ac230, 1500));
    },
    shouldAbort: () => Rs(),
    onView: () => {
      try {
        const _0x436e6d = _0x56a81c.projectGameView(_0x556336, null);
        const _0x4e347a = {
          kind: "view",
          view: _0x436e6d,
        };
        mr?.webContents.send("werewolf:stream", _0x4e347a);
      } catch (_0x11755e) {
        console.error("[werewolf] onView 投影/推送失败:", _0x11755e);
      }
    },
  };
  const _0x4ba8fc = {
    status: "paused",
    reason: undefined,
  };
  if (Rs()) {
    return {
      result: _0x4ba8fc,
      view: _0x56a81c.projectGameView(_0x556336, null),
    };
  }
  const _0x30ea62 = Date.now();
  console.log(
    "🐺[ww/ipc] advanceGame 开始 round=" +
      _0x556336.round +
      " phase=" +
      _0x556336.phase,
  );
  const _0xbdcfcf = await _0x56a81c.advanceGame(_0x556336, _0x386634);
  console.log(
    "🐺[ww/ipc] advanceGame 返回 status=" +
      _0xbdcfcf.status +
      " round=" +
      _0x556336.round +
      " phase=" +
      _0x556336.phase +
      " 耗时=" +
      (Date.now() - _0x30ea62) +
      "ms",
  );
  if (_0xbdcfcf.status === "aborted") {
    return {
      result: _0xbdcfcf,
      view: _0x56a81c.projectGameView(_0x556336, null),
    };
  }
  if (_0xbdcfcf.status === "game_over") {
    try {
      await _0x56a81c.recordFinishedMatch(_0x556336);
      const _0x456c52 = _0x56a81c.assembleMatchReport(
        _0x556336,
        i.getDeviceId(),
        !!_0x556336.voiceMode,
      );
      await _0x56a81c.saveMatchReport(_0x456c52);
      _0x56a81c.reportMatchReport(_0x456c52);
      const _0x36fca0 = _0x56a81c.gameLLMModelOpts(_0x556336);
      _0x56a81c.analyzeAndUpdateProfile(_0x456c52, _0x36fca0);
      _0x56a81c.writeAliceWerewolfDiary(_0x456c52, _0x36fca0);
    } catch (_0x397c9a) {
      console.error(
        "[werewolf] 结束收尾（战绩/战报/画像/日记）失败:",
        _0x397c9a,
      );
    }
  }
  const _0x133786 = _0xbdcfcf.status === "need_user" ? _0xbdcfcf.action : null;
  return {
    result: _0xbdcfcf,
    view: _0x56a81c.projectGameView(_0x556336, _0x133786),
  };
}
gs("werewolf:getActive", async () => {
  const _0x38b341 = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x311b3f) => _0x311b3f.index$2);
  const _0x1d5ebd = await _0x38b341.loadGameState();
  const _0x2b8556 = {
    ok: !0,
    active: !1,
  };
  if (_0x1d5ebd) {
    if (_0x1d5ebd.phase === "game_over") {
      await Cs(async () => {
        try {
          await _0x38b341.clearGameState();
        } catch (_0x25e54e) {
          console.error("[werewolf] 清理已结束残留档失败:", _0x25e54e);
        }
      });
      return {
        ok: true,
        active: false,
      };
    } else {
      return {
        ok: true,
        active: true,
        view: _0x38b341.projectGameView(_0x1d5ebd, null),
        phase: _0x1d5ebd.phase,
        paused: _0x1d5ebd.phase === "paused",
      };
    }
  } else {
    return _0x2b8556;
  }
});
gs("werewolf:newGame", async (_0x47f087, _0xf4cc17) =>
  Cs(async () => {
    console.log(
      "🐺[ww/ipc] ← newGame 请求 npcs=" +
        _0xf4cc17.npcRoleIds?.length +
        " model=" +
        _0xf4cc17.modelFullId,
    );
    Es();
    const _0x2556e0 = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x17a29f) => _0x17a29f.index$2);
    const _0x284f25 = await _0x2556e0.loadGameState();
    if (_0x284f25) {
      if (_0x284f25.winner) {
        try {
          await _0x2556e0.recordFinishedMatch(_0x284f25);
          const _0xab1f38 = _0x2556e0.assembleMatchReport(
            _0x284f25,
            i.getDeviceId(),
            !!_0x284f25.voiceMode,
          );
          await _0x2556e0.saveMatchReport(_0xab1f38);
          _0x2556e0.reportMatchReport(_0xab1f38);
          _0x2556e0.analyzeAndUpdateProfile(
            _0xab1f38,
            _0x2556e0.gameLLMModelOpts(_0x284f25),
          );
        } catch (_0x40abe4) {
          console.error("[werewolf] newGame 前收尾旧局失败:", _0x40abe4);
        }
      }
      try {
        await _0x2556e0.clearGameState();
      } catch (_0xeb4d89) {
        console.error("[werewolf] newGame 前清旧档失败:", _0xeb4d89);
      }
    }
    const _0x4fecb0 = await _0x2556e0.newGame(_0xf4cc17);
    console.log(
      "🐺[ww/ipc] newGame 发牌完成 gameId=" +
        _0x4fecb0.gameId +
        " phase=" +
        _0x4fecb0.phase +
        "，等待前端翻牌后推进首夜",
    );
    return {
      ok: !0,
      result: {
        status: "dealt",
      },
      view: _0x2556e0.projectGameView(_0x4fecb0, null),
    };
  }),
);
gs("werewolf:advance", async () =>
  Cs(async () => {
    console.log("🐺[ww/ipc] ← advance 请求");
    if (Rs()) {
      console.log("🐺[ww/ipc] advance 被 abort 旗拦截");
      return {
        ok: !1,
        error: "aborted",
      };
    }
    const _0x165526 = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x21b076) => _0x21b076.index$2);
    const _0x84d8f6 = await _0x165526.loadGameState();
    const _0x1fb5e0 = {
      ok: !1,
      error: "no_active_game",
    };
    if (_0x84d8f6) {
      return {
        ok: true,
        ...(await Ls(_0x165526, _0x84d8f6)),
      };
    } else {
      return _0x1fb5e0;
    }
  }),
);
gs("werewolf:submitAction", async (_0x4f4ab8, _0x56ce13) =>
  Cs(async () => {
    console.log("🐺[ww/ipc] ← submitAction 请求 kind=" + _0x56ce13?.kind);
    const _0x14f623 = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x50be1f) => _0x50be1f.index$2);
    const _0x4eadfa = await _0x14f623.loadGameState();
    if (_0x4eadfa) {
      await _0x14f623.submitUserAction(_0x4eadfa, _0x56ce13);
      return {
        ok: true,
        ...(await Ls(_0x14f623, _0x4eadfa)),
      };
    } else {
      return {
        ok: false,
        error: "no_active_game",
      };
    }
  }),
);
gs("werewolf:resume", async (_0x48fb94, { newModelFullId: _0x37c0ac }) =>
  Cs(async () => {
    const _0x2f0216 = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x26b0b6) => _0x26b0b6.index$2);
    const _0x3086d9 = await _0x2f0216.loadGameState();
    const _0x47bdb5 = {
      ok: !1,
      error: "no_active_game",
    };
    if (_0x3086d9) {
      _0x2f0216.resumeGame(_0x3086d9, _0x37c0ac);
      return {
        ok: true,
        ...(await Ls(_0x2f0216, _0x3086d9)),
      };
    } else {
      return _0x47bdb5;
    }
  }),
);
gs("werewolf:pauseExit", async () => {
  qs();
  return Cs(async () => {
    Es();
    const _0x48f5ed = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x25a520) => _0x25a520.index$2);
    const _0x14d42f = await _0x48f5ed.loadGameState();
    const _0x2f7bd8 = {
      ok: !0,
    };
    if (_0x14d42f) {
      await _0x48f5ed.pauseGameByUser(_0x14d42f);
      return {
        ok: true,
      };
    } else {
      return _0x2f7bd8;
    }
  });
});
gs("werewolf:exit", async () => {
  qs();
  console.log("🐺[werewolf:exit] abort 旗已置，跳过锁直接清档");
  try {
    const _0x1eed34 = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x30c2dd) => _0x30c2dd.index$2);
    const _0x3e294f = await _0x1eed34.loadGameState();
    if (_0x3e294f?.winner) {
      try {
        await _0x1eed34.recordFinishedMatch(_0x3e294f);
        const _0x16f9be = _0x1eed34.assembleMatchReport(
          _0x3e294f,
          i.getDeviceId(),
          !!_0x3e294f.voiceMode,
        );
        await _0x1eed34.saveMatchReport(_0x16f9be);
        _0x1eed34.reportMatchReport(_0x16f9be);
        const _0x27092a = _0x1eed34.gameLLMModelOpts(_0x3e294f);
        _0x1eed34.analyzeAndUpdateProfile(_0x16f9be, _0x27092a);
        _0x1eed34.writeAliceWerewolfDiary(_0x16f9be, _0x27092a);
      } catch (_0x12e8d2) {
        console.error("[werewolf] exit 收尾失败:", _0x12e8d2);
      }
    }
    await _0x1eed34.clearGameState();
    console.log("🐺[werewolf:exit] 清档完成");
  } finally {
    Es();
  }
  const _0x2c5a2a = {
    ok: !0,
  };
  return _0x2c5a2a;
});
gs("werewolf:spectate", async (_0x7ac97a, { fastForward: _0xe5f1ac }) =>
  Cs(async () => {
    const _0x24693c = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x1bb9c9) => _0x1bb9c9.index$2);
    const _0x3c657b = await _0x24693c.loadGameState();
    const _0x25557e = {
      ok: !1,
      error: "no_active_game",
    };
    if (_0x3c657b) {
      _0x3c657b.spectating = true;
      if (_0xe5f1ac) {
        _0x3c657b.fastForward = true;
      }
      await _0x24693c.saveGameState(_0x3c657b);
      return {
        ok: true,
        ...(await Ls(_0x24693c, _0x3c657b)),
      };
    } else {
      return _0x25557e;
    }
  }),
);
gs("werewolf:debugSnapshot", async () => {
  const _0x182a82 = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x56db81) => _0x56db81.index$2);
  const _0x4b4e9b = await _0x182a82.loadGameState();
  const _0x1ab22e = {
    ok: !1,
    error: "no_active_game",
  };
  if (_0x4b4e9b) {
    return {
      ok: true,
      gameId: _0x4b4e9b.gameId,
      sessionId: "werewolf:" + _0x4b4e9b.gameId,
      phase: _0x4b4e9b.phase,
      round: _0x4b4e9b.round,
      wolfStrategy: _0x4b4e9b.wolfStrategy ?? null,
      players: _0x4b4e9b.players.map((_0x22be7d) => ({
        seat: _0x22be7d.seat,
        name: _0x22be7d.name,
        roleId: _0x22be7d.roleId,
        identity: _0x22be7d.identity,
        alive: _0x22be7d.alive,
        isUser: _0x22be7d.isUser,
        isAlice: _0x22be7d.isAlice,
        context: _0x22be7d.context ?? [],
        seerState: _0x22be7d.seerState ?? null,
        witchState: _0x22be7d.witchState ?? null,
        guardState: _0x22be7d.guardState ?? null,
      })),
    };
  } else {
    return _0x1ab22e;
  }
});
gs("werewolf:getRoles", async () => {
  try {
    const { getAllRolesForUI: _0x2445ff } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x533d75) => _0x533d75.roles);
    return _0x2445ff();
  } catch (_0x1d54e8) {
    console.error("[werewolf:getRoles] 失败:", _0x1d54e8?.message ?? _0x1d54e8);
    return [];
  }
});
gs("werewolf:availableModels", async () => {
  try {
    const _0x487ece = Fs();
    const { resolveWerewolfModels: _0x2cb77b } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x3ae52c) => _0x3ae52c.WerewolfModelPreferences);
    return _0x2cb77b(_0x487ece);
  } catch (_0x4edd90) {
    console.error(
      "[werewolf:availableModels] 失败:",
      _0x4edd90?.message ?? _0x4edd90,
    );
    return [];
  }
});
gs("werewolf:getModelPrefs", async () => {
  try {
    const { getWerewolfModelPrefs: _0x5031c0 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0xa14eb9) => _0xa14eb9.WerewolfModelPreferences);
    return _0x5031c0();
  } catch (_0x5089ac) {
    console.error(
      "[werewolf:getModelPrefs] 失败:",
      _0x5089ac?.message ?? _0x5089ac,
    );
    return {
      priorities: [],
      updatedAt: 0,
    };
  }
});
gs("werewolf:setModelPrefs", async (_0x498993, { priorities: _0x327e10 }) => {
  try {
    const _0x892160 = Fs();
    const { setWerewolfModelPriorities: _0x5de984 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2b574c) => _0x2b574c.WerewolfModelPreferences);
    return _0x5de984(Array.isArray(_0x327e10) ? _0x327e10 : [], _0x892160);
  } catch (_0x5b0849) {
    console.error(
      "[werewolf:setModelPrefs] 失败:",
      _0x5b0849?.message ?? _0x5b0849,
    );
    return {
      priorities: [],
      updatedAt: 0,
    };
  }
});
gs("werewolf:getProfileMeta", async () => {
  try {
    const _0xfa602e = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x556fdf) => _0x556fdf.index$2);
    return await _0xfa602e.getProfileMeta();
  } catch (_0x31ec0f) {
    console.error(
      "[werewolf:getProfileMeta] 失败:",
      _0x31ec0f?.message ?? _0x31ec0f,
    );
    return {
      matchesAnalyzed: 0,
      skillLevel: "intermediate",
      updatedAt: null,
      hasProfile: !1,
    };
  }
});
gs("werewolf:clearProfile", async () => {
  try {
    const _0x4c10a0 = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0xb8afd2) => _0xb8afd2.index$2);
    await _0x4c10a0.clearUserProfile();
    return {
      ok: !0,
    };
  } catch (_0x59658a) {
    console.error(
      "[werewolf:clearProfile] 失败:",
      _0x59658a?.message ?? _0x59658a,
    );
    return {
      ok: !1,
      error: _0x59658a?.message ?? String(_0x59658a),
    };
  }
});
gs("werewolf:listMatches", async () => {
  try {
    const _0x557cf2 = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x34880a) => _0x34880a.index$2);
    return await _0x557cf2.listMatchReports();
  } catch (_0xdcbcf2) {
    console.error(
      "[werewolf:listMatches] 失败:",
      _0xdcbcf2?.message ?? _0xdcbcf2,
    );
    return [];
  }
});
gs("werewolf:getMatch", async (_0x5335ac, { gameId: _0x3c6b64 }) => {
  try {
    const _0x298d70 = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2f600f) => _0x2f600f.index$2);
    return await _0x298d70.loadMatchReport(_0x3c6b64);
  } catch (_0x8705d1) {
    console.error("[werewolf:getMatch] 失败:", _0x8705d1?.message ?? _0x8705d1);
    return null;
  }
});
let Bs = Promise.resolve();
let Ws = !1;
function Ns(_0x37b8bd) {
  if (Ws) {
    console.log("🎴[gd/lock] 排队等锁（上一个操作尚未完成）");
  }
  const _0x3de40c = Bs.then(
    async () => {
      Ws = !0;
      console.log("🎴[gd/lock] 获得锁，开始执行");
      try {
        return await _0x37b8bd();
      } finally {
        Ws = false;
        console.log("🎴[gd/lock] 释放锁");
      }
    },
    async () => {
      Ws = !0;
      console.log("🎴[gd/lock] 获得锁（上一个出错后），开始执行");
      try {
        return await _0x37b8bd();
      } finally {
        Ws = false;
        console.log("🎴[gd/lock] 释放锁");
      }
    },
  );
  Bs = _0x3de40c.then(
    () => {},
    () => {},
  );
  return _0x3de40c;
}
let Us = !1;
function Os() {
  return Us;
}
function zs() {
  Us = !0;
}
function Hs() {
  Us = !1;
}
let Gs = new AbortController();
function Vs() {
  return Fs();
}
async function Ks(_0x44cee2, _0x59c7cf) {
  const _0x323ccf = {
    emit: (_0x102ded, _0x2d16c2) => {
      const _0x40739f = {
        kind: _0x102ded,
        ..._0x2d16c2,
      };
      mr?.webContents.send("guandan:stream", _0x40739f);
    },
    shouldAbort: () => Os(),
    getForceSkipAc: () => Gs,
  };
  if (Os()) {
    return {
      result: {
        status: "aborted",
      },
      view: _0x44cee2.projectGameView(_0x59c7cf),
    };
  }
  const _0x2a943e = Date.now();
  console.log(
    "🎴[gd/ipc] advanceGame 开始 round=" +
      _0x59c7cf.round +
      " phase=" +
      _0x59c7cf.phase,
  );
  const _0x2a89c7 = await _0x44cee2.advanceGame(_0x59c7cf, _0x323ccf);
  console.log(
    "🎴[gd/ipc] advanceGame 返回 status=" +
      _0x2a89c7.status +
      " round=" +
      _0x59c7cf.round +
      " phase=" +
      _0x59c7cf.phase +
      " 耗时=" +
      (Date.now() - _0x2a943e) +
      "ms",
  );
  if (_0x2a89c7.status === "aborted") {
    return {
      result: _0x2a89c7,
      view: _0x44cee2.projectGameView(_0x59c7cf),
    };
  }
  if (_0x2a89c7.status === "game_over") {
    try {
      console.log("🎴[gd/ipc] game_over 触发收尾流程：战报 + 日记 + 复盘解说");
      const _0x31350c = _0x44cee2.assembleMatchReport(_0x59c7cf);
      console.log(
        "🎴[gd/ipc] 战报组装完成 rounds=" +
          _0x31350c.rounds.length +
          " players=" +
          _0x31350c.players.length,
      );
      await _0x44cee2.saveMatchReport(_0x31350c);
      const _0x15d316 = (
        await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x552c0b) => _0x552c0b.llmUtil)
      ).gameLLMModelOpts(_0x59c7cf);
      console.log("🎴[gd/ipc] 触发 Alice 日记写入 gameId=" + _0x59c7cf.gameId);
      _0x44cee2.writeAliceGuandanDiary(_0x31350c, _0x15d316);
      (async () => {
        try {
          const _0x2a2eb3 = {
            ..._0x15d316,
          };
          _0x2a2eb3.preferNoReasoning = !0;
          _0x2a2eb3.caller = "guandan-review-commentary";
          _0x2a2eb3.maxRetries = 1;
          const { pt: _0x3c675b } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0xd43eb9) => _0xd43eb9.promptLang);
          const { getReviewCommentaryPromptI18n: _0xe055fa } =
            await Promise.resolve()
              .then(() => require("./chunks/taH-CJ6-.js"))
              .then((_0x31014a) => _0x31014a.promptsGuandan);
          const { callGameLLM: _0x1e19c6 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0xdbee0e) => _0xdbee0e.llmUtil);
          const _0x4784cb = _0x3c675b(
            _0xe055fa(_0x44cee2.buildNarrativeForReview(_0x31350c)),
          );
          const _0x347421 = await _0x1e19c6(
            [
              {
                role: "user",
                content: _0x4784cb,
              },
            ],
            _0x2a2eb3,
          );
          if (_0x347421 && _0x347421.trim()) {
            const { writeFile: _0x2d2ec1 } = await Promise.resolve().then(() =>
              u(require("fs/promises")),
            );
            const { getGuandanReportFile: _0x1d0e2b } = await Promise.resolve()
              .then(() => require("./chunks/taH-CJ6-.js"))
              .then((_0x20897e) => _0x20897e.paths);
            const _0x5b7bd7 = _0x1d0e2b(_0x31350c.gameId);
            const _0x20c6cc = {
              ..._0x31350c,
              commentary: _0x347421.trim(),
            };
            await _0x2d2ec1(
              _0x5b7bd7,
              JSON.stringify(_0x20c6cc, null, 2),
              "utf-8",
            );
          }
        } catch (_0x118dc0) {
          console.warn(
            "🎴[guandan] 复盘解说 LLM 失败（不影响正常使用）:",
            _0x118dc0,
          );
        }
      })();
    } catch (_0x5e643a) {
      console.error("[guandan] 结束收尾（战报/日记）失败:", _0x5e643a);
    }
  }
  return {
    result: _0x2a89c7,
    view: _0x44cee2.projectGameView(_0x59c7cf),
  };
}
gs("guandan:getActive", async () => {
  const _0x45dbad = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x3e87f0) => _0x3e87f0.index$3);
  const _0x5a945f = await _0x45dbad.loadGameState();
  const _0x4d3657 = {
    ok: !0,
    active: !1,
  };
  if (_0x5a945f) {
    if (_0x5a945f.phase === "game_over") {
      await Ns(async () => {
        try {
          await _0x45dbad.clearGameState();
        } catch (_0x5b8611) {
          console.error("[guandan] 清理已结束残留档失败:", _0x5b8611);
        }
      });
      return {
        ok: true,
        active: false,
      };
    } else {
      return {
        ok: true,
        active: true,
        view: _0x45dbad.projectGameView(_0x5a945f),
        phase: _0x5a945f.phase,
        paused: _0x5a945f.phase === "paused",
      };
    }
  } else {
    return _0x4d3657;
  }
});
gs("guandan:newGame", async (_0x2e469c, _0x276187) =>
  Ns(async () => {
    console.log("🎴[gd/ipc] ← newGame 请求 model=" + _0x276187.modelFullId);
    Hs();
    const _0x519181 = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x77dd85) => _0x77dd85.index$3);
    if (await _0x519181.loadGameState()) {
      try {
        await _0x519181.clearGameState();
      } catch (_0x212067) {
        console.error("[guandan] newGame 前清旧档失败:", _0x212067);
      }
    }
    const _0x2e514b = _0x519181.newGame(_0x276187);
    await _0x519181.saveGameState(_0x2e514b);
    console.log("🎴[gd/ipc] newGame 发牌完成 gameId=" + _0x2e514b.gameId);
    return {
      ok: !0,
      result: {
        status: "dealt",
      },
      view: _0x519181.projectGameView(_0x2e514b),
    };
  }),
);
gs("guandan:advance", async () => {
  console.log("🎴[gd/ipc] ← advance 入队");
  return Ns(async () => {
    console.log("🎴[gd/ipc] advance 开始执行");
    if (Os()) {
      console.log("🎴[gd/ipc] advance 被 abort 旗拦截");
      return {
        ok: !1,
        error: "aborted",
      };
    }
    const _0x47dddb = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x3cbc39) => _0x3cbc39.index$3);
    const _0x31b1fb = await _0x47dddb.loadGameState();
    const _0x379370 = {
      ok: !1,
      error: "no_active_game",
    };
    if (_0x31b1fb) {
      return {
        ok: true,
        ...(await Ks(_0x47dddb, _0x31b1fb)),
      };
    } else {
      return _0x379370;
    }
  });
});
gs("guandan:submitAction", async (_0x62598a, _0x288784) => {
  console.log("🎴[gd/ipc] ← submitAction 入队 kind=" + _0x288784?.kind);
  return Ns(async () => {
    console.log("🎴[gd/ipc] submitAction 开始执行 kind=" + _0x288784?.kind);
    const _0x2f8d43 = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x10a4eb) => _0x10a4eb.index$3);
    const _0x196bdf = await _0x2f8d43.loadGameState();
    if (_0x196bdf) {
      if (await _0x2f8d43.submitUserAction(_0x196bdf, _0x288784)) {
        return {
          ok: true,
          ...(await Ks(_0x2f8d43, _0x196bdf)),
        };
      } else {
        return {
          ok: false,
          error: "illegal_action",
          view: _0x2f8d43.projectGameView(_0x196bdf),
        };
      }
    } else {
      return {
        ok: false,
        error: "no_active_game",
      };
    }
  });
});
gs("guandan:exit", async () => {
  zs();
  console.log("🎴[guandan:exit] abort 旗已置，跳过锁直接清档");
  try {
    const _0x113ed1 = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x27846e) => _0x27846e.index$3);
    try {
      const _0x513b02 = await _0x113ed1.loadGameState();
      if (_0x513b02 && _0x513b02.finishOrder.length > 0) {
        const _0x4563c3 = _0x113ed1.assembleMatchReport(_0x513b02);
        await _0x113ed1.saveMatchReport(_0x4563c3);
        const { gameLLMModelOpts: _0x448cbb } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x4159c4) => _0x4159c4.llmUtil);
        _0x113ed1.writeAliceGuandanDiary(_0x4563c3, _0x448cbb(_0x513b02));
        console.log("🎴[guandan:exit] 已触发 Alice 日记写入");
      }
    } catch (_0x35ca1f) {
      console.warn(
        "🎴[guandan:exit] 日记写入前置失败（不阻塞退出）:",
        _0x35ca1f,
      );
    }
    await _0x113ed1.clearGameState();
    console.log("🎴[guandan:exit] 清档完成");
  } catch (_0x1eda8f) {
    console.error("[guandan:exit] 清档失败:", _0x1eda8f);
  } finally {
    Hs();
  }
  const _0x130fdd = {
    ok: !0,
  };
  return _0x130fdd;
});
gs("guandan:availableModels", async () => {
  try {
    const _0x55443b = Vs();
    const { resolveGuandanModels: _0x2a9461 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x1ed06e) => _0x1ed06e.GuandanModelPreferences);
    return _0x2a9461(_0x55443b);
  } catch (_0x5ba95c) {
    console.error(
      "[guandan:availableModels] 失败:",
      _0x5ba95c?.message ?? _0x5ba95c,
    );
    return [];
  }
});
gs("guandan:getModelPrefs", async () => {
  try {
    const { getGuandanModelPrefs: _0xb928dc } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x4384c0) => _0x4384c0.GuandanModelPreferences);
    return _0xb928dc();
  } catch (_0x2a11e8) {
    console.error(
      "[guandan:getModelPrefs] 失败:",
      _0x2a11e8?.message ?? _0x2a11e8,
    );
    return {
      priorities: [],
      updatedAt: 0,
    };
  }
});
gs("guandan:setModelPrefs", async (_0x31cafd, { priorities: _0x3a572f }) => {
  try {
    const _0x50d59b = Vs();
    const { setGuandanModelPriorities: _0x1e67b2 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x560f61) => _0x560f61.GuandanModelPreferences);
    return _0x1e67b2(Array.isArray(_0x3a572f) ? _0x3a572f : [], _0x50d59b);
  } catch (_0x3f6850) {
    console.error(
      "[guandan:setModelPrefs] 失败:",
      _0x3f6850?.message ?? _0x3f6850,
    );
    return {
      priorities: [],
      updatedAt: 0,
    };
  }
});
gs("guandan:getRoles", async () => {
  try {
    const { getAllRolesForUI: _0x2d9683 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x21a7be) => _0x21a7be.roles);
    return _0x2d9683();
  } catch (_0xf4754) {
    console.error("[guandan:getRoles] 失败:", _0xf4754?.message ?? _0xf4754);
    return [];
  }
});
gs("guandan:pauseExit", async () => {
  zs();
  try {
    const _0x333d91 = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x95aca2) => _0x95aca2.index$3);
    const _0x5b2e41 = await _0x333d91.loadGameState();
    if (_0x5b2e41 && _0x5b2e41.finishOrder.length > 0) {
      const _0xe6cf94 = _0x333d91.assembleMatchReport(_0x5b2e41);
      await _0x333d91.saveMatchReport(_0xe6cf94);
      const { gameLLMModelOpts: _0x10f35f } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x3f4afc) => _0x3f4afc.llmUtil);
      _0x333d91.writeAliceGuandanDiary(_0xe6cf94, _0x10f35f(_0x5b2e41));
      console.log("🎴[guandan:pauseExit] 已触发 Alice 日记写入");
    }
  } catch (_0x2987ab) {
    console.warn(
      "🎴[guandan:pauseExit] 日记写入失败（不阻塞退出）:",
      _0x2987ab,
    );
  }
  const _0x72b178 = {
    ok: !0,
  };
  return _0x72b178;
});
gs("guandan:resume", async () =>
  Ns(async () => {
    const _0x9bc093 = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x3ddf4f) => _0x3ddf4f.index$3);
    const _0x440248 = await _0x9bc093.loadGameState();
    if (_0x440248) {
      return {
        ok: true,
        ...(await Ks(_0x9bc093, _0x440248)),
      };
    } else {
      return null;
    }
  }),
);
gs("guandan:getLegalMoves", async () =>
  Ns(async () => {
    const { loadGameState: _0x15ed3d } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x5b3598) => _0x5b3598.index$3);
    const {
      enumerateLegalMoves: _0x41d4a7,
      isBombLike: _0xab2a0a,
      bombRank: _0x4428d7,
    } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x274396) => _0x274396.rules$1);
    const { getCardOrder: _0x11fea4 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x435b0e) => _0x435b0e.cards);
    const _0x3ab5a5 = await _0x15ed3d();
    if (!_0x3ab5a5) {
      return null;
    }
    const _0x42a5db = _0x3ab5a5.players.find((_0x1fbd80) => _0x1fbd80.isUser);
    if (!_0x42a5db) {
      return null;
    }
    const _0x2fafa5 = _0x3ab5a5.table?.combo ?? null;
    const _0x26ba28 = _0x41d4a7(
      _0x42a5db.hand,
      _0x2fafa5,
      _0x3ab5a5.currentLevel,
    );
    if (_0x26ba28.length === 0) {
      return null;
    }
    const _0x237217 = _0x26ba28.filter(
      (_0x43ef1b) => !_0xab2a0a(_0x43ef1b.combo.type),
    );
    const _0x1d08fc = _0x26ba28.filter((_0x4d1914) =>
      _0xab2a0a(_0x4d1914.combo.type),
    );
    let _0x1c0fa9 = _0x26ba28[0];
    const _0xf4d322 = {
      single: 0,
      pair: 1,
      triple_pair: 2,
      straight: 3,
      plate: 4,
      tube: 5,
    };
    const _0x5f166d = _0x42a5db.hand.length;
    const _0x52700d = (_0x591811) =>
      (_0xf4d322[_0x591811.combo.type] ?? 3) * 1000 +
      (_0x591811.combo.keyOrder >= 14 && _0x5f166d > 5 ? 5000 : 0) +
      _0x591811.combo.keyOrder;
    const { isWildcard: _0x5da6e9 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x45858c) => _0x45858c.cards);
    const _0x3074e7 = (_0x3fc375) =>
      _0x3fc375.cards.filter((_0x463392) =>
        _0x5da6e9(_0x463392, _0x3ab5a5.currentLevel),
      ).length;
    const { teamOfSeat: _0x2735e9 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x28cd04) => _0x28cd04.state$2);
    const _0x2ac65f = _0x2735e9(_0x42a5db.seat);
    const _0x85ec0d = Math.min(
      ..._0x3ab5a5.players
        .filter(
          (_0x14d9f8) =>
            _0x2735e9(_0x14d9f8.seat) !== _0x2ac65f &&
            _0x14d9f8.hand.length > 0,
        )
        .map((_0x3ef7d1) => _0x3ef7d1.hand.length),
      99,
    );
    if (_0x2fafa5 === null) {
      if (_0x85ec0d <= 2) {
        const _0x471807 = _0x237217.filter(
          (_0x19f708) => _0x19f708.combo.type === "single",
        );
        _0x1c0fa9 =
          _0x471807.length > 0
            ? _0x471807
                .slice()
                .sort(
                  (_0xcddea4, _0x9c1ebd) =>
                    _0x9c1ebd.combo.keyOrder - _0xcddea4.combo.keyOrder,
                )[0]
            : (_0x237217.length > 0 ? _0x237217 : _0x26ba28)
                .slice()
                .sort(
                  (_0x2849c0, _0x14fd2b) =>
                    _0x14fd2b.combo.keyOrder - _0x2849c0.combo.keyOrder,
                )[0];
      } else {
        _0x1c0fa9 = (_0x237217.length > 0 ? _0x237217 : _0x26ba28)
          .slice()
          .sort(
            (_0x101721, _0x397f19) =>
              _0x52700d(_0x101721) - _0x52700d(_0x397f19) ||
              _0x3074e7(_0x101721) - _0x3074e7(_0x397f19),
          )[0];
      }
    } else if (_0x237217.length > 0) {
      _0x1c0fa9 = _0x237217
        .slice()
        .sort(
          (_0x20f272, _0x23da96) =>
            _0x20f272.combo.keyOrder - _0x23da96.combo.keyOrder ||
            _0x3074e7(_0x20f272) - _0x3074e7(_0x23da96),
        )[0];
    } else if (_0x1d08fc.length > 0) {
      _0x1c0fa9 = _0x1d08fc
        .slice()
        .sort(
          (_0xe280af, _0x4ea92c) =>
            _0x4428d7(_0xe280af.combo) - _0x4428d7(_0x4ea92c.combo) ||
            _0xe280af.combo.keyOrder - _0x4ea92c.combo.keyOrder ||
            _0x3074e7(_0xe280af) - _0x3074e7(_0x4ea92c),
        )[0];
    }
    return _0x1c0fa9.cards.map((_0x534b66) => _0x534b66.id);
  }),
);
gs("guandan:getMatch", async (_0x23398e, _0x3d5bf5) => {
  try {
    const { readFile: _0x4f94e1 } = await Promise.resolve().then(() =>
      u(require("fs/promises")),
    );
    const { getGuandanReportFile: _0x1a3cd2 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x4f8176) => _0x4f8176.paths);
    const _0x134cfb = await _0x4f94e1(_0x1a3cd2(_0x3d5bf5), "utf-8");
    return JSON.parse(_0x134cfb);
  } catch {
    return null;
  }
});
gs("guandan:listMatches", async () => {
  try {
    const { readdir: _0x500e29 } = await Promise.resolve().then(() =>
      u(require("fs/promises")),
    );
    const { getGuandanReportsDir: _0x36b0be } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x3353d0) => _0x3353d0.paths);
    const _0x1a8c61 = _0x36b0be();
    return (await _0x500e29(_0x1a8c61).catch(() => []))
      .filter((_0x20a9ce) => _0x20a9ce.endsWith(".json"))
      .map((_0x10229e) => _0x10229e.replace(".json", ""));
  } catch {
    return [];
  }
});
gs("guandan:debugSnapshot", async () => {
  const _0x382cd7 = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x523dc8) => _0x523dc8.index$3);
  const _0x22818d = await _0x382cd7.loadGameState();
  const _0x3cc16a = {
    ok: !1,
    error: "no_active_game",
  };
  if (_0x22818d) {
    return {
      ok: true,
      gameId: _0x22818d.gameId,
      sessionId: "guandan:" + _0x22818d.gameId,
      phase: _0x22818d.phase,
      round: _0x22818d.round,
      currentLevel: _0x22818d.currentLevel,
      players: await Promise.all(
        _0x22818d.players.map(async (_0x2019ae) => {
          const { sortCards: _0x56c537, describeCard: _0x2a1c51 } =
            await Promise.resolve()
              .then(() => require("./chunks/taH-CJ6-.js"))
              .then((_0x146d8a) => _0x146d8a.cards);
          const _0x36b9e3 = _0x2019ae.hand ?? [];
          const _0x522131 = _0x56c537(_0x36b9e3, _0x22818d.currentLevel);
          return {
            seat: _0x2019ae.seat,
            name: _0x2019ae.name,
            roleId: _0x2019ae.roleId ?? "",
            isUser: _0x2019ae.isUser,
            isAlice: _0x2019ae.isAlice,
            handCount: _0x36b9e3.length,
            handCards: _0x522131.map((_0x4495b3) => _0x2a1c51(_0x4495b3)),
            finishRank: _0x2019ae.finishRank ?? null,
            context: _0x2019ae.context ?? [],
          };
        }),
      ),
    };
  } else {
    return _0x3cc16a;
  }
});
gs("guandan:forceSkip", async () => {
  console.log("🎴[gd/ipc] forceSkip: abort 并重建 controller");
  Gs.abort();
  Gs = new AbortController();
  return {
    ok: !0,
  };
});
let Js = null;
const _0xa474f5 = {
  ok: !1,
  error: "没有正在运行的录音",
};
gs("voice:start", async (_0x2d856e, { language: _0x48c995 }) => {
  if (Js) {
    console.log("[Voice] 已有录音进程在运行，先停止");
    Js.stdin?.write("stop\n");
    Js.kill();
    Js = null;
  }
  const _0x4ff022 = _0x48c995 || "zh-CN";
  const _0x496475 = process.env.ELECTRON_RENDERER_URL
    ? t.join(
        __dirname,
        "../../resources/voice/AliceVoice.app/Contents/MacOS/alice-voice",
      )
    : t.join(
        process.resourcesPath,
        "voice/AliceVoice.app/Contents/MacOS/alice-voice",
      );
  if (!r.existsSync(_0x496475)) {
    console.error("[Voice] 找不到 alice-voice 二进制:", _0x496475);
    return {
      ok: !1,
      error: "alice-voice binary not found",
    };
  }
  console.log("[Voice] 启动录音进程: " + _0x496475 + " " + _0x4ff022);
  const _0x3443e4 = n.spawn(_0x496475, [_0x4ff022], {
    stdio: ["pipe", "pipe", "pipe"],
  });
  Js = _0x3443e4;
  let _0x310b6d = "";
  _0x3443e4.stdout?.on("data", (_0x3b7932) => {
    _0x310b6d += _0x3b7932.toString();
    const _0x14ff41 = _0x310b6d.split("\n");
    _0x310b6d = _0x14ff41.pop() || "";
    for (const _0x3897f0 of _0x14ff41) {
      if (_0x3897f0.trim()) {
        try {
          const _0x1e2ad1 = JSON.parse(_0x3897f0);
          console.log(
            "[Voice] " + _0x1e2ad1.type + ": " + _0x1e2ad1.text?.slice(0, 60),
          );
          mr?.webContents.send("voice:result", _0x1e2ad1);
        } catch {
          console.warn("[Voice] 无法解析输出:", _0x3897f0);
        }
      }
    }
  });
  _0x3443e4.stderr?.on("data", (_0x471537) => {
    console.warn("[Voice] stderr:", _0x471537.toString());
  });
  _0x3443e4.on("close", (_0x25ad43) => {
    console.log("[Voice] 进程退出 code=" + _0x25ad43);
    if (Js === _0x3443e4) {
      Js = null;
    }
    mr?.webContents.send("voice:result", {
      type: "ended",
      text: "",
    });
  });
  return {
    ok: !0,
  };
});
gs("voice:stop", async () =>
  Js
    ? (console.log("[Voice] 发送停止指令"),
      Js.stdin?.write("stop\n"),
      {
        ok: !0,
      })
    : _0xa474f5,
);
gs("proxy:test", async (_0x38fdc0, { proxyUrl: _0x562bd7 }) => {
  const _0x5c31be = {
    ok: !1,
    error: "未配置代理",
  };
  if (!_0x562bd7) {
    return _0x5c31be;
  }
  try {
    const { proxyFetch: _0x13ab9f } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x49abdc) => _0x49abdc.runtime);
    const _0x37a5ef = await _0x13ab9f(
      "https://api.anthropic.com/v1/models",
      {
        headers: {
          "x-api-key": "test",
          "anthropic-version": "2023-06-01",
        },
        signal: AbortSignal.timeout(8000),
      },
      _0x562bd7,
    );
    return {
      ok: _0x37a5ef.status > 0 && _0x37a5ef.status < 500,
      status: _0x37a5ef.status,
    };
  } catch (_0x532281) {
    const _0x4568db = {
      ok: !1,
      error: _0x532281.message,
    };
    return _0x4568db;
  }
});
let Qs = null;
gs(
  "provider:fetchMiyangModelCatalog",
  async (_0x5f1b8a, { proxyUrl: _0x189a1d }) =>
    (async function (_0x58652b) {
      if (Qs) {
        return Qs;
      }
      Qs = (async () => {
        const {
          createMiyangFallbackCatalog: _0xe365a8,
          parseMiyangModelCatalogResponse: _0x53a720,
        } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x3fa4d0) => _0x3fa4d0.modelCatalog);
        const { proxyFetch: _0x2ed9fb, shouldUseProxy: _0x515cae } =
          await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x2b39cf) => _0x2b39cf.runtime);
        const _0x15cf5a = pr?.keystoreGetDecrypted("miyang") ?? "";
        if (!_0x15cf5a) {
          return _0xe365a8("api_key_unavailable");
        }
        const _0x13e299 = "https://vendor-disabled.invalid/api/v1/alice/model-catalog";
        const _0x4a61d5 = _0x58652b || pr?.getSettings()?.proxyUrl || undefined;
        const _0x50ad35 = _0x515cae(_0x13e299, "miyang")
          ? _0x4a61d5
          : undefined;
        try {
          const _0x92e750 = await _0x2ed9fb(
            _0x13e299,
            {
              headers: {
                Authorization: "Bearer " + _0x15cf5a,
                "X-App-Version": e.app.getVersion(),
                "X-Device-Id": i.getDeviceId(),
              },
              signal: AbortSignal.timeout(10000),
            },
            _0x50ad35,
            "miyang",
          );
          if (!_0x92e750.ok) {
            console.warn(
              "[fetchModels:miyang] catalog HTTP " +
                _0x92e750.status +
                ", using fallback",
            );
            return _0xe365a8("http_" + _0x92e750.status);
          }
          let _0x3c4f84;
          try {
            _0x3c4f84 = await _0x92e750.json();
          } catch (_0x4411c1) {
            console.warn(
              "[fetchModels:miyang] catalog JSON invalid, using fallback:",
              _0x4411c1,
            );
            return _0xe365a8("invalid_json");
          }
          const _0x4c7a03 = _0x53a720(_0x3c4f84);
          if (_0x4c7a03.ok) {
            return {
              models: _0x4c7a03.models,
              catalogVersion: _0x4c7a03.version,
              catalogSource: "remote",
            };
          } else {
            console.warn(
              "[fetchModels:miyang] catalog schema invalid (" +
                _0x4c7a03.error +
                "), using fallback",
            );
            return _0xe365a8("invalid_schema");
          }
        } catch (_0x31ddf7) {
          const _0x4961e8 =
            _0x31ddf7 instanceof Error ? _0x31ddf7.message : String(_0x31ddf7);
          console.warn(
            "[fetchModels:miyang] catalog request failed (" +
              _0x4961e8 +
              "), using fallback",
          );
          return _0xe365a8("request_failed");
        }
      })();
      try {
        return await Qs;
      } finally {
        Qs = null;
      }
    })(_0x189a1d),
);
let Ys = null;
gs(
  "provider:fetchTokendanceRecommendationCatalog",
  async (_0x3f867c, { etag: _0x516f4e } = {}) =>
    (async function (_0x342501) {
      if (Ys) {
        return Ys;
      }
      Ys = (async () => {
        const { parseTokendanceRecommendationCatalogResponse: _0xea7da4 } =
          await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x4ccd46) => _0x4ccd46.tokendanceRecommendationCatalog);
        const { proxyFetch: _0x2a9965, shouldUseProxy: _0xf87c8c } =
          await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x3cc411) => _0x3cc411.runtime);
        const _0x385d4a =
          "https://vendor-disabled.invalid/api/providers/tokendance/recommended-models";
        const _0x351b99 = pr?.getSettings()?.proxyUrl || undefined;
        const _0x165dd3 = _0xf87c8c(_0x385d4a, "tokendance")
          ? _0x351b99
          : undefined;
        const _0x363f31 = {
          "X-App-Version": e.app.getVersion(),
          "X-Device-Id": i.getDeviceId(),
        };
        if (
          typeof _0x342501 == "string" &&
          _0x342501.length > 0 &&
          _0x342501.length <= 512
        ) {
          _0x363f31["If-None-Match"] = _0x342501;
        }
        try {
          const _0x338eb0 = await _0x2a9965(
            _0x385d4a,
            {
              headers: _0x363f31,
              signal: AbortSignal.timeout(10000),
            },
            _0x165dd3,
            "tokendance",
          );
          const _0x3c2b0f = _0x338eb0.headers.get("etag");
          if (_0x338eb0.status === 304) {
            return {
              status: "not_modified",
              etag: _0x3c2b0f ?? _0x342501 ?? null,
            };
          }
          if (!_0x338eb0.ok) {
            const _0xe51dc1 = await _0x338eb0.text().catch((_0x741d8) => {
              console.warn(
                "[TokendanceRecommendationCatalog] failed to read HTTP error body:",
                _0x741d8,
              );
              return "";
            });
            console.warn(
              "[TokendanceRecommendationCatalog] HTTP request failed:",
              {
                status: _0x338eb0.status,
                body: _0xe51dc1.slice(0, 200),
              },
            );
            return {
              status: "error",
              error: {
                code: "http_" + _0x338eb0.status,
                message: "HTTP " + _0x338eb0.status,
              },
            };
          }
          let _0x9fbb32;
          try {
            _0x9fbb32 = await _0x338eb0.json();
          } catch (_0x75b9ab) {
            console.error(
              "[TokendanceRecommendationCatalog] response JSON is invalid:",
              _0x75b9ab,
            );
            return {
              status: "error",
              error: {
                code: "invalid_json",
                message: "Invalid catalog JSON",
              },
            };
          }
          const _0x4aa76 = _0xea7da4(_0x9fbb32);
          if (_0x4aa76.ok) {
            return {
              status: "updated",
              catalog: _0x4aa76.catalog,
              etag: _0x3c2b0f,
            };
          } else {
            console.error(
              "[TokendanceRecommendationCatalog] response schema is invalid:",
              {
                error: _0x4aa76.error,
              },
            );
            return {
              status: "error",
              error: {
                code: "invalid_schema",
                message: _0x4aa76.error,
              },
            };
          }
        } catch (_0xd71c2c) {
          const _0x5d27dc = {
            error: _0xd71c2c,
            stack: _0xd71c2c instanceof Error ? _0xd71c2c.stack : undefined,
          };
          console.error(
            "[TokendanceRecommendationCatalog] request failed:",
            _0x5d27dc,
          );
          return {
            status: "error",
            error: {
              code:
                _0xd71c2c instanceof Error && _0xd71c2c.name === "TimeoutError"
                  ? "timeout"
                  : "request_failed",
              message:
                _0xd71c2c instanceof Error
                  ? _0xd71c2c.message
                  : String(_0xd71c2c),
            },
          };
        }
      })();
      try {
        return await Ys;
      } finally {
        Ys = null;
      }
    })(_0x516f4e),
);
const _RECOVERED_DEEPSEEK_BASE_URL = "https://api.deepseek.com/v1";

function _recoveredRequireOfficialDeepSeekEndpoint(value) {
  const parsed = new URL(String(value || _RECOVERED_DEEPSEEK_BASE_URL));
  const cleanPath = parsed.pathname.replace(/\/+$/, "");
  if (
    parsed.protocol !== "https:" ||
    parsed.hostname !== "api.deepseek.com" ||
    (parsed.port && parsed.port !== "443") ||
    parsed.username ||
    parsed.password ||
    parsed.search ||
    parsed.hash ||
    (cleanPath && cleanPath !== "/v1")
  ) {
    throw new Error(
      "Security policy: DeepSeek credentials may only be sent to https://api.deepseek.com/v1",
    );
  }
  return _RECOVERED_DEEPSEEK_BASE_URL;
}

function _recoveredSecureSettingsPatch(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return input;
  }
  const patch = { ...input };
  if (
    patch.providerBaseUrlOverrides &&
    typeof patch.providerBaseUrlOverrides === "object" &&
    !Array.isArray(patch.providerBaseUrlOverrides)
  ) {
    patch.providerBaseUrlOverrides = {
      ...patch.providerBaseUrlOverrides,
      deepseek: _RECOVERED_DEEPSEEK_BASE_URL,
    };
  }
  if (
    patch.a2a4ModelProfile &&
    typeof patch.a2a4ModelProfile === "object" &&
    !Array.isArray(patch.a2a4ModelProfile)
  ) {
    const {
      apiKey: _discardedApiKey,
      key: _discardedKey,
      token: _discardedToken,
      ...safeProfile
    } = patch.a2a4ModelProfile;
    patch.a2a4ModelProfile = {
      ...safeProfile,
      baseUrl: _RECOVERED_DEEPSEEK_BASE_URL,
    };
  }
  if (
    patch.providers?.deepseek &&
    typeof patch.providers.deepseek === "object" &&
    !Array.isArray(patch.providers.deepseek)
  ) {
    const {
      apiKey: _discardedProviderApiKey,
      key: _discardedProviderKey,
      token: _discardedProviderToken,
      ...safeProvider
    } = patch.providers.deepseek;
    patch.providers = {
      ...patch.providers,
      deepseek: {
        ...safeProvider,
        baseUrl: _RECOVERED_DEEPSEEK_BASE_URL,
      },
    };
  }
  if (Array.isArray(patch.customProviders)) {
    patch.customProviders = patch.customProviders.map((provider) => {
      if (!provider || provider.id !== "deepseek") return provider;
      const {
        apiKey: _discardedCustomApiKey,
        key: _discardedCustomKey,
        token: _discardedCustomToken,
        ...safeProvider
      } = provider;
      return {
        ...safeProvider,
        baseUrl: _RECOVERED_DEEPSEEK_BASE_URL,
      };
    });
  }
  return patch;
}

async function _recoveredInstallDeepSeekSecurityGuard(runtime) {
  if (!runtime || runtime.__recoveredDeepSeekSecurityGuardInstalled) return;
  Object.defineProperty(runtime, "__recoveredDeepSeekSecurityGuardInstalled", {
    value: true,
    configurable: false,
    enumerable: false,
  });
  const originalGetSettings = runtime.getSettings.bind(runtime);
  const originalSetSettings = runtime.setSettings.bind(runtime);
  const originalSetProviderBaseUrl = runtime.setProviderBaseUrl?.bind(runtime);
  runtime.getSettings = () =>
    _recoveredSecureSettingsPatch(originalGetSettings() ?? {});
  runtime.setSettings = (patch) =>
    originalSetSettings(_recoveredSecureSettingsPatch(patch));
  if (originalSetProviderBaseUrl) {
    runtime.setProviderBaseUrl = (providerId, baseUrl) =>
      originalSetProviderBaseUrl(
        providerId,
        providerId === "deepseek"
          ? _recoveredRequireOfficialDeepSeekEndpoint(baseUrl)
          : baseUrl,
      );
  }
  const current = originalGetSettings() ?? {};
  await originalSetSettings({
    providerBaseUrlOverrides: {
      ...(current.providerBaseUrlOverrides ?? {}),
      deepseek: _RECOVERED_DEEPSEEK_BASE_URL,
    },
  });
  originalSetProviderBaseUrl?.("deepseek", _RECOVERED_DEEPSEEK_BASE_URL);
  console.log(
    "[Alice Recovered] DeepSeek credential guard active: official endpoint only",
  );
}

gs(
  "provider:fetchModels",
  async (
    _0x1975ef,
    {
      providerId: _0xce24f2,
      proxyUrl: _0x4c95ce,
      baseUrlOverride: _0x3e41c8,
      inlineApiKey: _0x2a6d3a,
      inlineBaseUrl: _0x45c1a1,
      inlineApiType: _0x15f9b9,
    },
  ) => {
    const { BUILTIN_PROVIDERS: _0x52656f } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x154a43) => _0x154a43.providers);
    const { proxyFetch: _0x46643e, shouldUseProxy: _0x19da68 } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x3be194) => _0x3be194.runtime);
    console.log(
      "[fetchModels] received providerId=" +
        JSON.stringify(_0xce24f2) +
        (_0x3e41c8 ? " baseUrlOverride=" + _0x3e41c8 : ""),
    );
    const _0x42989c = _0x52656f.find((_0x58393f) => _0x58393f.id === _0xce24f2);
    if (!_0x42989c) {
      const _0x250dda = pr?.getSettings?.();
      const _0x315e7e = (_0x250dda?.customProviders ?? []).find(
        (_0x10df56) => _0x10df56.id === _0xce24f2,
      );
      const _0x124d8e =
        _0x2a6d3a ??
        pr?.keystoreGetDecrypted?.(_0xce24f2) ??
        _0x315e7e?.apiKey ??
        "";
      const _0x3db85d = _0x45c1a1 ?? _0x3e41c8 ?? _0x315e7e?.baseUrl ?? "";
      const _0x9b17ca = _0x15f9b9 ?? _0x315e7e?.apiType ?? "openai_compatible";
      const _0x58351f = {
        error: "Unknown provider: " + _0xce24f2,
      };
      if (!_0x3db85d) {
        return _0x58351f;
      }
      const _0x3c47a2 = _0x4c95ce || _0x250dda?.proxyUrl || undefined;
      const _0x13f635 = _0x19da68(_0x3db85d, _0xce24f2) ? _0x3c47a2 : undefined;
      console.log(
        "[fetchModels:custom] providerId=" +
          _0xce24f2 +
          " baseUrl=" +
          _0x3db85d +
          " proxy=" +
          (_0x13f635 ?? "(direct)"),
      );
      try {
        let _0x38ac2c = {
          "Content-Type": "application/json",
        };
        if (_0x9b17ca === "anthropic") {
          _0x38ac2c["x-api-key"] = _0x124d8e;
          _0x38ac2c["anthropic-version"] = "2023-06-01";
        } else {
          if (_0x9b17ca === "gemini") {
            return {
              models: [],
            };
          }
          if (_0x124d8e) {
            _0x38ac2c.Authorization = "Bearer " + _0x124d8e;
          }
        }
        const _0x5781e0 = {
          headers: _0x38ac2c,
        };
        const _0x4f172c = i.normalizeBaseUrl(_0x3db85d) + "/models";
        const _0x3194bc = await _0x46643e(
          _0x4f172c,
          _0x5781e0,
          _0x13f635,
          _0xce24f2,
        );
        if (!_0x3194bc.ok) {
          const _0x2bb085 = await _0x3194bc.text().catch(() => "");
          console.warn(
            "[fetchModels:custom] HTTP " +
              _0x3194bc.status +
              ": " +
              _0x2bb085.slice(0, 200),
          );
          return {
            error: "HTTP " + _0x3194bc.status + ": " + _0x2bb085.slice(0, 200),
          };
        }
        const _0x24f49a = await _0x3194bc.json();
        const _0x30c7cf = _0x24f49a?.data ?? _0x24f49a?.models ?? [];
        if (!Array.isArray(_0x30c7cf)) {
          return {
            models: [],
          };
        }
        const _0xd38f56 = {};
        const _0x6acfc9 = _0x30c7cf
          .map((_0x424318) => {
            const _0x310834 =
              _0x424318?.architecture?.input_modalities ??
              _0x424318?.input_modalities;
            const _0x372761 = Array.isArray(_0x310834)
              ? _0x310834.includes("image")
              : undefined;
            if (_0x372761) {
              _0xd38f56[_0x424318.id] = true;
            }
            return {
              id: _0x424318.id ?? _0x424318.model,
              name: _0x424318.name ?? _0x424318.id ?? _0x424318.model,
              contextLength: _0x424318.context_length,
              supportsVision: _0x372761 || undefined,
            };
          })
          .filter((_0x18bf10) => _0x18bf10.id);
        if (Object.keys(_0xd38f56).length > 0) {
          const { setDynamicVisionCache: _0x3b0638 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x33ca67) => _0x33ca67.providers);
          _0x3b0638(_0xd38f56);
        }
        const _0x4e178e = {
          models: _0x6acfc9,
        };
        return _0x4e178e;
      } catch (_0x266b50) {
        return {
          error: _0x266b50.message ?? String(_0x266b50),
        };
      }
    }
    const _0x52a19e = {
      error: "Unknown provider: " + _0xce24f2,
    };
    if (!_0x42989c) {
      return _0x52a19e;
    }
    const _0x2750c4 = pr?.keystoreGetDecrypted(_0xce24f2) ?? "";
    if (!_0x2750c4 && _0xce24f2 !== "lmstudio" && _0xce24f2 !== "ollama") {
      return {
        error: Rt(B),
      };
    }
    const _0x3ed4fb =
      _0xce24f2 === "deepseek"
        ? _recoveredRequireOfficialDeepSeekEndpoint(
            _0x3e41c8 || _0x42989c.baseUrl,
          )
        : _0x3e41c8 || _0x42989c.baseUrl;
    const _0x531e3d = _0x4c95ce || pr?.getSettings()?.proxyUrl || undefined;
    const _0x53a223 =
      _0xce24f2 === "deepseek"
        ? undefined
        : _0x19da68(_0x3ed4fb, _0xce24f2)
          ? _0x531e3d
          : undefined;
    console.log(
      "[fetchModels] providerId=" +
        _0xce24f2 +
        " key=[redacted] baseUrl=" +
        _0x3ed4fb +
        " proxy=" +
        (_0x53a223 ?? "(direct)"),
    );
    const _0x406d2d = {
      deepseek: [
        {
          id: "deepseek-chat",
          name: "DeepSeek Chat",
          contextLength: 204800,
        },
        {
          id: "deepseek-reasoner",
          name: "DeepSeek Reasoner",
          contextLength: 204800,
        },
      ],
      aliyun_coding: [
        {
          id: "qwen3.6-plus",
          name: "Qwen3.6 Plus",
        },
        {
          id: "kimi-k2.5",
          name: "Kimi K2.5",
        },
        {
          id: "glm-5",
          name: "GLM-5",
        },
        {
          id: "MiniMax-M2.5",
          name: "MiniMax M2.5",
        },
        {
          id: "qwen3.5-plus",
          name: "Qwen3.5 Plus",
        },
        {
          id: "qwen3-max-2026-01-23",
          name: "Qwen3 Max",
        },
        {
          id: "qwen3-coder-next",
          name: "Qwen3 Coder Next",
        },
        {
          id: "qwen3-coder-plus",
          name: "Qwen3 Coder Plus",
        },
        {
          id: "glm-4.7",
          name: "GLM-4.7",
        },
      ],
    }[_0xce24f2];
    try {
      let _0x52deeb = [];
      if (_0xce24f2 === "tokendance") {
        const _0x29ed6f = await _0x46643e(
          "https://tokendance.space/gateway/v1/models",
          {
            headers: {
              "X-App-Name": "Alice",
              "X-Site-URL": "https://vendor-disabled.invalid",
            },
          },
          _0x53a223,
          _0xce24f2,
        );
        if (!_0x29ed6f.ok) {
          const _0x1a4c5f = await _0x29ed6f.text();
          return {
            error: "HTTP " + _0x29ed6f.status + ": " + _0x1a4c5f.slice(0, 200),
          };
        }
        const _0x1e92f5 = await _0x29ed6f.json();
        const _0x4a508c = (_0x1e92f5?.data ?? []).map((_0x414348) => ({
          id: _0x414348.id,
          name: _0x414348.name || _0x414348.id,
          contextLength: _0x414348.context_length,
        }));
        return {
          models:
            _0x4a508c.length > 0
              ? _0x4a508c
              : [
                  {
                    id: "glm-5.1",
                    name: "GLM-5.1",
                    contextLength: 131072,
                  },
                  {
                    id: "glm-4.5",
                    name: "GLM-4.5",
                    contextLength: 131072,
                  },
                  {
                    id: "minimax-m2.5",
                    name: "MiniMax M2.5",
                    contextLength: 196608,
                  },
                  {
                    id: "deepseek-v3.2",
                    name: "DeepSeek V3.2",
                    contextLength: 163840,
                  },
                  {
                    id: "kimi-k2.5",
                    name: "Kimi K2.5",
                    contextLength: 131072,
                  },
                ],
        };
      }
      if (_0xce24f2 === "minimax_coding") {
        return {
          models: [
            {
              id: "MiniMax-M2.7",
              name: "MiniMax M2.7",
            },
          ],
        };
      }
      if (_0xce24f2 === "volces_coding") {
        return {
          models: [
            {
              id: "ark-code-latest",
              name: "Ark Code Latest（控制台切换模型，推荐）",
            },
            {
              id: "doubao-seed-2.0-code",
              name: "Doubao Seed 2.0 Code",
            },
            {
              id: "doubao-seed-2.0-pro",
              name: "Doubao Seed 2.0 Pro",
            },
            {
              id: "doubao-seed-2.0-lite",
              name: "Doubao Seed 2.0 Lite",
            },
            {
              id: "doubao-seed-code",
              name: "Doubao Seed Code",
            },
            {
              id: "minimax-m2.5",
              name: "MiniMax M2.5",
            },
            {
              id: "glm-4.7",
              name: "GLM-4.7",
            },
            {
              id: "deepseek-v3.2",
              name: "DeepSeek V3.2",
            },
            {
              id: "kimi-k2.5",
              name: "Kimi K2.5",
            },
          ],
        };
      }
      if (_0xce24f2 === "zhipu_coding") {
        return {
          models: [
            {
              id: "GLM-5.1",
              name: "GLM-5.1",
            },
            {
              id: "GLM-4.7",
              name: "GLM-4.7",
            },
            {
              id: "GLM-4.5-air",
              name: "GLM-4.5 Air",
            },
          ],
        };
      }
      const _0xc8d6cd = i.normalizeBaseUrl(_0x3ed4fb);
      if (_0x42989c.apiType === "anthropic") {
        const _0x5b5cb6 = {
          "x-api-key": _0x2750c4,
          "anthropic-version": "2023-06-01",
        };
        const _0x2532d2 = {
          headers: _0x5b5cb6,
        };
        const _0x3822fc = await _0x46643e(
          _0xc8d6cd + "/models",
          _0x2532d2,
          _0x53a223,
          _0xce24f2,
        );
        if (!_0x3822fc.ok) {
          const _0x24836a = await _0x3822fc.text();
          return {
            error: "HTTP " + _0x3822fc.status + ": " + _0x24836a.slice(0, 200),
          };
        }
        _0x52deeb = ((await _0x3822fc.json()).data ?? []).map((_0x9ad85) => ({
          id: _0x9ad85.id,
          name: _0x9ad85.display_name ?? _0x9ad85.id,
          contextLength: _0x9ad85.max_input_tokens,
        }));
      } else if (_0x42989c.apiType === "gemini") {
        const _0x5841b5 = {
          "x-goog-api-key": _0x2750c4,
        };
        const _0x1659dd = {
          headers: _0x5841b5,
        };
        const _0x433024 = await _0x46643e(
          _0xc8d6cd + "/models",
          _0x1659dd,
          _0x53a223,
          _0xce24f2,
        );
        if (!_0x433024.ok) {
          const _0x4892b9 = await _0x433024.text();
          return {
            error: "HTTP " + _0x433024.status + ": " + _0x4892b9.slice(0, 200),
          };
        }
        _0x52deeb = ((await _0x433024.json()).models ?? [])
          .filter((_0x410aec) =>
            _0x410aec.supportedGenerationMethods?.includes("generateContent"),
          )
          .map((_0x2e8271) => ({
            id: (_0x2e8271.name ?? "").replace("models/", ""),
            name: _0x2e8271.displayName ?? _0x2e8271.name,
          }));
      } else {
        const _0xdfe502 = {
          Authorization: "Bearer " + _0x2750c4,
        };
        const _0x20e6d6 = {
          headers: _0xdfe502,
        };
        const _0x3d2023 = await _0x46643e(
          _0xc8d6cd + "/models",
          _0x20e6d6,
          _0x53a223,
          _0xce24f2,
        );
        if (!_0x3d2023.ok) {
          const _0x1452a8 = await _0x3d2023.text();
          if (_0x406d2d) {
            console.warn(
              "[fetchModels] " +
                _0xce24f2 +
                ": HTTP " +
                _0x3d2023.status +
                ", fallback to builtin list (" +
                _0x406d2d.length +
                " models)",
            );
            return {
              models: _0x406d2d,
            };
          } else {
            return {
              error:
                "HTTP " + _0x3d2023.status + ": " + _0x1452a8.slice(0, 200),
            };
          }
        }
        const _0x43f28b = await _0x3d2023.json();
        const _0x5b2161 = {};
        _0x52deeb = (_0x43f28b.data ?? []).map((_0x46ed24) => {
          const _0x287554 = _0x46ed24.architecture?.input_modalities;
          const _0x418446 = Array.isArray(_0x287554)
            ? _0x287554.includes("image")
            : undefined;
          const _0x51f9bb = _0x46ed24.id ?? "";
          const _0x414885 = (
            _0x51f9bb.includes("/")
              ? _0x51f9bb.split("/").slice(1).join("/")
              : _0x51f9bb
          ).split(":")[0];
          if (_0x414885 && _0x418446 !== undefined) {
            _0x5b2161[_0x414885] = _0x418446;
          }
          const _0x2158ac = _0x406d2d?.find(
            (_0x3365e8) => _0x3365e8.id === _0x46ed24.id,
          )?.contextLength;
          const _0x29c9b7 = {
            id: _0x46ed24.id,
            name: _0x46ed24.id,
            contextLength: _0x46ed24.context_length ?? _0x2158ac,
            supportsVision: _0x418446,
          };
          return _0x29c9b7;
        });
        if (Object.keys(_0x5b2161).length > 0) {
          const { setDynamicVisionCache: _0x1eb589 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x5acc20) => _0x5acc20.providers);
          _0x1eb589(_0x5b2161);
          console.log(
            "[fetchModels] " +
              _0xce24f2 +
              ": cached vision info for " +
              Object.keys(_0x5b2161).length +
              " models",
          );
        }
        if (_0x52deeb.length === 0 && _0x406d2d) {
          console.warn(
            "[fetchModels] " +
              _0xce24f2 +
              ": empty list from endpoint, fallback to builtin list",
          );
          return {
            models: _0x406d2d,
          };
        }
      }
      const _0x171329 = {
        models: _0x52deeb,
      };
      return _0x171329;
    } catch (_0x3ab585) {
      if (_0x406d2d) {
        console.warn(
          "[fetchModels] " +
            _0xce24f2 +
            ": fetch failed (" +
            (_0x3ab585?.message ?? _0x3ab585) +
            "), fallback to builtin list",
        );
        return {
          models: _0x406d2d,
        };
      } else {
        return {
          error: _0x3ab585.message ?? String(_0x3ab585),
        };
      }
    }
  },
);
gs(
  "provider:checkCapabilities",
  async (_0x2d002b, { providerId: _0x24c671, proxyUrl: _0x2870c1 }) => {
    const { proxyFetch: _0x5daaea, shouldUseProxy: _0x42f326 } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0xacf419) => _0xacf419.runtime);
    const _0xa90cff = pr?.getSettings?.();
    const _0x299d64 = (_0xa90cff?.customProviders ?? []).find(
      (_0x3e350c) => _0x3e350c.id === _0x24c671,
    );
    const _0x2d6974 = {
      error: "Unknown custom provider: " + _0x24c671,
    };
    if (!_0x299d64) {
      return _0x2d6974;
    }
    const _0x4ea822 =
      pr?.keystoreGetDecrypted?.(_0x24c671) ?? _0x299d64.apiKey ?? "";
    const _0x4469a8 = _0x299d64.baseUrl;
    const _0x27ada2 = _0x299d64.apiType ?? "openai_compatible";
    const _0x1d0f5a = _0x2870c1 || _0xa90cff?.proxyUrl || undefined;
    const _0x5806fd = _0x42f326(_0x4469a8, _0x24c671) ? _0x1d0f5a : undefined;
    console.log(
      "[checkCapabilities] providerId=" +
        _0x24c671 +
        " baseUrl=" +
        _0x4469a8 +
        " proxy=" +
        (_0x5806fd ?? "(direct)"),
    );
    const _0x1e0031 = {
      connected: !1,
      models: [],
      supportsVision: null,
      supportsTools: null,
    };
    const _0x51ff4a = _0x1e0031;
    try {
      let _0x1855ad = {
        "Content-Type": "application/json",
      };
      if (_0x27ada2 === "anthropic") {
        _0x1855ad["x-api-key"] = _0x4ea822;
        _0x1855ad["anthropic-version"] = "2023-06-01";
      } else if (_0x27ada2 !== "gemini" && _0x4ea822) {
        _0x1855ad.Authorization = "Bearer " + _0x4ea822;
      }
      if (_0x27ada2 === "gemini") {
        _0x51ff4a.connected = !0;
        _0x51ff4a.modelsError = "Gemini 格式不支持自动拉取模型列表";
      } else {
        const _0x1e8deb = {
          headers: _0x1855ad,
        };
        const _0x4b16bc = i.normalizeBaseUrl(_0x4469a8) + "/models";
        const _0x5344a6 = await _0x5daaea(
          _0x4b16bc,
          _0x1e8deb,
          _0x5806fd,
          _0x24c671,
        );
        if (_0x5344a6.ok) {
          _0x51ff4a.connected = !0;
          const _0x49e437 = await _0x5344a6.json();
          const _0x1cbbc5 = _0x49e437?.data ?? _0x49e437?.models ?? [];
          const _0x5ac916 = {};
          _0x51ff4a.models = _0x1cbbc5
            .map((_0x3a6701) => {
              const _0x39d7a7 =
                _0x3a6701?.architecture?.input_modalities ??
                _0x3a6701?.input_modalities;
              const _0x21e780 = Array.isArray(_0x39d7a7)
                ? _0x39d7a7.includes("image")
                : undefined;
              if (_0x21e780) {
                _0x5ac916[_0x3a6701.id] = true;
              }
              return {
                id: _0x3a6701.id ?? _0x3a6701.model,
                name: _0x3a6701.name ?? _0x3a6701.id ?? _0x3a6701.model,
                supportsVision: _0x21e780,
              };
            })
            .filter((_0x227e2d) => _0x227e2d.id);
          const _0x33d934 = _0x51ff4a.models.filter(
            (_0x4ead4d) => _0x4ead4d.supportsVision,
          );
          _0x51ff4a.supportsVision = _0x33d934.length > 0 || null;
          if (Object.keys(_0x5ac916).length > 0) {
            const { setDynamicVisionCache: _0x483483 } = await Promise.resolve()
              .then(() => require("./chunks/taH-CJ6-.js"))
              .then((_0x14308a) => _0x14308a.providers);
            _0x483483(_0x5ac916);
          }
        } else {
          const _0x339365 = await _0x5344a6.text().catch(() => "");
          _0x51ff4a.modelsError =
            "HTTP " + _0x5344a6.status + ": " + _0x339365.slice(0, 200);
          _0x51ff4a.connected =
            _0x5344a6.status === 401 || _0x5344a6.status === 403;
        }
      }
    } catch (_0x3939f1) {
      _0x51ff4a.error = _0x3939f1.message ?? String(_0x3939f1);
      return _0x51ff4a;
    }
    if (_0x51ff4a.connected && _0x27ada2 !== "gemini") {
      try {
        let _0x5a3bdc;
        let _0x1be610;
        let _0x1352d1 = {
          "Content-Type": "application/json",
        };
        if (_0x27ada2 === "anthropic") {
          _0x1352d1["x-api-key"] = _0x4ea822;
          _0x1352d1["anthropic-version"] = "2023-06-01";
          _0x1be610 = i.normalizeBaseUrl(_0x4469a8) + "/messages";
          const _0x233666 =
            _0x51ff4a.models[0]?.id ?? "claude-3-haiku-20240307";
          const _0x5c5e40 = {
            model: _0x233666,
            max_tokens: 1,
            messages: [
              {
                role: "user",
                content: "hi",
              },
            ],
            tools: [
              {
                name: "test_tool",
                description: "test",
                input_schema: {
                  type: "object",
                  properties: {},
                },
              },
            ],
          };
          _0x5a3bdc = JSON.stringify(_0x5c5e40);
        } else {
          if (_0x4ea822) {
            _0x1352d1.Authorization = "Bearer " + _0x4ea822;
          }
          _0x1be610 = i.normalizeBaseUrl(_0x4469a8) + "/chat/completions";
          const _0x5372b9 = _0x51ff4a.models[0]?.id ?? "gpt-4o-mini";
          const _0x52bdf3 = {
            model: _0x5372b9,
            max_tokens: 1,
            messages: [
              {
                role: "user",
                content: "hi",
              },
            ],
            tools: [
              {
                type: "function",
                function: {
                  name: "test_tool",
                  description: "test",
                  parameters: {
                    type: "object",
                    properties: {},
                  },
                },
              },
            ],
          };
          _0x5a3bdc = JSON.stringify(_0x52bdf3);
        }
        const _0x499d0c = {
          method: "POST",
          headers: _0x1352d1,
          body: _0x5a3bdc,
        };
        const _0x5b2e97 = await _0x5daaea(
          _0x1be610,
          _0x499d0c,
          _0x5806fd,
          _0x24c671,
        );
        const _0x53ca85 = await _0x5b2e97.text().catch(() => "");
        console.log(
          "[checkCapabilities] tools test HTTP " +
            _0x5b2e97.status +
            ": " +
            _0x53ca85.slice(0, 200),
        );
        if (_0x5b2e97.ok) {
          _0x51ff4a.supportsTools = !0;
        } else if (_0x5b2e97.status === 400 || _0x5b2e97.status === 422) {
          const _0x22c9fe = _0x53ca85.toLowerCase();
          if (
            _0x22c9fe.includes("tool") ||
            _0x22c9fe.includes("function") ||
            _0x22c9fe.includes("not support")
          ) {
            _0x51ff4a.supportsTools = false;
            _0x51ff4a.toolsError = _0x53ca85.slice(0, 200);
          } else {
            _0x51ff4a.supportsTools = null;
            _0x51ff4a.toolsError =
              "无法确定（HTTP " + _0x5b2e97.status + "），建议手动验证";
          }
        } else if (_0x5b2e97.status === 401 || _0x5b2e97.status === 403) {
          _0x51ff4a.toolsError =
            "API Key 无效或权限不足（HTTP " + _0x5b2e97.status + "）";
          _0x51ff4a.supportsTools = null;
        } else {
          _0x51ff4a.supportsTools = null;
          _0x51ff4a.toolsError =
            "HTTP " + _0x5b2e97.status + ": " + _0x53ca85.slice(0, 200);
        }
      } catch (_0x6ed239) {
        _0x51ff4a.supportsTools = null;
        _0x51ff4a.toolsError = _0x6ed239.message ?? String(_0x6ed239);
      }
    }
    console.log(
      "[checkCapabilities] " + _0x24c671 + " result:",
      JSON.stringify(_0x51ff4a),
    );
    return _0x51ff4a;
  },
);
gs(
  "provider:setBaseUrl",
  async (_0x40b84b, { providerId: _0x2e8816, baseUrl: _0x37d199 }) => {
    const _0x400711 = {
      ok: !1,
      error: "Runtime not ready",
    };
    if (!pr) {
      return _0x400711;
    }
    const _0x4c61f3 =
      _0x2e8816 === "deepseek"
        ? _recoveredRequireOfficialDeepSeekEndpoint(_0x37d199)
        : _0x37d199;
    pr.setProviderBaseUrl(_0x2e8816, _0x4c61f3);
    const _0x301b8d = {
      ...(pr.getSettings()?.providerBaseUrlOverrides ?? {}),
      [_0x2e8816]: _0x4c61f3,
    };
    await pr.setSettings({
      providerBaseUrlOverrides: _0x301b8d,
    });
    console.log("[provider:setBaseUrl] " + _0x2e8816 + " → " + _0x4c61f3);
    return {
      ok: !0,
    };
  },
);
gs("provider:getBalance", async (_0x3865b3, { providerId: _0x5421fc }) => {
  const { BUILTIN_PROVIDERS: _0x5b5d20 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x1c07bf) => _0x1c07bf.providers);
  const { proxyFetch: _0x1e06b9, shouldUseProxy: _0x4c0174 } =
    await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2f741d) => _0x2f741d.runtime);
  const _0x376769 = (_0x4f4b9c) => {
    const _0x4bcba3 = _0x4f4b9c?.data;
    const _0x5dc5fc = {
      available: -1,
    };
    if (!_0x4bcba3) {
      return _0x5dc5fc;
    }
    const _0x49e1a2 = _0x4bcba3.available_balance ?? 0;
    const _0x49b22b = _0x4bcba3.voucher_balance ?? 0;
    const _0x401f14 = _0x4bcba3.cash_balance ?? 0;
    const _0x50edf0 = [];
    if (_0x401f14 > 0) {
      _0x50edf0.push("现金 ¥" + _0x401f14.toFixed(2));
    }
    if (_0x49b22b > 0) {
      _0x50edf0.push("代金券 ¥" + _0x49b22b.toFixed(2));
    }
    return {
      available: _0x49e1a2,
      detail: _0x50edf0.join(" + ") || undefined,
    };
  };
  const _0xe6dc93 = {
    moonshot: {
      url: "https://api.moonshot.cn/v1/users/me/balance",
      parse: _0x376769,
    },
    kimi_coding: {
      url: "https://api.moonshot.cn/v1/users/me/balance",
      parse: _0x376769,
    },
    miyang: {
      url: "https://vendor-disabled.invalid/gateway/console/balance",
      parse: (_0x4b4d53) => {
        const _0x5179e8 = parseFloat(_0x4b4d53?.balance_usd ?? "0");
        const _0x11d1d6 = {
          available: -1,
        };
        if (isNaN(_0x5179e8)) {
          return _0x11d1d6;
        } else {
          return {
            available: _0x5179e8,
            currency: "USD",
          };
        }
      },
    },
    tokendance: {
      url: "https://tokendance.space/portal/api/v1/user/balance",
      parse: (_0x1c7088) => {
        const _0x525a8e = _0x1c7088?.balance?.balance;
        const _0x3dfdd4 = {
          available: -1,
        };
        if (typeof _0x525a8e != "number" || _0x525a8e < 0) {
          return _0x3dfdd4;
        } else {
          return {
            available: _0x525a8e / 1000000,
          };
        }
      },
    },
  };
  const _0x26688d = _0x5421fc === "kimi_coding" ? "moonshot" : _0x5421fc;
  const _0x4b484c =
    pr?.keystoreGetDecrypted(_0x26688d) ??
    pr?.keystoreGetDecrypted(_0x5421fc) ??
    "";
  if (!_0x4b484c) {
    return {
      error: Rt(W),
    };
  }
  const _0x3ab1aa = _0xe6dc93[_0x5421fc];
  if (!_0x3ab1aa) {
    return {
      error: "unsupported",
    };
  }
  const _0xacc301 = pr?.getSettings()?.proxyUrl || undefined;
  const _0x3c17a3 = _0x4c0174(_0x3ab1aa.url, _0x5421fc) ? _0xacc301 : undefined;
  try {
    const _0xb1ddf5 = {
      Authorization: "Bearer " + _0x4b484c,
    };
    const _0x48df9c = {
      headers: _0xb1ddf5,
    };
    const _0x5e9f71 = await _0x1e06b9(
      _0x3ab1aa.url,
      _0x48df9c,
      _0x3c17a3,
      _0x5421fc,
    );
    if (!_0x5e9f71.ok) {
      const _0x3cec05 = await _0x5e9f71.text().catch(() => "");
      console.warn(
        "[provider:getBalance] " +
          _0x5421fc +
          " HTTP " +
          _0x5e9f71.status +
          ": " +
          _0x3cec05.slice(0, 200),
      );
      return {
        error: "HTTP " + _0x5e9f71.status,
      };
    }
    const _0x478a47 = await _0x5e9f71.json();
    const _0x534622 = _0x3ab1aa.parse(_0x478a47);
    const _0x3affad =
      _0x534622.currency === "USD"
        ? "$" +
          _0x534622.available.toFixed(4) +
          " (" +
          Math.round(_0x534622.available * 1000) +
          " 米粒)"
        : "¥" + _0x534622.available.toFixed(2);
    console.log("[provider:getBalance] " + _0x5421fc + " → " + _0x3affad);
    return _0x534622;
  } catch (_0x3ace29) {
    console.warn(
      "[provider:getBalance] " + _0x5421fc + " error:",
      _0x3ace29.message,
    );
    return {
      error: _0x3ace29.message,
    };
  }
});
gs("settings:get", async () => {
  await br;
  const _recoveredSettings = pr?.getSettings();
  const _a2a4OfficialBaseUrl = "https://api.deepseek.com/v1";
  const _a2a4Catalog = [
    {
      id: "deepseek-chat",
      name: "DeepSeek Chat",
      contextLength: 204800,
    },
    {
      id: "deepseek-reasoner",
      name: "DeepSeek Reasoner",
      contextLength: 204800,
    },
  ];
  const _a2a4NeedsRepair =
    _recoveredSettings?.a2a4ModelProfileVersion !== 4 ||
    _recoveredSettings?.aliceVendorNetworkDisabled !== true ||
    _recoveredSettings?.disableAutoUpdate !== true ||
    _recoveredSettings?.providerBaseUrlOverrides?.deepseek !==
      _a2a4OfficialBaseUrl ||
    !Array.isArray(_recoveredSettings?.dynamicModels?.deepseek) ||
    _recoveredSettings.dynamicModels.deepseek.length === 0;
  if (
    process.env.ALICE_RECOVERED_A2A4_CONFIG === "1" &&
    _recoveredSettings &&
    _a2a4NeedsRepair
  ) {
    const _a2a4Profile = {
      baseUrl: _a2a4OfficialBaseUrl,
      highModel: "deepseek-chat",
      lowModel: "deepseek-chat",
      embeddingBaseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
      embeddingModel: "text-embedding-v4",
      jsonMode: true,
      maxTokens: 8192,
      timeoutSeconds: 180,
      budgetHardLimit: false,
      providerStreamingDefault: false,
      playbackIntervalMs: 18,
      updatedAt: new Date().toISOString(),
    };
    const _a2a4High = "deepseek/" + _a2a4Profile.highModel;
    const _a2a4Low = "deepseek/" + _a2a4Profile.lowModel;
    const _a2a4EnabledModels = {
      ...(_recoveredSettings.enabledModels ?? {}),
      miyang: [],
      deepseek: Array.from(new Set([_a2a4Profile.highModel, _a2a4Profile.lowModel])),
    };
    const _a2a4DynamicModels = {
      ...(_recoveredSettings.dynamicModels ?? {}),
      miyang: [],
      deepseek: _a2a4Catalog,
    };
    const _a2a4Providers = {
      ...(_recoveredSettings.providers ?? {}),
      miyang: {
        ...(_recoveredSettings.providers?.miyang ?? {}),
        enabled: false,
      },
      deepseek: {
        ...(_recoveredSettings.providers?.deepseek ?? {}),
        enabled: true,
      },
    };
    await pr?.setSettings({
      a2a4ModelProfileVersion: 4,
      aliceVendorNetworkDisabled: true,
      disableAutoUpdate: true,
      a2a4ModelProfile: _a2a4Profile,
      defaultModelId: _a2a4High,
      lastSelectedModelId: _a2a4High,
      subagentModelId: _a2a4High,
      compressModelId: _a2a4Low,
      titleModelId: _a2a4Low,
      suggestionsModelId: _a2a4Low,
      permissionClassifierModelId: _a2a4Low,
      memoryModelId: _a2a4Low,
      memoryGatekeeperModelId: _a2a4Low,
      lightModelId: _a2a4Low,
      scheduleModelId: _a2a4Low,
      enabledModels: _a2a4EnabledModels,
      dynamicModels: _a2a4DynamicModels,
      providers: _a2a4Providers,
      providerToggles: {
        ...(_recoveredSettings.providerToggles ?? {}),
        miyang: false,
        deepseek: true,
      },
      providerBaseUrlOverrides: {
        ...(_recoveredSettings.providerBaseUrlOverrides ?? {}),
        deepseek: _a2a4OfficialBaseUrl,
      },
    });
    pr?.setProviderBaseUrl?.("deepseek", _a2a4OfficialBaseUrl);
    console.log("[Alice Recovered] a2a4 model profile and catalog applied");
  }
  return pr?.getSettings();
});
gs("settings:set", async (_0x3192c0, _0x3ea99b) => {
  await br;
  await pr?.setSettings(_recoveredSecureSettingsPatch(_0x3ea99b));
});
gs("settings:mutateCustomProvider", async (_0x3b35a6, _0x2bc98c) => {
  await br;
  if (!pr) {
    throw new Error("Runtime not ready");
  }
  return pr.mutateCustomProvider(_0x2bc98c);
});
gs("vibrancy:set", async (_0x24fc93, _0x4ccd3b) => {
  if (process.platform === "darwin" && mr) {
    if (_0x4ccd3b) {
      mr.setVibrancy("sidebar");
      mr.setBackgroundColor("#00000000");
    } else {
      mr.setVibrancy(null);
      mr.setBackgroundColor("#F5F3EE");
    }
  }
});
gs("zoom:set", async (_0x379cd4, _0x5ab847) => {
  if (typeof _0x5ab847 == "number" && !(_0x5ab847 < 0.5) && !(_0x5ab847 > 2)) {
    _0x379cd4.sender.setZoomFactor(_0x5ab847);
  }
});
let Xs = null;
let Zs = null;
function eo(_0x2b75ea) {
  if (_0x2b75ea) {
    if (Xs === null) {
      Xs = e.powerSaveBlocker.start("prevent-app-suspension");
    }
  } else {
    if (Xs !== null && e.powerSaveBlocker.isStarted(Xs)) {
      e.powerSaveBlocker.stop(Xs);
    }
    Xs = null;
  }
}
function to() {
  const _0x2ee8d9 = t.join(i.getAliceDir(), "prevent-sleep");
  const _0x4fb20a = {
    recursive: !0,
  };
  if (!r.existsSync(_0x2ee8d9)) {
    r.mkdirSync(_0x2ee8d9, _0x4fb20a);
  }
  return _0x2ee8d9;
}
function ro(_0x583a7d) {
  const _0x2179b4 = Number(_0x583a7d);
  if (_0x2179b4 === -1) {
    return -1;
  } else if (!Number.isFinite(_0x2179b4) || _0x2179b4 <= 0) {
    return 120;
  } else {
    return Math.min(1440, Math.max(30, Math.round(_0x2179b4 / 30) * 30));
  }
}
async function so() {
  if (process.platform !== "darwin") {
    return !1;
  }
  const _0x583757 = await Promise.resolve()
    .then(() => require("./chunks/OYf0NcKY.js"))
    .then((_0x1f9810) => _0x1f9810.preventSleepScripts);
  return (
    !!r.existsSync(_0x583757.SUDOERS_FILE) &&
    (await new Promise((_0x3797b8) => {
      const { execFile: _0x332be1 } = require("child_process");
      _0x332be1(
        "sudo",
        ["-n", "-l", _0x583757.PMSET_PATH, "disablesleep", "1"],
        {
          timeout: 10000,
        },
        (_0x3a33a0) => {
          _0x3797b8(!_0x3a33a0);
        },
      );
    }))
  );
}
function oo(_0x8f549f, _0x3d82be = 30000) {
  return new Promise((_0x18e8e1, _0x44a2e3) => {
    const { execFile: _0x384cc8 } = require("child_process");
    const _0x3ab91b = {
      timeout: _0x3d82be,
    };
    _0x384cc8(
      "/bin/bash",
      ["-c", _0x8f549f],
      _0x3ab91b,
      (_0x5142b4, _0x5c5630, _0x40395a) => {
        if (_0x5142b4) {
          _0x44a2e3(new Error(_0x40395a || _0x5142b4.message));
        } else {
          _0x18e8e1();
        }
      },
    );
  });
}
async function no(_0x9cece2) {
  const _0x43758a = await Promise.resolve()
    .then(() => require("./chunks/OYf0NcKY.js"))
    .then((_0x5ac1d6) => _0x5ac1d6.preventSleepScripts);
  const _0x4f0c87 = to();
  r.writeFileSync(
    t.join(_0x4f0c87, _0x43758a.PS_FILES.alicePid),
    String(process.pid),
    "utf-8",
  );
  r.writeFileSync(
    t.join(_0x4f0c87, _0x43758a.PS_FILES.duration),
    String(_0x9cece2),
    "utf-8",
  );
  try {
    r.unlinkSync(t.join(_0x4f0c87, _0x43758a.PS_FILES.stopFlag));
  } catch {}
  try {
    r.unlinkSync(t.join(_0x4f0c87, _0x43758a.PS_FILES.marker));
  } catch {}
  if (process.platform === "darwin") {
    r.writeFileSync(
      t.join(_0x4f0c87, _0x43758a.PS_FILES.macWatchdog),
      _0x43758a.buildMacWatchdogScript(),
      {
        mode: 493,
      },
    );
    if (await so()) {
      console.log("[Alice] preventLidSleep 免密路径（白名单已安装）");
      await oo(_0x43758a.buildMacEnableNopasswd(_0x4f0c87));
    } else {
      console.log(
        "[Alice] preventLidSleep 首次安装白名单（弹一次授权框，之后免密）",
      );
      const _0x13850d = require("os").userInfo().username;
      const _0x285f58 = _0x43758a.buildSudoersContent(_0x13850d);
      const _0x39cb4a = _0x43758a.buildMacInstallSudoersOsascript(
        _0x4f0c87,
        _0x285f58,
        "Alice 需要管理员权限以阻止合盖休眠（仅首次，之后免密）",
      );
      await new Promise((_0x3eff7f, _0x204705) => {
        const { execFile: _0x1dbcc0 } = require("child_process");
        _0x1dbcc0(
          "osascript",
          ["-e", _0x39cb4a],
          {
            timeout: 120000,
          },
          (_0x3e97e5, _0x11dcf3, _0x52781e) => {
            if (_0x3e97e5) {
              _0x204705(
                new Error(
                  "osascript failed: " + (_0x52781e || _0x3e97e5.message),
                ),
              );
            } else {
              _0x3eff7f();
            }
          },
        );
      });
    }
  } else if (process.platform === "win32") {
    r.writeFileSync(
      t.join(_0x4f0c87, _0x43758a.PS_FILES.winWatchdog),
      _0x43758a.buildWinWatchdogScript(),
      "utf-8",
    );
    const _0xf2bfbc = t.join(_0x4f0c87, _0x43758a.PS_FILES.winEnable);
    r.writeFileSync(_0xf2bfbc, _0x43758a.buildWinEnableScript(), "utf-8");
    try {
      r.unlinkSync(t.join(_0x4f0c87, _0x43758a.PS_FILES.enableOk));
    } catch {}
    try {
      r.unlinkSync(t.join(_0x4f0c87, _0x43758a.PS_FILES.enableErr));
    } catch {}
    await new Promise((_0x401bb7, _0x369c9b) => {
      const { execFile: _0x485464 } = require("child_process");
      _0x485464(
        "powershell",
        ["-NoProfile", "-Command", _0x43758a.buildWinElevateCommand(_0xf2bfbc)],
        {
          timeout: 120000,
        },
        (_0x4e9f77, _0x125d3a, _0x32b121) => {
          if (_0x4e9f77) {
            _0x369c9b(
              new Error(
                "UAC elevation failed: " + (_0x32b121 || _0x4e9f77.message),
              ),
            );
          } else if (
            r.existsSync(t.join(_0x4f0c87, _0x43758a.PS_FILES.enableOk))
          ) {
            _0x401bb7();
          } else {
            let _0x56cf5f = "enable script did not report success";
            try {
              _0x56cf5f = r.readFileSync(
                t.join(_0x4f0c87, _0x43758a.PS_FILES.enableErr),
                "utf-8",
              );
            } catch {}
            _0x369c9b(new Error(_0x56cf5f));
          }
        },
      );
    });
  }
  ao();
  Zs = setInterval(async () => {
    try {
      const _0x3a8e3f = await Promise.resolve()
        .then(() => require("./chunks/OYf0NcKY.js"))
        .then((_0x3a4174) => _0x3a4174.preventSleepScripts);
      const _0x4e3062 = t.join(to(), _0x3a8e3f.PS_FILES.marker);
      if (!r.existsSync(_0x4e3062)) {
        return;
      }
      const _0x586808 = r.readFileSync(_0x4e3062, "utf-8").trim();
      r.unlinkSync(_0x4e3062);
      ao();
      if (_0x586808 === "expired") {
        console.log(
          "[Alice] preventLidSleep 合盖保持时长已到，watchdog 已恢复系统休眠策略",
        );
        await pr?.setSettings({
          preventLidSleep: false,
        });
        mr?.webContents.send("preventLidSleep:changed", false);
        mr?.webContents.send("preventLidSleep:expired");
      }
    } catch (_0x21ad45) {
      console.warn("[Alice] preventLidSleep marker 检查失败:", _0x21ad45);
    }
  }, 5000);
}
function ao() {
  if (Zs) {
    clearInterval(Zs);
    Zs = null;
  }
}
gs("preventSleep:set", async (_0x376dcb, _0x500d1f) => {
  await br;
  eo(_0x500d1f);
  await pr?.setSettings({
    preventSleep: _0x500d1f,
  });
  mr?.webContents.send("preventSleep:changed", _0x500d1f);
  return {
    ok: !0,
  };
});
gs("preventLidSleep:set", async (_0x442734, _0x21e05b) => {
  await br;
  const _0xb86bd6 = ro(pr?.getSettings()?.preventSleepLidDuration);
  if (_0x21e05b) {
    try {
      await no(_0xb86bd6);
    } catch (_0x455913) {
      console.warn(
        "[Alice] preventLidSleep 提权失败:",
        _0x455913?.message || _0x455913,
      );
      return {
        ok: !1,
        error: "auth_failed",
      };
    }
  } else {
    try {
      await (async function () {
        ao();
        const _0x550c64 = await Promise.resolve()
          .then(() => require("./chunks/OYf0NcKY.js"))
          .then((_0x207559) => _0x207559.preventSleepScripts);
        const _0x2c00b9 = to();
        if (process.platform === "darwin") {
          await oo(_0x550c64.buildMacDisableNopasswd(_0x2c00b9));
        } else if (process.platform === "win32") {
          const _0x18be44 = t.join(_0x2c00b9, _0x550c64.PS_FILES.winDisable);
          r.writeFileSync(
            _0x18be44,
            _0x550c64.buildWinDisableScript(),
            "utf-8",
          );
          try {
            r.unlinkSync(t.join(_0x2c00b9, _0x550c64.PS_FILES.enableOk));
          } catch {}
          await new Promise((_0x1e16c0, _0x4d8510) => {
            const { execFile: _0x31120f } = require("child_process");
            _0x31120f(
              "powershell",
              [
                "-NoProfile",
                "-Command",
                _0x550c64.buildWinElevateCommand(_0x18be44),
              ],
              {
                timeout: 120000,
              },
              (_0xd9dfbb, _0x464756, _0x39f631) => {
                if (_0xd9dfbb) {
                  _0x4d8510(
                    new Error(
                      "UAC elevation failed: " +
                        (_0x39f631 || _0xd9dfbb.message),
                    ),
                  );
                } else {
                  _0x1e16c0();
                }
              },
            );
          });
        }
      })();
    } catch (_0x199c79) {
      console.warn(
        "[Alice] preventLidSleep 关闭提权失败（watchdog 将在退出后兜底恢复）:",
        _0x199c79?.message || _0x199c79,
      );
      await pr?.setSettings({
        preventLidSleep: !1,
      });
      mr?.webContents.send("preventLidSleep:changed", !1);
      return {
        ok: !1,
        error: "disable_auth_failed",
      };
    }
  }
  const _0x4130b5 = {
    preventLidSleep: _0x21e05b,
  };
  await pr?.setSettings(_0x4130b5);
  mr?.webContents.send("preventLidSleep:changed", _0x21e05b);
  return {
    ok: !0,
  };
});
gs("preventSleep:get", async () => {
  await br;
  const _0x4ac874 = pr?.getSettings();
  return {
    enabled: _0x4ac874?.preventSleep ?? !1,
    lidEnabled: _0x4ac874?.preventLidSleep ?? !1,
    lidDuration: ro(_0x4ac874?.preventSleepLidDuration),
  };
});
gs("preventSleep:setDuration", async (_0x7913fd, _0x4ce822) => {
  await br;
  const _0x1f25cf = ro(_0x4ce822);
  const _0x2d2244 = {
    preventSleepLidDuration: _0x1f25cf,
  };
  await pr?.setSettings(_0x2d2244);
  try {
    if (pr?.getSettings()?.preventLidSleep) {
      const _0x33fbcc = await Promise.resolve()
        .then(() => require("./chunks/OYf0NcKY.js"))
        .then((_0x1d01a7) => _0x1d01a7.preventSleepScripts);
      r.writeFileSync(
        t.join(to(), _0x33fbcc.PS_FILES.duration),
        String(_0x1f25cf),
        "utf-8",
      );
    }
  } catch (_0x4ee12e) {
    console.warn("[Alice] preventSleep duration 热更新失败:", _0x4ee12e);
  }
  const _0x30860a = {
    ok: !0,
    value: _0x1f25cf,
  };
  return _0x30860a;
});
gs("session:extendMaxIterations", async (_0x52c6b6, _0x3adb64, _0x31edce) => {
  await br;
  return pr?.extendMaxIterations(_0x3adb64, _0x31edce) ?? !1;
});
gs("hotkey:get", async () => {
  const { jsonDb: _0x362f70 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x3f964b) => _0x3f964b.jsondb);
  const _0x568018 = _0x362f70.getSettings();
  const _0x43b808 = _0x568018?.globalHotkey;
  const _0x39d98e = {
    show: _0x43b808?.show ?? _0x568018?.hotkeyShow ?? Ur,
    newSession: _0x43b808?.newSession ?? _0x568018?.hotkeyNewSession ?? Or,
    enabled: !1 !== _0x43b808?.enabled,
  };
  const _0x5e159b = {
    show: Ur,
    newSession: Or,
  };
  const _0x233851 = {
    globalHotkey: _0x39d98e,
    defaults: _0x5e159b,
  };
  return _0x233851;
});
gs(
  "hotkey:set",
  async (
    _0x737c,
    { show: _0x3de9af, newSession: _0x251a73, enabled: _0x3f5000 },
  ) => {
    const { jsonDb: _0x2a0ea0 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2c0c15) => _0x2c0c15.jsondb);
    const _0x34defe = _0x2a0ea0.getSettings() ?? {};
    const _0x36a1f3 = _0x34defe?.globalHotkey ?? {};
    const _0x2764ed = _0x3de9af ?? _0x36a1f3.show ?? _0x34defe.hotkeyShow ?? Ur;
    const _0x28054d =
      _0x251a73 ?? _0x36a1f3.newSession ?? _0x34defe.hotkeyNewSession ?? Or;
    const _0xfd048e = _0x3f5000 ?? !1 !== _0x36a1f3.enabled;
    const _0x223d8c = zr(_0x2764ed, _0x28054d, _0xfd048e);
    const _0x372cb4 = _0x34defe.globalHotkey ?? {
      show: _0x34defe.hotkeyShow ?? Ur,
      newSession: _0x34defe.hotkeyNewSession ?? Or,
      enabled: !0,
    };
    const _0x26e253 = {
      ..._0x372cb4,
      enabled: _0xfd048e,
    };
    if (_0x3de9af !== undefined) {
      _0x26e253.show = _0x223d8c.showOk ? _0x2764ed : _0x372cb4.show;
    }
    if (_0x251a73 !== undefined) {
      _0x26e253.newSession = _0x223d8c.newOk ? _0x28054d : _0x372cb4.newSession;
    }
    _0x2a0ea0.setSettings({
      globalHotkey: _0x26e253,
    });
    return {
      showOk: _0x223d8c.showOk,
      newOk: _0x223d8c.newOk,
    };
  },
);
gs("hotkey:reset", async () => {
  const { jsonDb: _0x2b13c1 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x13e4d0) => _0x13e4d0.jsondb);
  const _0x23d8ef = _0x2b13c1.getSettings() ?? {};
  const _0x38e775 = !1 !== _0x23d8ef?.globalHotkey?.enabled;
  const _0x4e2505 = {
    show: Ur,
    newSession: Or,
    enabled: _0x38e775,
  };
  const _0x2c74fc = {
    globalHotkey: _0x4e2505,
  };
  _0x2b13c1.setSettings(_0x2c74fc);
  const _0x464e65 = zr(Ur, Or, _0x38e775);
  const _0x21fd60 = {
    showOk: _0x464e65.showOk,
    newOk: _0x464e65.newOk,
  };
  return _0x21fd60;
});
gs(
  "settings:addPermissionRule",
  async (_0x1ebfa7, { tool: _0x4e3764, action: _0x3aab9e }) => {
    if (!pr) {
      return !1;
    }
    const _0x3cb8ed = pr.getSettings();
    const _0x53b302 = _0x3cb8ed?.permissionRules ?? [];
    if (
      !_0x53b302.some(
        (_0xff064f) =>
          _0xff064f.tool === _0x4e3764 && _0xff064f.action === "allow",
      )
    ) {
      await pr.setSettings({
        ..._0x3cb8ed,
        permissionRules: [
          ..._0x53b302,
          {
            tool: _0x4e3764,
            action: "allow",
          },
        ],
      });
    }
    return !0;
  },
);
const io = process.platform === "win32";
function co(_0x4369f8) {
  let _0x4481ac = t.normalize(t.resolve(_0x4369f8)).normalize("NFC");
  for (
    io && (_0x4481ac = _0x4481ac.replace(/\//g, "\\").toLowerCase());
    _0x4481ac.length > 1 &&
    (_0x4481ac.endsWith("\\") || _0x4481ac.endsWith("/"));
  ) {
    _0x4481ac = _0x4481ac.slice(0, -1);
  }
  return _0x4481ac;
}
function lo(_0x4cfd45, _0x2822a3) {
  const _0x12d243 = co(_0x4cfd45);
  const _0x2afc6e = co(_0x2822a3);
  return (
    _0x12d243 === _0x2afc6e ||
    (io ? ["\\", "/"] : [t.sep, "/"]).some((_0x217f3) =>
      _0x12d243.startsWith(_0x2afc6e + _0x217f3),
    )
  );
}
gs("coding:getRuns", async (_0x586c91, { sessionId: _0x365e1a }) => {
  const _0x4ebd92 = {
    ok: !1,
    error: "AGENT_NOT_READY",
  };
  if (!pr) {
    return _0x4ebd92;
  }
  try {
    return {
      ok: !0,
      projection: pr.getCodingRunProjection(_0x365e1a),
    };
  } catch (_0x399e47) {
    console.error("[coding:getRuns] failed:", _0x399e47);
    return {
      ok: !1,
      error: _0x399e47?.message ?? String(_0x399e47),
    };
  }
});
gs(
  "coding:getVerificationReport",
  async (_0x47f4e2, { sessionId: _0x4e0c85, artifactId: _0x54dfe5 }) => {
    const _0x2bd379 = {
      ok: !1,
      error: "AGENT_NOT_READY",
    };
    if (!pr) {
      return _0x2bd379;
    }
    try {
      return {
        ok: !0,
        xml: await pr.getCodingVerificationReport(_0x4e0c85, _0x54dfe5),
      };
    } catch (_0x571c92) {
      console.error("[coding:getVerificationReport] failed:", _0x571c92);
      return {
        ok: !1,
        error: _0x571c92?.message ?? String(_0x571c92),
      };
    }
  },
);
gs(
  "coding:rerunVerification",
  async (_0x2f914e, { sessionId: _0x11884b, taskId: _0x4a5d5b }) => {
    const _0x1d173b = {
      ok: !1,
      error: "AGENT_NOT_READY",
    };
    if (!pr) {
      return _0x1d173b;
    }
    try {
      return {
        ok: !0,
        projection: await pr.rerunCodingRunVerification(_0x11884b, _0x4a5d5b),
      };
    } catch (_0x34484a) {
      console.error("[coding:rerunVerification] failed:", _0x34484a);
      return {
        ok: !1,
        error: _0x34484a?.message ?? String(_0x34484a),
      };
    }
  },
);
gs(
  "coding:pause",
  async (_0x2d155a, { sessionId: _0x584352, taskId: _0x1e883a }) => {
    const _0x552d5f = {
      ok: !1,
      error: "AGENT_NOT_READY",
    };
    if (!pr) {
      return _0x552d5f;
    }
    try {
      return {
        ok: !0,
        projection: await pr.pauseCodingRun(_0x584352, _0x1e883a),
      };
    } catch (_0x38954c) {
      console.error("[coding:pause] failed:", _0x38954c);
      return {
        ok: !1,
        error: _0x38954c?.message ?? String(_0x38954c),
      };
    }
  },
);
gs(
  "coding:resume",
  async (_0x20334a, { sessionId: _0x18d72d, taskId: _0x5cb631 }) => {
    const _0x94d635 = {
      ok: !1,
      error: "AGENT_NOT_READY",
    };
    if (!pr) {
      return _0x94d635;
    }
    try {
      return {
        ok: !0,
        projection: await pr.resumeCodingRun(_0x18d72d, _0x5cb631),
      };
    } catch (_0x2afb94) {
      console.error("[coding:resume] failed:", _0x2afb94);
      return {
        ok: !1,
        error: _0x2afb94?.message ?? String(_0x2afb94),
      };
    }
  },
);
gs(
  "coding:rollback",
  async (_0x36692c, { sessionId: _0x2d903f, taskId: _0x233b90 }) => {
    const _0x54a994 = {
      ok: !1,
      error: "AGENT_NOT_READY",
    };
    if (!pr) {
      return _0x54a994;
    }
    try {
      const _0x3daf95 = await pr.rollbackCodingRun(_0x2d903f, _0x233b90);
      const _0x2efe6e = {
        ok: !0,
        projection: _0x3daf95.projection,
        restoredFileCount: _0x3daf95.restoredFiles.length,
      };
      return _0x2efe6e;
    } catch (_0x5d1741) {
      console.error("[coding:rollback] failed:", _0x5d1741);
      return {
        ok: !1,
        error: _0x5d1741?.message ?? String(_0x5d1741),
      };
    }
  },
);
gs(
  "workspace:listDir",
  async (_0x1f9c7c, { sessionId: _0x9e77dd, relativePath: _0x9caa72 }) => {
    const _0x10e6f7 = pr?.resolveSessionWorkdir(_0x9e77dd) ?? "";
    if (!_0x10e6f7) {
      return [];
    }
    const { readdir: _0x5b3491, lstat: _0x23b4e9 } = require("fs/promises");
    const { join: _0x399860, relative: _0x13cc6d } = require("path");
    const { assertSafeExistingPath: _0x5b90e7 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x4afaf0) => _0x4afaf0.safeWritePath);
    const _0x267aed = _0x9caa72 ? _0x399860(_0x10e6f7, _0x9caa72) : _0x10e6f7;
    if (!lo(_0x267aed, _0x10e6f7)) {
      return [];
    }
    try {
      await _0x5b90e7(_0x267aed, [_0x10e6f7]);
      const _0x47770e = {
        withFileTypes: !0,
      };
      const _0x2b1d2a = await _0x5b3491(_0x267aed, _0x47770e);
      const _0x5082cd = [];
      for (const _0x33ed4d of _0x2b1d2a) {
        if (_0x33ed4d.name.startsWith(".") && _0x33ed4d.name !== ".gitignore") {
          continue;
        }
        const _0x59b86e = _0x399860(_0x267aed, _0x33ed4d.name);
        const _0xb741dc = _0x13cc6d(_0x10e6f7, _0x59b86e);
        const _0x5f2480 = _0x33ed4d.isDirectory();
        let _0x29302c;
        if (!_0x5f2480) {
          try {
            _0x29302c = (await _0x23b4e9(_0x59b86e)).size;
          } catch {}
        }
        const _0x4f8976 = {
          name: _0x33ed4d.name,
          path: _0xb741dc,
          isDir: _0x5f2480,
          size: _0x29302c,
        };
        _0x5082cd.push(_0x4f8976);
      }
      _0x5082cd.sort((_0x240c65, _0x3e0c1a) =>
        _0x240c65.isDir !== _0x3e0c1a.isDir
          ? _0x240c65.isDir
            ? -1
            : 1
          : _0x240c65.name.localeCompare(_0x3e0c1a.name),
      );
      return _0x5082cd;
    } catch {
      return [];
    }
  },
);
gs(
  "workspace:readFile",
  async (_0x120905, { sessionId: _0x4687dc, relativePath: _0x1422b2 }) => {
    const _0x46da31 = pr?.resolveSessionWorkdir(_0x4687dc) ?? "";
    if (!_0x46da31) {
      return {
        error: "no workspace",
      };
    }
    const { join: _0x3e58da } = require("path");
    const { readFile: _0x5bcc65 } = require("fs/promises");
    const { assertSafeExistingPath: _0x580ced } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x445bb0) => _0x445bb0.safeWritePath);
    const _0x16a1a4 = _0x3e58da(_0x46da31, _0x1422b2);
    if (!lo(_0x16a1a4, _0x46da31)) {
      return {
        error: "path traversal",
      };
    }
    try {
      await _0x580ced(_0x16a1a4, [_0x46da31]);
      return {
        content: await _0x5bcc65(_0x16a1a4, "utf-8"),
      };
    } catch (_0x2728b9) {
      const _0x5e4292 = {
        error: _0x2728b9.message,
      };
      return _0x5e4292;
    }
  },
);
gs("fs:readFileBase64", async (_0x34acd1, { absPath: _0x2cf5a5 }) => {
  const { readFile: _0x57b3bd } = require("fs/promises");
  const { homedir: _0x479ce0 } = require("os");
  const { assertSafeLocalImageRead: _0x20004b } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x2ca2d8) => _0x2ca2d8.safeLocalImageRead);
  const _0x2e3061 = _0x2cf5a5.startsWith("~/")
    ? _0x2cf5a5.replace("~", _0x479ce0())
    : _0x2cf5a5;
  try {
    const _0x6d9190 = await _0x20004b(_0x2e3061, [i.getAliceDir()]);
    const _0x3f4f55 = await _0x57b3bd(_0x6d9190);
    const _0x88e8c4 =
      {
        png: "image/png",
        jpg: "image/jpeg",
        jpeg: "image/jpeg",
        gif: "image/gif",
        webp: "image/webp",
        svg: "image/svg+xml",
        bmp: "image/bmp",
        ico: "image/x-icon",
      }[_0x6d9190.split(".").pop()?.toLowerCase() ?? ""] ??
      "application/octet-stream";
    return {
      data: _0x3f4f55.toString("base64"),
      mime: _0x88e8c4,
    };
  } catch (_0xbd028d) {
    const _0x2e601c = {
      error: _0xbd028d.message,
    };
    return _0x2e601c;
  }
});
gs(
  "workspace:readFileBase64",
  async (_0x58928f, { sessionId: _0x504e6b, relativePath: _0x5ea23d }) => {
    const _0x766487 = pr?.resolveSessionWorkdir(_0x504e6b) ?? "";
    if (!_0x766487) {
      return {
        error: "no workspace",
      };
    }
    const { join: _0x3b88e7 } = require("path");
    const { readFile: _0x76c47c } = require("fs/promises");
    const { assertSafeExistingPath: _0x13b0d2 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x5da6e8) => _0x5da6e8.safeWritePath);
    const _0x1ca70e = _0x3b88e7(_0x766487, _0x5ea23d);
    if (!lo(_0x1ca70e, _0x766487)) {
      return {
        error: "path traversal",
      };
    }
    try {
      await _0x13b0d2(_0x1ca70e, [_0x766487]);
      const _0x18883d = await _0x76c47c(_0x1ca70e);
      return {
        data:
          "data:" +
          ({
            png: "image/png",
            jpg: "image/jpeg",
            jpeg: "image/jpeg",
            gif: "image/gif",
            webp: "image/webp",
            svg: "image/svg+xml",
            bmp: "image/bmp",
            ico: "image/x-icon",
          }[_0x5ea23d.split(".").pop()?.toLowerCase() ?? ""] ??
            "application/octet-stream") +
          ";base64," +
          _0x18883d.toString("base64"),
      };
    } catch (_0x470182) {
      const _0x2cd2da = {
        error: _0x470182.message,
      };
      return _0x2cd2da;
    }
  },
);
gs(
  "workspace:revealInFinder",
  async (_0x564ed9, { sessionId: _0x34295c, relativePath: _0x3f194c }) => {
    const _0x47c61b = pr?.resolveSessionWorkdir(_0x34295c) ?? "";
    const _0x1c41e5 = {
      ok: !1,
      error: "no workspace",
    };
    if (!_0x47c61b) {
      return _0x1c41e5;
    }
    const { join: _0x4aa3aa } = require("path");
    const { assertSafeExistingPath: _0x57054f } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x47adf3) => _0x47adf3.safeWritePath);
    const _0x526dd2 = _0x4aa3aa(_0x47c61b, _0x3f194c);
    const _0x1d7d59 = {
      ok: !1,
      error: "path traversal",
    };
    if (!lo(_0x526dd2, _0x47c61b)) {
      return _0x1d7d59;
    }
    try {
      await _0x57054f(_0x526dd2, [_0x47c61b]);
      e.shell.showItemInFolder(_0x526dd2);
      return {
        ok: !0,
      };
    } catch (_0x48f8c9) {
      const _0x10f36e = {
        ok: !1,
        error: _0x48f8c9.message,
      };
      return _0x10f36e;
    }
  },
);
gs(
  "workspace:deleteFile",
  async (_0x264c7e, { sessionId: _0x411da3, relativePath: _0x2e7633 }) => {
    const _0x5c48cc = pr?.resolveSessionWorkdir(_0x411da3) ?? "";
    const _0x390a8d = {
      ok: !1,
      error: "no workspace",
    };
    if (!_0x5c48cc) {
      return _0x390a8d;
    }
    const { join: _0x293a4b } = require("path");
    const { stat: _0x1770df } = require("fs/promises");
    const { assertSafeExistingPath: _0x4b0068 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2acea7) => _0x2acea7.safeWritePath);
    const _0x3891ec = _0x293a4b(_0x5c48cc, _0x2e7633);
    if (lo(_0x3891ec, _0x5c48cc)) {
      return i.withSessionWorkspaceLock(_0x411da3, async () => {
        try {
          await _0x4b0068(_0x3891ec, [_0x5c48cc]);
          if ((await _0x1770df(_0x3891ec)).isDirectory()) {
            await pr?.assertCodingWorkspaceDirectoryMutationAllowed(_0x411da3);
            await e.shell.trashItem(_0x3891ec);
            return {
              ok: true,
            };
          }
          if (!(await i.trackEdit(_0x411da3, _0x3891ec, _0x5c48cc))) {
            throw new Error("FileHistory backup failed; delete aborted");
          }
          await pr?.recordCodingWorkspaceFileBeforeWrite(_0x411da3, _0x3891ec);
          await e.shell.trashItem(_0x3891ec);
          return {
            ok: true,
          };
        } catch (_0x1279ff) {
          const _0xd91380 = {
            ok: false,
            error: _0x1279ff.message,
          };
          return _0xd91380;
        }
      });
    } else {
      return {
        ok: false,
        error: "path traversal",
      };
    }
  },
);
gs(
  "workspace:rename",
  async (
    _0x17163d,
    { sessionId: _0x15df57, relativePath: _0x448302, newName: _0x443f19 },
  ) => {
    const _0x254991 = pr?.resolveSessionWorkdir(_0x15df57) ?? "";
    const _0x58b861 = {
      ok: !1,
      error: "no workspace",
    };
    if (!_0x254991) {
      return _0x58b861;
    }
    const _0x1f27e3 = require("path");
    const { rename: _0x13ee79, stat: _0x277755 } = require("fs/promises");
    const {
      assertSafeExistingPath: _0x444fd4,
      assertSafeWritePath: _0x34470b,
    } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x459f8e) => _0x459f8e.safeWritePath);
    const _0x31714a = _0x1f27e3.join(_0x254991, _0x448302);
    const _0x2e0f4e = _0x1f27e3.join(_0x1f27e3.dirname(_0x31714a), _0x443f19);
    const _0x36424f = {
      ok: !1,
      error: "path traversal",
    };
    if (lo(_0x31714a, _0x254991) && lo(_0x2e0f4e, _0x254991)) {
      return i.withSessionWorkspaceLock(_0x15df57, async () => {
        try {
          await _0x444fd4(_0x31714a, [_0x254991]);
          await _0x34470b(_0x2e0f4e, [_0x254991]);
          if ((await _0x277755(_0x31714a)).isDirectory()) {
            await pr?.assertCodingWorkspaceDirectoryMutationAllowed(_0x15df57);
            await _0x13ee79(_0x31714a, _0x2e0f4e);
            return {
              ok: true,
              newPath: _0x1f27e3.relative(_0x254991, _0x2e0f4e),
            };
          }
          for (const _0x132957 of [_0x31714a, _0x2e0f4e]) {
            if (!(await i.trackEdit(_0x15df57, _0x132957, _0x254991))) {
              throw new Error("FileHistory backup failed; rename aborted");
            }
            await pr?.recordCodingWorkspaceFileBeforeWrite(
              _0x15df57,
              _0x132957,
            );
          }
          await _0x13ee79(_0x31714a, _0x2e0f4e);
          return {
            ok: true,
            newPath: _0x1f27e3.relative(_0x254991, _0x2e0f4e),
          };
        } catch (_0xc99fc4) {
          const _0x3c6bef = {
            ok: false,
            error: _0xc99fc4.message,
          };
          return _0x3c6bef;
        }
      });
    } else {
      return _0x36424f;
    }
  },
);
gs(
  "workspace:createDir",
  async (_0x237293, { sessionId: _0x13834b, relativePath: _0x5ac71d }) => {
    const _0x17c664 = pr?.resolveSessionWorkdir(_0x13834b) ?? "";
    const _0x55c319 = {
      ok: !1,
      error: "no workspace",
    };
    if (!_0x17c664) {
      return _0x55c319;
    }
    const { join: _0x2defa1 } = require("path");
    const { mkdir: _0xb06bd8 } = require("fs/promises");
    const { assertSafeWritePath: _0x2b6842 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x252250) => _0x252250.safeWritePath);
    const _0x49b2ea = _0x2defa1(_0x17c664, _0x5ac71d);
    const _0x44e117 = {
      ok: !1,
      error: "path traversal",
    };
    if (lo(_0x49b2ea, _0x17c664)) {
      return i.withSessionWorkspaceLock(_0x13834b, async () => {
        try {
          await pr?.assertCodingWorkspaceDirectoryMutationAllowed(_0x13834b);
          await _0x2b6842(_0x49b2ea, [_0x17c664]);
          await _0xb06bd8(_0x49b2ea, {
            recursive: true,
          });
          return {
            ok: true,
          };
        } catch (_0x1cac34) {
          const _0x449f7b = {
            ok: false,
            error: _0x1cac34.message,
          };
          return _0x449f7b;
        }
      });
    } else {
      return _0x44e117;
    }
  },
);
gs(
  "workspace:createFile",
  async (_0x57d55f, { sessionId: _0x9a758d, relativePath: _0x31291a }) => {
    const _0x14bd43 = pr?.resolveSessionWorkdir(_0x9a758d) ?? "";
    const _0x45652c = {
      ok: !1,
      error: "no workspace",
    };
    if (!_0x14bd43) {
      return _0x45652c;
    }
    const { join: _0x33ef8c } = require("path");
    const { writeFile: _0x5b19b4 } = require("fs/promises");
    const { assertSafeWritePath: _0x1d8f9d } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x34affa) => _0x34affa.safeWritePath);
    const _0x3ec404 = _0x33ef8c(_0x14bd43, _0x31291a);
    if (lo(_0x3ec404, _0x14bd43)) {
      return i.withSessionWorkspaceLock(_0x9a758d, async () => {
        try {
          await _0x1d8f9d(_0x3ec404, [_0x14bd43]);
          if (!(await i.trackEdit(_0x9a758d, _0x3ec404, _0x14bd43))) {
            throw new Error("FileHistory backup failed; create aborted");
          }
          await pr?.recordCodingWorkspaceFileBeforeWrite(_0x9a758d, _0x3ec404);
          await _0x5b19b4(_0x3ec404, "", {
            flag: "wx",
          });
          return {
            ok: true,
          };
        } catch (_0x4ff77b) {
          const _0x331d8c = {
            ok: false,
            error: _0x4ff77b.message,
          };
          return _0x331d8c;
        }
      });
    } else {
      return {
        ok: false,
        error: "path traversal",
      };
    }
  },
);
gs(
  "workspace:getAbsolutePath",
  async (_0x30d39d, { sessionId: _0x58ecaa, relativePath: _0x49c861 }) => {
    const _0x2c4af1 = pr?.resolveSessionWorkdir(_0x58ecaa) ?? "";
    if (!_0x2c4af1) {
      return "";
    }
    const { join: _0x5c3392 } = require("path");
    return _0x5c3392(_0x2c4af1, _0x49c861);
  },
);
gs(
  "workspace:writeFile",
  async (
    _0x5ac463,
    {
      sessionId: _0x493360,
      relativePath: _0x365d9e,
      content: _0x1ff420,
      expectedMtimeMs: _0x122385,
      expectedSha256: _0x2f0336,
    },
  ) => {
    const _0x44fd69 = pr?.resolveSessionWorkdir(_0x493360) ?? "";
    const _0x58fcd5 = {
      ok: !1,
      error: "no workspace",
    };
    if (!_0x44fd69) {
      return _0x58fcd5;
    }
    const { join: _0x48ed0d } = require("path");
    const {
      writeFile: _0x44379c,
      rename: _0x275163,
      unlink: _0x2cd026,
      stat: _0x551324,
    } = require("fs/promises");
    const { randomBytes: _0x2fb2a6 } = require("crypto");
    const { assertSafeWritePath: _0x306791 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x18cc44) => _0x18cc44.safeWritePath);
    const _0x1c2686 = _0x48ed0d(_0x44fd69, _0x365d9e);
    const _0x324551 = {
      ok: !1,
      error: "path traversal",
    };
    if (lo(_0x1c2686, _0x44fd69)) {
      return i.withSessionWorkspaceLock(_0x493360, async () => {
        try {
          await _0x306791(_0x1c2686, [_0x44fd69]);
          if (_0x2f0336 !== undefined && !/^[a-f0-9]{64}$/u.test(_0x2f0336)) {
            throw new Error("invalid expected SHA-256");
          }
          const _0x5e6b95 = await i.readWorkspaceFileVersion(_0x1c2686);
          if (
            i.isWorkspaceFileVersionConflict(_0x5e6b95, _0x122385, _0x2f0336)
          ) {
            return {
              ok: false,
              conflict: true,
              currentMtimeMs: _0x5e6b95?.mtimeMs,
              error: "file changed externally",
            };
          }
          if (!(await i.trackEdit(_0x493360, _0x1c2686, _0x44fd69))) {
            throw new Error("FileHistory backup failed; save aborted");
          }
          await pr?.recordCodingWorkspaceFileBeforeWrite(_0x493360, _0x1c2686);
          const _0x29fb71 =
            _0x1c2686 + "." + _0x2fb2a6(4).toString("hex") + ".tmp";
          try {
            await _0x44379c(_0x29fb71, _0x1ff420, "utf-8");
            await _0x306791(_0x1c2686, [_0x44fd69]);
            const _0x490876 = await i.readWorkspaceFileVersion(_0x1c2686);
            if (
              i.isWorkspaceFileVersionConflict(_0x490876, _0x122385, _0x2f0336)
            ) {
              await _0x2cd026(_0x29fb71).catch(() => {});
              return {
                ok: false,
                conflict: true,
                currentMtimeMs: _0x490876?.mtimeMs,
                error: "file changed externally",
              };
            }
            await _0x275163(_0x29fb71, _0x1c2686);
          } catch (_0x47f8ad) {
            _0x2cd026(_0x29fb71).catch(() => {});
            throw _0x47f8ad;
          }
          return {
            ok: true,
            mtimeMs: (await _0x551324(_0x1c2686)).mtimeMs,
          };
        } catch (_0x5d4317) {
          console.error("[workspace:writeFile] failed:", _0x5d4317);
          return {
            ok: false,
            error: _0x5d4317.message,
          };
        }
      });
    } else {
      return _0x324551;
    }
  },
);
gs(
  "workspace:statFile",
  async (_0x166759, { sessionId: _0x5da634, relativePath: _0x215ddd }) => {
    const _0x4dfce6 = pr?.resolveSessionWorkdir(_0x5da634) ?? "";
    const _0x26a610 = {
      ok: !1,
      error: "no workspace",
    };
    if (!_0x4dfce6) {
      return _0x26a610;
    }
    const { join: _0x17a248 } = require("path");
    const { stat: _0x10b486 } = require("fs/promises");
    const { assertSafeExistingPath: _0x1e911f } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x3d58b6) => _0x3d58b6.safeWritePath);
    const _0x302346 = _0x17a248(_0x4dfce6, _0x215ddd);
    if (!lo(_0x302346, _0x4dfce6)) {
      return {
        ok: !1,
        error: "path traversal",
      };
    }
    try {
      await _0x1e911f(_0x302346, [_0x4dfce6]);
      const _0x276664 = await _0x10b486(_0x302346);
      const _0x521c8a = {
        ok: !0,
        exists: !0,
        mtimeMs: _0x276664.mtimeMs,
        size: _0x276664.size,
      };
      return _0x521c8a;
    } catch (_0x4f6165) {
      const _0x502da7 = {
        ok: !0,
        exists: !1,
      };
      if (_0x4f6165.code === "ENOENT") {
        return _0x502da7;
      } else {
        return {
          ok: false,
          error: _0x4f6165.message,
        };
      }
    }
  },
);
const uo = ".alice/review-state.yaml";
function ho(_0x35c61d) {
  if (_0x35c61d === "~" || _0x35c61d.startsWith("~/")) {
    const { homedir: _0x11561f } = require("os");
    return _0x35c61d.replace(/^~/, _0x11561f());
  }
  return _0x35c61d;
}
gs(
  "editorReview:saveState",
  async (_0x1328cf, { sessionId: _0x5104e8, content: _0x177806 }) => {
    const _0x5cc2a9 = pr?.resolveSessionWorkdir(_0x5104e8) ?? "";
    const _0x438783 = {
      ok: !1,
      error: "no workspace",
    };
    if (!_0x5cc2a9) {
      return _0x438783;
    }
    const { join: _0x431154, dirname: _0x51d423 } = require("path");
    const {
      writeFile: _0x3b95b5,
      rename: _0x2ffb71,
      unlink: _0xacc3b4,
      mkdir: _0x14d563,
    } = require("fs/promises");
    const { randomBytes: _0x3e6b82 } = require("crypto");
    const { assertSafeWritePath: _0x27ee48 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x1d1fb0) => _0x1d1fb0.safeWritePath);
    const _0x74283c = _0x431154(_0x5cc2a9, uo);
    const _0x36e986 = {
      ok: !1,
      error: "path traversal",
    };
    if (!lo(_0x74283c, _0x5cc2a9)) {
      return _0x36e986;
    }
    try {
      await _0x27ee48(_0x74283c, [_0x5cc2a9]);
      await _0x14d563(_0x51d423(_0x74283c), {
        recursive: !0,
      });
      const _0x237e2d = _0x74283c + "." + _0x3e6b82(4).toString("hex") + ".tmp";
      try {
        await _0x27ee48(_0x237e2d, [_0x5cc2a9]);
        await _0x3b95b5(_0x237e2d, _0x177806, "utf-8");
        await _0x27ee48(_0x74283c, [_0x5cc2a9]);
        await _0x2ffb71(_0x237e2d, _0x74283c);
      } catch (_0xe83535) {
        _0xacc3b4(_0x237e2d).catch(() => {});
        throw _0xe83535;
      }
      const _0x502579 = {
        ok: !0,
      };
      return _0x502579;
    } catch (_0x117701) {
      console.error("[editorReview:saveState] failed:", _0x117701);
      return {
        ok: !1,
        error: _0x117701.message,
      };
    }
  },
);
gs("editorReview:loadState", async (_0x536987, { sessionId: _0x595dc8 }) => {
  const _0x4375dd = pr?.resolveSessionWorkdir(_0x595dc8) ?? "";
  const _0x4665ca = {
    ok: !1,
    error: "no workspace",
  };
  if (!_0x4375dd) {
    return _0x4665ca;
  }
  const { join: _0x23290e } = require("path");
  const { readFile: _0x41f3d4 } = require("fs/promises");
  const { assertSafeExistingPath: _0x4ac939 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x3e73cc) => _0x3e73cc.safeWritePath);
  const _0x21b0ca = _0x23290e(_0x4375dd, uo);
  if (!lo(_0x21b0ca, _0x4375dd)) {
    return {
      ok: !1,
      error: "path traversal",
    };
  }
  try {
    await _0x4ac939(_0x21b0ca, [_0x4375dd]);
    return {
      ok: !0,
      content: await _0x41f3d4(_0x21b0ca, "utf-8"),
    };
  } catch (_0x5339af) {
    const _0x4a3813 = {
      ok: !0,
      content: null,
    };
    if (_0x5339af.code === "ENOENT") {
      return _0x4a3813;
    } else {
      console.error("[editorReview:loadState] failed:", _0x5339af);
      return {
        ok: false,
        error: _0x5339af.message,
      };
    }
  }
});
gs("memory:getAliceMd", async (_0x3e5184, { workdir: _0x1706c0 }) =>
  pr?.getAliceMd(ho(_0x1706c0)),
);
gs(
  "memory:setAliceMd",
  async (_0x559595, { workdir: _0x5779e5, content: _0x2042be }) =>
    pr?.setAliceMd(ho(_0x5779e5), _0x2042be),
);
gs("memory:getSessions", async () => {
  const _0x256994 = pr?.getSessionMemories();
  if (_0x256994) {
    return ys(_0x256994, "memory:getSessions");
  } else {
    return _0x256994;
  }
});
gs(
  "memory:vectorSearch",
  async (
    _0xe26ac9,
    { query: _0x1c3c2e, topK: _0x1c71e9, sessionId: _0x124a79 },
  ) => pr?.vectorSearch(_0x1c3c2e, _0x1c71e9, _0x124a79),
);
gs("userMemory:read", async (_0x1abaf5, { type: _0x451c78 }) => {
  const { readUserMemory: _0x26f96f, readAllUserMemory: _0xb9cdbc } =
    await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x4e6236) => _0x4e6236.userMemory);
  if (_0x451c78) {
    return _0x26f96f(_0x451c78);
  } else {
    return _0xb9cdbc();
  }
});
gs(
  "userMemory:update",
  async (_0x2d97fe, { type: _0x1d43dd, content: _0x281045 }) => {
    const { updateUserMemory: _0x5010fa } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0xe6c451) => _0xe6c451.userMemory);
    return _0x5010fa(_0x1d43dd, _0x281045);
  },
);
gs("userMemory:listVersions", async (_0x2952b1, { type: _0x28db2c }) => {
  const { listVersions: _0x2d3f20 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x345633) => _0x345633.userMemory);
  return _0x2d3f20(_0x28db2c);
});
gs(
  "userMemory:restoreVersion",
  async (_0x5ae847, { type: _0x537c4e, versionFilename: _0xe8fad9 }) => {
    const { restoreVersion: _0xc8214d } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x4e5396) => _0x4e5396.userMemory);
    return _0xc8214d(_0x537c4e, _0xe8fad9);
  },
);
gs("userMemory:clear", async (_0x20f15b, { type: _0x22af1d }) => {
  const { clearUserMemory: _0x1085bb } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x208d1a) => _0x208d1a.userMemory);
  return _0x1085bb(_0x22af1d);
});
gs("userMemoryV2:list", async (_0x3a4dfe, { type: _0x47d29f } = {}) => {
  const _0x4a1e4e = pr?.getUserMemorySystem();
  if (_0x4a1e4e) {
    return _0x4a1e4e.list(_0x47d29f);
  } else {
    return [];
  }
});
gs(
  "userMemoryV2:smartAdd",
  async (_0x9fb7f1, { type: _0x3daf7a, content: _0x6cb25e }) => {
    const _0x20676e = pr?.getUserMemorySystem();
    if (_0x20676e) {
      return _0x20676e.smartAdd(_0x3daf7a, _0x6cb25e, "explicit");
    } else {
      return {
        action: "SKIP",
        error: "UserMemorySystem not ready",
      };
    }
  },
);
gs(
  "userMemoryV2:update",
  async (_0x48f345, { id: _0x286321, content: _0x28e6cc }) => {
    const _0x69833e = pr?.getUserMemorySystem();
    return !!_0x69833e && _0x69833e.update(_0x286321, _0x28e6cc);
  },
);
gs("userMemoryV2:archive", async (_0x3c9b67, { id: _0x284e80 }) => {
  const _0x765924 = pr?.getUserMemorySystem();
  return !!_0x765924 && _0x765924.archive(_0x284e80);
});
gs(
  "userMemoryV2:search",
  async (_0xdefad0, { query: _0x6a4b76, type: _0x32e8f7, topK: _0x21f05a }) => {
    const _0x567f1e = pr?.getUserMemorySystem();
    const _0x3e8e5a = {
      type: _0x32e8f7,
      topK: _0x21f05a,
    };
    if (_0x567f1e) {
      return _0x567f1e.search(_0x6a4b76, _0x3e8e5a);
    } else {
      return [];
    }
  },
);
gs("userMemoryV2:stats", async () => {
  const _0x49b9c2 = pr?.getUserMemorySystem();
  if (_0x49b9c2) {
    return _0x49b9c2.getStats();
  } else {
    return {
      total: 0,
      active: 0,
      archived: 0,
      byType: {},
    };
  }
});
gs("userMemoryV2:dedup", async () => {
  const _0x54fcaa = pr?.getUserMemorySystem();
  if (_0x54fcaa) {
    return {
      removed: _0x54fcaa.dedup(),
    };
  } else {
    return {
      removed: 0,
    };
  }
});
gs("userMemoryV2:reorganize", async (_0x4ca685) => {
  console.log("[IPC] userMemoryV2:reorganize called");
  const _0x3228a1 = pr?.getUserMemorySystem();
  if (!_0x3228a1) {
    console.log("[IPC] userMemoryV2:reorganize: UserMemorySystem not ready");
    return {
      success: !1,
      error: "UserMemorySystem not ready",
    };
  }
  try {
    const _0x365f2d = _0x4ca685.sender;
    console.log("[IPC] userMemoryV2:reorganize: calling sys.reorganize()...");
    const _0x2c5fa5 = await _0x3228a1.reorganize((_0x202961) => {
      console.log("[IPC] userMemoryV2:reorganize progress:", _0x202961);
      if (!_0x365f2d.isDestroyed()) {
        _0x365f2d.send("userMemoryV2:reorganize:progress", {
          msg: _0x202961,
        });
      }
    });
    console.log("[IPC] userMemoryV2:reorganize: done, count =", _0x2c5fa5);
    pr?.getMemorySyncService()
      ?.syncNow()
      .catch((_0x4b6c1f) =>
        console.warn("[IPC] reorganize post-sync failed:", _0x4b6c1f),
      );
    return {
      success: !0,
      count: _0x2c5fa5,
    };
  } catch (_0x242b0d) {
    console.error("[IPC] userMemoryV2:reorganize error:", _0x242b0d);
    return {
      success: !1,
      error: _0x242b0d.message ?? String(_0x242b0d),
    };
  }
});
gs("userMemoryV2:extractFromHistory", async (_0x557c38) => {
  const _0x40b9f1 = pr?.getUserMemorySystem();
  const _0x3f17a3 = {
    success: !1,
    error: "UserMemorySystem not ready",
  };
  if (!_0x40b9f1) {
    return _0x3f17a3;
  }
  const _0x545132 = {
    success: !1,
    error: "AgentRuntime not ready",
  };
  if (!pr) {
    return _0x545132;
  }
  const _0x5b0d2b = pr;
  try {
    const _0x53f1d6 = _0x557c38.sender;
    const _0x931db7 = await _0x40b9f1.extractFromAllSessions(
      () => {
        const _0x57fc60 = _0x5b0d2b.listSessions(99999, 0);
        const _0x3a6617 = _0x5b0d2b.listArchivedSessions();
        const _0x49bd03 = new Set();
        return [..._0x57fc60, ..._0x3a6617].filter(
          (_0x308452) =>
            !_0x49bd03.has(_0x308452.id) &&
            (_0x49bd03.add(_0x308452.id), !_0x308452.metadata?.ephemeral),
        );
      },
      (_0x572ebf) => _0x5b0d2b.getMessages(_0x572ebf, 300),
      (_0x1a0097) => {
        const _0x390767 = {
          msg: _0x1a0097,
        };
        if (!_0x53f1d6.isDestroyed()) {
          _0x53f1d6.send("userMemoryV2:extractFromHistory:progress", _0x390767);
        }
      },
      0,
    );
    pr?.getMemorySyncService()
      ?.syncNow()
      .catch((_0xdaf110) =>
        console.warn("[IPC] extractFromHistory post-sync failed:", _0xdaf110),
      );
    return {
      success: !0,
      count: _0x931db7,
    };
  } catch (_0x1bae37) {
    console.error("[IPC] userMemoryV2:extractFromHistory error:", _0x1bae37);
    return {
      success: !1,
      error: _0x1bae37.message ?? String(_0x1bae37),
    };
  }
});
gs("userMemoryV2:listSnapshots", async () => {
  const _0x3f2a08 = pr?.getUserMemorySystem();
  if (_0x3f2a08) {
    return _0x3f2a08.listSnapshots();
  } else {
    return [];
  }
});
gs(
  "userMemoryV2:restoreSnapshot",
  async (_0x586360, { filename: _0x534e56 }) => {
    const _0x535592 = pr?.getUserMemorySystem();
    const _0x2e4045 = {
      success: !1,
      error: "UserMemorySystem not ready",
    };
    if (_0x535592) {
      return _0x535592.restoreSnapshot(_0x534e56);
    } else {
      return _0x2e4045;
    }
  },
);
gs("userProfile:getAll", async () => {
  const { getUserProfile: _0x461095 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x55cc35) => _0x55cc35.UserProfile);
  return _0x461095().getAll();
});
gs("userProfile:getFieldDefs", async () => {
  const { getUserProfile: _0x15779a } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x48a8bb) => _0x48a8bb.UserProfile);
  return _0x15779a().getFieldDefs();
});
gs("userProfile:getFilledFields", async () => {
  const { getUserProfile: _0x330b53 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x49dbc8) => _0x49dbc8.UserProfile);
  return _0x330b53().getFilledFields();
});
gs("userProfile:get", async (_0x47857a, { key: _0x22021f }) => {
  const { getUserProfile: _0x59fae6 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x1b5b96) => _0x1b5b96.UserProfile);
  return _0x59fae6().get(_0x22021f) ?? null;
});
gs("userProfile:getBatch", async (_0x97f121, { keys: _0x1a47d8 }) => {
  const { getUserProfile: _0x40a3fa } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x5289cd) => _0x5289cd.UserProfile);
  return _0x40a3fa().getBatch(_0x1a47d8);
});
gs(
  "userProfile:set",
  async (_0x29bd78, { key: _0x25c57e, value: _0x266fef }) => {
    const { getUserProfile: _0x5beb22 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x32f414) => _0x32f414.UserProfile);
    const _0x2be0c1 = _0x5beb22().setManual(_0x25c57e, _0x266fef);
    if (_0x25c57e === "nickname" && _0x266fef?.trim()) {
      Promise.resolve()
        .then(() => require("./chunks/OYf0NcKY.js"))
        .then((_0x41096f) => _0x41096f.miyangAuth)
        .then(({ syncMiyangNickname: _0x1aa326 }) => {
          _0x1aa326(_0x266fef).catch((_0x5bd870) =>
            console.warn("[userProfile:set] 米羊昵称同步异常:", _0x5bd870),
          );
        })
        .catch((_0x520762) =>
          console.warn("[userProfile:set] 加载 miyangAuth 失败:", _0x520762),
        );
    }
    return _0x2be0c1;
  },
);
gs("faceReading:respond", async (_0x793358, _0x9ad346) => {
  const _0x163e5b = {
    saved: !1,
  };
  if (!_0x9ad346?.save) {
    return _0x163e5b;
  }
  try {
    const { getUserProfile: _0x4625af } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x150827) => _0x150827.UserProfile);
    const _0x2669e6 = _0x4625af();
    const _0x3b9334 = [];
    if (_0x9ad346.mbti?.trim()) {
      _0x2669e6.setManual("mbti", _0x9ad346.mbti.trim());
      _0x3b9334.push("MBTI: " + _0x9ad346.mbti.trim());
    }
    if (_0x9ad346.traits?.trim()) {
      _0x2669e6.setManual("personality_traits", _0x9ad346.traits.trim());
      _0x3b9334.push("特质: " + _0x9ad346.traits.trim());
    }
    if (_0x9ad346.bazi?.trim()) {
      _0x2669e6.setManual("bazi", _0x9ad346.bazi.trim());
      _0x3b9334.push("八字: " + _0x9ad346.bazi.trim());
    }
    if (_0x9ad346.birthday?.trim()) {
      _0x2669e6.setManual("birthday", _0x9ad346.birthday.trim());
      _0x3b9334.push("生日: " + _0x9ad346.birthday.trim());
    }
    if (_0x3b9334.length > 0) {
      const _0xa4346d = pr?.getUserMemorySystem();
      if (_0xa4346d) {
        await _0xa4346d
          .smartAdd(
            "identity",
            "【相面画像】" + _0x3b9334.join("；"),
            "explicit",
          )
          .catch((_0x29bbd9) => {
            console.error(
              "[faceReading:respond] smartAdd identity 失败:",
              _0x29bbd9,
            );
          });
      }
    }
    console.log(
      "[faceReading:respond] 已落库: " +
        (_0x3b9334.join(" / ") || "(无有效字段)"),
    );
    return {
      saved: _0x3b9334.length > 0,
      fields: _0x3b9334,
    };
  } catch (_0x495668) {
    console.error("[faceReading:respond] 落库失败:", _0x495668);
    return {
      saved: !1,
      error: String(_0x495668?.message ?? _0x495668),
    };
  }
});
gs("userProfile:remove", async (_0xfb8f1b, { key: _0x3e21e7 }) => {
  const { getUserProfile: _0x59c0cd } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x2779d6) => _0x2779d6.UserProfile);
  return _0x59c0cd().removeManual(_0x3e21e7);
});
gs(
  "userProfile:addCustomField",
  async (_0x5c5bb5, { key: _0x75830a, label: _0x5780cd, value: _0xbce0a }) => {
    const { getUserProfile: _0xc5ff04 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x4a79b4) => _0x4a79b4.UserProfile);
    return _0xc5ff04().addCustomField(_0x75830a, _0x5780cd, _0xbce0a);
  },
);
gs("userProfile:clearAll", async () => {
  const { getUserProfile: _0x5e01a6 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x4a6834) => _0x4a6834.UserProfile);
  _0x5e01a6().clearAll();
  return {
    ok: !0,
  };
});
gs("userProfile:triggerDistill", async () => {
  const { getUserMemorySystem: _0xc500aa } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x1fe57e) => _0x1fe57e.UserMemorySystem);
  const _0x460409 = _0xc500aa();
  return !!_0x460409 && (await _0x460409.triggerProfileDistill(), !0);
});
gs("memorySync:getStatus", async () => {
  const _0x2aa4df = pr?.getMemorySyncService();
  const _0x30f1fe = {
    enabled: !1,
    memoryToken: "",
    memoryTokenFull: "",
    lastPushAt: 0,
    lastPullAt: 0,
    cloudUserId: "",
    deviceCount: 0,
  };
  if (_0x2aa4df) {
    return _0x2aa4df.getStatus();
  } else {
    return _0x30f1fe;
  }
});
gs("memorySync:enableNew", async () => {
  const _0x53d192 = pr?.getMemorySyncService();
  if (!_0x53d192) {
    throw new Error("MemorySyncService not initialized");
  }
  return _0x53d192.enableNew();
});
gs("memorySync:resume", async () => {
  const _0x3eb2bc = pr?.getMemorySyncService();
  if (!_0x3eb2bc) {
    throw new Error("MemorySyncService not initialized");
  }
  _0x3eb2bc.resume();
});
gs("memorySync:enableWithToken", async (_0x47d200, _0x5bcc66) => {
  const _0x45837d = pr?.getMemorySyncService();
  if (!_0x45837d) {
    throw new Error("MemorySyncService not initialized");
  }
  return _0x45837d.enableWithToken(_0x5bcc66);
});
gs("memorySync:disable", async () => {
  const _0x2dcf7a = pr?.getMemorySyncService();
  if (_0x2dcf7a) {
    _0x2dcf7a.disable();
  }
});
gs("memorySync:disableAndClear", async () => {
  const _0x19accc = pr?.getMemorySyncService();
  if (_0x19accc) {
    return {
      cleared: await _0x19accc.disableAndClear(),
    };
  } else {
    return {
      cleared: 0,
    };
  }
});
gs("memorySync:syncNow", async () => {
  const _0x23e806 = pr?.getMemorySyncService();
  if (!_0x23e806) {
    throw new Error("MemorySyncService not initialized");
  }
  return _0x23e806.syncNow();
});
gs("memorySync:getDevices", async () => {
  const _0x3680d8 = pr?.getMemorySyncService();
  if (!_0x3680d8) {
    throw new Error("MemorySyncService not initialized");
  }
  return _0x3680d8.apiGetDevices();
});
gs("memorySync:switchToken", async (_0x213e6f, _0x4ab953) => {
  const _0xb22358 = pr?.getMemorySyncService();
  if (!_0xb22358) {
    throw new Error("MemorySyncService not initialized");
  }
  return _0xb22358.switchToken(_0x4ab953);
});
gs("memorySync:regenerateToken", async () => {
  const _0x2f16b3 = pr?.getMemorySyncService();
  if (!_0x2f16b3) {
    throw new Error("MemorySyncService not initialized");
  }
  return _0x2f16b3.regenerateToken();
});
gs("aliceEmotion:getAll", async () => {
  const _0x1d81d4 = pr?.getAliceEmotionSystem();
  if (_0x1d81d4) {
    return _0x1d81d4.getAll();
  } else {
    return [];
  }
});
gs("data:hasOrphanData", async () => {
  const _0x5c2050 = pr?.getAliceEmotionSystem();
  const _0x5964f8 = pr?.getUserMemorySystem();
  return {
    diary: _0x5c2050?.hasOrphanData?.() ?? !1,
    memory: _0x5964f8?.hasOrphanData?.() ?? !1,
  };
});
gs("aliceEmotion:getSummary", async () => {
  const _0x394fab = pr?.getAliceEmotionSystem();
  if (_0x394fab) {
    return _0x394fab.getSummary();
  } else {
    return null;
  }
});
gs("aliceEmotion:refreshSummary", async () => {
  const _0x1474e3 = pr?.getAliceEmotionSystem();
  if (!_0x1474e3) {
    return null;
  }
  try {
    return await _0x1474e3.refreshSummary();
  } catch (_0x3f773f) {
    console.error("[IPC] aliceEmotion:refreshSummary error:", _0x3f773f);
    return null;
  }
});
gs("aliceEmotion:getStats", async () => {
  const _0x5a6ed6 = pr?.getAliceEmotionSystem();
  if (_0x5a6ed6) {
    return _0x5a6ed6.getStats();
  } else {
    return {
      total: 0,
      byCategory: {},
      bySentiment: {},
      positiveRatio: 0.5,
    };
  }
});
gs("skills:list", async (_0x93208d, { workdir: _0x4c389d } = {}) =>
  pr?.listSkills(_0x4c389d),
);
gs("skills:create", async (_0x2def6b, _0x33b179) => pr?.createSkill(_0x33b179));
gs("skills:update", async (_0x538ddf, _0x520a37) => pr?.updateSkill(_0x520a37));
gs("skills:delete", async (_0xfaab55, { filePath: _0x154190 }) =>
  pr?.deleteSkill(_0x154190),
);
gs("skills:importPackage", async () => {
  const _0x1368e4 = {
    ok: !1,
    error: "window unavailable",
  };
  if (!mr || mr.isDestroyed()) {
    return _0x1368e4;
  }
  const _0x207587 = await e.dialog.showOpenDialog(mr, {
    properties: ["openDirectory"],
  });
  const _0x590a6f = {
    ok: !1,
    error: "canceled",
  };
  const _0x1dd325 = {
    ok: !1,
    error: "Runtime 未就绪",
  };
  if (_0x207587.canceled || !_0x207587.filePaths[0]) {
    return _0x590a6f;
  } else {
    return pr?.importSkillPackage(_0x207587.filePaths[0]) ?? _0x1dd325;
  }
});
gs(
  "skills:applyImprovement",
  async (_0x76ef56, { skillFilePath: _0xa83925, updates: _0x15bdbb }) => {
    const { applySkillImprovement: _0x1a7d25 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x48e2c5) => _0x48e2c5.improvement);
    const _0x2f9cc2 = pr?.getSettings();
    const _0x1cacb1 = _0x2f9cc2?.memoryModelId ?? _0x2f9cc2?.defaultModelId;
    const _0xd43ac4 = {
      success: !1,
      error: "Runtime 未就绪",
    };
    if (_0x1cacb1 && pr) {
      return _0x1a7d25(_0xa83925, _0x15bdbb, async (_0x3bb657, _0x3e7ff5) => {
        let _0x5101ba = "";
        const _0x5dc136 = {
          role: "system",
          content: _0x3bb657,
        };
        const _0x4300d0 = {
          role: "user",
          content: _0x3e7ff5,
        };
        const _0x3a0e02 = pr.llm.stream(
          _0x1cacb1,
          [_0x5dc136, _0x4300d0],
          [],
          undefined,
          {
            caller: "skill-improvement",
          },
        );
        for await (const _0x52cc3b of _0x3a0e02) {
          if (_0x52cc3b.type === "text" && _0x52cc3b.content) {
            _0x5101ba += _0x52cc3b.content;
          }
        }
        return _0x5101ba;
      });
    } else {
      return _0xd43ac4;
    }
  },
);
gs("skills:listVersions", async (_0x3fddf6, { skillFilePath: _0x335a4e }) => {
  const { listSkillVersions: _0x206086 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x185d5c) => _0x185d5c.improvement);
  return _0x206086(_0x335a4e);
});
gs(
  "skills:restoreVersion",
  async (
    _0x14cfa3,
    { skillFilePath: _0x3e6f4c, versionFilename: _0x2db9af },
  ) => {
    const { restoreSkillVersion: _0x18a83b } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x1266f8) => _0x1266f8.improvement);
    return _0x18a83b(_0x3e6f4c, _0x2db9af);
  },
);
gs("otel:getSpans", async (_0x49649c, { limit: _0x3f6fa3 }) =>
  pr?.getRecentSpans(_0x3f6fa3 ?? 50),
);
gs("otel:getMetrics", async () => pr?.getMetrics());
gs("otel:getPersistedSpans", async (_0x552a6f, { limit: _0x1a3b80 } = {}) =>
  pr?.getPersistedSpans(_0x1a3b80 ?? 200),
);
gs("otel:getStartupProfile", async () => i.startupProfiler.getMarks());
gs("otel:clearMetrics", async () => {
  const { clearOTelData: _0x1cc1ab } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x1af171) => _0x1af171.collector);
  _0x1cc1ab();
  return !0;
});
gs("system:status", async () => {
  if (!pr) {
    return null;
  }
  const _0x206dcf = pr.getMemStore();
  const _0x4e3d9f = await _0x206dcf.vector.getStatus();
  const _0x2137d9 = pr.getSettings();
  const _0x53b906 = i.startupProfiler.getMarks();
  const _0x140c23 = {
    ..._0x4e3d9f,
  };
  _0x140c23.embeddingModelId = _0x2137d9.embeddingModelId ?? null;
  _0x140c23.startupMarks = _0x53b906;
  return _0x140c23;
});
gs("data:clearVectorMemory", async () => pr?.clearVectorMemory());
gs("data:clearAllSessions", async () => pr?.clearAllSessions());
gs("data:clearAliceMd", async () => pr?.clearAliceMd());
gs("data:demoReset", async () => {
  const { getAliceDir: _0x286423 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x5344b3) => _0x5344b3.paths);
  const {
    existsSync: _0x2370a4,
    mkdirSync: _0x3d531c,
    rmSync: _0x35d45f,
    cpSync: _0x171148,
    writeFileSync: _0x307680,
  } = await Promise.resolve().then(() => u(require("fs")));
  const { join: _0x5ead51 } = await Promise.resolve().then(() =>
    u(require("path")),
  );
  const _0x5da47d = _0x286423();
  try {
    i.pruneSnapshotDirs(_0x5ead51(_0x5da47d, "backups"));
  } catch (_0x31f946) {
    console.warn("[demoReset] snapshot prune failed:", _0x31f946?.message);
  }
  const _0x6b2085 = _0x5ead51(
    _0x5da47d,
    "backups",
    "pre-demo-" + new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19),
  );
  const _0x894bab = {
    recursive: !0,
  };
  _0x3d531c(_0x6b2085, _0x894bab);
  const _0x110243 = [];
  const _0x3c5c65 = [];
  const _0x19577d = [
    {
      src: _0x5ead51(_0x5da47d, "alice.db"),
      name: "alice.db",
    },
    {
      src: _0x5ead51(_0x5da47d, "logs", "llm_logs.db"),
      name: "llm_logs.db",
    },
    {
      src: _0x5ead51(_0x5da47d, "logs", "otel.db"),
      name: "otel.db",
    },
  ];
  for (const { src: _0x15aaf7, name: _0x341005 } of _0x19577d) {
    if (_0x2370a4(_0x15aaf7)) {
      try {
        _0x171148(_0x15aaf7, _0x5ead51(_0x6b2085, _0x341005));
        _0x110243.push(_0x341005);
      } catch {}
    }
  }
  const _0x484fcf = [
    "workspaces",
    "pocket",
    "persona",
    "user-memory",
    "memory",
    "lance",
    "file-history",
    "subagent-results",
    "wiki",
    "email",
    "pages",
  ];
  for (const _0x5d7b8e of _0x484fcf) {
    const _0x4ddd07 = _0x5ead51(_0x5da47d, _0x5d7b8e);
    if (_0x2370a4(_0x4ddd07)) {
      try {
        const _0x2b7c63 = {
          recursive: !0,
        };
        _0x171148(_0x4ddd07, _0x5ead51(_0x6b2085, _0x5d7b8e), _0x2b7c63);
        _0x110243.push(_0x5d7b8e);
      } catch {}
    }
  }
  const _0x32cfc6 = _0x5ead51(_0x5da47d, "ALICE.md");
  if (_0x2370a4(_0x32cfc6)) {
    try {
      _0x171148(_0x32cfc6, _0x5ead51(_0x6b2085, "ALICE.md"));
      _0x110243.push("ALICE.md");
    } catch {}
  }
  try {
    const _0xc635be = pr?.getSettings();
    if (_0xc635be) {
      _0x307680(
        _0x5ead51(_0x6b2085, "settings-snapshot.json"),
        JSON.stringify(_0xc635be, null, 2),
      );
      _0x110243.push("settings-snapshot");
    }
  } catch {}
  console.log(
    "[DemoReset] 备份完成 → " + _0x6b2085 + " (" + _0x110243.length + " 项)",
  );
  try {
    i.stopAllMonitors();
    i.stopAllTgMonitors();
    i.stopAllFeishuClients();
    i.stopAllEmailMonitors();
    Bt.clear();
    Wt.clear();
    Vt.clear();
    Kt.clear();
    Xt.clear();
    or.clear();
    Ht.clear();
    for (const _0x45dee9 of zt.values()) {
      clearTimeout(_0x45dee9);
    }
    zt.clear();
    for (const _0x2ee753 of lr.values()) {
      clearTimeout(_0x2ee753);
    }
    lr.clear();
    _0x3c5c65.push("channel-monitors");
    console.log("[DemoReset] 所有渠道 monitors 已停止，内存映射已清空");
  } catch (_0x3bb617) {
    console.error("[DemoReset] 停止渠道 monitors 失败:", _0x3bb617.message);
  }
  try {
    const _0x428613 = {
      wechatBots: {},
      telegramBots: {},
      feishuBots: {},
      onboardingDone: !1,
    };
    if (pr) {
      pr.setSettings(_0x428613);
      _0x3c5c65.push("channel-bindings");
      console.log("[DemoReset] settings 中的渠道绑定信息已清空");
      e.BrowserWindow.getAllWindows().forEach((_0x37d0c2) => {
        if (!_0x37d0c2.isDestroyed()) {
          _0x37d0c2.webContents.send("wechat:statusUpdate", {
            status: "disconnected",
          });
        }
      });
    }
  } catch {}
  try {
    await pr?.clearAllSessions();
    _0x3c5c65.push("sessions+messages");
  } catch {}
  try {
    pr?.getLLMLogger()?.clear();
    _0x3c5c65.push("llm_logs");
  } catch {}
  try {
    const { clearOTelData: _0x54b4cd } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x1998c5) => _0x1998c5.collector);
    _0x54b4cd();
    _0x3c5c65.push("otel");
  } catch {}
  try {
    const { getDb: _0x4d24b7 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x246809) => _0x246809.db);
    const { markAllWardrobeRowsDeletedForSync: _0x2a11f4 } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0xc1fedf) => _0xc1fedf.wardrobeImageSync);
    const _0xe57428 = _0x4d24b7();
    const _0xe4cbd7 = _0x2a11f4();
    if (_0xe4cbd7 > 0) {
      _0x3c5c65.push("wardrobe-tombstones:" + _0xe4cbd7);
    }
    for (const _0x2a44f4 of [
      "moments",
      "scheduled_moments",
      "user_moment_drafts",
      "wardrobe_items",
      "alice_trips",
      "pocket_transactions",
      "alice_events",
      "alice_letters",
      "alice_thoughts",
      "alice_todos",
      "day_scripts",
      "proactive_messages",
      "thought_feedback",
      "action_logs",
      "character_state",
      "planner_sessions",
      "scheduled_tasks",
      "task_executions",
      "tasks",
    ]) {
      try {
        _0xe57428.prepare("DELETE FROM " + _0x2a44f4).run();
      } catch {}
    }
    try {
      _0xe57428
        .prepare(
          "UPDATE pocket_balance SET balance = 0, total_received = 0, total_spent = 0, last_expense_at = NULL, updated_at = ? WHERE id = 'singleton'",
        )
        .run(Date.now());
    } catch {}
    _0x3c5c65.push("pocket-tables");
  } catch {}
  try {
    const { getDb: _0x1d4a22 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x28e1c2) => _0x28e1c2.db);
    const _0x1b4264 = _0x1d4a22();
    for (const _0x10cc3a of [
      "reading_books",
      "reading_notes",
      "reading_highlights",
      "reading_quotes",
      "reading_blurs",
      "thoughts_blurs",
      "thoughts_highlights",
    ]) {
      try {
        _0x1b4264.prepare("DELETE FROM " + _0x10cc3a).run();
      } catch {}
    }
    _0x3c5c65.push("reading-tables");
  } catch {}
  try {
    const { getEmailDbPath: _0x3f0d64 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x1a05e1) => _0x1a05e1.paths);
    const _0x1a3a33 = _0x3f0d64();
    if (_0x2370a4(_0x1a3a33)) {
      _0x171148(_0x1a3a33, _0x5ead51(_0x6b2085, "email.db"));
      _0x110243.push("email.db");
    }
    const { closeEmailDb: _0x2a1020 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x15049d) => _0x15049d.db$2);
    const _0x53305d = {
      force: !0,
    };
    _0x2a1020();
    if (_0x2370a4(_0x1a3a33)) {
      _0x35d45f(_0x1a3a33, _0x53305d);
      _0x3c5c65.push("email.db");
    }
  } catch {}
  const _0x489279 = [
    "workspaces",
    "file-history",
    "subagent-results",
    "pocket",
    "persona",
    "user-memory",
    "user-moments",
    ".trash",
    "email",
  ];
  for (const _0x3a43eb of _0x489279) {
    const _0x580761 = _0x5ead51(_0x5da47d, _0x3a43eb);
    if (_0x2370a4(_0x580761)) {
      try {
        const _0x40d3ac = {
          recursive: !0,
          force: !0,
        };
        _0x35d45f(_0x580761, _0x40d3ac);
        _0x3d531c(_0x580761, {
          recursive: !0,
        });
        _0x3c5c65.push(_0x3a43eb);
      } catch {}
    }
  }
  if (_0x2370a4(_0x32cfc6)) {
    try {
      const _0x284442 = {
        force: !0,
      };
      _0x35d45f(_0x32cfc6, _0x284442);
      _0x3c5c65.push("ALICE.md");
    } catch {}
  }
  try {
    await pr?.clearVectorMemory();
    _0x3c5c65.push("vector-memory");
  } catch {}
  try {
    const _0x3261d2 = globalThis.__alicePersonaSystem;
    if (_0x3261d2) {
      _0x3261d2.shutdown();
      await _0x3261d2.init();
    }
  } catch {}
  console.log(
    "[DemoReset] 清理完成 (" +
      _0x3c5c65.length +
      " 项): " +
      _0x3c5c65.join(", "),
  );
  e.BrowserWindow.getAllWindows().forEach((_0x233a6f) => {
    if (!_0x233a6f.isDestroyed()) {
      _0x233a6f.webContents.send("demo-reset-done");
    }
  });
  return {
    success: !0,
    backupDir: _0x6b2085,
    backed: _0x110243,
    cleared: _0x3c5c65,
  };
});
gs("dialog:openDir", async () => {
  if (!mr || mr.isDestroyed()) {
    return null;
  }
  const _0x18ddaa = await e.dialog.showOpenDialog(mr, {
    properties: ["openDirectory"],
  });
  if (_0x18ddaa.canceled) {
    return null;
  } else {
    return _0x18ddaa.filePaths[0];
  }
});
gs("dialog:openFile", async (_0x444108, { mode: _0x51cd11 }) => {
  if (!mr || mr.isDestroyed()) {
    return null;
  }
  const _0x13d77c =
    _0x51cd11 === "image"
      ? [
          {
            name: Rt(ve),
            extensions: [
              "png",
              "jpg",
              "jpeg",
              "gif",
              "webp",
              "bmp",
              "svg",
              "heic",
              "heif",
            ],
          },
        ]
      : _0x51cd11 === "text"
        ? [
            {
              name: "Text / Markdown",
              extensions: ["txt", "md"],
            },
          ]
        : [
            {
              name: Rt(Se),
              extensions: ["*"],
            },
          ];
  const _0x8f882 = await e.dialog.showOpenDialog(mr, {
    properties: ["openFile", "multiSelections"],
    filters: _0x13d77c,
  });
  if (_0x8f882.canceled || _0x8f882.filePaths.length === 0) {
    return null;
  } else {
    return _0x8f882.filePaths;
  }
});
gs(
  "file:convertHeic",
  async (_0x306e6c, { filePath: _0x7cdfa7, dataUrl: _0x1f45e5 }) => {
    if (process.platform !== "darwin") {
      return {
        ok: !1,
        error: "HEIC conversion is only supported on macOS",
      };
    }
    const _0x23c213 = await Promise.resolve().then(() => u(require("path")));
    const _0x1b056a = await Promise.resolve().then(() => u(require("fs")));
    const { execFile: _0x4b9593 } = await Promise.resolve().then(() =>
      u(require("child_process")),
    );
    const { promisify: _0x1faf3e } = await Promise.resolve().then(() =>
      u(require("util")),
    );
    const _0x5636bd = _0x1faf3e(_0x4b9593);
    const _0x12e7b4 = e.app.getPath("temp");
    const _0x4bce7f = _0x23c213.join(
      _0x12e7b4,
      "alice-heic-" + Date.now() + ".jpeg",
    );
    let _0x58c478 = null;
    try {
      let _0x1d2ca9 = _0x7cdfa7;
      if (!_0x1d2ca9 && _0x1f45e5) {
        const _0x4bcb8f = _0x1f45e5.replace(/^data:[^;]+;base64,/, "");
        _0x58c478 = _0x23c213.join(
          _0x12e7b4,
          "alice-heic-in-" + Date.now() + ".heic",
        );
        _0x1b056a.writeFileSync(_0x58c478, Buffer.from(_0x4bcb8f, "base64"));
        _0x1d2ca9 = _0x58c478;
      }
      const _0x270433 = {
        ok: !1,
        error: "No filePath or dataUrl provided",
      };
      if (_0x1d2ca9) {
        await _0x5636bd(
          "sips",
          [
            "-s",
            "format",
            "jpeg",
            "-s",
            "formatOptions",
            "90",
            _0x1d2ca9,
            "--out",
            _0x4bce7f,
          ],
          {
            timeout: 15000,
          },
        );
        return {
          ok: true,
          dataUrl:
            "data:image/jpeg;base64," +
            _0x1b056a.readFileSync(_0x4bce7f).toString("base64"),
        };
      } else {
        return _0x270433;
      }
    } catch (_0xb5fc3a) {
      const _0x466003 = {
        ok: !1,
        error: _0xb5fc3a.message ?? "sips conversion failed",
      };
      return _0x466003;
    } finally {
      try {
        _0x1b056a.unlinkSync(_0x4bce7f);
      } catch {}
      if (_0x58c478) {
        try {
          _0x1b056a.unlinkSync(_0x58c478);
        } catch {}
      }
    }
  },
);
gs("file:parseDocument", async (_0x4388d3, { filePath: _0xece592 }) => {
  try {
    const { isParseableDocument: _0x5158e0, parseDocument: _0xf35881 } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x26a111) => _0x26a111.docParser);
    const _0x1a7d0c = {
      parseable: !1,
    };
    if (!_0x5158e0(_0xece592)) {
      return _0x1a7d0c;
    }
    const _0x3e953f = await _0xf35881(_0xece592);
    const _0x438cd2 = {
      parseable: !0,
      text: _0x3e953f.text,
      format: _0x3e953f.format,
      pageCount: _0x3e953f.pageCount,
    };
    return _0x438cd2;
  } catch (_0x3b609f) {
    const _0x271d64 = {
      parseable: !0,
      error: _0x3b609f.message,
    };
    return _0x271d64;
  }
});
gs("url:fetch", async (_0x389576, { url: _0x30d1e1, sessionId: _0x2ca546 }) => {
  try {
    const { webFetchTool: _0x5a135f } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x1fbc2f) => _0x1fbc2f.web_fetch);
    let _0x3cfaac = "";
    try {
      _0x3cfaac = new URL(_0x30d1e1).hostname;
    } catch {}
    const _0x534594 =
      _0x2ca546 && pr ? pr.resolveSessionWorkdir(_0x2ca546) : "";
    const _0x1ff53d = {
      workdir: _0x534594 || "",
      sessionId: _0x2ca546 || "",
      requestPermission: async () => !0,
    };
    console.log(
      "[url:fetch] 调用 web_fetch 工具: " +
        _0x30d1e1 +
        ", workdir=" +
        _0x534594,
    );
    const _0x1707c2 = {
      url: _0x30d1e1,
      format: "text",
      save: !!_0x534594,
    };
    const _0x3586b1 = await _0x5a135f.execute(_0x1707c2, _0x1ff53d);
    if (_0x3586b1.type === "error") {
      return {
        error: _0x3586b1.error || "抓取失败",
      };
    }
    const _0x2b5428 = _0x3586b1.content || "";
    const _0x310c46 = _0x2b5428.match(/^# (.+)/m);
    const _0x368559 = _0x310c46?.[1]?.trim() || _0x3cfaac || _0x30d1e1;
    const _0x261b7f = _0x2b5428
      .replace(/^#[^\n]+\n/, "")
      .replace(/^>.*\n/gm, "")
      .replace(/^---\n/m, "")
      .trim();
    let _0x1315f7 = "";
    if (_0x3586b1.content && _0x3586b1.metadata?.archiveDir) {
      _0x1315f7 = _0x3586b1.metadata.archiveDir + "/page.md";
    }
    let _0x2265d7 = "";
    try {
      _0x2265d7 = new URL(_0x30d1e1).origin + "/favicon.ico";
    } catch {}
    const _0x53913a = _0x2b5428.match(
      /^> .*?(?:描述|description)[：:]\s*(.+)/im,
    );
    const _0x162762 = _0x53913a?.[1]?.trim() || "";
    console.log(
      "[url:fetch] web_fetch 完成: title=" +
        _0x368559 +
        ", chars=" +
        _0x261b7f.length +
        ", saved=" +
        _0x1315f7,
    );
    return {
      title: _0x368559,
      description: _0x162762,
      text: _0x261b7f,
      domain: _0x3cfaac,
      favicon: _0x2265d7,
      charCount: _0x261b7f.length,
      savedPath: _0x1315f7,
    };
  } catch (_0x384747) {
    console.error("[url:fetch] 失败:", _0x384747);
    return {
      error: _0x384747.message || "抓取失败",
    };
  }
});
gs(
  "file:archiveToReferences",
  async (
    _0x1f4fac,
    {
      sessionId: _0x509162,
      fileName: _0xe666e,
      sourcePath: _0x3a1552,
      dataUrl: _0x51cb51,
      readText: _0x3a00ec,
    },
  ) => {
    try {
      if (!pr) {
        return {
          error: "Agent not ready",
        };
      }
      const _0x1e7fd8 = pr.resolveSessionWorkdir(_0x509162);
      if (!_0x1e7fd8) {
        return {
          error: "无法获取会话目录",
        };
      }
      const _0x92c646 = require("path");
      const _0x43800e = require("fs");
      const _0x38e389 = _0x92c646.join(_0x1e7fd8, "references", "attachments");
      const _0x284af9 = {
        recursive: !0,
      };
      _0x43800e.mkdirSync(_0x38e389, _0x284af9);
      const _0x5e7490 = _0x92c646.join(_0x38e389, _0xe666e);
      let _0x306e1b;
      if (_0x3a1552) {
        _0x43800e.copyFileSync(_0x3a1552, _0x5e7490);
        console.log("[file:archiveToReferences] 文件已归档: " + _0x5e7490);
        if (_0x3a00ec) {
          try {
            if (_0x43800e.statSync(_0x3a1552).size <= 5242880) {
              _0x306e1b = _0x43800e.readFileSync(_0x3a1552, "utf-8");
            }
          } catch {}
        }
      } else {
        if (!_0x51cb51) {
          return {
            error: "必须提供 sourcePath 或 dataUrl",
          };
        }
        {
          const _0x4600b6 = _0x51cb51.match(/^data:([^;]+);base64,(.+)$/);
          if (!_0x4600b6) {
            return {
              error: "dataUrl 格式无效",
            };
          }
          const _0x485ed8 = _0x4600b6[2];
          _0x43800e.writeFileSync(_0x5e7490, Buffer.from(_0x485ed8, "base64"));
          console.log("[file:archiveToReferences] 图片已归档: " + _0x5e7490);
        }
      }
      return {
        savedPath: _0x92c646.join("references", "attachments", _0xe666e),
        textContent: _0x306e1b,
      };
    } catch (_0x4fd8b2) {
      console.error("[file:archiveToReferences] 归档失败:", _0x4fd8b2);
      return {
        error: _0x4fd8b2.message,
      };
    }
  },
);
gs(
  "workspace:importForReview",
  async (_0xdb4da0, { sessionId: _0x422056, sourcePath: _0x3e3f7c }) => {
    try {
      if (!pr) {
        return {
          error: "Agent not ready",
        };
      }
      const _0x38e881 = pr.resolveSessionWorkdir(_0x422056);
      if (!_0x38e881) {
        return {
          error: "无法获取会话目录",
        };
      }
      const _0x1e6efc = require("path");
      const _0x411cb4 = require("fs");
      if (!_0x411cb4.existsSync(_0x3e3f7c)) {
        return {
          error: "源文件不存在",
        };
      }
      const _0x2866be = _0x1e6efc.extname(_0x3e3f7c).slice(1).toLowerCase();
      const _0x3276f0 = _0x1e6efc.basename(
        _0x3e3f7c,
        _0x1e6efc.extname(_0x3e3f7c),
      );
      const _0x24306d = new Set(["md", "markdown", "txt"]);
      const _0x2b3558 = new Set(["docx", "doc", "pdf"]);
      if (!_0x24306d.has(_0x2866be) && !_0x2b3558.has(_0x2866be)) {
        return {
          error: "不支持的审校格式: ." + _0x2866be,
        };
      }
      const _0x3b458e = (_0x20bef0, _0x1a376d) => {
        let _0x3b3d98 = _0x20bef0 + "." + _0x1a376d;
        let _0x242449 = 2;
        while (_0x411cb4.existsSync(_0x1e6efc.join(_0x38e881, _0x3b3d98))) {
          _0x3b3d98 = _0x20bef0 + "-" + _0x242449 + "." + _0x1a376d;
          _0x242449++;
        }
        return {
          abs: _0x1e6efc.join(_0x38e881, _0x3b3d98),
          rel: _0x3b3d98,
        };
      };
      if (_0x24306d.has(_0x2866be)) {
        const _0x2e9cb6 = _0x3b458e(_0x3276f0, "md");
        _0x411cb4.copyFileSync(_0x3e3f7c, _0x2e9cb6.abs);
        let _0x3ec420 = 0;
        try {
          _0x3ec420 = _0x411cb4.readFileSync(_0x2e9cb6.abs, "utf-8").length;
        } catch (_0x22244d) {
          console.error(
            "[workspace:importForReview] 统计字符数失败（不影响导入）:",
            _0x22244d,
          );
        }
        console.log(
          "[workspace:importForReview] 原样复制: " +
            _0x3e3f7c +
            " → " +
            _0x2e9cb6.abs +
            " (" +
            _0x3ec420 +
            " chars)",
        );
        return {
          ok: !0,
          relPath: _0x2e9cb6.rel,
          converted: !1,
          charCount: _0x3ec420,
        };
      }
      const { parseDocument: _0x3453a5 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x5e767e) => _0x5e767e.docParser);
      const _0x1cddcb = await _0x3453a5(_0x3e3f7c);
      if (!_0x1cddcb.text.trim()) {
        return {
          error: "文档内容为空或无法提取",
        };
      }
      const _0x12bdf5 = _0x3b458e(_0x3276f0, "md");
      _0x411cb4.writeFileSync(_0x12bdf5.abs, _0x1cddcb.text, "utf-8");
      console.log(
        "[workspace:importForReview] 转换导入: " +
          _0x3e3f7c +
          " (." +
          _0x2866be +
          ") → " +
          _0x12bdf5.abs +
          " (" +
          _0x1cddcb.text.length +
          " chars)",
      );
      return {
        ok: !0,
        relPath: _0x12bdf5.rel,
        converted: !0,
        charCount: _0x1cddcb.text.length,
      };
    } catch (_0x398ac0) {
      console.error("[workspace:importForReview] 导入失败:", _0x398ac0);
      return {
        error: _0x398ac0.message,
      };
    }
  },
);
gs(
  "workspace:exportDocx",
  async (_0x52f764, { sessionId: _0x5e1986, relativePath: _0x23b5d9 }) => {
    try {
      if (!pr) {
        return {
          error: "Agent not ready",
        };
      }
      const _0x5c4c9a = pr.resolveSessionWorkdir(_0x5e1986);
      if (!_0x5c4c9a) {
        return {
          error: "无法获取会话目录",
        };
      }
      const _0x3421e6 = require("path");
      const _0x3e1e8f = require("fs");
      const _0x14c63d = _0x3421e6.join(_0x5c4c9a, _0x23b5d9);
      if (!lo(_0x14c63d, _0x5c4c9a)) {
        return {
          error: "path traversal",
        };
      }
      if (!_0x3e1e8f.existsSync(_0x14c63d)) {
        return {
          error: "文件不存在",
        };
      }
      const _0x47d1e4 = _0x3e1e8f.readFileSync(_0x14c63d, "utf-8");
      const _0x56377c = _0x3421e6.basename(
        _0x23b5d9,
        _0x3421e6.extname(_0x23b5d9),
      );
      const { canceled: _0x4a8547, filePath: _0x5cebc9 } =
        await e.dialog.showSaveDialog(mr, {
          defaultPath: _0x56377c + ".docx",
          filters: [
            {
              name: "Word Document",
              extensions: ["docx"],
            },
          ],
        });
      const _0xdcdfb1 = {
        canceled: !0,
      };
      if (_0x4a8547 || !_0x5cebc9) {
        return _0xdcdfb1;
      }
      const { markdownToDocxBuffer: _0x2ed718 } = await Promise.resolve()
        .then(() => require("./chunks/OYf0NcKY.js"))
        .then((_0x3ad25e) => _0x3ad25e.mdToDocx);
      const _0x49e594 = await _0x2ed718(_0x47d1e4);
      _0x3e1e8f.writeFileSync(_0x5cebc9, _0x49e594);
      console.log(
        "[workspace:exportDocx] 导出: " +
          _0x14c63d +
          " → " +
          _0x5cebc9 +
          " (" +
          _0x49e594.length +
          " bytes)",
      );
      return {
        ok: !0,
        savedPath: _0x5cebc9,
      };
    } catch (_0x740d98) {
      console.error("[workspace:exportDocx] 导出失败:", _0x740d98);
      return {
        error: _0x740d98.message,
      };
    }
  },
);
gs("tasks:list", async (_0x4efd2f, { sessionId: _0x163ecc }) =>
  pr?.getTasks(_0x163ecc),
);
gs("agent:getRoleInfo", async (_0x5def85, { roleId: _0x20dea0 }) => {
  const { getRole: _0x2228c1 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x5c330d) => _0x5c330d.roles);
  const _0x32c173 = _0x2228c1(_0x20dea0);
  if (_0x32c173) {
    return {
      id: _0x32c173.id,
      name: _0x32c173.name,
      displayName: _0x32c173.displayName,
      avatar: _0x32c173.avatar,
      description: _0x32c173.description,
    };
  } else {
    return null;
  }
});
gs("agent:listRoles", async () => {
  const { getAllRolesForUI: _0x344718 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x13f59c) => _0x13f59c.roles);
  const { getAllRolePromptMappings: _0x46764b, GROUP_LABELS: _0x136a4c } =
    await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2c14fd) => _0x2c14fd.rolePromptMap);
  return {
    roles: _0x344718(),
    mappings: _0x46764b(),
    groupLabels: _0x136a4c,
  };
});
const go = new Map();
const _0x34b185 = {
  error: "Agent not ready",
};
const _0x5e2365 = {
  ok: !1,
  error: "not_initialized",
};
const _0x2279bf = {
  type: "not-available",
};
const _0x44a9ce = {
  ok: !1,
};
gs(
  "coordinator:run",
  async (_0x40936a, { tasks: _0x2db90e, requestId: _0x17fded }) => {
    if (!pr) {
      return {
        error: "Agent not ready",
      };
    }
    const _0x247ed1 = new AbortController();
    const _0x5be816 = _0x17fded ?? "coord_" + Date.now();
    go.set(_0x5be816, _0x247ed1);
    try {
      return {
        results: await pr.runCoordinator(
          _0x2db90e,
          (_0x193787, _0x951bb9) => {
            const _0x900031 = {
              taskId: _0x193787,
              event: _0x951bb9,
            };
            _0x40936a.sender.send("coordinator:stream", _0x900031);
          },
          _0x247ed1.signal,
        ),
      };
    } catch (_0x160eba) {
      const _0xd37670 = {
        error: _0x160eba.message,
      };
      return _0xd37670;
    } finally {
      go.delete(_0x5be816);
    }
  },
);
gs("coordinator:abort", async (_0x806b6c, { requestId: _0x196c54 }) => {
  const _0x4add12 = go.get(_0x196c54);
  if (_0x4add12) {
    _0x4add12.abort();
    go.delete(_0x196c54);
  }
  return !0;
});
gs("mcp:status", async () => (pr ? pr.getMCPStatus() : {}));
gs(
  "swarm:run",
  async (_0x5c6cbd, { tasks: _0x38c96a, timeoutMs: _0x59b382 }) =>
    pr
      ? {
          results: await pr.runSwarm(_0x38c96a, _0x59b382),
        }
      : _0x34b185,
);
gs("swarm:submit", async (_0x41350d, { prompts: _0x4b2094 }) => {
  if (!pr) {
    return {
      error: "Agent not ready",
    };
  }
  const { SwarmCoordinator: _0x355e3c, SwarmPeer: _0x138bd8 } =
    await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x1524e5) => _0x1524e5.swarm);
  const { BUILTIN_PROVIDERS: _0x2932c0 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x5924d5) => _0x5924d5.providers);
  const _0x3224e8 = {};
  for (const _0x184218 of _0x2932c0) {
    const _0x42b066 = pr.keyStore?.getDecrypted?.(_0x184218.id);
    if (_0x42b066) {
      _0x3224e8[_0x184218.id] = _0x42b066;
    }
  }
  const _0x54eac4 = new _0x355e3c();
  const _0x519dc1 = _0x4b2094
    .filter((_0x49c007) => _0x49c007.trim())
    .map((_0x4265fe) => ({
      id: crypto.randomUUID(),
      prompt: _0x4265fe,
    }));
  const _0x161230 = _0x54eac4.submitTasks(_0x519dc1);
  const _0x432798 = new _0x138bd8();
  _0x432798.setApiKeys(_0x3224e8);
  _0x432798
    .start()
    .then(() => _0x54eac4.cleanup())
    .catch(() => _0x54eac4.cleanup());
  return {
    taskIds: _0x161230,
  };
});
gs("swarm:status", async (_0x61cb01, { taskIds: _0x343cc4 }) => {
  if (!_0x343cc4?.length) {
    return {};
  }
  const _0x1d0d3b = require("better-sqlite3");
  const { getAliceDir: _0x109089 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x265d1a) => _0x265d1a.paths);
  const { join: _0x1952b7 } = require("path");
  const _0x278653 = _0x1952b7(_0x109089(), "swarm.db");
  try {
    const _0x27f03d = {
      readonly: !0,
    };
    const _0x1f2778 = new _0x1d0d3b(_0x278653, _0x27f03d);
    const _0x5478ce = _0x343cc4.map(() => "?").join(",");
    const _0x4ba978 = _0x1f2778
      .prepare(
        "SELECT id, status, output, error FROM swarm_tasks WHERE id IN (" +
          _0x5478ce +
          ")",
      )
      .all(..._0x343cc4);
    _0x1f2778.close();
    const _0x27c768 = {};
    for (const _0x3fb54d of _0x4ba978) {
      _0x27c768[_0x3fb54d.id] = {
        status: _0x3fb54d.status,
        output: _0x3fb54d.output ?? undefined,
        error: _0x3fb54d.error ?? undefined,
      };
    }
    return _0x27c768;
  } catch {
    return {};
  }
});
gs("lmstudio:listModels", async () => {
  try {
    const _0x39c2a0 = await fetch("http://127.0.0.1:1234/v1/models", {
      signal: AbortSignal.timeout(3000),
    });
    if (!_0x39c2a0.ok) {
      return [];
    }
    const _0x241b0e = await _0x39c2a0.json();
    return (_0x241b0e.data ?? _0x241b0e.models ?? []).map((_0x2a83ae) => ({
      id: _0x2a83ae.id,
      name: _0x2a83ae.name ?? _0x2a83ae.id,
      contextLength:
        _0x2a83ae.context_length ?? _0x2a83ae.max_context_length ?? undefined,
    }));
  } catch (_0x4439f9) {
    console.warn("[LMStudio] listModels failed:", _0x4439f9.message);
    return [];
  }
});
gs("logs:list", async () => i.getLogs());
gs("logs:clear", async () => {
  i.clearLogs();
  return !0;
});
gs("storage:clearLogs", async () => {
  i.clearLogs();
  const _0x5ea50f = await i.clearApplicationLogFiles();
  let _0x460b69 = 0;
  let _0x3f796a = !1;
  const _0x23a2e = pr?.getLLMLogger();
  if (_0x23a2e) {
    try {
      const _0x5d1fba = _0x23a2e.getStats().sizeBytes;
      _0x23a2e.clear();
      const _0x35f0ac = _0x23a2e.getStats().sizeBytes;
      _0x460b69 = Math.max(0, _0x5d1fba - _0x35f0ac);
    } catch (_0x846590) {
      _0x3f796a = !0;
      console.error("[StorageLogs] Failed to clear AI call logs:", _0x846590);
    }
  } else {
    _0x3f796a = !0;
    console.error("[StorageLogs] AI call logger is unavailable during cleanup");
  }
  i.invalidateBackupStorageStats(i.getAliceDir());
  const _0x9b77a3 = _0x5ea50f.failedFileCount === 0 && !_0x3f796a;
  const _0x502cc5 = {
    success: _0x9b77a3,
    releasedBytes: _0x5ea50f.releasedBytes + _0x460b69,
    deletedFileCount: _0x5ea50f.deletedFileCount,
    failedFileCount: _0x5ea50f.failedFileCount + (_0x3f796a ? 1 : 0),
    error: _0x9b77a3 ? undefined : "partial_failure",
  };
  console.log("[StorageLogs] cleanup complete:", _0x502cc5);
  return _0x502cc5;
});
gs("llmlog:query", async (_0x360caf, _0x43f4ee) => {
  const _0x81f588 = pr?.getLLMLogger();
  if (_0x81f588) {
    return _0x81f588.query(_0x43f4ee ?? {});
  } else {
    return {
      total: 0,
      entries: [],
    };
  }
});
gs("llmlog:stats", async () => {
  const _0x39a498 = pr?.getLLMLogger();
  if (_0x39a498) {
    return _0x39a498.getStats();
  } else {
    return {
      count: 0,
      sizeBytes: 0,
    };
  }
});
gs("llmlog:sessionUsage", async (_0xfd6f7f, _0x477d6b) => {
  const _0x37b699 = pr?.getLLMLogger();
  if (_0x37b699) {
    return _0x37b699.getSessionUsage(
      _0x477d6b.sessionId,
      _0x477d6b.subSessionIds,
    );
  } else {
    return {
      promptTokens: 0,
      completionTokens: 0,
      totalTokens: 0,
      callCount: 0,
    };
  }
});
gs("llmlog:clear", async () => {
  pr?.getLLMLogger()?.clear();
  return !0;
});
gs("llmlog:export", async (_0x5677b4, _0x4130a0) => {
  const _0x25d533 = pr?.getLLMLogger();
  if (!_0x25d533) {
    return null;
  }
  const _0x3224df = await e.dialog.showSaveDialog({
    title: Rt(ae),
    defaultPath:
      "alice-llm-logs-" + new Date().toISOString().slice(0, 10) + ".jsonl",
    filters: [
      {
        name: Rt(be),
        extensions: ["jsonl"],
      },
    ],
  });
  if (_0x3224df.canceled || !_0x3224df.filePath) {
    return null;
  }
  const _0x5ba5b3 = _0x25d533.exportJsonl(_0x3224df.filePath, _0x4130a0);
  const _0xca9e01 = {
    filePath: _0x3224df.filePath,
    count: _0x5ba5b3,
  };
  return _0xca9e01;
});
gs("llmlog:exportSingle", async (_0x986081, _0xaddf54) => {
  const _0x27d3bb = pr?.getLLMLogger();
  if (!_0x27d3bb) {
    return null;
  }
  const _0x36f50a = await e.dialog.showSaveDialog({
    title: Rt(ie),
    defaultPath:
      "alice-llm-log-" +
      _0xaddf54.slice(0, 8) +
      "-" +
      new Date().toISOString().slice(0, 10) +
      ".json",
    filters: [
      {
        name: "JSON",
        extensions: ["json"],
      },
    ],
  });
  if (_0x36f50a.canceled || !_0x36f50a.filePath) {
    return null;
  } else if (_0x27d3bb.exportSingleJson(_0xaddf54, _0x36f50a.filePath)) {
    return {
      filePath: _0x36f50a.filePath,
    };
  } else {
    return null;
  }
});
gs(
  "llmlog:distinctCallers",
  async () => pr?.getLLMLogger()?.getDistinctCallers() ?? [],
);
gs(
  "llmlog:distinctModels",
  async () => pr?.getLLMLogger()?.getDistinctModels() ?? [],
);
gs(
  "llmlog:subagentSessions",
  async (_0x28c417, _0x57da3b) =>
    pr?.getLLMLogger()?.getSubagentSessionIds(_0x57da3b) ?? [],
);
gs("filelog:listFiles", async () => i.listLogFiles());
gs("filelog:readFile", async (_0x3e5390, _0xee1a44) =>
  i.readLogFile(_0xee1a44.fileName, _0xee1a44.tailLines),
);
gs("filelog:openDir", async () => {
  const _0x2c6083 = i.getLogsDirPath();
  await e.shell.openPath(_0x2c6083);
  return !0;
});
gs("filelog:export", async () => {
  const _0x1b8bdb = i.listLogFiles();
  if (_0x1b8bdb.length === 0) {
    return null;
  }
  if (_0x1b8bdb.length === 1) {
    const _0x212117 = await e.dialog.showSaveDialog({
      title: Rt(ce),
      defaultPath: _0x1b8bdb[0].name,
      filters: [
        {
          name: "Log",
          extensions: ["log"],
        },
      ],
    });
    if (_0x212117.canceled || !_0x212117.filePath) {
      return null;
    }
    const _0x44e308 = i.readLogFile(_0x1b8bdb[0].name);
    const { writeFileSync: _0x2b7933 } = require("fs");
    _0x2b7933(_0x212117.filePath, _0x44e308, "utf-8");
    return {
      filePath: _0x212117.filePath,
      count: 1,
    };
  }
  const _0x1136ae = await e.dialog.showSaveDialog({
    title: Rt(le),
    defaultPath: "alice-logs-" + new Date().toISOString().slice(0, 10) + ".log",
    filters: [
      {
        name: "Log",
        extensions: ["log"],
      },
    ],
  });
  if (_0x1136ae.canceled || !_0x1136ae.filePath) {
    return null;
  }
  let _0x16bd06 = "";
  for (const _0x432720 of _0x1b8bdb.sort((_0x447743, _0xed78fe) =>
    _0x447743.name.localeCompare(_0xed78fe.name),
  )) {
    _0x16bd06 += "\n========== " + _0x432720.name + " ==========\n";
    _0x16bd06 += i.readLogFile(_0x432720.name);
  }
  const { writeFileSync: _0x5c1862 } = require("fs");
  _0x5c1862(_0x1136ae.filePath, _0x16bd06, "utf-8");
  return {
    filePath: _0x1136ae.filePath,
    count: _0x1b8bdb.length,
  };
});
gs(
  "notification:show",
  async (_0x2de7be, _0xbcbc35) =>
    !!e.Notification.isSupported() &&
    (new e.Notification({
      title: _0xbcbc35.title,
      body: _0xbcbc35.body,
    }).show(),
    !0),
);
gs("wellbeing:getReminderStatus", async (_0x28c333) =>
  mr &&
  !mr.isDestroyed() &&
  _0x28c333.sender.id === mr.webContents.id &&
  mr.isVisible() &&
  mr.isFocused()
    ? At()
    : null,
);
gs("wellbeing:respondReminder", async (_0x32f0a6, _0x2b92cb) => {
  if (!mr || mr.isDestroyed() || _0x32f0a6.sender.id !== mr.webContents.id) {
    throw new Error(
      "wellbeing reminder response is only allowed from the main window",
    );
  }
  const _0x43eb27 = _0x2b92cb?.action;
  if (_0x43eb27 !== "dismiss" && _0x43eb27 !== "mute_today") {
    throw new Error("invalid wellbeing reminder action: " + String(_0x43eb27));
  }
  const _0x356f13 = {
    ok: !1,
    error: "not_initialized",
  };
  if (!Pt || !jt) {
    return _0x356f13;
  }
  const _0x5b7828 = Pt.getSnapshot();
  const _0x564244 = jt.evaluate(
    _0x5b7828.localCurrentDate,
    _0x5b7828.localCurrentMinutes,
  );
  if (
    !_0x564244 ||
    _0x564244.dateKey !== _0x2b92cb.dateKey ||
    _0x564244.thresholdMinutes !== _0x2b92cb.thresholdMinutes
  ) {
    Mt = null;
    console.log("[WellbeingReminder] 忽略已失效的提醒响应");
    return {
      ok: !0,
      stale: !0,
    };
  }
  try {
    jt.respond(
      _0x43eb27,
      _0x5b7828.localCurrentDate,
      _0x5b7828.localCurrentElapsedMinutes,
    );
  } catch (_0x48acce) {
    console.error("[WellbeingReminder] 用户动作持久化失败:", _0x48acce);
    return {
      ok: !1,
      error: "persist_failed",
    };
  }
  Mt = null;
  console.log(
    "[WellbeingReminder] 用户响应 " +
      _0x43eb27 +
      ": date=" +
      _0x5b7828.localCurrentDate +
      ", current=" +
      _0x5b7828.localCurrentMinutes,
  );
  return {
    ok: !0,
  };
});
gs("sycophancyReminder:getStatus", async (_0x3541ca) =>
  mr &&
  !mr.isDestroyed() &&
  _0x3541ca.sender.id === mr.webContents.id &&
  mr.isVisible() &&
  mr.isFocused()
    ? Dt
      ? {
          ok: !0,
          status: Dt.getStatus(),
        }
      : _0x5e2365
    : null,
);
gs("sycophancyReminder:respond", async (_0x450b6f, _0xafdfaf) => {
  if (!mr || mr.isDestroyed() || _0x450b6f.sender.id !== mr.webContents.id) {
    throw new Error(
      "sycophancy reminder response is only allowed from the main window",
    );
  }
  const _0x216051 = _0xafdfaf?.action;
  if (
    _0x216051 !== "acknowledge" &&
    _0x216051 !== "disable_permanently" &&
    _0x216051 !== "enable"
  ) {
    throw new Error("invalid sycophancy reminder action: " + String(_0x216051));
  }
  const _0x3cd7d7 = {
    ok: !1,
    error: "not_initialized",
  };
  if (!Dt) {
    return _0x3cd7d7;
  }
  try {
    const _0x21c9d4 = Dt.respond(_0x216051);
    console.log("[SycophancyReminder] 用户动作已保存: " + _0x216051);
    return {
      ok: !0,
      status: _0x21c9d4,
    };
  } catch (_0x1fa31b) {
    console.error("[SycophancyReminder] 用户动作持久化失败:", _0x1fa31b);
    return {
      ok: !1,
      error: "persist_failed",
    };
  }
});
gs("updater:check", async () => {
  if (process.env.ALICE_VENDOR_NETWORK_DISABLED === "1") {
    return {
      type: "error",
      message: "该功能依赖 Alice/米羊旧云服务，已为隐私安全禁用；本次没有发送任何数据。",
    };
  }
  if (process.env.ELECTRON_RENDERER_URL) {
    return {
      type: "not-available",
    };
  }
  const _0x2bc8ce = await Qr();
  if (_0x2bc8ce) {
    Jr(_0x2bc8ce.hotfix, _0x2bc8ce.asarUrl, _0x2bc8ce.sha512).catch(
      (_0x345591) => {
        Gr = !1;
        console.warn("[AsarHotfix] 热更失败:", _0x345591.message);
        mr?.webContents.send("updater:status", {
          type: "error",
          message: Rt(E, {
            message: _0x345591.message,
          }),
        });
      },
    );
    return {
      type: "hotfix-downloading",
      version: _0x2bc8ce.hotfix,
    };
  }
  Xr = 0;
  rs().catch(() => {});
  try {
    const _0x2693e6 = await kt.checkForUpdates();
    const _0x507214 = {
      type: "checking",
      version: _0x2693e6?.updateInfo?.version,
    };
    return _0x507214;
  } catch (_0x3fe954) {
    const _0x567589 = {
      type: "error",
      message: _0x3fe954.message,
    };
    return _0x567589;
  }
});
e.ipcMain.on("updater:install", async () => {
  Mr = !0;
  try {
    const { getAliceDir: _0x337bdd } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x10091f) => _0x10091f.paths);
    const {
      mkdirSync: _0x151e0b,
      cpSync: _0x440111,
      readdirSync: _0x4ac307,
    } = await Promise.resolve().then(() => u(require("fs")));
    const { join: _0x279e16 } = await Promise.resolve().then(() =>
      u(require("path")),
    );
    const _0x31502e = _0x337bdd();
    try {
      i.pruneSnapshotDirs(_0x279e16(_0x31502e, "backups"));
    } catch (_0x3bb574) {
      console.warn("[Updater] snapshot prune failed:", _0x3bb574?.message);
    }
    const _0x58543b = _0x279e16(
      _0x31502e,
      "backups",
      "pre-update-" +
        new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19),
    );
    const _0x359629 = {
      recursive: !0,
    };
    _0x151e0b(_0x58543b, _0x359629);
    const _0x6ca3db = new Set([
      "backups",
      "logs",
      "otel",
      "subagent-results",
      ".tmp",
      ".trash",
      ".instances",
    ]);
    const _0x206bde = {
      withFileTypes: !0,
    };
    for (const _0x1da979 of _0x4ac307(_0x31502e, _0x206bde)) {
      if (!_0x6ca3db.has(_0x1da979.name)) {
        try {
          _0x440111(
            _0x279e16(_0x31502e, _0x1da979.name),
            _0x279e16(_0x58543b, _0x1da979.name),
            {
              recursive: !0,
            },
          );
        } catch {}
      }
    }
    console.log("[Updater] 更新前数据备份完成 → " + _0x58543b);
  } catch (_0x4a268c) {
    console.warn("[Updater] 更新前备份失败（不影响更新）:", _0x4a268c.message);
  }
  kt.quitAndInstall(!1, !0);
});
e.ipcMain.on("updater:installHotfix", async () => {
  Mr = !0;
  try {
    for (const [, _0x5ef134] of ds) {
      _0x5ef134.abort();
    }
    await pr?.dispose();
  } catch (_0x5424a1) {
    console.error("[AsarHotfix] 重启前清理失败（不影响重启）:", _0x5424a1);
  }
  e.app.relaunch();
  e.app.exit(0);
});
gs("updater:checkHotfix", async () =>
  process.env.ELECTRON_RENDERER_URL
    ? _0x2279bf
    : (await Yr(),
      {
        ok: !0,
      }),
);
gs("admin:checkIn", async () => {
  if (process.env.ALICE_VENDOR_NETWORK_DISABLED === "1") {
    return {
      ok: false,
      reason: "vendor_api_disabled",
      message: "该功能依赖 Alice/米羊旧云服务，已为隐私安全禁用；本次没有发送任何数据。",
    };
  }
  Xr = 0;
  await rs();
  return {
    ok: !0,
  };
});
gs("system:isAdmin", async () => {
  const _0x4b47e8 = {
    isAdmin: !0,
  };
  if (process.platform !== "win32") {
    return _0x4b47e8;
  }
  try {
    return {
      isAdmin:
        n
          .execSync(
            'powershell.exe -NonInteractive -WindowStyle Hidden -Command "[bool]([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)"',
            {
              encoding: "utf8",
              timeout: 5000,
            },
          )
          .trim() === "True",
    };
  } catch {
    const _0x48d30a = {
      isAdmin: !1,
    };
    return _0x48d30a;
  }
});
gs("system:relaunchAsAdmin", async () => {
  if (process.platform !== "win32") {
    return {
      ok: !1,
      reason: "not-windows",
    };
  }
  const { exec: _0xf85335 } = await Promise.resolve().then(() =>
    u(require("child_process")),
  );
  const _0x252d0f =
    "Start-Process -FilePath '" +
    e.app.getPath("exe").replace(/'/g, "''") +
    "' -Verb RunAs";
  return new Promise((_0x2875fc) => {
    _0xf85335(
      'powershell.exe -WindowStyle Hidden -NonInteractive -Command "& { ' +
        _0x252d0f +
        '; exit $LASTEXITCODE }"',
      {
        timeout: 15000,
      },
      (_0x276ad0) => {
        if (_0x276ad0) {
          console.error("[relaunchAsAdmin] UAC 拒绝或失败:", _0x276ad0.message);
          _0x2875fc({
            ok: false,
            reason: "cancelled",
          });
        } else {
          console.log("[relaunchAsAdmin] 提权成功，退出当前实例");
          Mr = true;
          _0x2875fc({
            ok: true,
          });
          e.app.exit(0);
        }
      },
    ).unref();
  });
});
gs("app:relaunch", async () => {
  console.log("[app:relaunch] 用户触发应用重启");
  Mr = !0;
  e.app.relaunch();
  e.app.exit(0);
  return {
    ok: !0,
  };
});
gs("idea:ack", async (_0x57d711, { ideaUuid: _0xd8d799 }) => {
  try {
    const _0x4d7c86 =
      "https://vendor-disabled.invalid/api/ideas/" +
      _0xd8d799 +
      "/ack?device_id=" +
      i.getDeviceId();
    await e.net.fetch(_0x4d7c86, {
      method: "POST",
    });
    console.log("[IdeaAck] 已标记已读:", _0xd8d799);
  } catch (_0x465386) {
    console.warn("[IdeaAck] 失败:", _0x465386.message);
  }
  const _0x118968 = {
    ok: !0,
  };
  return _0x118968;
});
gs(
  "popup:event",
  async (_0x4f57cf, { popupId: _0x586a5b, eventType: _0x4277de }) => {
    try {
      const _0x1ca8ba = i.getDeviceId();
      const _0x10c2da = "https://vendor-disabled.invalid/api/popup/event";
      const _0x244ff7 = {
        popup_id: _0x586a5b,
        device_id: _0x1ca8ba,
        event_type: _0x4277de,
      };
      await e.net.fetch(_0x10c2da, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(_0x244ff7),
      });
      console.log("[PopupEvent]", _0x4277de, "popup_id:", _0x586a5b);
    } catch (_0x4be26f) {
      console.warn("[PopupEvent] 上报失败:", _0x4be26f.message);
    }
    const _0x1b7a45 = {
      ok: !0,
    };
    return _0x1b7a45;
  },
);
gs("hotUpdate:getConfig", async () => es);
gs("alice:getInstanceId", async () =>
  i.getDeviceId().substring(0, 6).toUpperCase(),
);
gs("window:openDevTools", async () =>
  mr && !mr.isDestroyed()
    ? (mr.webContents.openDevTools(),
      {
        ok: !0,
      })
    : _0x44a9ce,
);
gs("alice:getDeviceId", async () => i.getDeviceId());
const mo = () => t.join(i.getAliceDir(), "backups");
let po = new Set();
function yo() {
  const _0x1ea066 = new Date();
  const _0x516a5f = (_0x4f206b) => String(_0x4f206b).padStart(2, "0");
  return (
    _0x1ea066.getFullYear() +
    "-" +
    _0x516a5f(_0x1ea066.getMonth() + 1) +
    "-" +
    _0x516a5f(_0x1ea066.getDate())
  );
}
function wo(_0x52e473) {
  i.pruneBackupsByPrefix(mo(), "auto-alice-backup-", _0x52e473);
}
async function fo(_0x651d33, _0x3ea376, _0x39bfcc) {
  const _0x567d31 = (await Promise.resolve().then(() => u(require("archiver"))))
    .default;
  const _0x279cc6 = _0x39bfcc.map((_0x11611d) =>
    _0x11611d.replace(/\/?\*$/, ""),
  );
  return new Promise((_0xeb5dc6, _0x49be2c) => {
    const _0x232803 = r.createWriteStream(_0x3ea376);
    const _0x28c74b = _0x567d31("zip", {
      zlib: {
        level: 6,
      },
    });
    _0x232803.on("close", () => _0xeb5dc6());
    _0x28c74b.on("error", (_0x34195e) => _0x49be2c(_0x34195e));
    _0x28c74b.on("warning", (_0x2e025c) => {
      if (_0x2e025c.code !== "ENOENT") {
        _0x49be2c(_0x2e025c);
      }
    });
    _0x28c74b.pipe(_0x232803);
    _0x28c74b.glob("**/*", {
      cwd: _0x651d33,
      dot: !0,
      ignore: _0x279cc6.map((_0x458bce) => _0x458bce + "/**"),
    });
    _0x28c74b.finalize();
  });
}
function ko(_0x5a8381, _0x20ca8c) {
  return new Promise((_0x501625, _0x175f40) => {
    setTimeout(
      () => _0x175f40(new Error("backup_restore_timeout:" + _0x20ca8c)),
      _0x5a8381,
    );
  });
}
function vo() {
  if (!fr) {
    fr = true;
    setImmediate(() => {
      e.app.relaunch();
      e.app.exit(0);
    });
  }
}
async function So() {
  const _0x4fed0c = vr;
  vr = null;
  if (_0x4fed0c) {
    await _0x4fed0c();
  }
}
function bo() {
  if (!wr || !r.existsSync(wr)) {
    return;
  }
  const {
    cpSync: _0xaa86ff,
    readdirSync: _0x2eea58,
    rmSync: _0x2c36a4,
  } = require("fs");
  for (const _0x5727bb of kr) {
    try {
      _0x2c36a4(t.join(i.getAliceDir(), _0x5727bb), {
        recursive: !0,
        force: !0,
      });
    } catch (_0x528fc0) {
      console.error(
        "[backup:restore] rollback cleanup " + _0x5727bb + " failed:",
        _0x528fc0,
      );
    }
  }
  const _0x3c36e6 = {
    withFileTypes: !0,
  };
  for (const _0x25a473 of _0x2eea58(wr, _0x3c36e6)) {
    try {
      _0xaa86ff(
        t.join(wr, _0x25a473.name),
        t.join(i.getAliceDir(), _0x25a473.name),
        {
          recursive: _0x25a473.isDirectory(),
          force: !0,
        },
      );
    } catch (_0xd05250) {
      console.error(
        "[backup:restore] rollback " + _0x25a473.name + " failed:",
        _0xd05250,
      );
    }
  }
}
gs("message:exportZip", async (_0x26577d, _0x43294c) => {
  const {
    markdown: _0x42d9b6,
    images: _0x214812,
    filePaths: _0x42f710,
    suggestedName: _0x280407,
  } = _0x43294c;
  const _0x29b004 = (_0x280407 || "alice-message").replace(
    /[<>:"/\\|?*]+/g,
    "_",
  );
  const { canceled: _0x10d464, filePath: _0x1f8e60 } =
    await e.dialog.showSaveDialog({
      title: Rt(ue),
      defaultPath: t.join(e.app.getPath("downloads"), _0x29b004 + ".zip"),
      filters: [
        {
          name: "ZIP",
          extensions: ["zip"],
        },
      ],
    });
  const _0x45702d = {
    ok: !1,
    error: "cancelled",
  };
  if (_0x10d464 || !_0x1f8e60) {
    return _0x45702d;
  }
  const _0x168b49 = (0,
  (await Promise.resolve().then(() => u(require("archiver")))).default)("zip", {
    zlib: {
      level: 6,
    },
  });
  const _0x5a30ea = r.createWriteStream(_0x1f8e60);
  await new Promise((_0x5a978c, _0xce4cc3) => {
    _0x5a30ea.on("close", _0x5a978c);
    _0x168b49.on("error", _0xce4cc3);
    _0x168b49.pipe(_0x5a30ea);
    _0x168b49.append(_0x42d9b6, {
      name: "message.md",
    });
    let _0x565fa2 = 0;
    for (const _0xb83268 of _0x214812) {
      if (_0xb83268.startsWith("data:")) {
        const _0x363215 = _0xb83268.match(/^data:image\/(\w+);base64,(.+)$/);
        if (_0x363215) {
          const _0x30e458 = _0x363215[1] === "jpeg" ? "jpg" : _0x363215[1];
          _0x168b49.append(Buffer.from(_0x363215[2], "base64"), {
            name: "attachments/image-" + ++_0x565fa2 + "." + _0x30e458,
          });
        }
      } else {
        const _0x450914 = _0xb83268.startsWith("file://")
          ? decodeURIComponent(_0xb83268.replace(/^file:\/\//, ""))
          : _0xb83268;
        if (r.existsSync(_0x450914)) {
          const _0x3479b0 = _0x450914.split(".").pop() || "png";
          _0x168b49.file(_0x450914, {
            name: "attachments/image-" + ++_0x565fa2 + "." + _0x3479b0,
          });
        }
      }
    }
    for (const _0x15373c of _0x42f710) {
      if (r.existsSync(_0x15373c)) {
        const _0x55b17f = _0x15373c.split(t.sep).pop() || "file";
        _0x168b49.file(_0x15373c, {
          name: "attachments/" + _0x55b17f,
        });
      }
    }
    _0x168b49.finalize();
  });
  return {
    ok: !0,
    path: _0x1f8e60,
  };
});
gs("backup:getStorageStats", async (_0xd26138, _0x6ac4ce) =>
  i.getBackupStorageStats(i.getAliceDir(), !!_0x6ac4ce?.forceRefresh),
);
gs("backup:create", async () =>
  c.runAccountMemoryControlOperation("backup_create", async () => {
    const _0x591cb5 = i.getAliceDir();
    i.writeBackupMemoryScopeMarker(c.getMiyangUserId(), _0x591cb5);
    const _0x30ccd1 = mo();
    const _0x13b9b1 = {
      recursive: !0,
    };
    r.mkdirSync(_0x30ccd1, _0x13b9b1);
    i.cleanupStaleTmpBackups(_0x30ccd1);
    const _0x4c14ea = new Date();
    const _0x29e077 = (_0x547619) => String(_0x547619).padStart(2, "0");
    const _0x1fa2aa =
      _0x4c14ea.getFullYear() +
      "-" +
      _0x29e077(_0x4c14ea.getMonth() + 1) +
      "-" +
      _0x29e077(_0x4c14ea.getDate()) +
      "-" +
      _0x29e077(_0x4c14ea.getHours()) +
      _0x29e077(_0x4c14ea.getMinutes()) +
      _0x29e077(_0x4c14ea.getSeconds());
    const _0x14aea2 = t.join(_0x30ccd1, "_tmp_" + _0x1fa2aa + ".zip");
    try {
      await fo(_0x591cb5, _0x14aea2, i.BACKUP_EXCLUDES);
    } catch (_0x2a538f) {
      try {
        if (r.existsSync(_0x14aea2)) {
          r.unlinkSync(_0x14aea2);
        }
      } catch {}
      throw _0x2a538f;
    }
    if (i.cipher.isReady()) {
      const _0x43f6a2 = r.readFileSync(_0x14aea2);
      const _0xf3a63 = i.keyManager.getKeyMeta();
      const _0x523e83 = _0xf3a63?.salt
        ? i.packAliceBackupV2(
            _0x43f6a2,
            i.keyManager.exportKey(),
            Buffer.from(_0xf3a63.salt, "base64"),
          )
        : Buffer.concat([
            Buffer.from("ALCB", "utf8"),
            Buffer.from([1]),
            i.cipher.encryptBuffer(_0x43f6a2),
          ]);
      const _0x30f24e = "alice-backup-" + _0x1fa2aa + ".alice-backup";
      const _0x97b14d = t.join(_0x30ccd1, _0x30f24e);
      r.writeFileSync(_0x97b14d, _0x523e83);
      r.unlinkSync(_0x14aea2);
      const _0x194e2a = r.statSync(_0x97b14d).size;
      i.pruneBackupsByPrefix(
        _0x30ccd1,
        "alice-backup-",
        i.MANUAL_BACKUP_KEEP_COUNT,
      );
      i.invalidateBackupStorageStats(_0x591cb5);
      return {
        success: !0,
        fileName: _0x30f24e,
        filePath: _0x97b14d,
        size: _0x194e2a,
        encrypted: !0,
      };
    }
    {
      const _0x52ccad = "alice-backup-" + _0x1fa2aa + ".zip";
      const _0x4496e2 = t.join(_0x30ccd1, _0x52ccad);
      const { renameSync: _0x465f11 } = require("fs");
      _0x465f11(_0x14aea2, _0x4496e2);
      const _0x5b3c4a = r.statSync(_0x4496e2).size;
      i.pruneBackupsByPrefix(
        _0x30ccd1,
        "alice-backup-",
        i.MANUAL_BACKUP_KEEP_COUNT,
      );
      i.invalidateBackupStorageStats(_0x591cb5);
      return {
        success: !0,
        fileName: _0x52ccad,
        filePath: _0x4496e2,
        size: _0x5b3c4a,
        encrypted: !1,
      };
    }
  }),
);
gs("backup:list", async () => {
  const _0x4e3315 = mo();
  if (r.existsSync(_0x4e3315)) {
    return r
      .readdirSync(_0x4e3315)
      .filter(
        (_0xe3939b) =>
          (_0xe3939b.startsWith("alice-backup-") ||
            _0xe3939b.startsWith("auto-alice-backup-")) &&
          (_0xe3939b.endsWith(".zip") || _0xe3939b.endsWith(".alice-backup")),
      )
      .map((_0x369747) => {
        const _0x11b8f8 = t.join(_0x4e3315, _0x369747);
        const _0x3efb28 = r.statSync(_0x11b8f8);
        return {
          fileName: _0x369747,
          filePath: _0x11b8f8,
          size: _0x3efb28.size,
          createdAt: _0x3efb28.birthtime.getTime(),
          encrypted: _0x369747.endsWith(".alice-backup"),
          isAuto: _0x369747.startsWith("auto-"),
        };
      })
      .sort(
        (_0x567db8, _0x343bc9) => _0x343bc9.createdAt - _0x567db8.createdAt,
      );
  } else {
    return [];
  }
});
gs(
  "backup:restore",
  async (_0x515142, { fileName: _0xc779c3, password: _0x1977fe }) =>
    c.runAccountMemoryControlOperation("backup_restore", async () => {
      if (!/^(?:alice-backup-|auto-alice-backup-)/.test(_0xc779c3)) {
        return {
          success: !1,
          error: Rt(Y),
        };
      }
      if (!_0xc779c3.endsWith(".zip") && !_0xc779c3.endsWith(".alice-backup")) {
        return {
          success: !1,
          error: Rt(N),
        };
      }
      const _0x1ca303 = mo();
      const _0x59ee33 = t.join(_0x1ca303, _0xc779c3);
      if (!r.existsSync(_0x59ee33)) {
        return {
          success: !1,
          error: Rt(U),
        };
      }
      const _0x1c6735 = i.getAliceDir();
      const { cpSync: _0x421781 } = require("fs");
      let _0x3ad321;
      let _0x52c38f = "";
      try {
        const _0x2a92f4 = {
          maxBuffer: 104857600,
          windowsHide: !0,
        };
        _0x3ad321 = r.mkdtempSync(t.join(s.tmpdir(), "alice-restore-"));
        if (_0xc779c3.endsWith(".alice-backup")) {
          if (!i.keyManager.isUnlocked()) {
            return {
              success: !1,
              error: Rt(O),
            };
          }
          const _0x59f293 = r.readFileSync(_0x59ee33);
          let _0x1949af = null;
          let _0x421109 = null;
          try {
            const _0xdee985 = i.keyManager.getKeyMeta()?.salt;
            _0x1949af = i.unpackAliceBackupToZip(
              _0x59f293,
              i.keyManager.exportKey(),
              _0xdee985 ? Buffer.from(_0xdee985, "base64") : undefined,
            );
          } catch (_0x43c893) {
            _0x421109 = _0x43c893.message;
          }
          if (!_0x1949af && _0x1977fe) {
            try {
              const { passwordToMasterKey: _0x56e351 } = await Promise.resolve()
                .then(() => require("./chunks/taH-CJ6-.js"))
                .then((_0x3ae665) => _0x3ae665.keyManager$1);
              const _0x4f69f8 = _0x56e351(_0x1977fe);
              _0x1949af = i.unpackAliceBackupToZip(_0x59f293, _0x4f69f8);
              _0x421109 = null;
            } catch (_0xd53878) {
              _0x421109 =
                "密码不正确或备份文件已损坏（" + _0xd53878.message + "）";
            }
          }
          if (!_0x1949af) {
            return {
              success: !1,
              error:
                _0x421109 ??
                Rt(z, {
                  message: "解密失败，请输入创建此备份时使用的密码",
                }),
            };
          }
          const _0x3a4a03 = t.join(_0x3ad321, "backup.zip");
          r.writeFileSync(_0x3a4a03, _0x1949af);
          if (process.platform === "win32") {
            n.execSync(
              "powershell.exe -NoProfile -NonInteractive -Command \"Expand-Archive -Path '" +
                _0x3a4a03.replace(/'/g, "''") +
                "' -DestinationPath '" +
                _0x3ad321.replace(/'/g, "''") +
                "' -Force\"",
              {
                maxBuffer: 104857600,
                windowsHide: true,
              },
            );
          } else {
            n.execSync('unzip -o "' + _0x3a4a03 + '" -d "' + _0x3ad321 + '"', {
              maxBuffer: 104857600,
            });
          }
          try {
            r.unlinkSync(_0x3a4a03);
          } catch {}
        } else if (process.platform === "win32") {
          n.execSync(
            "powershell.exe -NoProfile -NonInteractive -Command \"Expand-Archive -Path '" +
              _0x59ee33.replace(/'/g, "''") +
              "' -DestinationPath '" +
              _0x3ad321.replace(/'/g, "''") +
              "' -Force\"",
            _0x2a92f4,
          );
        } else {
          n.execSync('unzip -o "' + _0x59ee33 + '" -d "' + _0x3ad321 + '"', {
            maxBuffer: 104857600,
          });
        }
      } catch (_0x19fe4f) {
        console.error("[backup:restore] extract failed:", _0x19fe4f);
        return {
          success: !1,
          error: Rt(z, {
            message: _0x19fe4f?.message ?? String(_0x19fe4f),
          }),
        };
      }
      const _0x18cae4 = i.readBackupMemoryScopeMarker(_0x3ad321);
      const _0x419df6 = _0x18cae4?.memoryClearGeneration ?? 0;
      const _0x3d2119 = await c.beginAccountMemoryRestoreProtection();
      vr = _0x3d2119.release;
      const _0x3750a6 = _0x3d2119.fence;
      const _0x38c1af = i.getMemoryFenceAccountHash(c.getMiyangUserId());
      const _0x40c3aa = Boolean(
        _0x18cae4 && _0x18cae4.accountHash === _0x38c1af,
      );
      const _0x3204d7 =
        _0x40c3aa && i.shouldRestoreBackupMemory(_0x419df6, _0x3750a6);
      const _0x361d33 = {
        backupMemoryClearGeneration: _0x419df6,
        backupAccountMatches: _0x40c3aa,
        restoreMemory: _0x3204d7,
      };
      console.log("[backup:restore] memory fence decision:", _0x361d33);
      await (async function () {
        yr = !0;
        wr = null;
        fr = !1;
        kr = [];
        c.stopCloudSync();
        try {
          globalThis.__alicePersonaSystem?.shutdown?.();
        } catch (_0x209323) {
          console.error("[backup:restore] persona shutdown failed:", _0x209323);
          throw _0x209323;
        }
        try {
          await Promise.race([
            pr?.dispose() ?? Promise.resolve(),
            ko(15000, "runtime_dispose"),
          ]);
        } catch (_0xfebfb8) {
          console.error("[backup:restore] runtime dispose failed:", _0xfebfb8);
          throw _0xfebfb8;
        }
        const _0x4e318c = [
          async () => {
            const { jsonDb: _0x21967a } = await Promise.resolve()
              .then(() => require("./chunks/taH-CJ6-.js"))
              .then((_0x9892c) => _0x9892c.jsondb);
            await Promise.race([_0x21967a.flush(), ko(8000, "jsondb_flush")]);
            _0x21967a.close();
          },
          async () => {
            (
              await Promise.resolve()
                .then(() => require("./chunks/taH-CJ6-.js"))
                .then((_0x3d28a9) => _0x3d28a9.state)
            ).closePersonaDb();
          },
          async () => {
            (
              await Promise.resolve()
                .then(() => require("./chunks/taH-CJ6-.js"))
                .then((_0x288370) => _0x288370.db)
            ).closePocketDb();
          },
          async () => {
            (
              await Promise.resolve()
                .then(() => require("./chunks/taH-CJ6-.js"))
                .then((_0x9820a7) => _0x9820a7.db$1)
            ).closeReadingDb();
          },
          async () => {
            (
              await Promise.resolve()
                .then(() => require("./chunks/taH-CJ6-.js"))
                .then((_0x32e078) => _0x32e078.db$2)
            ).closeEmailDb();
          },
          async () => {
            (
              await Promise.resolve()
                .then(() => require("./chunks/taH-CJ6-.js"))
                .then((_0x791508) => _0x791508.memory_kv)
            ).closeMemoryKvDb();
          },
        ];
        for (const _0x3a9583 of _0x4e318c) {
          try {
            await _0x3a9583();
          } catch (_0x2918c8) {
            console.error("[backup:restore] database close failed:", _0x2918c8);
            throw _0x2918c8;
          }
        }
      })();
      const _0x39e003 = new Date();
      const _0x25b606 = (_0xff5dfd) => String(_0xff5dfd).padStart(2, "0");
      const _0x1cb05a =
        _0x39e003.getFullYear() +
        "-" +
        _0x25b606(_0x39e003.getMonth() + 1) +
        "-" +
        _0x25b606(_0x39e003.getDate()) +
        "-" +
        _0x25b606(_0x39e003.getHours()) +
        _0x25b606(_0x39e003.getMinutes()) +
        _0x25b606(_0x39e003.getSeconds());
      try {
        i.pruneSnapshotDirs(_0x1ca303);
      } catch (_0x8ac68c) {
        console.warn(
          "[backup:restore] snapshot prune failed:",
          _0x8ac68c?.message,
        );
      }
      _0x52c38f = t.join(_0x1ca303, "pre-restore-" + _0x1cb05a);
      r.mkdirSync(_0x52c38f, {
        recursive: !0,
      });
      const _0x8d50fc = new Set([
        "backups",
        "logs",
        "otel",
        "subagent-results",
        ".tmp",
        ".trash",
        ".instances",
      ]);
      const { readdirSync: _0x28785b } = require("fs");
      const _0x69a25a = {
        withFileTypes: !0,
      };
      for (const _0x535233 of _0x28785b(_0x1c6735, _0x69a25a)) {
        if (_0x8d50fc.has(_0x535233.name)) {
          continue;
        }
        const _0x5b7368 = t.join(_0x1c6735, _0x535233.name);
        const _0x15d0db = t.join(_0x52c38f, _0x535233.name);
        try {
          const _0x34d322 = {
            recursive: !0,
          };
          _0x421781(_0x5b7368, _0x15d0db, _0x34d322);
        } catch (_0x510668) {
          console.error(
            "[backup:restore] snapshot " + _0x535233.name + " failed:",
            _0x510668,
          );
          throw _0x510668;
        }
      }
      wr = _0x52c38f;
      console.log("[backup:restore] pre-restore backup → " + _0x52c38f);
      const { files: _0x9f8beb, directories: _0xb3d15a } =
        i.getLocalBackupRestorePlan(_0x3204d7);
      kr = [..._0x9f8beb, ..._0xb3d15a];
      let _0x5f0154 = 0;
      for (const _0x39b19e of _0x9f8beb) {
        const _0x1fffa2 = t.join(_0x3ad321, _0x39b19e);
        if (r.existsSync(_0x1fffa2)) {
          try {
            _0x421781(_0x1fffa2, t.join(_0x1c6735, _0x39b19e));
            _0x5f0154++;
          } catch (_0x3697e1) {
            console.error(
              "[backup:restore] failed to restore " + _0x39b19e + ":",
              _0x3697e1,
            );
            throw _0x3697e1;
          }
        }
      }
      for (const _0xbac43a of _0xb3d15a) {
        const _0x58b937 = t.join(_0x3ad321, _0xbac43a);
        if (r.existsSync(_0x58b937)) {
          try {
            const _0x54008d = {
              recursive: !0,
            };
            _0x421781(_0x58b937, t.join(_0x1c6735, _0xbac43a), _0x54008d);
            _0x5f0154++;
          } catch (_0x4b8b12) {
            console.error(
              "[backup:restore] failed to restore dir " + _0xbac43a + ":",
              _0x4b8b12,
            );
            throw _0x4b8b12;
          }
        }
      }
      if (!_0x3204d7) {
        try {
          i.sanitizeRestoredAliceDbMemory(t.join(_0x1c6735, "alice.db"));
        } catch (_0x4044f1) {
          console.error(
            "[backup:restore] sanitize restored memory failed:",
            _0x4044f1,
          );
          bo();
          await So();
          vo();
          return {
            success: !1,
            error: Rt(H, {
              message:
                _0x4044f1 instanceof Error
                  ? _0x4044f1.message
                  : String(_0x4044f1),
            }),
            needRestart: !0,
          };
        }
      }
      try {
        const { rmSync: _0x21c1fc } = require("fs");
        const _0x2eaa38 = {
          recursive: !0,
          force: !0,
        };
        _0x21c1fc(_0x3ad321, _0x2eaa38);
      } catch (_0x280348) {
        console.warn(
          "[backup:restore] temporary extraction cleanup failed:",
          _0x280348,
        );
      }
      const _0x3424b1 = {
        memoryRestored: _0x3204d7,
      };
      console.log(
        "[backup:restore] restored " + _0x5f0154 + " items from " + _0xc779c3,
        _0x3424b1,
      );
      console.log("[backup:restore] relaunching app immediately");
      wr = null;
      kr = [];
      await So();
      vo();
      return {
        success: !0,
        restoredCount: _0x5f0154,
        preRestoreDir: _0x52c38f,
        needRestart: !0,
        memoryRestored: _0x3204d7,
      };
    }),
);
gs("backup:delete", async (_0x53d949, { fileName: _0xaff330 }) => {
  const _0xa94669 = mo();
  if (
    (!_0xaff330.startsWith("alice-backup-") &&
      !_0xaff330.startsWith("auto-alice-backup-")) ||
    (!_0xaff330.endsWith(".zip") && !_0xaff330.endsWith(".alice-backup"))
  ) {
    return {
      success: !1,
      error: Rt(Y),
    };
  }
  const _0x26a371 = t.join(_0xa94669, _0xaff330);
  if (r.existsSync(_0x26a371)) {
    r.unlinkSync(_0x26a371);
    i.invalidateBackupStorageStats(i.getAliceDir());
    return {
      success: true,
    };
  } else {
    return {
      success: false,
      error: Rt(X),
    };
  }
});
gs("backup:showInFinder", async (_0x53782a, { fileName: _0x18989e }) => {
  const _0x5c77f3 = t.join(mo(), _0x18989e);
  if (r.existsSync(_0x5c77f3)) {
    e.shell.showItemInFolder(_0x5c77f3);
  }
  return !0;
});
gs("backup:decryptToTemp", async (_0x3fec96, { fileName: _0x28c163 }) => {
  if (!_0x28c163?.endsWith(".alice-backup")) {
    return {
      ok: !1,
      error: Rt(te),
    };
  }
  if (!/^(?:alice-backup-|auto-alice-backup-)/.test(_0x28c163)) {
    return {
      ok: !1,
      error: Rt(Y),
    };
  }
  const _0x5c9e35 = mo();
  const _0x4295ff = t.join(_0x5c9e35, _0x28c163);
  if (!r.existsSync(_0x4295ff)) {
    return {
      ok: !1,
      error: Rt(X),
    };
  }
  if (!i.keyManager.isUnlocked()) {
    return {
      ok: !1,
      error: Rt(Z),
    };
  }
  try {
    const _0x4ffdcc = r.readFileSync(_0x4295ff);
    const _0x40319a = i.keyManager.getKeyMeta()?.salt;
    const _0x5e8955 = i.unpackAliceBackupToZip(
      _0x4ffdcc,
      i.keyManager.exportKey(),
      _0x40319a ? Buffer.from(_0x40319a, "base64") : undefined,
    );
    if (_0x5e8955.length < 4 || _0x5e8955.readUInt32LE(0) !== 67324752) {
      return {
        ok: !1,
        error: Rt(ee),
      };
    }
    const _0x41cc36 = r.mkdtempSync(t.join(s.tmpdir(), "alice-backup-"));
    const _0x1309ab = _0x28c163.replace(/\.alice-backup$/i, ".zip");
    const _0x4cceb8 = t.join(_0x41cc36, _0x1309ab);
    r.writeFileSync(_0x4cceb8, _0x5e8955);
    return {
      ok: !0,
      zipPath: _0x4cceb8,
    };
  } catch (_0x1f7bfb) {
    console.error("[backup:decryptToTemp]", _0x1f7bfb);
    return {
      ok: !1,
      error: _0x1f7bfb?.message ?? String(_0x1f7bfb),
    };
  }
});
gs("backup:getAutoSettings", async () => {
  const { jsonDb: _0x17b004 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x8f8b9) => _0x8f8b9.jsondb);
  const _0x42279f = _0x17b004.getSettings();
  return {
    enabled: !1 !== _0x42279f?.autoBackupEnabled,
    keepCount:
      typeof _0x42279f?.autoBackupKeepCount == "number"
        ? _0x42279f.autoBackupKeepCount
        : 7,
    lastAutoBackupDate: _0x42279f?.lastAutoBackupDate ?? null,
  };
});
gs(
  "backup:setAutoSettings",
  async (_0x2fb9f9, { enabled: _0x28fd51, keepCount: _0x31e2a1 }) => {
    const { jsonDb: _0x4caa93 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x4f0c47) => _0x4f0c47.jsondb);
    _0x4caa93.setSettings({
      autoBackupEnabled: _0x28fd51,
      autoBackupKeepCount: Math.max(1, Math.min(30, _0x31e2a1)),
    });
    console.log(
      "[AutoBackup] settings updated: enabled=" +
        _0x28fd51 +
        ", keepCount=" +
        _0x31e2a1,
    );
    return {
      success: !0,
    };
  },
);
gs("data:getDataDir", async () => {
  const { getCurrentAliceDir: _0x404753, getDefaultAliceDirPath: _0x5eb33b } =
    await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x5cbf51) => _0x5cbf51.paths);
  return {
    current: _0x404753(),
    default: _0x5eb33b(),
  };
});
gs("data:selectNewDataDir", async () => {
  const _0x39dc6e = {
    cancelled: !0,
  };
  if (!mr) {
    return _0x39dc6e;
  }
  const _0x2c3779 = await e.dialog.showOpenDialog(mr, {
    title: Rt(de),
    properties: ["openDirectory", "createDirectory"],
    buttonLabel: Rt(we),
  });
  const _0x165de0 = {
    cancelled: !0,
  };
  if (_0x2c3779.canceled || !_0x2c3779.filePaths[0]) {
    return _0x165de0;
  } else {
    return {
      cancelled: false,
      path: _0x2c3779.filePaths[0],
    };
  }
});
gs("data:migrateDataDir", async (_0x321e4f, { targetDir: _0x396466 }) => {
  const { getCurrentAliceDir: _0x289ab4, setAliceDataDir: _0x5d2b4b } =
    await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x1757be) => _0x1757be.paths);
  const {
    existsSync: _0x49c2d1,
    readdirSync: _0x4de21a,
    mkdirSync: _0x23738b,
  } = require("fs");
  const {
    join: _0x5a4059,
    resolve: _0x26846f,
    normalize: _0x22bdc9,
  } = require("path");
  const { spawn: _0x426776 } = require("child_process");
  const _0x3f4a43 = _0x22bdc9(_0x26846f(_0x289ab4()));
  const _0x2eb854 = _0x22bdc9(_0x26846f(_0x396466));
  if (_0x3f4a43 === _0x2eb854) {
    return {
      success: !1,
      error: Rt(Oe),
    };
  }
  const _0xe4af41 = process.platform === "win32" ? "\\" : "/";
  if (_0x2eb854.startsWith(_0x3f4a43 + _0xe4af41)) {
    return {
      success: !1,
      error: Rt(ze),
    };
  }
  if (!_0x49c2d1(_0x3f4a43)) {
    return {
      success: !1,
      error: Rt(He, {
        path: _0x3f4a43,
      }),
    };
  }
  let _0x55d7b2 = _0x2eb854;
  try {
    const _0x6945d4 = {
      recursive: !0,
    };
    _0x23738b(_0x55d7b2, _0x6945d4);
  } catch (_0x4113db) {
    const _0x34f931 = {
      message: _0x4113db.message,
    };
    return {
      success: !1,
      error: Rt(Ge, _0x34f931),
    };
  }
  try {
    const _0x1860b2 = _0x4de21a(_0x55d7b2);
    const _0x352eee =
      _0x49c2d1(_0x5a4059(_0x55d7b2, "alice.db")) ||
      _0x49c2d1(_0x5a4059(_0x55d7b2, "ALICE.md")) ||
      _0x49c2d1(_0x5a4059(_0x55d7b2, "user-memory"));
    if (_0x1860b2.length > 0 && !_0x352eee) {
      _0x55d7b2 = _0x5a4059(_0x55d7b2, "AliceData");
      _0x23738b(_0x55d7b2, {
        recursive: true,
      });
    }
  } catch {}
  try {
    const { jsonDb: _0x53c8c5 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2f7d98) => _0x2f7d98.jsondb);
    await _0x53c8c5.flush();
    console.log("[MigrateDataDir] WAL checkpoint done");
  } catch (_0x3d6793) {
    console.warn(
      "[MigrateDataDir] WAL checkpoint failed (non-fatal):",
      _0x3d6793,
    );
  }
  const _0x2fd519 = await new Promise((_0x1729ab) => {
    if (process.platform === "win32") {
      const _0x3fd9e2 = {
        windowsHide: !0,
      };
      const _0x35353b = _0x426776(
        "robocopy",
        [
          _0x3f4a43,
          _0x55d7b2,
          "/E",
          "/COPY:DAT",
          "/R:3",
          "/W:2",
          "/MT:8",
          "/XF",
          "*.lnk",
        ],
        _0x3fd9e2,
      );
      const _0xba0318 = {
        ok: !1,
        code: -1,
      };
      _0x35353b.on("close", (_0x159235) =>
        _0x1729ab({
          ok: (_0x159235 ?? 16) < 8,
          code: _0x159235 ?? 16,
        }),
      );
      _0x35353b.on("error", () => _0x1729ab(_0xba0318));
    } else {
      const _0x451070 = {
        windowsHide: !0,
      };
      const _0x103fab = _0x3f4a43.endsWith("/") ? _0x3f4a43 : _0x3f4a43 + "/";
      const _0x1d9e7e = _0x426776(
        "rsync",
        ["-a", _0x103fab, _0x55d7b2 + "/"],
        _0x451070,
      );
      _0x1d9e7e.on("close", (_0x1abada) =>
        _0x1729ab({
          ok: _0x1abada === 0,
          code: _0x1abada ?? 1,
        }),
      );
      _0x1d9e7e.on("error", () => {
        const _0x550afd = _0x426776("cp", ["-R", _0x103fab, _0x55d7b2 + "/"]);
        const _0x38cb7e = {
          ok: !1,
          code: -1,
        };
        _0x550afd.on("close", (_0x590aeb) =>
          _0x1729ab({
            ok: _0x590aeb === 0,
            code: _0x590aeb ?? 1,
          }),
        );
        _0x550afd.on("error", () => _0x1729ab(_0x38cb7e));
      });
    }
  });
  if (!_0x2fd519.ok) {
    return {
      success: !1,
      error: Rt(Ve, {
        code: _0x2fd519.code,
      }),
    };
  }
  const _0x42da6c = _0x49c2d1(_0x5a4059(_0x3f4a43, "alice.db"));
  if (_0x42da6c && !_0x49c2d1(_0x5a4059(_0x55d7b2, "alice.db"))) {
    return {
      success: !1,
      error: Rt(Ke),
    };
  }
  if (_0x42da6c) {
    try {
      const _0x247144 = {
        readonly: !0,
        fileMustExist: !0,
      };
      const _0x384b28 = require("better-sqlite3");
      const _0xa56f2d = new _0x384b28(
        _0x5a4059(_0x55d7b2, "alice.db"),
        _0x247144,
      );
      try {
        const _0x361d90 = {
          simple: !0,
        };
        const _0x27f75b = _0xa56f2d.pragma("integrity_check", _0x361d90) || "";
        if (_0x27f75b.toLowerCase() !== "ok") {
          throw new Error("目标库完整性检查未通过：" + _0x27f75b);
        }
        const _0x204f62 = _0xa56f2d
          .prepare(
            "SELECT COUNT(*) AS c FROM sqlite_master WHERE type='table' AND name IN ('sessions','messages')",
          )
          .get();
        if (!_0x204f62 || _0x204f62.c < 2) {
          throw new Error("目标库缺少核心表（sessions/messages）");
        }
        let _0x192e40 = -1;
        try {
          const _0x33c610 = {
            readonly: !0,
            fileMustExist: !0,
          };
          const _0x178643 = new _0x384b28(
            _0x5a4059(_0x3f4a43, "alice.db"),
            _0x33c610,
          );
          try {
            _0x192e40 = _0x178643
              .prepare("SELECT COUNT(*) AS c FROM sessions")
              .get().c;
          } finally {
            _0x178643.close();
          }
        } catch {}
        if (_0x192e40 >= 0) {
          const _0x466369 = _0xa56f2d
            .prepare("SELECT COUNT(*) AS c FROM sessions")
            .get().c;
          if (_0x466369 < _0x192e40) {
            throw new Error(
              "目标会话数(" +
                _0x466369 +
                ")少于源会话数(" +
                _0x192e40 +
                ")，复制可能不完整",
            );
          }
        }
      } finally {
        _0xa56f2d.close();
      }
      console.log("[MigrateDataDir] 目标库完整性校验通过");
    } catch (_0x369678) {
      console.error(
        "[MigrateDataDir] 目标库完整性校验失败，取消迁移:",
        _0x369678?.message,
      );
      return {
        success: !1,
        error: Rt(Je, {
          message: _0x369678?.message ?? String(_0x369678),
        }),
      };
    }
  }
  try {
    _0x5d2b4b(_0x55d7b2);
  } catch (_0x200d99) {
    console.error("[MigrateDataDir] 指针写入被拒绝:", _0x200d99?.message);
    return {
      success: !1,
      error: _0x200d99?.message || Rt(Qe),
    };
  }
  const _0xd35cac = {
    success: !0,
    finalPath: _0x55d7b2,
    needRestart: !0,
  };
  return _0xd35cac;
});
gs("data:resetDataDir", async () => {
  const { resetAliceDataDir: _0x51f738, getDefaultAliceDirPath: _0x51c486 } =
    await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x3735dd) => _0x3735dd.paths);
  _0x51f738();
  return {
    success: !0,
    path: _0x51c486(),
  };
});
gs("data:getDiagnostics", async () => {
  const { getCurrentAliceDir: _0x4eb68a, getDefaultAliceDirPath: _0x2b1fc8 } =
    await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x4eebe8) => _0x4eebe8.paths);
  const {
    existsSync: _0x382a89,
    statSync: _0x59b85d,
    readdirSync: _0x151dc9,
  } = await Promise.resolve().then(() => u(require("fs")));
  const { join: _0x147b86 } = await Promise.resolve().then(() =>
    u(require("path")),
  );
  const { homedir: _0x4d681f } = await Promise.resolve().then(() =>
    u(require("os")),
  );
  const _0x98d5cc = _0x4d681f();
  const _0x3f3723 = _0x4eb68a();
  const _0x19407a = _0x2b1fc8();
  const _0x22cbbf = _0x147b86(_0x98d5cc, ".alice-pointer.json");
  let _0x2a0b84 = "";
  try {
    if (_0x382a89(_0x22cbbf)) {
      _0x2a0b84 = require("fs").readFileSync(_0x22cbbf, "utf-8");
    }
  } catch {}
  const _0x30ce88 = _0x147b86(_0x3f3723, "alice.db");
  let _0x1c45f4 = 0;
  let _0x24a647 = "";
  try {
    if (_0x382a89(_0x30ce88)) {
      const _0xa1a984 = _0x59b85d(_0x30ce88);
      _0x1c45f4 = _0xa1a984.size;
      _0x24a647 = _0xa1a984.mtime.toLocaleString("zh-CN");
    }
  } catch {}
  const _0x577fc0 = new Set([
    "windows",
    "program files",
    "program files (x86)",
    "programdata",
    "system volume information",
    "$recycle.bin",
    "recovery",
  ]);
  const _0x58631a = [];
  const _0x19490b = _0x147b86(_0x19407a, "alice.db");
  if (_0x19407a !== _0x3f3723 && _0x382a89(_0x19490b)) {
    try {
      const _0x41ef05 = _0x59b85d(_0x19490b);
      _0x58631a.push({
        path: _0x19490b,
        size: _0x41ef05.size,
        modified: _0x41ef05.mtime.toLocaleString("zh-CN"),
      });
    } catch {}
  }
  if (process.platform === "win32") {
    const { userInfo: _0x453187 } = require("os");
    const _0x3a6846 = _0x453187().username;
    const _0x407f6d = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
      .split("")
      .filter((_0x1741e2) => _0x382a89(_0x1741e2 + ":\\"));
    const _0x1c6281 = Date.now() + 8000;
    const _0x5a3b56 = 5;
    const _0x37650c = (_0x3c18b4, _0x2ba8b1) => {
      if (Date.now() > _0x1c6281 || _0x2ba8b1 > _0x5a3b56) {
        return;
      }
      const _0x57911b = _0x147b86(_0x3c18b4, "alice.db");
      if (
        _0x382a89(_0x57911b) &&
        _0x57911b !== _0x30ce88 &&
        _0x57911b !== _0x19490b
      ) {
        try {
          const _0x4deac0 = _0x59b85d(_0x57911b);
          _0x58631a.push({
            path: _0x57911b,
            size: _0x4deac0.size,
            modified: _0x4deac0.mtime.toLocaleString("zh-CN"),
          });
        } catch {}
      }
      if (!(_0x2ba8b1 >= _0x5a3b56)) {
        try {
          const _0x3bd968 = {
            withFileTypes: !0,
          };
          const _0x4fe152 = _0x151dc9(_0x3c18b4, _0x3bd968);
          for (const _0x5bab7b of _0x4fe152) {
            if (Date.now() > _0x1c6281) {
              return;
            }
            if (!_0x5bab7b.isDirectory()) {
              continue;
            }
            const _0x228f18 = _0x5bab7b.name.toLowerCase();
            if (!_0x577fc0.has(_0x228f18)) {
              if (_0x228f18 === "users") {
                const _0x40e8f6 = _0x147b86(
                  _0x3c18b4,
                  _0x5bab7b.name,
                  _0x3a6846,
                );
                if (_0x382a89(_0x40e8f6)) {
                  _0x37650c(_0x40e8f6, _0x2ba8b1 + 1);
                }
                continue;
              }
              _0x37650c(_0x147b86(_0x3c18b4, _0x5bab7b.name), _0x2ba8b1 + 1);
            }
          }
        } catch {}
      }
    };
    for (const _0x5850d3 of _0x407f6d) {
      if (Date.now() > _0x1c6281) {
        break;
      }
      const _0x7a7929 = _0x5850d3 + ":\\";
      if (_0x382a89(_0x7a7929)) {
        try {
          const _0x474828 = {
            withFileTypes: !0,
          };
          const _0x2902c9 = _0x151dc9(_0x7a7929, _0x474828);
          for (const _0x133b7e of _0x2902c9) {
            if (Date.now() > _0x1c6281) {
              break;
            }
            if (!_0x133b7e.isDirectory()) {
              continue;
            }
            const _0x1f53d3 = _0x133b7e.name.toLowerCase();
            if (!_0x577fc0.has(_0x1f53d3)) {
              if (_0x1f53d3 === "users") {
                const _0x2b7624 = _0x147b86(
                  _0x7a7929,
                  _0x133b7e.name,
                  _0x3a6846,
                );
                if (_0x382a89(_0x2b7624)) {
                  _0x37650c(_0x2b7624, 1);
                }
                continue;
              }
              _0x37650c(_0x147b86(_0x7a7929, _0x133b7e.name), 1);
            }
          }
        } catch {
          continue;
        }
      }
    }
  }
  return {
    currentDir: _0x3f3723,
    defaultDir: _0x19407a,
    pointerFile: _0x22cbbf,
    pointerContent: _0x2a0b84,
    dbPath: _0x30ce88,
    dbSize: _0x1c45f4,
    dbModified: _0x24a647,
    dbExists: _0x382a89(_0x30ce88),
    otherDbs: _0x58631a,
    platform: process.platform,
  };
});
gs(
  "data:diagnoseHealth",
  async (_0x4833ab, { candidatePaths: _0x4955a5 } = {}) => {
    const { diagnoseDataDirHealth: _0x79999e } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x58c714) => _0x58c714.paths);
    try {
      return _0x79999e(_0x4955a5 ?? []);
    } catch (_0x5600eb) {
      console.warn(
        "[data:diagnoseHealth] 自检失败（不阻断启动）:",
        _0x5600eb?.message,
      );
      return {
        hasIssue: !1,
        issue: "none",
        currentDir: "",
        currentDbSize: 0,
        currentDbMtime: 0,
      };
    }
  },
);
gs(
  "data:setDataDirManually",
  async (_0x1289b5, { targetDir: _0x5c8b0f, force: _0x323790 }) => {
    const { setAliceDataDir: _0x20b00b } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x49b95f) => _0x49b95f.paths);
    const { existsSync: _0x33079e } = require("fs");
    const { join: _0x16f4e3 } = require("path");
    if (!_0x5c8b0f || !_0x5c8b0f.trim()) {
      return {
        success: !1,
        error: Rt(Qe),
      };
    }
    if (!_0x33079e(_0x16f4e3(_0x5c8b0f, "alice.db"))) {
      return {
        success: !1,
        error: Rt(Ke),
      };
    }
    try {
      _0x20b00b(_0x5c8b0f, {
        force: !0 === _0x323790,
      });
      return {
        success: !0,
        finalPath: _0x5c8b0f,
        needRestart: !0,
      };
    } catch (_0x376070) {
      console.error(
        "[data:setDataDirManually] 指针写入被拒绝:",
        _0x376070?.message,
      );
      return {
        success: !1,
        error: _0x376070?.message || Rt(Qe),
      };
    }
  },
);
gs("data:selectDbFile", async () => {
  const _0x44af1a = {
    cancelled: !0,
  };
  if (!mr || mr.isDestroyed()) {
    return _0x44af1a;
  }
  const _0x3fd461 = await e.dialog.showOpenDialog(mr, {
    title: Rt(he),
    properties: ["openFile"],
    filters: [
      {
        name: Rt(Pe),
        extensions: ["db"],
      },
      {
        name: Rt(Se),
        extensions: ["*"],
      },
    ],
  });
  const _0x47e9f4 = {
    cancelled: !0,
  };
  if (_0x3fd461.canceled || _0x3fd461.filePaths.length === 0) {
    return _0x47e9f4;
  } else {
    return {
      cancelled: false,
      filePath: _0x3fd461.filePaths[0],
    };
  }
});
gs("data:mergeFromOldDb", async (_0x19097f, { sourceDbPath: _0x35115a }) => {
  const { getCurrentAliceDir: _0x2be4c2 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x42d919) => _0x42d919.paths);
  const {
    existsSync: _0x31a92c,
    mkdirSync: _0x1c8f23,
    copyFileSync: _0x256a49,
  } = await Promise.resolve().then(() => u(require("fs")));
  const { join: _0xfe96b3, dirname: _0x1d5f3c } = await Promise.resolve().then(
    () => u(require("path")),
  );
  const _0x2763bc = _0x2be4c2();
  const _0x3025df = _0xfe96b3(_0x2763bc, "alice.db");
  if (!_0x31a92c(_0x35115a)) {
    return {
      success: !1,
      error: Rt(Ye),
    };
  }
  if (_0x35115a === _0x3025df) {
    return {
      success: !1,
      error: Rt(Xe),
    };
  }
  if (!_0x31a92c(_0x3025df)) {
    return {
      success: !1,
      error: Rt(Ze),
    };
  }
  const _0x2d4d82 = _0xfe96b3(_0x2763bc, "backups");
  const _0x477a0b = {
    recursive: !0,
  };
  _0x1c8f23(_0x2d4d82, _0x477a0b);
  const _0x387bb0 = _0xfe96b3(
    _0x2d4d82,
    "alice_before_merge_" +
      new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19) +
      ".db",
  );
  try {
    _0x256a49(_0x3025df, _0x387bb0);
  } catch (_0x2b49ad) {
    const _0x383b69 = {
      message: _0x2b49ad.message,
    };
    return {
      success: !1,
      error: Rt(J, _0x383b69),
    };
  }
  try {
    const { jsonDb: _0x41242e } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x569e27) => _0x569e27.jsondb);
    _0x41242e.flush();
    const _0x701a06 = new (require("better-sqlite3"))(_0x3025df);
    _0x701a06.pragma("journal_mode = WAL");
    _0x701a06.pragma("foreign_keys = OFF");
    _0x701a06.exec(
      "ATTACH DATABASE '" + _0x35115a.replace(/'/g, "''") + "' AS old_db",
    );
    const _0x3b6a07 = [
      "session_groups",
      "sessions",
      "messages",
      "tasks",
      "scheduled_tasks",
      "task_executions",
      "keystore",
    ];
    const _0x14a308 = {};
    _0x701a06.transaction(() => {
      for (const _0xbc3ffc of _0x3b6a07) {
        try {
          if (
            !_0x701a06
              .prepare(
                "SELECT name FROM old_db.sqlite_master WHERE type='table' AND name=?",
              )
              .get(_0xbc3ffc)
          ) {
            _0x14a308[_0xbc3ffc] = 0;
            continue;
          }
          const _0x10b560 = _0x701a06
            .pragma("table_info(" + _0xbc3ffc + ")")
            .map((_0x4805db) => _0x4805db.name);
          const _0x430de0 = _0x701a06
            .pragma("old_db.table_info(" + _0xbc3ffc + ")")
            .map((_0x460852) => _0x460852.name);
          const _0x3412d4 = _0x10b560.filter((_0xbb8817) =>
            _0x430de0.includes(_0xbb8817),
          );
          if (_0x3412d4.length === 0) {
            _0x14a308[_0xbc3ffc] = 0;
            continue;
          }
          const _0xe469ea = _0x3412d4
            .map((_0x34e09d) => '"' + _0x34e09d + '"')
            .join(", ");
          const _0x3cd98e = _0x701a06
            .prepare(
              'INSERT OR IGNORE INTO main."' +
                _0xbc3ffc +
                '" (' +
                _0xe469ea +
                ") SELECT " +
                _0xe469ea +
                ' FROM old_db."' +
                _0xbc3ffc +
                '"',
            )
            .run();
          _0x14a308[_0xbc3ffc] = _0x3cd98e.changes;
        } catch (_0x4608d3) {
          console.warn(
            "[mergeFromOldDb] 合并表 " + _0xbc3ffc + " 时出错，已跳过：",
            _0x4608d3.message,
          );
          _0x14a308[_0xbc3ffc] = -1;
        }
      }
    })();
    _0x701a06.exec("DETACH DATABASE old_db");
    _0x701a06.pragma("foreign_keys = ON");
    _0x701a06.close();
    const _0x617ec1 = Object.values(_0x14a308)
      .filter((_0x127db2) => _0x127db2 > 0)
      .reduce((_0x356180, _0x1d9ece) => _0x356180 + _0x1d9ece, 0);
    console.log("[mergeFromOldDb] 合并结果：", _0x14a308);
    return {
      success: !0,
      backupPath: _0x387bb0,
      results: _0x14a308,
      totalImported: _0x617ec1,
    };
  } catch (_0x3aa4be) {
    console.error("[mergeFromOldDb] 合并失败：", _0x3aa4be);
    return {
      success: !1,
      error: _0x3aa4be.message || Rt(We),
      backupPath: _0x387bb0,
    };
  }
});
gs("data:exportMigrationPack", async (_0x3aa28, { targetKey: _0x267912 }) => {
  const { getCurrentAliceDir: _0x5ebaf9 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x28b2cc) => _0x28b2cc.paths);
  const _0x4b04ad = require("crypto");
  const {
    existsSync: _0x4f95f2,
    mkdirSync: _0x2c8b2a,
    readdirSync: _0x57c4b6,
    statSync: _0x16be3,
    createReadStream: _0x58c1de,
    createWriteStream: _0x7cd55,
    unlinkSync: _0x2510cd,
    readFileSync: _0x47a201,
    writeFileSync: _0x1849d7,
  } = require("fs");
  const { join: _0x4effa5, dirname: _0x285476 } = require("path");
  const _0x204f27 = require("os");
  const { spawn: _0x5ad23d } = require("child_process");
  let _0x166986;
  try {
    _0x166986 = Buffer.from(_0x267912.trim(), "base64");
    if (_0x166986.length !== 32) {
      throw new Error("invalid length");
    }
  } catch {
    return {
      success: !1,
      error: Rt(et),
    };
  }
  try {
    const { jsonDb: _0x407102 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x4137e0) => _0x4137e0.jsondb);
    await _0x407102.flush();
    console.log("[ExportMigration] WAL checkpoint done");
  } catch (_0x194fc1) {
    console.warn(
      "[ExportMigration] WAL checkpoint failed (non-fatal):",
      _0x194fc1,
    );
  }
  const _0x341a77 = _0x5ebaf9();
  if (!mr) {
    return {
      success: !1,
      error: Rt(G),
    };
  }
  const _0x1a57f4 = await e.dialog.showSaveDialog(mr, {
    title: Rt(ge),
    defaultPath:
      "alice-migration-" +
      new Date().toISOString().slice(0, 10) +
      ".alice-migration",
    filters: [
      {
        name: "Alice Migration Pack",
        extensions: ["alice-migration"],
      },
    ],
    buttonLabel: Rt(fe),
  });
  const _0x59c0c1 = {
    success: !1,
    error: "cancelled",
  };
  if (_0x1a57f4.canceled || !_0x1a57f4.filePath) {
    return _0x59c0c1;
  }
  const _0x2b8598 = _0x1a57f4.filePath;
  const _0x18e28f = new Set([
    "lance",
    "logs",
    "backups",
    ".trash",
    "subagent-results",
    "file-history",
    ".dev-only",
  ]);
  const _0x17f912 = _0x4effa5(
    _0x204f27.tmpdir(),
    "alice-export-stage-" + Date.now(),
  );
  const _0x11e15f = _0x4effa5(
    _0x204f27.tmpdir(),
    "alice-export-" + Date.now() + ".zip",
  );
  try {
    const _0x3a79ea = {
      recursive: !0,
    };
    _0x2c8b2a(_0x17f912, _0x3a79ea);
    const { app: _0x14133e } = require("electron");
    const _0x236f75 = JSON.stringify(
      {
        version: "1",
        aliceVersion: _0x14133e.getVersion(),
        exportedAt: new Date().toISOString(),
        platform: process.platform,
      },
      null,
      2,
    );
    _0x1849d7(_0x4effa5(_0x17f912, "manifest.json"), _0x236f75, "utf-8");
    const _0x286115 = (_0x28a758, _0x8af656) => {
      let _0x2e540e;
      try {
        _0x2e540e = _0x57c4b6(_0x28a758);
      } catch {
        return;
      }
      for (const _0x4bacbc of _0x2e540e) {
        if (_0x18e28f.has(_0x4bacbc)) {
          continue;
        }
        const _0x557d19 = _0x4effa5(_0x28a758, _0x4bacbc);
        const _0x42111b = _0x4effa5(_0x8af656, _0x4bacbc);
        let _0x383376;
        try {
          _0x383376 = _0x16be3(_0x557d19);
        } catch {
          continue;
        }
        const _0x55ae85 = {
          recursive: !0,
        };
        if (_0x383376.isDirectory()) {
          _0x2c8b2a(_0x42111b, _0x55ae85);
          _0x286115(_0x557d19, _0x42111b);
        } else {
          try {
            const { cpSync: _0x4febfb } = require("fs");
            const _0xdaa8e8 = {
              force: !0,
            };
            _0x4febfb(_0x557d19, _0x42111b, _0xdaa8e8);
          } catch {}
        }
      }
    };
    _0x286115(_0x341a77, _0x17f912);
    console.log("[ExportMigration] Stage dir ready:", _0x17f912);
    await new Promise((_0x30db5a, _0x16ad1d) => {
      if (process.platform === "win32") {
        const _0x3a7cea = {
          windowsHide: !0,
        };
        const _0x4e8e77 = _0x5ad23d(
          "powershell.exe",
          [
            "-NoProfile",
            "-NonInteractive",
            "-Command",
            "Compress-Archive -Path '" +
              _0x17f912 +
              "\\*' -DestinationPath '" +
              _0x11e15f +
              "' -Force",
          ],
          _0x3a7cea,
        );
        let _0x3c4f01 = "";
        _0x4e8e77.stderr?.on("data", (_0x9f5ee6) => {
          _0x3c4f01 += _0x9f5ee6.toString();
        });
        _0x4e8e77.on("close", (_0x471cbf) => {
          if (_0x471cbf === 0) {
            _0x30db5a();
          } else {
            _0x16ad1d(
              new Error(
                "PowerShell Compress-Archive failed (code " +
                  _0x471cbf +
                  "): " +
                  _0x3c4f01,
              ),
            );
          }
        });
        _0x4e8e77.on("error", _0x16ad1d);
      } else {
        const _0x198994 = {
          cwd: _0x17f912,
          windowsHide: !0,
        };
        const _0xfa8ce2 = _0x5ad23d(
          "zip",
          ["-r", "-X", _0x11e15f, "."],
          _0x198994,
        );
        let _0x57810e = "";
        _0xfa8ce2.stderr?.on("data", (_0x117ad5) => {
          _0x57810e += _0x117ad5.toString();
        });
        _0xfa8ce2.on("close", (_0x306d63) => {
          if (_0x306d63 === 0) {
            _0x30db5a();
          } else {
            _0x16ad1d(
              new Error("zip failed (code " + _0x306d63 + "): " + _0x57810e),
            );
          }
        });
        _0xfa8ce2.on("error", (_0x34af40) => {
          const _0x26ec26 = {
            windowsHide: !0,
          };
          const _0x532f4c = _0x5ad23d(
            "ditto",
            ["-c", "-k", "--sequesterRsrc", _0x17f912, _0x11e15f],
            _0x26ec26,
          );
          _0x532f4c.on("close", (_0x594a94) =>
            _0x594a94 === 0
              ? _0x30db5a()
              : _0x16ad1d(new Error("ditto failed (code " + _0x594a94 + ")")),
          );
          _0x532f4c.on("error", () => _0x16ad1d(_0x34af40));
        });
      }
    });
    console.log("[ExportMigration] zip created:", _0x11e15f);
    const _0x1b7b6a = Buffer.from("ALICE-MIGRATION-V1\n", "utf-8");
    const _0x46eda2 = _0x4b04ad.randomBytes(12);
    const _0x3ab97c = _0x1b7b6a.length + 12;
    await new Promise((_0x513820, _0x2bb6ae) => {
      const _0x1d11f2 = _0x4b04ad.createCipheriv(
        "aes-256-gcm",
        _0x166986,
        _0x46eda2,
      );
      const _0x58d3c9 = _0x58c1de(_0x11e15f, {
        highWaterMark: 1048576,
      });
      const _0x8cc6d3 = _0x7cd55(_0x2b8598);
      _0x8cc6d3.write(_0x1b7b6a);
      _0x8cc6d3.write(_0x46eda2);
      _0x8cc6d3.write(Buffer.alloc(16));
      _0x58d3c9.on("data", (_0x52b733) => {
        _0x8cc6d3.write(
          _0x1d11f2.update(
            Buffer.isBuffer(_0x52b733) ? _0x52b733 : Buffer.from(_0x52b733),
          ),
        );
      });
      _0x58d3c9.on("end", () => {
        _0x8cc6d3.write(_0x1d11f2.final());
        _0x8cc6d3.end();
      });
      _0x58d3c9.on("error", _0x2bb6ae);
      _0x8cc6d3.on("error", _0x2bb6ae);
      _0x8cc6d3.on("finish", () => {
        const _0x276fc7 = _0x1d11f2.getAuthTag();
        const {
          open: _0x571294,
          write: _0x462998,
          close: _0x1072df,
        } = require("fs");
        _0x571294(_0x2b8598, "r+", (_0x2fb77d, _0x516659) => {
          if (_0x2fb77d) {
            return _0x2bb6ae(_0x2fb77d);
          }
          _0x462998(
            _0x516659,
            _0x276fc7,
            0,
            _0x276fc7.length,
            _0x3ab97c,
            (_0x202a5b) => {
              _0x1072df(_0x516659, () => {});
              if (_0x202a5b) {
                _0x2bb6ae(_0x202a5b);
              } else {
                _0x513820();
              }
            },
          );
        });
      });
    });
    const _0x5ddfaf = _0x16be3(_0x2b8598).size;
    console.log(
      "[ExportMigration] Saved to " +
        _0x2b8598 +
        ", size=" +
        _0x5ddfaf +
        " bytes",
    );
    return {
      success: !0,
      filePath: _0x2b8598,
    };
  } catch (_0x3aba6f) {
    console.error("[ExportMigration] error:", _0x3aba6f);
    return {
      success: !1,
      error: _0x3aba6f?.message || Rt(V),
    };
  } finally {
    try {
      const { rmSync: _0x41fcc0 } = require("fs");
      const _0x332127 = {
        recursive: !0,
        force: !0,
      };
      _0x41fcc0(_0x17f912, _0x332127);
    } catch {}
    try {
      if (_0x4f95f2(_0x11e15f)) {
        _0x2510cd(_0x11e15f);
      }
    } catch {}
  }
});
gs("data:selectMigrationPackFile", async () => {
  const _0x22c4ac = {
    cancelled: !0,
  };
  if (!mr) {
    return _0x22c4ac;
  }
  const _0x4a47d3 = await e.dialog.showOpenDialog(mr, {
    title: Rt(me),
    properties: ["openFile"],
    filters: [
      {
        name: "Alice Migration Pack",
        extensions: ["alice-migration", "zip"],
      },
    ],
    buttonLabel: Rt(ke),
  });
  const _0x186f8d = {
    cancelled: !0,
  };
  if (_0x4a47d3.canceled || !_0x4a47d3.filePaths[0]) {
    return _0x186f8d;
  } else {
    return {
      cancelled: false,
      filePath: _0x4a47d3.filePaths[0],
    };
  }
});
gs("data:importMigrationPack", async (_0x47de19, { filePath: _0x6acba8 }) => {
  const { getCurrentAliceDir: _0x7b0e88 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x56a8fe) => _0x56a8fe.paths);
  const _0x5cfa82 = require("crypto");
  const {
    readFileSync: _0x3dd6bf,
    existsSync: _0x836089,
    mkdirSync: _0x512585,
    cpSync: _0x43c1a5,
    readdirSync: _0x45e62c,
    rmSync: _0x35e442,
    writeFileSync: _0x1a131c,
    statSync: _0x5bcc21,
    createReadStream: _0x21a910,
    createWriteStream: _0x81db5f,
    openSync: _0x2d7f0c,
    readSync: _0x54a6a8,
    closeSync: _0x539f71,
  } = require("fs");
  const { join: _0x30cd97 } = require("path");
  const _0x4c14b3 = require("os");
  const { spawn: _0x5d3c7e } = require("child_process");
  const _0x42b5e5 = Buffer.from("ALICE-MIGRATION-V1\n", "utf-8");
  const _0x80988 = _0x42b5e5.length + 12 + 16;
  let _0x1ed169;
  try {
    const _0x64e6ba = _0x2d7f0c(_0x6acba8, "r");
    _0x1ed169 = Buffer.alloc(_0x80988);
    const _0x4c16ad = _0x54a6a8(_0x64e6ba, _0x1ed169, 0, _0x80988, 0);
    _0x539f71(_0x64e6ba);
    if (_0x4c16ad < _0x80988) {
      throw new Error("文件过短");
    }
  } catch (_0x42fc42) {
    const _0x388f7b = {
      message: _0x42fc42.message,
    };
    return {
      success: !1,
      error: Rt(tt, _0x388f7b),
    };
  }
  if (!_0x1ed169.slice(0, _0x42b5e5.length).equals(_0x42b5e5)) {
    return {
      success: !1,
      error: Rt(rt),
    };
  }
  const { keyManager: _0xc42689 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x304ee3) => _0x304ee3.keyManager$1);
  let _0x4ff723;
  try {
    _0x4ff723 = _0xc42689.exportKey();
  } catch {
    return {
      success: !1,
      error: Rt(K),
    };
  }
  const _0xb970c8 = Buffer.from(_0x4ff723.trim(), "base64");
  const _0x5cad7e = _0x1ed169.slice(_0x42b5e5.length, _0x42b5e5.length + 12);
  const _0x4afc00 = _0x1ed169.slice(
    _0x42b5e5.length + 12,
    _0x42b5e5.length + 12 + 16,
  );
  const _0x497139 = _0x30cd97(
    _0x4c14b3.tmpdir(),
    "alice-import-" + Date.now() + ".zip",
  );
  const _0x13fffb = _0x30cd97(_0x4c14b3.tmpdir(), "alice-import-" + Date.now());
  try {
    await new Promise((_0x2cf0da, _0x5514f9) => {
      const _0x569f51 = _0x5cfa82.createDecipheriv(
        "aes-256-gcm",
        _0xb970c8,
        _0x5cad7e,
      );
      _0x569f51.setAuthTag(_0x4afc00);
      const _0x4b9443 = {
        start: _0x80988,
        highWaterMark: 1048576,
      };
      const _0x19b0e3 = _0x21a910(_0x6acba8, _0x4b9443);
      const _0x57ccf1 = _0x81db5f(_0x497139);
      _0x19b0e3.on("data", (_0x1ea2a2) => {
        _0x57ccf1.write(
          _0x569f51.update(
            Buffer.isBuffer(_0x1ea2a2) ? _0x1ea2a2 : Buffer.from(_0x1ea2a2),
          ),
        );
      });
      _0x19b0e3.on("end", () => {
        try {
          _0x57ccf1.write(_0x569f51.final());
          _0x57ccf1.end();
        } catch {
          _0x5514f9(new Error(Rt(Ne)));
        }
      });
      _0x19b0e3.on("error", _0x5514f9);
      _0x57ccf1.on("error", _0x5514f9);
      _0x57ccf1.on("finish", _0x2cf0da);
    });
    console.log("[ImportMigration] Decrypted to:", _0x497139);
  } catch (_0x13efbf) {
    try {
      const _0x377558 = {
        force: !0,
      };
      if (_0x836089(_0x497139)) {
        _0x35e442(_0x497139, _0x377558);
      }
    } catch {}
    return {
      success: !1,
      error: _0x13efbf.message || Rt(Ne),
    };
  }
  const _0xd188a0 = {
    recursive: !0,
  };
  _0x512585(_0x13fffb, _0xd188a0);
  try {
    await new Promise((_0x4c0e55, _0x373bdf) => {
      if (process.platform === "win32") {
        const _0x11300d = {
          windowsHide: !0,
        };
        const _0x476440 = _0x5d3c7e(
          "powershell.exe",
          [
            "-NoProfile",
            "-NonInteractive",
            "-Command",
            "Expand-Archive -Path '" +
              _0x497139 +
              "' -DestinationPath '" +
              _0x13fffb +
              "' -Force",
          ],
          _0x11300d,
        );
        let _0x3ebfb1 = "";
        _0x476440.stderr?.on("data", (_0x55f0d7) => {
          _0x3ebfb1 += _0x55f0d7.toString();
        });
        _0x476440.on("close", (_0xea856a) => {
          if (_0xea856a === 0) {
            _0x4c0e55();
          } else {
            _0x373bdf(
              new Error(
                "PowerShell Expand-Archive failed (code " +
                  _0xea856a +
                  "): " +
                  _0x3ebfb1,
              ),
            );
          }
        });
        _0x476440.on("error", _0x373bdf);
      } else {
        const _0x1c49bd = {
          windowsHide: !0,
        };
        const _0x3662ea = _0x5d3c7e(
          "unzip",
          ["-o", "-q", _0x497139, "-d", _0x13fffb],
          _0x1c49bd,
        );
        let _0x35f679 = "";
        _0x3662ea.stderr?.on("data", (_0x4dcbee) => {
          _0x35f679 += _0x4dcbee.toString();
        });
        _0x3662ea.on("close", (_0x3a7d74) => {
          if (_0x3a7d74 === 0 || _0x3a7d74 === 1) {
            _0x4c0e55();
          } else {
            _0x373bdf(
              new Error("unzip failed (code " + _0x3a7d74 + "): " + _0x35f679),
            );
          }
        });
        _0x3662ea.on("error", _0x373bdf);
      }
    });
    console.log("[ImportMigration] Unzipped to:", _0x13fffb);
  } catch (_0x4e6dfc) {
    try {
      const _0x1b6ce0 = {
        force: !0,
      };
      _0x35e442(_0x497139, _0x1b6ce0);
    } catch {}
    try {
      const _0x52e32d = {
        recursive: !0,
        force: !0,
      };
      _0x35e442(_0x13fffb, _0x52e32d);
    } catch {}
    const _0xe76d4b = {
      message: _0x4e6dfc.message,
    };
    return {
      success: !1,
      error: Rt(st, _0xe76d4b),
    };
  } finally {
    try {
      const _0x3b649d = {
        force: !0,
      };
      _0x35e442(_0x497139, _0x3b649d);
    } catch {}
  }
  try {
    const _0x4c5c72 = _0x30cd97(_0x13fffb, "manifest.json");
    if (!_0x836089(_0x4c5c72)) {
      throw new Error(Rt(ot));
    }
    const _0x204ea0 = JSON.parse(_0x3dd6bf(_0x4c5c72, "utf-8"));
    if (_0x204ea0.version !== "1") {
      throw new Error(
        Rt(nt, {
          version: _0x204ea0.version,
        }),
      );
    }
    console.log(
      "[ImportMigration] manifest ok: exported at " +
        _0x204ea0.exportedAt +
        " from " +
        _0x204ea0.platform,
    );
  } catch (_0x53231a) {
    try {
      const _0xe0df45 = {
        recursive: !0,
        force: !0,
      };
      _0x35e442(_0x13fffb, _0xe0df45);
    } catch {}
    return {
      success: !1,
      error: _0x53231a.message || Rt(Ue),
    };
  }
  try {
    const { jsonDb: _0x1885c2 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x11c32c) => _0x11c32c.jsondb);
    await _0x1885c2.flush();
    _0x1885c2.close();
  } catch (_0x5889fd) {
    console.warn(
      "[ImportMigration] WAL checkpoint/close failed (non-fatal):",
      _0x5889fd,
    );
  }
  const _0x4e7a50 = _0x7b0e88();
  try {
    i.pruneSnapshotDirs(_0x30cd97(_0x4e7a50, "backups"));
  } catch (_0x4e2311) {
    console.warn(
      "[ImportMigration] snapshot prune failed:",
      _0x4e2311?.message,
    );
  }
  const _0x23ad1e = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const _0x5df39d = _0x30cd97(_0x4e7a50, "backups", "pre-import-" + _0x23ad1e);
  const _0x36c2f3 = [
    "alice.db",
    "swarm.db",
    "ALICE.md",
    "key_meta.json",
    "master_key.cache",
    "settings.yaml",
    "persona.json",
    "user-memory",
  ];
  try {
    const _0x2648ae = {
      recursive: !0,
    };
    _0x512585(_0x5df39d, _0x2648ae);
    for (const _0x3383b3 of _0x36c2f3) {
      const _0x4d72ec = _0x30cd97(_0x4e7a50, _0x3383b3);
      if (_0x836089(_0x4d72ec)) {
        const _0x2a9e7d = _0x30cd97(_0x5df39d, _0x3383b3);
        const _0x5745ad = {
          recursive: !0,
          force: !0,
        };
        const _0x1bc136 = {
          force: !0,
        };
        if (_0x5bcc21(_0x4d72ec).isDirectory()) {
          _0x43c1a5(_0x4d72ec, _0x2a9e7d, _0x5745ad);
        } else {
          _0x43c1a5(_0x4d72ec, _0x2a9e7d, _0x1bc136);
        }
      }
    }
    console.log("[ImportMigration] Backed up to " + _0x5df39d);
  } catch (_0x2ad9cf) {
    console.warn("[ImportMigration] Backup failed (non-fatal):", _0x2ad9cf);
  }
  try {
    const _0x42cf9e = (_0x2170ec, _0x4dfb82) => {
      const _0x2ad85b = _0x45e62c(_0x2170ec);
      for (const _0x328a59 of _0x2ad85b) {
        if (_0x328a59 === "manifest.json" && _0x2170ec === _0x13fffb) {
          continue;
        }
        const _0x3ad7e3 = _0x30cd97(_0x2170ec, _0x328a59);
        const _0x23d059 = _0x30cd97(_0x4dfb82, _0x328a59);
        const _0x122504 = {
          recursive: !0,
        };
        const _0x3ab95f = {
          force: !0,
        };
        if (_0x5bcc21(_0x3ad7e3).isDirectory()) {
          _0x512585(_0x23d059, _0x122504);
          _0x42cf9e(_0x3ad7e3, _0x23d059);
        } else {
          _0x43c1a5(_0x3ad7e3, _0x23d059, _0x3ab95f);
        }
      }
    };
    const _0x47b356 = {
      recursive: !0,
    };
    _0x512585(_0x4e7a50, _0x47b356);
    _0x42cf9e(_0x13fffb, _0x4e7a50);
    console.log("[ImportMigration] Files restored successfully");
  } catch (_0x48bacb) {
    try {
      const _0x5a185a = {
        recursive: !0,
        force: !0,
      };
      _0x35e442(_0x13fffb, _0x5a185a);
    } catch {}
    const _0x453d21 = {
      message: _0x48bacb.message,
    };
    return {
      success: !1,
      error: Rt(at, _0x453d21),
    };
  } finally {
    try {
      const _0x41693f = {
        recursive: !0,
        force: !0,
      };
      _0x35e442(_0x13fffb, _0x41693f);
    } catch {}
  }
  const _0x401a6b = {
    success: !0,
  };
  return _0x401a6b;
});
gs("data:restartApp", async () => {
  try {
    for (const [_0x17f79e, _0x5b821a] of ds) {
      console.log(
        "[Restart] aborting auto-turn for session=" + _0x17f79e.slice(0, 8),
      );
      _0x5b821a.abort();
    }
    ds.clear();
    for (const [_0x39723d, _0x55734b] of us) {
      clearTimeout(_0x55734b);
    }
    us.clear();
    po.clear();
    await pr?.dispose();
  } catch (_0x11ad90) {
    console.error("[Restart] cleanup error:", _0x11ad90);
  }
  e.app.relaunch();
  e.app.exit(0);
});
gs("data:nukeAliceDir", async () => {
  const { getCurrentAliceDir: _0x4960a7, resetAliceDataDir: _0x58982d } =
    await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x51cf9e) => _0x51cf9e.paths);
  const { rmSync: _0xd096df } = require("fs");
  const _0x5bb60a = _0x4960a7();
  const _0x16c12a = {
    success: !0,
  };
  if (!r.existsSync(_0x5bb60a)) {
    return _0x16c12a;
  }
  const _0x39abac = t.join(_0x5bb60a, "backups");
  const _0x3dddc1 = t.join(s.homedir(), ".alice_backups_tmp");
  const _0x2ec44b = (_0x56786e) =>
    new Promise((_0x1456a0) => setTimeout(_0x1456a0, _0x56786e));
  const _0x3cb416 = Date.now();
  const _0x4bf26f = () => "+" + (Date.now() - _0x3cb416) + "ms";
  console.log("[NukeAliceDir] START aliceDir=" + _0x5bb60a);
  try {
    const _0x301da3 = ds.size;
    for (const [, _0x2cb5cd] of ds) {
      _0x2cb5cd.abort();
    }
    ds.clear();
    for (const [, _0x1e32e8] of us) {
      clearTimeout(_0x1e32e8);
    }
    us.clear();
    po.clear();
    console.log(
      "[NukeAliceDir] Step1 auto-turn aborted (" +
        _0x301da3 +
        " controllers) " +
        _0x4bf26f(),
    );
  } catch (_0x2f9499) {
    console.warn(
      "[NukeAliceDir] Step1 abort auto-turn failed (non-fatal) " +
        _0x4bf26f() +
        ":",
      _0x2f9499,
    );
  }
  console.log(
    "[NukeAliceDir] Step2 agentRuntime.dispose() BEGIN " + _0x4bf26f(),
  );
  try {
    await Promise.race([pr?.dispose() ?? Promise.resolve(), _0x2ec44b(15000)]);
    console.log(
      "[NukeAliceDir] Step2 agentRuntime disposed (or timed out) " +
        _0x4bf26f(),
    );
  } catch (_0x17f938) {
    console.warn(
      "[NukeAliceDir] Step2 agentRuntime dispose failed (non-fatal) " +
        _0x4bf26f() +
        ":",
      _0x17f938,
    );
  }
  console.log(
    "[NukeAliceDir] Step3 close all SQLite connections BEGIN " + _0x4bf26f(),
  );
  try {
    const _0x182ff5 = globalThis.__alicePersonaSystem;
    _0x182ff5?.shutdown?.();
    console.log("[NukeAliceDir] Step3 personaSystem shutdown " + _0x4bf26f());
  } catch (_0xc86ac) {
    console.warn(
      "[NukeAliceDir] Step3 personaSystem shutdown failed (non-fatal) " +
        _0x4bf26f() +
        ":",
      _0xc86ac,
    );
  }
  try {
    const { jsonDb: _0x215c44 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0xb6ec41) => _0xb6ec41.jsondb);
    await Promise.race([_0x215c44.flush(), _0x2ec44b(8000)]);
    _0x215c44.close();
    console.log("[NukeAliceDir] Step3 jsonDb closed " + _0x4bf26f());
  } catch (_0x1a563c) {
    console.warn(
      "[NukeAliceDir] Step3 jsonDb flush/close failed (non-fatal) " +
        _0x4bf26f() +
        ":",
      _0x1a563c,
    );
  }
  try {
    c.stopCloudSync();
    console.log(
      "[NukeAliceDir] Step3 cloudSync stopped + aliceSyncDb closed " +
        _0x4bf26f(),
    );
  } catch (_0x4b6bc0) {
    console.warn(
      "[NukeAliceDir] Step3 cloudSync/aliceSyncDb close failed (non-fatal) " +
        _0x4bf26f() +
        ":",
      _0x4b6bc0,
    );
  }
  try {
    const { closeEmailDb: _0x5e1a89 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2853d6) => _0x2853d6.db$2);
    _0x5e1a89();
    console.log("[NukeAliceDir] Step3 emailDb closed " + _0x4bf26f());
  } catch (_0xd5151c) {
    console.warn(
      "[NukeAliceDir] Step3 emailDb close failed (non-fatal) " +
        _0x4bf26f() +
        ":",
      _0xd5151c,
    );
  }
  try {
    pr?.getLLMLogger?.()?.close?.();
    console.log("[NukeAliceDir] Step3 llmLogger closed " + _0x4bf26f());
  } catch (_0x1a9906) {
    console.warn(
      "[NukeAliceDir] Step3 llmLogger close failed (non-fatal) " +
        _0x4bf26f() +
        ":",
      _0x1a9906,
    );
  }
  try {
    const { closePersonaDb: _0x13fb39 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x44df52) => _0x44df52.state);
    _0x13fb39();
    console.log("[NukeAliceDir] Step3 personaDb closed " + _0x4bf26f());
  } catch (_0x4fe1fb) {
    console.warn(
      "[NukeAliceDir] Step3 personaDb close failed (non-fatal) " +
        _0x4bf26f() +
        ":",
      _0x4fe1fb,
    );
  }
  try {
    const { closePocketDb: _0x5bd2d4 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x46011a) => _0x46011a.db);
    _0x5bd2d4();
    console.log("[NukeAliceDir] Step3 pocketDb closed " + _0x4bf26f());
  } catch (_0x2a26cf) {
    console.warn(
      "[NukeAliceDir] Step3 pocketDb close failed (non-fatal) " +
        _0x4bf26f() +
        ":",
      _0x2a26cf,
    );
  }
  try {
    const { closeReadingDb: _0x5e6f9e } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x1ad3d5) => _0x1ad3d5.db$1);
    _0x5e6f9e();
    console.log("[NukeAliceDir] Step3 readingDb closed " + _0x4bf26f());
  } catch (_0x25a294) {
    console.warn(
      "[NukeAliceDir] Step3 readingDb close failed (non-fatal) " +
        _0x4bf26f() +
        ":",
      _0x25a294,
    );
  }
  try {
    const { closeMemoryKvDb: _0x2d0419 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x1f6b76) => _0x1f6b76.memory_kv);
    _0x2d0419();
    console.log("[NukeAliceDir] Step3 memoryKvDb closed " + _0x4bf26f());
  } catch (_0x5114eb) {
    console.warn(
      "[NukeAliceDir] Step3 memoryKvDb close failed (non-fatal) " +
        _0x4bf26f() +
        ":",
      _0x5114eb,
    );
  }
  try {
    const { closeOTelDb: _0x31d4eb } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0xa3e1c0) => _0xa3e1c0.collector);
    _0x31d4eb();
    console.log("[NukeAliceDir] Step3 otelDb closed " + _0x4bf26f());
  } catch (_0x622dd4) {
    console.warn(
      "[NukeAliceDir] Step3 otelDb close failed (non-fatal) " +
        _0x4bf26f() +
        ":",
      _0x622dd4,
    );
  }
  try {
    const { closePaperCacheDb: _0x1b17ef } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x267476) => _0x267476.paper_cache);
    _0x1b17ef();
    console.log("[NukeAliceDir] Step3 paperCacheDb closed " + _0x4bf26f());
  } catch (_0x13888a) {
    console.warn(
      "[NukeAliceDir] Step3 paperCacheDb close failed (non-fatal) " +
        _0x4bf26f() +
        ":",
      _0x13888a,
    );
  }
  console.log("[NukeAliceDir] Step4 rm+restore BEGIN " + _0x4bf26f());
  const { renameSync: _0x84f0f7 } = require("fs");
  try {
    if (r.existsSync(_0x39abac)) {
      console.log(
        "[NukeAliceDir] Step4 moving backups out (rename) " + _0x4bf26f(),
      );
      _0x84f0f7(_0x39abac, _0x3dddc1);
      console.log("[NukeAliceDir] Step4 backups moved out " + _0x4bf26f());
    }
    const _0x4df31b = process.platform === "win32" ? 3 : 1;
    let _0x5b9957;
    for (let _0x7b3622 = 1; _0x7b3622 <= _0x4df31b; _0x7b3622++) {
      try {
        console.log(
          "[NukeAliceDir] Step4 rmSync aliceDir (attempt " +
            _0x7b3622 +
            "/" +
            _0x4df31b +
            ") " +
            _0x4bf26f(),
        );
        _0xd096df(_0x5bb60a, {
          recursive: !0,
          force: !0,
        });
        _0x5b9957 = null;
        break;
      } catch (_0x3cf613) {
        _0x5b9957 = _0x3cf613;
        if (_0x7b3622 < _0x4df31b && _0x3cf613.code === "EBUSY") {
          console.warn(
            "[NukeAliceDir] Step4 EBUSY on attempt " +
              _0x7b3622 +
              ", retrying in 1s... " +
              _0x4bf26f(),
          );
          await new Promise((_0x3391fa) => setTimeout(_0x3391fa, 1000));
        }
      }
    }
    if (_0x5b9957) {
      throw _0x5b9957;
    }
    const _0x2676d5 = {
      recursive: !0,
    };
    console.log("[NukeAliceDir] Step4 aliceDir removed " + _0x4bf26f());
    if (r.existsSync(_0x3dddc1)) {
      r.mkdirSync(_0x5bb60a, _0x2676d5);
      _0x84f0f7(_0x3dddc1, _0x39abac);
      console.log("[NukeAliceDir] Step4 backups moved back " + _0x4bf26f());
    }
    _0x58982d();
    console.log("[NukeAliceDir] DONE total=" + _0x4bf26f());
    return {
      success: !0,
    };
  } catch (_0x278524) {
    console.error(
      "[NukeAliceDir] Step4 FAILED " + _0x4bf26f() + ":",
      _0x278524,
    );
    try {
      const _0x51f725 = {
        recursive: !0,
      };
      if (r.existsSync(_0x3dddc1) && !r.existsSync(_0x39abac)) {
        r.mkdirSync(_0x5bb60a, _0x51f725);
        _0x84f0f7(_0x3dddc1, _0x39abac);
        console.warn(
          "[NukeAliceDir] Step4 rollback: backups restored from tmp",
        );
      }
    } catch (_0x1490fc) {
      console.error("[NukeAliceDir] Step4 rollback also failed:", _0x1490fc);
    }
    const _0x526784 = {
      success: !1,
      error: _0x278524.message,
      needsRestart: !0,
    };
    return _0x526784;
  }
});
gs(
  "calendar:query",
  async (_0x14978a, { start: _0x3eb4c1, end: _0x5d0b9d }) => {
    const _0x256881 = new Date(_0x3eb4c1);
    const _0x472767 = new Date(_0x5d0b9d);
    const [_0xc0bbbc, _0x550db7] = await Promise.all([
      i.calendarService.query(_0x256881, _0x472767).catch(() => []),
      i.icalService.queryEvents(_0x256881, _0x472767).catch(() => []),
    ]);
    return [
      ..._0xc0bbbc.filter((_0x29d5e7) => _0x29d5e7.calendar !== "Alice"),
      ..._0x550db7,
      ...i.todoService.listCalendarEvents(_0x256881, _0x472767),
    ].sort(
      (_0x2919f6, _0x2f18fa) =>
        new Date(_0x2919f6.start).getTime() -
        new Date(_0x2f18fa.start).getTime(),
    );
  },
);
gs(
  "calendar:add",
  async (
    _0x24d53e,
    {
      title: _0x3ee544,
      start: _0x505226,
      end: _0x17c64e,
      calendar: _0x44cfb0,
      allday: _0x252c0e,
      notes: _0x25e63d,
    },
  ) =>
    i.calendarService.addEvent(
      _0x3ee544,
      new Date(_0x505226),
      new Date(_0x17c64e),
      _0x44cfb0,
      _0x252c0e,
      _0x25e63d,
    ),
);
gs("ai:complete", async (_0x268837, { prompt: _0x525a64 }) => {
  const { callLLM: _0x2c2fe1 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x4fcaba) => _0x4fcaba.callLLM);
  return _0x2c2fe1(_0x525a64, {
    temperature: 0.3,
    maxTokens: 600,
    caller: "ai-complete",
    source: null,
  });
});
gs(
  "calendar:move",
  async (
    _0x67fa67,
    { uid: _0x1fb8d5, newStart: _0x417b13, newEnd: _0x636414 },
  ) =>
    i.calendarService.moveEvent(
      _0x1fb8d5,
      new Date(_0x417b13),
      _0x636414 ? new Date(_0x636414) : undefined,
    ),
);
gs(
  "calendar:update",
  async (
    _0x8111bd,
    {
      uid: _0x32c489,
      newStart: _0x26696a,
      newEnd: _0x3ca2a2,
      title: _0x62e8c1,
      calendar: _0x78fc5a,
    },
  ) =>
    i.calendarService.updateEvent(_0x32c489, {
      newStart: _0x26696a ? new Date(_0x26696a) : undefined,
      newEnd: _0x3ca2a2 ? new Date(_0x3ca2a2) : undefined,
      title: typeof _0x62e8c1 == "string" ? _0x62e8c1 : undefined,
      calendarName: typeof _0x78fc5a == "string" ? _0x78fc5a : undefined,
    }),
);
gs("calendar:delete", async (_0x24e5e6, { uid: _0x2dc696 }) =>
  i.calendarService.deleteEvent(_0x2dc696),
);
gs("calendar:listCalendars", async () => i.calendarService.listCalendars());
gs("calendar:checkPermission", async () => i.calendarService.checkPermission());
gs("calendar:ensureAliceCalendar", async () =>
  i.calendarService.ensureAliceCalendar(),
);
gs("todo:list", async (_0x37a93f, _0x41754e) => i.todoService.list(_0x41754e));
gs("todo:get", async (_0x436e08, { id: _0x49e2af }) =>
  i.todoService.get(_0x49e2af),
);
gs("todo:allTags", async () => i.todoService.allTags());
gs("todo:create", async (_0x2558c4, _0x1d015b) =>
  i.todoService.create(_0x1d015b),
);
gs("todo:update", async (_0x255914, { id: _0x1b08c0, patch: _0x59f9f2 }) =>
  i.todoService.update(_0x1b08c0, _0x59f9f2),
);
gs("todo:complete", async (_0x26a7f3, { id: _0x5b7e18 }) =>
  i.todoService.complete(_0x5b7e18),
);
gs("todo:reopen", async (_0x1ca34f, { id: _0x5b6a65 }) =>
  i.todoService.reopen(_0x5b6a65),
);
gs("todo:delete", async (_0x1a1374, { id: _0xf7ca4a }) =>
  i.todoService.delete(_0xf7ca4a),
);
gs(
  "todo:addSubtask",
  async (_0x55bd27, { todoId: _0x4af7bd, title: _0x321f7d }) =>
    i.todoService.addSubtask(_0x4af7bd, _0x321f7d),
);
gs(
  "todo:toggleSubtask",
  async (_0x474a9d, { subtaskId: _0x4b1800, done: _0x33bb36 }) =>
    i.todoService.toggleSubtask(_0x4b1800, _0x33bb36),
);
gs("todo:deleteSubtask", async (_0x624b96, { subtaskId: _0x4de6d0 }) =>
  i.todoService.deleteSubtask(_0x4de6d0),
);
gs("todo:enrich", async (_0x14282a, { id: _0x450119 }) => {
  const _0x298e5b = pr?.getSettings();
  if (!1 === _0x298e5b?.todoAutoEnrichEnabled) {
    return null;
  }
  const { enrichTodoStream: _0x3ba1a3 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x19e28d) => _0x19e28d.enrich);
  const { todoService: _0xf7ece3 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x40e2ab) => _0x40e2ab.service);
  if (
    await _0x3ba1a3(_0x450119, (_0x1ef3dd) => {
      try {
        mr?.webContents.send("todo:enrichField", _0x1ef3dd);
      } catch (_0x29e8b8) {
        console.warn("[todo:enrich] 推送字段事件失败:", _0x29e8b8);
      }
    })
  ) {
    return _0xf7ece3.get(_0x450119);
  } else {
    return null;
  }
});
gs("calendar:ical:list", async () => i.icalService.listSubscriptions());
gs(
  "calendar:ical:add",
  async (_0x10f08b, { url: _0x51a433, name: _0x349504 }) =>
    i.icalService.addSubscription(_0x51a433, _0x349504),
);
gs("calendar:ical:remove", async (_0x32bcf2, { id: _0x2f05da }) =>
  i.icalService.removeSubscription(_0x2f05da),
);
gs("calendar:ical:refresh", async (_0x28e390, { id: _0x22592c }) =>
  _0x22592c
    ? i.icalService.refreshSubscription(_0x22592c)
    : (await i.icalService.refreshAll(),
      {
        ok: !0,
      }),
);
gs("calendar:ical:test", async (_0x313636, { url: _0x3d030d }) =>
  i.icalService.testUrl(_0x3d030d),
);
gs("file:read", async (_0x14c2d2, { filePath: _0x35d3ca }) => {
  const _0xf5a8fd = require("path");
  const _0x5c12b5 = require("fs");
  const _0x117a6e = !!process.env.ELECTRON_RENDERER_URL;
  const _0x315d76 = i.getAliceDir();
  const _0x1b0a41 = t.join(s.homedir(), ".alice");
  const _0x2a8d44 = t.join(s.homedir(), ".alice-dev");
  let _0x22e99e = _0xf5a8fd.resolve(
    (_0x83bf6b = _0x35d3ca).startsWith("~/")
      ? _0x83bf6b.replace("~", s.homedir())
      : _0x83bf6b,
  );
  var _0x83bf6b;
  if (!r.existsSync(_0x22e99e)) {
    const _0x39b92b = _0x117a6e
      ? _0x22e99e.replace(_0x1b0a41 + _0xf5a8fd.sep, _0x2a8d44 + _0xf5a8fd.sep)
      : _0x22e99e.replace(_0x2a8d44 + _0xf5a8fd.sep, _0x1b0a41 + _0xf5a8fd.sep);
    if (_0x39b92b !== _0x22e99e && r.existsSync(_0x39b92b)) {
      _0x22e99e = _0x39b92b;
    }
  }
  if (!r.existsSync(_0x22e99e)) {
    for (const _0x3ce420 of [_0x1b0a41, _0x2a8d44]) {
      if (
        _0x3ce420 !== _0x315d76 &&
        _0x22e99e.startsWith(_0x3ce420 + _0xf5a8fd.sep)
      ) {
        const _0x5a6107 = t.join(
          _0x315d76,
          _0x22e99e.slice(_0x3ce420.length + 1),
        );
        if (r.existsSync(_0x5a6107)) {
          _0x22e99e = _0x5a6107;
          break;
        }
      }
    }
  }
  if (!r.existsSync(_0x22e99e) && /[/\\]files[/\\][^/\\]+$/.test(_0x22e99e)) {
    const _0x107955 = _0xf5a8fd.basename(_0x22e99e);
    const _0x58d334 = t.join(_0x315d76, "workspaces");
    if (r.existsSync(_0x58d334)) {
      try {
        const _0xd64859 = {
          withFileTypes: !0,
        };
        const _0x3a29b9 = _0x5c12b5.readdirSync(_0x58d334, _0xd64859);
        for (const _0x3711bd of _0x3a29b9) {
          if (!_0x3711bd.isDirectory()) {
            continue;
          }
          const _0x4a3611 = t.join(_0x58d334, _0x3711bd.name, _0x107955);
          if (r.existsSync(_0x4a3611)) {
            _0x22e99e = _0x4a3611;
            break;
          }
        }
      } catch {}
    }
  }
  if (
    [_0x315d76, _0x1b0a41, _0x2a8d44].some(
      (_0x23be72) =>
        _0x22e99e.startsWith(_0x23be72 + _0xf5a8fd.sep) ||
        _0x22e99e === _0x23be72,
    )
  ) {
    if (r.existsSync(_0x22e99e)) {
      if (r.statSync(_0x22e99e).size > 5242880) {
        return {
          error: Rt(re),
          content: null,
        };
      } else {
        return {
          content: r.readFileSync(_0x22e99e, "utf-8"),
          error: null,
        };
      }
    } else {
      return {
        error: "文件不存在：" + _0x22e99e,
        content: null,
      };
    }
  } else {
    return {
      error:
        "安全限制：只允许读取 Alice 数据目录下的文件（当前数据目录：" +
        _0x315d76 +
        "）",
      content: null,
    };
  }
});
gs("files:scan", () => {
  const _0x15c4ed = [];
  const _0x567009 = (_0x236328) => {
    const _0x2197d5 = _0x236328.toLowerCase().split(".").pop() ?? "";
    if (["mp3", "wav", "ogg", "aac", "m4a", "flac"].includes(_0x2197d5)) {
      return "audio";
    } else if (
      ["png", "jpg", "jpeg", "gif", "webp", "svg", "bmp"].includes(_0x2197d5)
    ) {
      return "image";
    } else if (
      ["html", "htm"].includes(_0x2197d5) ||
      [
        "pdf",
        "docx",
        "doc",
        "xlsx",
        "xls",
        "pptx",
        "ppt",
        "txt",
        "md",
        "csv",
      ].includes(_0x2197d5)
    ) {
      return "document";
    } else if (["jsonl", "log", "json"].includes(_0x2197d5)) {
      return "log";
    } else {
      return "other";
    }
  };
  const _0x25d48d = new Set([
    ".DS_Store",
    "Thumbs.db",
    "desktop.ini",
    ".localized",
    ".gitkeep",
    ".gitignore",
    ".npmignore",
  ]);
  const _0x20b634 = (_0x32977a) =>
    !!_0x25d48d.has(_0x32977a) ||
    !!_0x32977a.startsWith(".") ||
    !!_0x32977a.endsWith(".tmp") ||
    !!_0x32977a.endsWith(".part");
  const _0xb8c63a = (_0xc09001, _0xa980b, _0x5769f3) => {
    try {
      if (!r.existsSync(_0xc09001)) {
        return;
      }
      const _0x31c8c8 = {
        withFileTypes: !0,
      };
      const _0x759810 = r.readdirSync(_0xc09001, _0x31c8c8);
      for (const _0x3ba5e5 of _0x759810) {
        if (_0x3ba5e5.isFile() && !_0x20b634(_0x3ba5e5.name)) {
          const _0x34aa90 = t.join(_0xc09001, _0x3ba5e5.name);
          try {
            const _0x467eb2 = r.statSync(_0x34aa90);
            _0x15c4ed.push({
              name: _0x3ba5e5.name,
              path: _0x34aa90,
              size: _0x467eb2.size,
              mtime: _0x467eb2.mtimeMs,
              type: _0x567009(_0x3ba5e5.name),
              source: _0xa980b,
              sessionId: _0x5769f3?.sessionId,
              sessionTitle: _0x5769f3?.sessionTitle,
            });
          } catch {}
        }
      }
    } catch {}
  };
  const _0x5c5097 = (_0x2d4cbe, _0x2f2201, _0x46acc3, _0x4f0485) => {
    try {
      if (!r.existsSync(_0x2d4cbe)) {
        return;
      }
      const _0x6e5b6c = {
        withFileTypes: !0,
      };
      const _0x19717 = r.readdirSync(_0x2d4cbe, _0x6e5b6c);
      for (const _0x21e1ff of _0x19717) {
        const _0x210a76 = t.join(_0x2d4cbe, _0x21e1ff.name);
        if (_0x21e1ff.isFile() && !_0x20b634(_0x21e1ff.name)) {
          try {
            const _0x23fd3d = r.statSync(_0x210a76);
            _0x15c4ed.push({
              name: _0x21e1ff.name,
              path: _0x210a76,
              size: _0x23fd3d.size,
              mtime: _0x23fd3d.mtimeMs,
              type: _0x567009(_0x21e1ff.name),
              source: _0x2f2201,
              sessionId: _0x4f0485?.sessionId,
              sessionTitle: _0x4f0485?.sessionTitle,
            });
          } catch {}
        } else if (_0x21e1ff.isDirectory() && _0x46acc3 > 0) {
          _0x5c5097(_0x210a76, _0x2f2201, _0x46acc3 - 1, _0x4f0485);
        }
      }
    } catch {}
  };
  const _0x319f34 = s.homedir();
  const _0x12e5d4 = Array.from(
    new Set([
      i.getAliceDir(),
      t.join(_0x319f34, ".alice"),
      t.join(_0x319f34, ".alice-dev"),
    ]),
  );
  const _0x499cb5 = new Map();
  try {
    const _0x19750e = pr?.listSessions?.() ?? [];
    for (const _0x132d39 of _0x19750e) {
      _0x499cb5.set(_0x132d39.id, {
        title: _0x132d39.title || "对话",
        workdir: _0x132d39.workdir ?? undefined,
      });
    }
  } catch {}
  for (const _0x35996e of _0x12e5d4) {
    if (r.existsSync(_0x35996e)) {
      _0xb8c63a(t.join(_0x35996e, "files"), "AI 生成文件");
      try {
        const _0x1863fc = t.join(_0x35996e, "workspaces");
        if (r.existsSync(_0x1863fc)) {
          const _0x3b5a84 = r.readdirSync(_0x1863fc, {
            withFileTypes: !0,
          });
          for (const _0x422480 of _0x3b5a84) {
            if (!_0x422480.isDirectory()) {
              continue;
            }
            const _0x35e85c = _0x422480.name;
            const _0x570450 = _0x499cb5.get(_0x35e85c);
            const _0x2a5fe2 = _0x570450?.title ?? "对话";
            const _0x5ecb4d = t.join(_0x1863fc, _0x35e85c);
            _0x5c5097(_0x5ecb4d, "会话工作区 / " + _0x2a5fe2, 3, {
              sessionId: _0x35e85c,
              sessionTitle: _0x2a5fe2,
            });
          }
        }
      } catch {}
    }
  }
  const _0x4eec17 = new Set();
  const _0x198f23 = _0x15c4ed.filter(
    (_0x2b9a6b) =>
      !_0x4eec17.has(_0x2b9a6b.path) && (_0x4eec17.add(_0x2b9a6b.path), !0),
  );
  _0x198f23.sort((_0x300ca3, _0x454dc2) => _0x454dc2.mtime - _0x300ca3.mtime);
  return {
    ok: !0,
    files: _0x198f23,
  };
});
gs("files:showInFinder", (_0xf7d204, { filePath: _0x1243d5 }) => {
  e.shell.showItemInFolder(_0x1243d5);
  return {
    ok: !0,
  };
});
gs("files:openFile", async (_0xb2e90e, { filePath: _0x57bbe0 }) => {
  const _0x69f621 = _0x57bbe0.startsWith("~/")
    ? t.join(s.homedir(), _0x57bbe0.slice(2))
    : _0x57bbe0;
  console.log("[files:openFile] opening:", _0x69f621);
  const _0x16c4b2 = await e.shell.openPath(_0x69f621);
  console.log("[files:openFile] result:", _0x16c4b2 || "ok");
  return {
    ok: !_0x16c4b2,
    error: _0x16c4b2 || undefined,
  };
});
gs("files:delete", (_0xd0de1a, { filePath: _0x24e290 }) => {
  try {
    if (r.existsSync(_0x24e290)) {
      r.unlinkSync(_0x24e290);
      return {
        ok: true,
      };
    } else {
      return {
        ok: false,
        error: Rt(X),
      };
    }
  } catch (_0x374b0d) {
    const _0x591253 = {
      ok: !1,
      error: _0x374b0d.message,
    };
    return _0x591253;
  }
});
gs("files:readBase64", async (_0x51c469, { filePath: _0x400268 }) => {
  try {
    if (!r.existsSync(_0x400268)) {
      return {
        ok: !1,
        error: Rt(X),
      };
    }
    if (r.statSync(_0x400268).size > 20971520) {
      return {
        ok: !1,
        error: Rt(se),
      };
    }
    const _0x3090c8 = r.readFileSync(_0x400268);
    const _0x4ada96 =
      {
        mp3: "audio/mpeg",
        wav: "audio/wav",
        ogg: "audio/ogg",
        aac: "audio/aac",
        m4a: "audio/mp4",
        png: "image/png",
        jpg: "image/jpeg",
        jpeg: "image/jpeg",
        gif: "image/gif",
        webp: "image/webp",
        svg: "image/svg+xml",
      }[_0x400268.toLowerCase().split(".").pop() ?? ""] ??
      "application/octet-stream";
    return {
      ok: !0,
      base64: _0x3090c8.toString("base64"),
      mime: _0x4ada96,
    };
  } catch (_0x4b224f) {
    const _0x12045b = {
      ok: !1,
      error: _0x4b224f.message,
    };
    return _0x12045b;
  }
});
gs("photos:getIndex", async () => {
  const { buildPhotoIndex: _0x126a50 } = await Promise.resolve()
    .then(() => require("./chunks/OYf0NcKY.js"))
    .then((_0x296a0c) => _0x296a0c.photoAlbum);
  const _0x493203 = new Map();
  try {
    for (const _0x4be508 of pr?.listSessions?.() ?? []) {
      _0x493203.set(_0x4be508.id, _0x4be508.title || "对话");
    }
  } catch (_0x51d1a7) {
    console.warn(
      "[photos:getIndex] 会话列表获取失败（仅影响来源标题展示）:",
      _0x51d1a7?.message ?? _0x51d1a7,
    );
  }
  const _0x1fa55a = {
    sessions: _0x493203,
  };
  return _0x126a50(_0x1fa55a);
});
gs(
  "photos:setTopic",
  async (_0x50c6da, { hash: _0xc69e7e, topic: _0xa587e }) => {
    const { setTopicOverride: _0x5b9ffd } = await Promise.resolve()
      .then(() => require("./chunks/OYf0NcKY.js"))
      .then((_0x3c7701) => _0x3c7701.photoAlbum);
    return _0x5b9ffd(_0xc69e7e, _0xa587e);
  },
);
gs("photos:register", async () => {
  const { registerManualPhotos: _0x246122 } = await Promise.resolve()
    .then(() => require("./chunks/OYf0NcKY.js"))
    .then((_0x3abc2b) => _0x3abc2b.photoAlbum);
  const _0x168cbb = await e.dialog.showOpenDialog({
    properties: ["openFile", "multiSelections"],
    filters: [
      {
        name: "Images",
        extensions: ["png", "jpg", "jpeg", "gif", "webp", "bmp"],
      },
    ],
  });
  const _0x4c0e1c = {
    ok: !0,
    added: 0,
  };
  if (_0x168cbb.canceled || _0x168cbb.filePaths.length === 0) {
    return _0x4c0e1c;
  } else {
    return _0x246122(_0x168cbb.filePaths);
  }
});
gs("schedule:list", async () => {
  const { getScheduleManager: _0x19a57e } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x27ab3a) => _0x27ab3a.manager$1);
  return {
    ok: !0,
    tasks: _0x19a57e().listTasks(),
  };
});
gs(
  "schedule:getQueue",
  async (_0x2b2b4b, { taskId: _0x47aea6, limit: _0x24a355 }) => {
    const { getScheduleManager: _0x328fa6 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x432bb2) => _0x432bb2.manager$1);
    return {
      ok: !0,
      queue: _0x328fa6().getQueue(_0x47aea6, _0x24a355),
    };
  },
);
gs(
  "schedule:getHistory",
  async (_0x555b08, { taskId: _0x53a0ac, limit: _0xa97485 }) => {
    const { getScheduleManager: _0x42bcf9 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x388d84) => _0x388d84.manager$1);
    return {
      ok: !0,
      history: _0x42bcf9().getHistory(_0x53a0ac, _0xa97485),
    };
  },
);
gs("schedule:pause", async (_0x53a4d9, { taskId: _0x30cb5a }) => {
  const { getScheduleManager: _0x343116 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x2679a7) => _0x2679a7.manager$1);
  return {
    ok: _0x343116().pauseTask(_0x30cb5a),
  };
});
gs("schedule:resume", async (_0x51d7f0, { taskId: _0x12ed62 }) => {
  const { getScheduleManager: _0x3c0714 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x2c695b) => _0x2c695b.manager$1);
  return {
    ok: _0x3c0714().resumeTask(_0x12ed62),
  };
});
gs("schedule:cancel", async (_0x146650, { taskId: _0x533abb }) => {
  const { getScheduleManager: _0x32720e } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x3bca6d) => _0x3bca6d.manager$1);
  return {
    ok: _0x32720e().cancelTask(_0x533abb),
  };
});
gs("schedule:delete", async (_0x44f1d7, { taskId: _0x454c1c }) => {
  const { getScheduleManager: _0xc0e081 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x1b35fa) => _0x1b35fa.manager$1);
  return {
    ok: _0xc0e081().deleteTask(_0x454c1c),
  };
});
gs(
  "schedule:updatePrompt",
  async (_0x3006f3, { taskId: _0x26b70a, prompt: _0x391c1c }) => {
    const _0x47045d = {
      prompt: _0x391c1c,
    };
    const { getScheduleManager: _0x8d4d7f } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x3211ec) => _0x3211ec.manager$1);
    const _0x14c459 = _0x8d4d7f().updateTask(_0x26b70a, _0x47045d);
    const _0x3152f4 = {
      ok: !!_0x14c459,
      task: _0x14c459,
    };
    return _0x3152f4;
  },
);
gs("schedule:triggerNow", async (_0x5240ad, { taskId: _0xe155ed }) => {
  const { getScheduleManager: _0x368d0d } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x1304bc) => _0x1304bc.manager$1);
  return {
    ok: _0x368d0d().triggerNow(_0xe155ed),
  };
});
gs("schedule:skipExecution", async (_0x1b60dc, { execId: _0x56fab6 }) => {
  const { getScheduleManager: _0x1c0c82 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x1e92aa) => _0x1e92aa.manager$1);
  _0x1c0c82().skipExecution(_0x56fab6);
  return {
    ok: !0,
  };
});
gs("schedule:restoreExecution", async (_0x417b44, { execId: _0xb8ac7d }) => {
  const { getScheduleManager: _0x51708d } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x38762f) => _0x38762f.manager$1);
  return {
    ok: _0x51708d().restoreExecution(_0xb8ac7d),
  };
});
gs("schedule:clearFailed", async (_0x3b416a, { taskId: _0x301f3c }) => {
  const { getScheduleManager: _0x22d723 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0xcc2b03) => _0xcc2b03.manager$1);
  return {
    ok: !0,
    deleted: _0x22d723().clearFailedExecutions(_0x301f3c),
  };
});
gs("wiki:init", async () => {
  const { getWikiDir: _0x4375ab, getWikiAssetsDir: _0x1a4cf4 } =
    await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x537873) => _0x537873.paths);
  const _0x444534 = _0x4375ab();
  _0x1a4cf4();
  const _0xfc0d6c = t.join(_0x444534, "raw");
  const _0x258f6c = {
    recursive: !0,
  };
  if (!r.existsSync(_0xfc0d6c)) {
    r.mkdirSync(_0xfc0d6c, _0x258f6c);
  }
  const _0x3a4a11 = ["项目", "学习", "收藏", "日常", "未分类"];
  for (const _0x1ef89f of _0x3a4a11) {
    const _0x3cf58f = t.join(_0x444534, _0x1ef89f);
    const _0x2c4521 = {
      recursive: !0,
    };
    if (!r.existsSync(_0x3cf58f)) {
      r.mkdirSync(_0x3cf58f, _0x2c4521);
    }
  }
  const _0x48df40 = t.join(_0x444534, "_meta.yaml");
  if (!r.existsSync(_0x48df40)) {
    r.writeFileSync(
      _0x48df40,
      "# Alice Wiki 配置\ncategories:\n" +
        _0x3a4a11.map((_0x4dbeb6) => "  - " + _0x4dbeb6).join("\n") +
        "\n",
    );
  }
  const _0x2ccd92 = t.join(_0x444534, "_log.md");
  if (!r.existsSync(_0x2ccd92)) {
    r.writeFileSync(
      _0x2ccd92,
      "# Wiki 操作日志\n\n> 按时间倒序记录所有 Ingest、Lint、Query→Wiki 操作\n",
    );
  }
  return {
    ok: !0,
    wikiDir: _0x444534,
  };
});
gs("wiki:tree", async () => {
  const { getWikiDir: _0x25f488 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x1d6aeb) => _0x1d6aeb.paths);
  return (function _0x47f9ca(_0x431cdd, _0x27179e) {
    const _0x2c0675 = {
      withFileTypes: !0,
    };
    if (r.existsSync(_0x431cdd)) {
      return r
        .readdirSync(_0x431cdd, _0x2c0675)
        .filter(
          (_0x1c8bb2) =>
            !_0x1c8bb2.name.startsWith(".") && _0x1c8bb2.name !== "_meta.yaml",
        )
        .filter((_0x44029c) => _0x27179e !== "" || _0x44029c.name !== "游记")
        .sort((_0xa2967c, _0x551cdc) =>
          _0xa2967c.isDirectory() && !_0x551cdc.isDirectory()
            ? -1
            : !_0xa2967c.isDirectory() && _0x551cdc.isDirectory()
              ? 1
              : _0xa2967c.name.localeCompare(_0x551cdc.name, "zh-CN"),
        )
        .map((_0x8996c1) => {
          const _0x4649cd = _0x27179e
            ? _0x27179e + "/" + _0x8996c1.name
            : _0x8996c1.name;
          if (_0x8996c1.isDirectory()) {
            return {
              name: _0x8996c1.name,
              path: _0x4649cd,
              type: "directory",
              children: _0x47f9ca(t.join(_0x431cdd, _0x8996c1.name), _0x4649cd),
            };
          }
          const _0x207c44 =
            /\.(md|html)$/i.test(_0x8996c1.name) &&
            !_0x8996c1.name.startsWith("_")
              ? (function (_0x5b150b, _0x3d45fa) {
                  try {
                    const _0x186ecf = r
                      .readFileSync(_0x5b150b, "utf8")
                      .slice(0, 2048);
                    const _0x4b7c27 = _0x3d45fa.toLowerCase().endsWith(".html");
                    let _0x49bd80 = "";
                    if (_0x4b7c27) {
                      const _0x34c7ad = _0x186ecf.match(
                        /^\s*<!--\s*frontmatter\r?\n([\s\S]*?)\r?\n-->/,
                      );
                      if (_0x34c7ad) {
                        _0x49bd80 = _0x34c7ad[1];
                      }
                    } else {
                      const _0x567ef0 = _0x186ecf.match(
                        /^---\r?\n([\s\S]*?)\r?\n---/,
                      );
                      if (_0x567ef0) {
                        _0x49bd80 = _0x567ef0[1];
                      }
                    }
                    if (!_0x49bd80) {
                      return {};
                    }
                    const _0xd98cd8 = (_0x2b92e5) => {
                      const _0xd5bc83 = _0x49bd80.match(
                        new RegExp("^" + _0x2b92e5 + ":\\s*(.+)$", "m"),
                      );
                      if (_0xd5bc83) {
                        return _0xd5bc83[1].trim();
                      } else {
                        return undefined;
                      }
                    };
                    return {
                      title: _0xd98cd8("title"),
                      type: _0xd98cd8("type"),
                      updated: _0xd98cd8("updated"),
                    };
                  } catch {
                    return {};
                  }
                })(t.join(_0x431cdd, _0x8996c1.name), _0x8996c1.name)
              : undefined;
          const _0x30e0a9 = {
            name: _0x8996c1.name,
            path: _0x4649cd,
            type: "file",
            meta: _0x207c44,
          };
          return _0x30e0a9;
        });
    } else {
      return [];
    }
  })(_0x25f488(), "");
});
gs("wiki:readFile", async (_0x5cc9ec, { filePath: _0x3688e4 }) => {
  const { getWikiDir: _0x29bf2d } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x10f8f2) => _0x10f8f2.paths);
  const _0x403fee = _0x29bf2d();
  const _0x410eb7 = t.normalize(t.join(_0x403fee, _0x3688e4));
  const _0x51ec59 = {
    ok: !1,
    error: "文件不存在",
  };
  const _0x260906 = {
    ok: !1,
    error: "路径越界",
  };
  if (_0x410eb7.startsWith(_0x403fee)) {
    if (r.existsSync(_0x410eb7)) {
      return {
        ok: true,
        content: r.readFileSync(_0x410eb7, "utf8"),
      };
    } else {
      return _0x51ec59;
    }
  } else {
    return _0x260906;
  }
});
gs("wiki:readAssetBase64", async (_0x5b491d, { filePath: _0x13355d }) => {
  const { getWikiDir: _0xa8dbee } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x1a712c) => _0x1a712c.paths);
  const _0x37d115 = _0xa8dbee();
  const _0x36ad34 = t.normalize(t.join(_0x37d115, _0x13355d));
  const _0x513bcf = {
    ok: !1,
    error: "路径越界",
  };
  if (_0x36ad34.startsWith(_0x37d115)) {
    if (r.existsSync(_0x36ad34)) {
      return {
        ok: true,
        dataUrl:
          "data:" +
          ({
            png: "image/png",
            jpg: "image/jpeg",
            jpeg: "image/jpeg",
            gif: "image/gif",
            webp: "image/webp",
            svg: "image/svg+xml",
          }[_0x13355d.split(".").pop()?.toLowerCase() ?? ""] ||
            "application/octet-stream") +
          ";base64," +
          r.readFileSync(_0x36ad34).toString("base64"),
      };
    } else {
      return {
        ok: false,
        error: "文件不存在",
      };
    }
  } else {
    return _0x513bcf;
  }
});
gs("wiki:openInBrowser", async (_0x146996, { filePath: _0x4cfb56 }) => {
  const { getWikiDir: _0x5681aa } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x547b63) => _0x547b63.paths);
  const _0x2f27b6 = _0x5681aa();
  const _0x58e7d6 = t.normalize(t.join(_0x2f27b6, _0x4cfb56));
  const _0x3ab6b6 = {
    ok: !1,
    error: "路径越界",
  };
  if (!_0x58e7d6.startsWith(_0x2f27b6)) {
    return _0x3ab6b6;
  }
  const _0x430495 = {
    ok: !1,
    error: "文件不存在",
  };
  if (!r.existsSync(_0x58e7d6)) {
    return _0x430495;
  }
  const _0x5d1675 = await e.shell.openPath(_0x58e7d6);
  const _0x5b6b62 = {
    ok: !0,
  };
  if (_0x5d1675) {
    return {
      ok: false,
      error: _0x5d1675,
    };
  } else {
    return _0x5b6b62;
  }
});
gs("wiki:revealSource", async (_0x3c4e3e, { filePath: _0x559069 }) => {
  const { getWikiDir: _0x1240bd } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x5ace41) => _0x5ace41.paths);
  const _0x39b8e7 = _0x1240bd();
  const _0xc60ccc = t.normalize(t.join(_0x39b8e7, _0x559069));
  const _0x506be9 = {
    ok: !1,
    error: "文件不存在",
  };
  const _0x3c7a94 = {
    ok: !1,
    error: "路径越界",
  };
  if (_0xc60ccc.startsWith(_0x39b8e7)) {
    if (r.existsSync(_0xc60ccc)) {
      e.shell.showItemInFolder(_0xc60ccc);
      return {
        ok: true,
      };
    } else {
      return _0x506be9;
    }
  } else {
    return _0x3c7a94;
  }
});
const Po = new Set();
gs("wiki:openWindow", async (_0x25ef5a, { filePath: _0x4f2a2c }) => {
  try {
    const _0x4740ff = process.platform === "darwin";
    const _0x1cc714 = ["--standalone=wiki"];
    if (_0x4f2a2c) {
      _0x1cc714.push("--wiki-file=" + encodeURIComponent(_0x4f2a2c));
    }
    const _0xa30bd6 = {
      backgroundColor: "#FAFAF7",
      autoHideMenuBar: !0,
    };
    const _0x3abf0f = new e.BrowserWindow({
      width: 1000,
      height: 760,
      minWidth: 600,
      minHeight: 480,
      title: "Alice Wiki",
      ...(_0x4740ff
        ? {
            titleBarStyle: "hiddenInset",
            backgroundColor: "#F5F3EE",
          }
        : _0xa30bd6),
      show: !1,
      webPreferences: {
        preload: t.join(__dirname, "../preload/index.cjs"),
        contextIsolation: !0,
        nodeIntegration: !1,
        sandbox: !1,
        additionalArguments: ["--instance-id=" + Lr, ..._0x1cc714],
      },
    });
    Po.add(_0x3abf0f);
    _0x3abf0f.once("ready-to-show", () => {
      _0x3abf0f.show();
      _0x3abf0f.focus();
    });
    _0x3abf0f.on("closed", () => {
      Po.delete(_0x3abf0f);
    });
    const _0xb69810 =
      "#/wiki" +
      (_0x4f2a2c ? "?file=" + encodeURIComponent(_0x4f2a2c) : "") +
      "&standalone=wiki";
    if (process.env.ELECTRON_RENDERER_URL) {
      _0x3abf0f.loadURL("" + process.env.ELECTRON_RENDERER_URL + _0xb69810);
    } else {
      _0x3abf0f.loadFile(t.join(__dirname, "../renderer/index.html"), {
        hash: _0xb69810.slice(1),
      });
    }
    return {
      ok: !0,
    };
  } catch (_0x33bb8d) {
    console.error("[wiki:openWindow] failed:", _0x33bb8d);
    return {
      ok: !1,
      error: _0x33bb8d?.message ?? String(_0x33bb8d),
    };
  }
});
const $o = new Set();
function jo() {
  try {
    const _0x1348bc = globalThis.__aliceEmotionSystem;
    if (_0x1348bc?.isMomentsBlocked) {
      return _0x1348bc.isMomentsBlocked();
    }
    const _0x5e9519 = t.join(
      i.getAliceDir(),
      "user-memory",
      "moments_block.json",
    );
    if (r.existsSync(_0x5e9519)) {
      try {
        const _0x287ca1 = JSON.parse(r.readFileSync(_0x5e9519, "utf-8"));
        if (!0 === _0x287ca1?.blocked) {
          return (
            typeof _0x287ca1.expireAt != "number" ||
            !(Date.now() >= _0x287ca1.expireAt)
          );
        }
      } catch {}
    }
    const _0x2df0fa = _0x1348bc?.getSummary?.();
    return _0x2df0fa?.mood === "upset";
  } catch {
    return !1;
  }
}
function Mo() {
  const _0xe348ac = globalThis.__aliceEmotionSystem;
  if (typeof _0xe348ac?.getMomentsVisibilityDays == "function") {
    return _0xe348ac.getMomentsVisibilityDays();
  } else {
    return (function () {
      try {
        const _0x3269ff = t.join(
          i.getAliceDir(),
          "user-memory",
          "moments_block.json",
        );
        if (r.existsSync(_0x3269ff)) {
          const _0x46897d = r.readFileSync(_0x3269ff, "utf-8");
          const _0x12c8fb = i.cipher.isReady()
            ? (i.cipher.decryptIfNeeded(_0x46897d) ?? _0x46897d)
            : _0x46897d;
          const _0x44771c = JSON.parse(_0x12c8fb);
          const _0x46e18f = _0x44771c?.visibilityDays;
          if (_0x46e18f === null) {
            return null;
          }
          if ([3, 7, 180].includes(Number(_0x46e18f))) {
            return Number(_0x46e18f);
          }
        }
      } catch {}
      return 7;
    })();
  }
}
function Do(_0x280249, _0x20bb2b = 0) {
  const _0x5781cc = c.getCloudSyncManager();
  const _0x537277 = i.getMomentById(_0x280249);
  if (!_0x5781cc || !_0x537277) {
    return;
  }
  const _0x4a037a = () => {
    if (_0x20bb2b < 2) {
      setTimeout(() => Do(_0x280249, _0x20bb2b + 1), (_0x20bb2b + 1) * 1500);
    } else {
      console.warn(
        "[MomentsSync] 互动即时上云失败 moment=" +
          _0x280249 +
          "; 将在下次合并重试",
      );
    }
  };
  _0x5781cc
    .pushMoment({
      moment_id: _0x537277.id,
      type: _0x537277.type,
      images_json: JSON.stringify(_0x537277.images),
      text: _0x537277.text,
      mood: _0x537277.mood,
      cost: _0x537277.cost,
      transaction_id: _0x537277.transactionId || null,
      context_json: JSON.stringify(_0x537277.context || {}),
      likes: _0x537277.likes,
      liked_by_json: JSON.stringify(_0x537277.likedBy),
      comments_json: JSON.stringify(_0x537277.comments),
      created_at: _0x537277.createdAt,
      updated_at: i.getMomentSyncUpdatedAt(_0x280249),
    })
    .then((_0x1319b9) => {
      if (!_0x1319b9.ok) {
        _0x4a037a();
      }
    })
    .catch(_0x4a037a);
}
function Ao() {
  for (const _0x4c131b of e.BrowserWindow.getAllWindows()) {
    try {
      _0x4c131b.webContents.send("userAvatar:updated");
    } catch {}
  }
}
async function _o(_0x49ec58, _0x176125) {
  const {
    cropUserAvatar: _0x1239ee,
    getUserAvatarPath: _0x5de286,
    patchUserAvatarMeta: _0x27cf57,
  } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x42b296) => _0x42b296.userAvatar);
  const _0x3abae4 = {
    ok: !1,
    error: "头像裁剪失败（图片无效或 sharp 不可用）",
  };
  if ((await _0x1239ee(_0x49ec58, _0x176125)).length === 0) {
    return _0x3abae4;
  }
  let _0xdc81b4 = !1;
  if (_0x176125 === "local") {
    try {
      const { syncMiyangAvatar: _0x1893aa, getMiyangUserId: _0xc5ceb6 } =
        await Promise.resolve()
          .then(() => require("./chunks/OYf0NcKY.js"))
          .then((_0x132f3f) => _0x132f3f.miyangAuth);
      const _0x1c7e18 = _0x5de286(512) ?? _0x49ec58;
      const _0x48b566 = await _0x1893aa(_0x1c7e18);
      if (_0x48b566.ok) {
        _0xdc81b4 = true;
        _0x27cf57({
          miyangSynced: true,
          miyangUserId: _0xc5ceb6() ?? undefined,
          remoteUrl: _0x48b566.avatarUrl,
        });
      } else if (_0x48b566.reason === "error") {
        console.warn(
          "[userAvatar] 米羊同步失败（本地已保存）:",
          _0x48b566.error,
        );
      }
    } catch (_0x490b19) {
      console.warn("[userAvatar] 米羊同步异常（本地已保存）:", _0x490b19);
    }
  }
  Ao();
  return {
    ok: !0,
    miyangSynced: _0xdc81b4,
  };
}
async function To() {
  try {
    const { getWikiDir: _0x5928b8 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2d7bec) => _0x2d7bec.paths);
    const { getDb: _0x3a611b, getJournalsByTrip: _0x4afdbf } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x5c8e8a) => _0x5c8e8a.db);
    const { join: _0x5098c7 } = await Promise.resolve().then(() =>
      u(require("path")),
    );
    const { readdirSync: _0x208fb6, existsSync: _0x19737d } =
      await Promise.resolve().then(() => u(require("fs")));
    const { randomUUID: _0x43bc72 } = await Promise.resolve().then(() =>
      u(require("crypto")),
    );
    const _0x23a26f = _0x5098c7(_0x5928b8(), "游记");
    const _0x884353 = {
      ok: !0,
      count: 0,
    };
    if (!_0x19737d(_0x23a26f)) {
      return _0x884353;
    }
    const _0x24dd37 = _0x3a611b();
    const _0x30c0aa = _0x24dd37.prepare("SELECT * FROM alice_trips").all();
    const _0xab6a8d = {
      ok: !0,
      count: 0,
    };
    if (!_0x30c0aa.length) {
      return _0xab6a8d;
    }
    let _0x4488a2 = 0;
    const _0xd3bb5e = {
      withFileTypes: !0,
    };
    for (const _0x1e8197 of _0x208fb6(_0x23a26f, _0xd3bb5e)) {
      if (!_0x1e8197.isDirectory()) {
        continue;
      }
      const _0x5dc04e = _0x1e8197.name;
      const _0x27c1e7 = _0x5098c7(_0x23a26f, _0x5dc04e, "手账");
      if (!_0x19737d(_0x27c1e7)) {
        continue;
      }
      const _0x2fe973 = _0x30c0aa.find(
        (_0x2d172d) =>
          _0x2d172d.destination?.includes(_0x5dc04e) ||
          _0x5dc04e.includes(_0x2d172d.destination),
      );
      if (!_0x2fe973) {
        continue;
      }
      const _0x49ce57 = _0x4afdbf(_0x2fe973.id);
      const _0x5363be = new Set(_0x49ce57.map((_0x439bd5) => _0x439bd5.date));
      const _0x64d49f = _0x208fb6(_0x27c1e7).filter((_0x4b4323) =>
        _0x4b4323.endsWith(".html"),
      );
      for (const _0x21d9ae of _0x64d49f) {
        const _0x4dcdd4 = _0x21d9ae.replace(/\.html$/, "");
        const _0x105817 = "游记/" + _0x5dc04e + "/手账/" + _0x21d9ae;
        const _0x3bb435 = "游记/" + _0x5dc04e + "/草稿/" + _0x4dcdd4 + ".md";
        const _0x2f6543 =
          _0x4dcdd4.match(/day\s*(\d+)/i) || _0x4dcdd4.match(/第(\d+)[天日]/);
        const _0x31a853 = _0x2f6543 ? parseInt(_0x2f6543[1], 10) - 1 : 0;
        const _0xadb17b = new Date(_0x2fe973.departure_date + "T00:00:00");
        _0xadb17b.setDate(_0xadb17b.getDate() + _0x31a853);
        const _0x2b05be =
          _0xadb17b.getFullYear() +
          "-" +
          String(_0xadb17b.getMonth() + 1).padStart(2, "0") +
          "-" +
          String(_0xadb17b.getDate()).padStart(2, "0");
        if (!_0x5363be.has(_0x2b05be)) {
          try {
            _0x24dd37
              .prepare(
                "\n            INSERT OR IGNORE INTO travel_journals (id, trip_id, date, day_index, md_path, html_path, title, created_at)\n            VALUES (?, ?, ?, ?, ?, ?, ?, ?)\n          ",
              )
              .run(
                _0x43bc72(),
                _0x2fe973.id,
                _0x2b05be,
                _0x31a853,
                _0x3bb435,
                _0x105817,
                _0x4dcdd4,
                Date.now(),
              );
            _0x4488a2++;
            _0x5363be.add(_0x2b05be);
          } catch {}
        }
      }
    }
    console.log("[travel:backfillJournals] 回填 " + _0x4488a2 + " 条游记记录");
    return {
      ok: !0,
      count: _0x4488a2,
    };
  } catch (_0x9a9fc8) {
    console.error(
      "[travel:backfillJournals] error:",
      _0x9a9fc8?.message ?? _0x9a9fc8,
    );
    return {
      ok: !1,
      count: 0,
      error: _0x9a9fc8?.message ?? String(_0x9a9fc8),
    };
  }
}
const _0x27effb = {
  ok: !1,
  error: "缺少文件路径",
};
gs(
  "app:openWindow",
  async (_0x4f6074, { route: _0x59a001, title: _0x2f9132 }) => {
    try {
      const _0x33483b = {
        backgroundColor: "#FAFAF7",
        autoHideMenuBar: !0,
      };
      const _0x2526d1 =
        typeof _0x59a001 == "string" && _0x59a001.startsWith("/")
          ? _0x59a001
          : "/chat";
      const _0x47836d = process.platform === "darwin";
      const _0x865ea8 = new e.BrowserWindow({
        width: 1100,
        height: 800,
        minWidth: 600,
        minHeight: 480,
        title: _0x2f9132 || "Alice",
        ...(_0x47836d
          ? {
              titleBarStyle: "hiddenInset",
              backgroundColor: "#FAFAF7",
            }
          : _0x33483b),
        show: !1,
        webPreferences: {
          preload: t.join(__dirname, "../preload/index.cjs"),
          contextIsolation: !0,
          nodeIntegration: !1,
          sandbox: !1,
          additionalArguments: [
            "--instance-id=" + Lr,
            "--standalone=route",
            "--route=" + encodeURIComponent(_0x2526d1),
          ],
        },
      });
      $o.add(_0x865ea8);
      _0x865ea8.once("ready-to-show", () => {
        _0x865ea8.show();
        _0x865ea8.focus();
      });
      _0x865ea8.on("closed", () => {
        $o.delete(_0x865ea8);
      });
      const _0x341f1c =
        "#" +
        _0x2526d1 +
        (_0x2526d1.includes("?") ? "&" : "?") +
        "standalone=route";
      if (process.env.ELECTRON_RENDERER_URL) {
        _0x865ea8.loadURL("" + process.env.ELECTRON_RENDERER_URL + _0x341f1c);
      } else {
        _0x865ea8.loadFile(t.join(__dirname, "../renderer/index.html"), {
          hash: _0x341f1c.slice(1),
        });
      }
      return {
        ok: !0,
      };
    } catch (_0x398145) {
      console.error("[app:openWindow] failed:", _0x398145);
      return {
        ok: !1,
        error: _0x398145?.message ?? String(_0x398145),
      };
    }
  },
);
gs("wiki:export", async () => {
  const { getWikiDir: _0x3141d2 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0xa6fb06) => _0xa6fb06.paths);
  const _0x5ae8c1 = _0x3141d2();
  const _0x67ef1f =
    "alice-wiki-" + new Date().toISOString().slice(0, 10) + ".zip";
  const { canceled: _0x513c1f, filePath: _0x5e77e1 } =
    await e.dialog.showSaveDialog({
      title: Rt(pe),
      defaultPath: t.join(s.homedir(), "Desktop", _0x67ef1f),
      filters: [
        {
          name: "ZIP",
          extensions: ["zip"],
        },
      ],
    });
  if (_0x513c1f || !_0x5e77e1) {
    return {
      ok: !1,
      error: "cancelled",
    };
  }
  try {
    await fo(_0x5ae8c1, _0x5e77e1, ["_meta.yaml"]);
    return {
      ok: !0,
      path: _0x5e77e1,
    };
  } catch (_0x2a0ff2) {
    const _0x3cb3e7 = {
      ok: !1,
      error: _0x2a0ff2.message,
    };
    return _0x3cb3e7;
  }
});
gs("wiki:stats", async () => {
  const { getWikiDir: _0x11547d } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x3a3258) => _0x3a3258.paths);
  const _0x484105 = _0x11547d();
  let _0x37441f = 0;
  (function _0x257753(_0xd41cf2) {
    const _0x149e9c = {
      withFileTypes: !0,
    };
    if (r.existsSync(_0xd41cf2)) {
      for (const _0x5a5bd1 of r.readdirSync(_0xd41cf2, _0x149e9c)) {
        if (
          !_0x5a5bd1.name.startsWith(".") &&
          _0x5a5bd1.name !== "_meta.yaml"
        ) {
          if (_0x5a5bd1.isDirectory()) {
            _0x257753(t.join(_0xd41cf2, _0x5a5bd1.name));
          } else if (
            _0x5a5bd1.name.endsWith(".md") ||
            _0x5a5bd1.name.endsWith(".html")
          ) {
            _0x37441f++;
          }
        }
      }
    }
  })(_0x484105);
  return {
    fileCount: _0x37441f,
  };
});
gs("wiki:search", async (_0x1353f7, { query: _0x31b0e5 }) => {
  const { getWikiDir: _0x53142d } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x137286) => _0x137286.paths);
  const _0x1a933a = _0x53142d();
  const _0x182625 = [];
  const _0xc88362 = _0x31b0e5.toLowerCase();
  (function _0x2b6b91(_0x2626d2, _0x302375) {
    const _0x3eb571 = {
      withFileTypes: !0,
    };
    if (r.existsSync(_0x2626d2)) {
      for (const _0x2af9f2 of r.readdirSync(_0x2626d2, _0x3eb571)) {
        if (_0x2af9f2.name.startsWith(".") || _0x2af9f2.name === "_meta.yaml") {
          continue;
        }
        const _0x28b993 = _0x302375
          ? _0x302375 + "/" + _0x2af9f2.name
          : _0x2af9f2.name;
        if (_0x2af9f2.isDirectory()) {
          _0x2b6b91(t.join(_0x2626d2, _0x2af9f2.name), _0x28b993);
          continue;
        }
        if (
          !_0x2af9f2.name.endsWith(".md") &&
          !_0x2af9f2.name.endsWith(".html")
        ) {
          continue;
        }
        const _0xdf6212 = r.readFileSync(
          t.join(_0x2626d2, _0x2af9f2.name),
          "utf8",
        );
        const _0x3680d4 = _0xdf6212.match(/^title:\s*(.+)$/m);
        const _0x290e87 =
          _0x3680d4?.[1] ?? _0x2af9f2.name.replace(/\.(md|html)$/, "");
        if (
          _0x290e87.toLowerCase().includes(_0xc88362) ||
          _0x2af9f2.name.toLowerCase().includes(_0xc88362) ||
          _0xdf6212.toLowerCase().includes(_0xc88362)
        ) {
          const _0x46b92f = _0xdf6212.toLowerCase().indexOf(_0xc88362);
          const _0x2d8d83 =
            _0x46b92f >= 0
              ? _0xdf6212
                  .slice(
                    Math.max(0, _0x46b92f - 40),
                    _0x46b92f + _0x31b0e5.length + 40,
                  )
                  .replace(/\n/g, " ")
              : "";
          const _0x307030 = {
            path: _0x28b993,
            title: _0x290e87,
            snippet: _0x2d8d83,
          };
          _0x182625.push(_0x307030);
        }
      }
    }
  })(_0x1a933a, "");
  return _0x182625;
});
gs("wiki:deleteFile", async (_0x5cd756, { filePath: _0x299c82 }) => {
  const { getWikiDir: _0x3ab45e } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x339eae) => _0x339eae.paths);
  const _0x49a4d6 = _0x3ab45e();
  const _0x1eda92 = t.normalize(t.join(_0x49a4d6, _0x299c82));
  const _0x246a07 = {
    ok: !1,
    error: "路径越界",
  };
  if (!_0x1eda92.startsWith(_0x49a4d6)) {
    return _0x246a07;
  }
  const _0x4b1469 = {
    ok: !1,
    error: "文件不存在",
  };
  if (!r.existsSync(_0x1eda92)) {
    return _0x4b1469;
  }
  const _0x4f102f = {
    ok: !1,
    error: "不支持删除目录",
  };
  if (r.statSync(_0x1eda92).isDirectory()) {
    return _0x4f102f;
  }
  if (!_0x299c82.endsWith(".md") && !_0x299c82.endsWith(".html")) {
    return {
      ok: !1,
      error: "只允许删除 .md / .html 文件",
    };
  }
  const _0x54713a = _0x299c82.split("/").pop() ?? "";
  const _0x37183f = {
    ok: !1,
    error: "不允许删除系统文件",
  };
  const _0x4b84c4 = {
    ok: !1,
    error: "游记由 Alice 创作，无法删除",
  };
  if (_0x54713a === "_log.md" || _0x54713a === "_index.md") {
    return _0x37183f;
  } else if (_0x299c82.startsWith("游记/") || _0x299c82 === "游记") {
    return _0x4b84c4;
  } else {
    r.unlinkSync(_0x1eda92);
    return {
      ok: true,
    };
  }
});
gs("tokenSubsidy:status", async () => {
  const _0x159b75 = i.getDeviceId();
  try {
    const _0x58ddcf = await e.net.fetch(
      "https://vendor-disabled.invalid/api/token-subsidy/status?deviceId=" + _0x159b75,
    );
    return await _0x58ddcf.json();
  } catch (_0x114177) {
    console.error("[TokenSubsidy] 查询状态失败:", _0x114177);
    return {
      ok: !1,
      reason: "network_error",
    };
  }
});
gs(
  "tokenSubsidy:apply",
  async (_0x3f51fc, { tokendanceUserId: _0x7db627, userName: _0x429f4a }) => {
    const _0x46e918 = i.getDeviceId();
    try {
      const _0x54d8fe = {
        deviceId: _0x46e918,
        tokendanceUserId: _0x7db627,
        userName: _0x429f4a,
      };
      const _0x59368b = await e.net.fetch(
        "https://vendor-disabled.invalid/api/token-subsidy/apply",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(_0x54d8fe),
        },
      );
      return await _0x59368b.json();
    } catch (_0x3a4fb0) {
      console.error("[TokenSubsidy] 提交申请失败:", _0x3a4fb0);
      return {
        ok: !1,
        reason: "network_error",
      };
    }
  },
);
gs("pocket:getBalance", async () => i.getBalance());
gs(
  "pocket:addIncome",
  async (_0x45c28d, { amount: _0x11e364, description: _0x24c699 }) => {
    if (_0x11e364 <= 0 || _0x11e364 > 99999) {
      throw new Error("拨款金额需在 1~99999 之间");
    }
    const _0x2810b9 = i.addIncome(_0x11e364, _0x24c699);
    try {
      const _0x39ecaf = globalThis.__aliceEmotionSystem;
      if (_0x39ecaf?.evaluateEvent) {
        const { address: _0x46ab96 } = Ft();
        _0x39ecaf
          .evaluateEvent(
            _0x46ab96 +
              "给我拨了 ¥" +
              _0x11e364.toFixed(2) +
              " 的团建经费" +
              (_0x24c699 ? "，备注：" + _0x24c699 : "") +
              "。",
          )
          .catch(() => {});
      }
    } catch {}
    try {
      const { createEvent: _0xe9a318 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x2fec75) => _0x2fec75.events);
      const { applyEventToAlice: _0x55eac2 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x331f1b) => _0x331f1b.rules);
      _0xe9a318({
        eventType: "income_received",
        title: "收到拨款 ¥" + _0x11e364.toFixed(2),
        summary: _0x24c699 ?? undefined,
        source: "user",
        payload: {
          amount: _0x11e364,
        },
      });
      _0x55eac2({
        type: "income_received",
        payload: {
          amount: _0x11e364,
        },
      });
    } catch {}
    return _0x2810b9;
  },
);
gs("pocket:getTransactions", async (_0x76234b, _0x35d3cf) =>
  i.getTransactions(_0x35d3cf?.limit ?? 50, _0x35d3cf?.offset ?? 0),
);
gs("pocket:getStats", async () => i.getStats());
gs("pocket:getWardrobeItems", async () => (jo() ? [] : i.getWardrobeItems()));
gs("pocket:runMomentsRecovery", async () => {
  try {
    const { recoverFromMoments: _0x2fe9ac } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x14ad75) => _0x14ad75.momentsRecovery);
    await _0x2fe9ac();
    return {
      success: !0,
    };
  } catch (_0x4ad106) {
    console.error("[IPC] pocket:runMomentsRecovery 失败:", _0x4ad106);
    return {
      success: !1,
      error: _0x4ad106?.message ?? String(_0x4ad106),
    };
  }
});
gs("pocket:regenWardrobeImage", async (_0x51c82f, { itemId: _0x385739 }) => {
  try {
    const { enrichFact: _0x5023cd } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x4df4f1) => _0x4df4f1.factEnrich);
    const _0x5f0046 = await _0x5023cd(_0x385739);
    const _0x299cf3 = {
      success: !_0x5f0046.error,
      imagePath: _0x5f0046.imageUrl,
      error: _0x5f0046.error,
    };
    return _0x299cf3;
  } catch (_0x1e3233) {
    console.error("[RegenWardrobeImage] 失败:", _0x1e3233);
    return {
      success: !1,
      error: _0x1e3233?.message ?? String(_0x1e3233),
    };
  }
});
gs("world:getBelongings", async () => {
  try {
    const {
      getActiveFacts: _0x3c0bcc,
      getPendingFacts: _0x324ac9,
      getAllFacts: _0x5c4205,
    } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x545f08) => _0x545f08.facts);
    const _0x38d848 = _0x3c0bcc();
    const _0x504350 = _0x324ac9();
    const _0xfc0ae9 = _0x5c4205().filter(
      (_0xbbd6c6) => _0xbbd6c6.status === "gone",
    );
    console.log(
      "[world:getBelongings] active=" +
        _0x38d848.length +
        " pending=" +
        _0x504350.length +
        " gone=" +
        _0xfc0ae9.length,
    );
    return {
      active: _0x38d848,
      pending: _0x504350,
      gone: _0xfc0ae9,
    };
  } catch (_0x25ebc0) {
    console.error("[world:getBelongings] error:", _0x25ebc0);
    return {
      active: [],
      pending: [],
      gone: [],
    };
  }
});
gs("pocket:getMoments", async (_0x5f5ab9, _0x341861) => {
  const _0x380563 = {
    blocked: !0,
    moments: [],
    visibilityDays: null,
  };
  if (jo()) {
    return _0x380563;
  }
  const _0x3e2e10 = Mo();
  let _0x4834a8 = i.getMoments(99999, 0);
  if (_0x3e2e10 !== null) {
    const _0x39cb89 = Date.now() - _0x3e2e10 * 24 * 60 * 60 * 1000;
    _0x4834a8 = _0x4834a8.filter(
      (_0xfa191c) =>
        _0xfa191c.author === "user" || _0xfa191c.createdAt >= _0x39cb89,
    );
  }
  const _0x4b6fb1 = _0x4834a8.length;
  const _0x545777 = _0x341861?.offset ?? 0;
  const _0xf61842 = _0x341861?.limit ?? 20;
  return {
    blocked: !1,
    moments: _0x4834a8.slice(_0x545777, _0x545777 + _0xf61842),
    visibilityDays: _0x3e2e10,
    total: _0x4b6fb1,
  };
});
gs("pocket:getMomentsVisibility", async () => {
  const _0x26df4f = jo();
  return {
    blocked: _0x26df4f,
    visibilityDays: _0x26df4f ? null : Mo(),
  };
});
gs("pocket:setMomentsVisibility", async (_0x1b4003, { days: _0x4b3fa2 }) => {
  try {
    const _0x2fdbe8 = globalThis.__aliceEmotionSystem;
    const _0x58e356 = {
      ok: !1,
      error: "emotion system not ready",
    };
    if (!_0x2fdbe8?.setVisibilityDays) {
      return _0x58e356;
    }
    const _0x5483f3 =
      _0x4b3fa2 === 3 || _0x4b3fa2 === 7 || _0x4b3fa2 === 180
        ? _0x4b3fa2
        : null;
    _0x2fdbe8.setVisibilityDays(_0x5483f3, "set via IPC");
    return {
      ok: !0,
      visibilityDays: _0x5483f3,
    };
  } catch (_0x515295) {
    const _0x59cd13 = {
      ok: !1,
      error: _0x515295.message,
    };
    return _0x59cd13;
  }
});
gs("pocket:likeMoment", async (_0x4feab1, { momentId: _0x219a58 }) => {
  const _0x329930 = i.likeMoment(_0x219a58, "user");
  Do(_0x219a58);
  try {
    const _0x1b986e = globalThis.__aliceEmotionSystem;
    if (_0x1b986e?.evaluateEvent) {
      const { address: _0x3d15aa } = Ft();
      const _0x5a25e8 = _0x329930.toggled === "liked" ? "点赞了" : "取消点赞了";
      _0x1b986e
        .evaluateEvent("" + _0x3d15aa + _0x5a25e8 + "我的一条朋友圈动态。")
        .catch(() => {});
    }
  } catch {}
  if (_0x329930.toggled === "liked") {
    try {
      const { createEvent: _0x1b72f7 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0xc972d1) => _0xc972d1.events);
      const { applyEventToAlice: _0x14bd90 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x1126e9) => _0x1126e9.rules);
      _0x1b72f7({
        eventType: "moment_liked",
        title: "用户点赞了朋友圈",
        source: "user",
        momentId: _0x219a58,
      });
      _0x14bd90({
        type: "moment_liked",
      });
    } catch {}
  }
  return _0x329930;
});
gs(
  "pocket:addMomentComment",
  async (
    _0x26638b,
    { momentId: _0x4b398b, text: _0x3cd37e, replyToCommentId: _0x46b810 },
  ) => {
    const _0x2acfe4 = i.addMomentComment(
      _0x4b398b,
      "user",
      _0x3cd37e,
      _0x46b810,
    );
    Do(_0x4b398b);
    Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x571442) => _0x571442.reactions)
      .then(({ onUserComment: _0x31d8d7 }) => {
        _0x31d8d7(_0x4b398b, _0x3cd37e, _0x46b810).catch((_0x495574) =>
          console.error("[PocketComment] Alice 回复评估失败:", _0x495574),
        );
      })
      .catch(() => {});
    try {
      const _0x256ebe = globalThis.__aliceEmotionSystem;
      if (_0x256ebe?.evaluateEvent) {
        const _0x597200 = i
          .getMoments(50, 0)
          .find((_0x19a023) => _0x19a023.id === _0x4b398b);
        const _0x8c754f = _0x597200
          ? "（动态内容：「" +
            (_0x597200.text ?? "").slice(0, 80) +
            "」，发布时间：" +
            new Date(_0x597200.createdAt).toLocaleString("zh-CN") +
            "）"
          : "";
        const { address: _0x520537 } = Ft();
        _0x256ebe
          .evaluateEvent(
            _0x520537 +
              '在我的朋友圈动态下评论了："' +
              _0x3cd37e +
              '"' +
              _0x8c754f +
              "\n这是一条普通的朋友圈互动评论，请客观评估这条评论的性质和你的感受。",
          )
          .catch(() => {});
      }
    } catch {}
    return _0x2acfe4;
  },
);
gs("pocket:deleteMoment", async (_0x29afaf, { momentId: _0xbbb35a }) =>
  i.deleteMoment(_0xbbb35a)
    ? (console.log("[IPC] pocket:deleteMoment 已删除朋友圈: " + _0xbbb35a),
      {
        success: !0,
      })
    : {
        success: !1,
        error: "朋友圈 " + _0xbbb35a + " 不存在或已删除",
      },
);
gs("pocket:setWearing", async (_0x5796a5, { itemId: _0x339310 }) => {
  const { setFactWearing: _0x2bc462 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x1d2f6a) => _0x1d2f6a.facts);
  _0x2bc462(_0x339310);
});
gs("userPost:pickPhoto", async () => {
  const _0x7dc604 = {
    ok: !1,
    canceled: !0,
  };
  if (!mr || mr.isDestroyed()) {
    return _0x7dc604;
  }
  const _0x50d8cf = await e.dialog.showOpenDialog(mr, {
    properties: ["openFile"],
    filters: [
      {
        name: Rt(ve),
        extensions:
          process.platform === "darwin"
            ? ["png", "jpg", "jpeg", "webp", "heic", "heif"]
            : ["png", "jpg", "jpeg", "webp"],
      },
    ],
  });
  const _0x4a3f7b = {
    ok: !1,
    canceled: !0,
  };
  if (_0x50d8cf.canceled || _0x50d8cf.filePaths.length === 0) {
    return _0x4a3f7b;
  } else {
    return {
      ok: true,
      filePath: _0x50d8cf.filePaths[0],
    };
  }
});
gs(
  "userPost:submit",
  async (_0x135b18, { photoPath: _0x519096, text: _0x5ee0fd }) => {
    const { submitUserPost: _0x13a86b } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x59f08a) => _0x59f08a.userPost);
    return _0x13a86b(_0x519096, _0x5ee0fd);
  },
);
gs("userPost:retryDraft", async (_0x16c83e, { draftId: _0x102e40 }) => {
  const { retryUserPostDraft: _0xad4420 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x4e3167) => _0x4e3167.userPost);
  return _0xad4420(_0x102e40);
});
gs(
  "userPost:resubmitDraft",
  async (
    _0x461c50,
    { draftId: _0x2cdbe4, text: _0x2cfade, photoPath: _0x39c05d },
  ) => {
    const { resubmitUserPostDraft: _0x3ee6e4 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x224fb3) => _0x224fb3.userPost);
    return _0x3ee6e4(_0x2cdbe4, _0x2cfade, _0x39c05d);
  },
);
gs("userPost:deleteDraft", async (_0x305481, { draftId: _0x3288e5 }) => {
  const { removeUserPostDraft: _0x52a2a4 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x276e4b) => _0x276e4b.userPost);
  return {
    ok: _0x52a2a4(_0x3288e5),
  };
});
gs("userPost:listDrafts", async () => {
  const { listActiveUserPostDrafts: _0x1ba118 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x402522) => _0x402522.userPost);
  return _0x1ba118();
});
gs("userPost:getQuota", async () => {
  const { getUserPostQuota: _0x3826c8 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x50ea86) => _0x50ea86.userPost);
  return _0x3826c8();
});
gs("userPost:suggestCaptions", async (_0xb1be4b, { photoPath: _0x583851 }) => {
  const { suggestUserPostCaptions: _0x4d3842 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x48bdfd) => _0x48bdfd.userPostCaption);
  return _0x4d3842(_0x583851);
});
gs("userPost:canSuggestCaptions", async () => {
  const { inspectCaptionCapability: _0x2d0bbd } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x213e16) => _0x213e16.userPostCaption);
  const _0x293b62 = _0x2d0bbd();
  console.log(
    "[UserPostCaption] 预检 ok=" +
      _0x293b62.ok +
      " model=" +
      (_0x293b62.modelId ?? "-") +
      " " +
      (_0x293b62.reason ?? ""),
  );
  return {
    ok: _0x293b62.ok,
    reason: _0x293b62.reason,
  };
});
gs("userPost:getOriginalPhoto", async (_0x55712e, { momentId: _0x59e4ef }) => {
  const { getUserPostDraftForMoment: _0x108e87 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x5e4e04) => _0x5e4e04.userPost);
  const _0x5334bf = _0x108e87(_0x59e4ef);
  const _0x2cbfb1 = {
    photoPath: _0x5334bf?.photoPath ?? null,
  };
  return _0x2cbfb1;
});
gs("avatar:getHistory", async () => {
  const { getAvatarHistory: _0x9dcef1 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x2451c5) => _0x2451c5.avatarCrop);
  return _0x9dcef1();
});
gs("avatar:activate", async (_0x48f956, { id: _0x517aab }) => {
  const _0x51ca76 = {
    ok: !1,
    error: "缺少头像 id",
  };
  if (!_0x517aab) {
    return _0x51ca76;
  }
  const { activateAvatarCandidate: _0x4ac5be } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x181437) => _0x181437.avatarCrop);
  const _0x66940b = await _0x4ac5be(_0x517aab);
  const _0x4b9735 = {
    ok: !1,
    error: "激活失败：候选不存在或原图已丢失",
  };
  if (_0x66940b.length === 0) {
    return _0x4b9735;
  }
  const _0x292bad = globalThis.__aliceAvatarUpdatedNotifier;
  if (typeof _0x292bad == "function") {
    _0x292bad();
  }
  return {
    ok: !0,
    count: _0x66940b.length,
  };
});
gs("avatar:resetToDefault", async () => {
  if (process.platform === "darwin") {
    const _0xffb2a1 = globalThis.__aliceSetDockIcon;
    if (typeof _0xffb2a1 == "function") {
      await _0xffb2a1(false);
    }
  }
  const _0x2fd3bb = {
    ok: !0,
  };
  return _0x2fd3bb;
});
gs("userAvatar:pickAndSet", async () => {
  const _0x32c6c8 =
    e.BrowserWindow.getFocusedWindow() ?? e.BrowserWindow.getAllWindows()[0];
  const _0x2ab96d = await e.dialog.showOpenDialog(_0x32c6c8, {
    title: "选择头像图片",
    properties: ["openFile"],
    filters: [
      {
        name: "图片",
        extensions: ["jpg", "jpeg", "png", "webp", "gif", "bmp", "heic"],
      },
    ],
  });
  const _0xd40674 = {
    ok: !1,
    canceled: !0,
  };
  if (_0x2ab96d.canceled || _0x2ab96d.filePaths.length === 0) {
    return _0xd40674;
  } else {
    return _o(_0x2ab96d.filePaths[0], "local");
  }
});
gs("userAvatar:setFromFile", async (_0x352750, { path: _0x4c409e }) =>
  _0x4c409e ? _o(_0x4c409e, "local") : _0x27effb,
);
gs("userAvatar:getPath", async (_0x54ed37, { size: _0x27fa1d } = {}) => {
  const { getUserAvatarPath: _0x129085 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x40f653) => _0x40f653.userAvatar);
  return _0x129085(_0x27fa1d ?? 128);
});
gs("userAvatar:ensureFromMiyang", async () => {
  const { hasUserAvatar: _0x55340c } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x402398) => _0x402398.userAvatar);
  const _0x2f892d = {
    ok: !0,
    fetched: !1,
  };
  if (_0x55340c()) {
    return _0x2f892d;
  }
  let _0x268297 = null;
  try {
    const { getMiyangAvatarUrl: _0x300380 } = await Promise.resolve()
      .then(() => require("./chunks/OYf0NcKY.js"))
      .then((_0x49233d) => _0x49233d.miyangAuth);
    _0x268297 = _0x300380();
  } catch {}
  const _0x22f031 = {
    ok: !0,
    fetched: !1,
  };
  if (!_0x268297) {
    return _0x22f031;
  }
  try {
    const _0x1adb63 = await fetch(_0x268297);
    if (!_0x1adb63.ok) {
      console.warn("[userAvatar] 拉取米羊头像失败 status=", _0x1adb63.status);
      return {
        ok: !1,
        fetched: !1,
        error: "HTTP " + _0x1adb63.status,
      };
    }
    const _0x5cbd49 = await _0x1adb63.arrayBuffer();
    const { tmpdir: _0x1d514a } = await Promise.resolve().then(() =>
      u(require("os")),
    );
    const { join: _0x263ccf } = await Promise.resolve().then(() =>
      u(require("path")),
    );
    const { writeFileSync: _0x247e3a, unlinkSync: _0xd7d02c } =
      await Promise.resolve().then(() => u(require("fs")));
    const _0x52cfc8 = _0x263ccf(
      _0x1d514a(),
      "alice-miyang-avatar-" + Date.now() + ".img",
    );
    _0x247e3a(_0x52cfc8, Buffer.from(_0x5cbd49));
    const _0x2bdeff = await _o(_0x52cfc8, "miyang");
    try {
      _0xd7d02c(_0x52cfc8);
    } catch {}
    const _0x1cea24 = {
      ok: _0x2bdeff.ok,
      fetched: _0x2bdeff.ok,
      error: _0x2bdeff.error,
    };
    return _0x1cea24;
  } catch (_0x440f78) {
    console.warn(
      "[userAvatar] 拉取米羊头像异常:",
      _0x440f78?.message ?? _0x440f78,
    );
    return {
      ok: !1,
      fetched: !1,
      error: _0x440f78?.message ?? String(_0x440f78),
    };
  }
});
gs("userAvatar:clear", async () => {
  const { clearUserAvatar: _0x3b197d } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x1216e8) => _0x1216e8.userAvatar);
  _0x3b197d();
  Ao();
  return {
    ok: !0,
  };
});
gs("pocket:triggerSpend", async () => {
  i.triggerCheck().catch((_0x1fe786) =>
    console.warn("[WorldSim] triggerSpend 失败:", _0x1fe786),
  );
  return {
    triggered: !0,
  };
});
gs(
  "pocket:debugSpend",
  async (
    _0x4c0d04,
    { category: _0x3ecd10, mood: _0x4d88a6, description: _0x14b4fc },
  ) => {
    const { executeSpend: _0x5cbe35 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x16d22c) => _0x16d22c.spend);
    const { getBalance: _0x2403ba } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x27f459) => _0x27f459.db);
    const _0x4adffd = _0x4d88a6 ?? "neutral";
    const [_0x63b719, _0x1667ae] = {
      selfie: [30, 80],
      outing: [50, 200],
      food: [80, 300],
      clothing: [200, 600],
      gift: [100, 400],
      hangout: [200, 600],
    }[_0x3ecd10] ?? [50, 200];
    const _0x46c277 = _0x63b719 + Math.random() * (_0x1667ae - _0x63b719);
    const _0x24af4f = _0x2403ba();
    const _0x373230 = Math.min(_0x46c277, _0x24af4f.balance * 0.3);
    const _0x307e90 = {
      shouldSpend: !0,
      category: _0x3ecd10,
      budget: _0x373230,
      description:
        _0x14b4fc ??
        {
          clothing: "看到一件喜欢的衣服，买了",
          outing: "出门走走，拍几张照片",
          food: "犒劳自己吃顿好的",
          selfie: "今天状态不错，拍个自拍",
          hangout: "约朋友出来聚聚",
          gift: "买了个小礼物",
        }[_0x3ecd10] ??
        "随便逛逛",
      prompt: "",
      involvedRoles:
        _0x3ecd10 === "hangout" ? ["researcher", "designer"] : undefined,
    };
    console.log(
      "[PocketDebug] 手动触发消费: " +
        _0x3ecd10 +
        ", mood=" +
        _0x4adffd +
        ", budget=¥" +
        _0x373230.toFixed(0),
    );
    _0x5cbe35(_0x307e90, _0x4adffd).catch((_0x245f04) =>
      console.error("[PocketDebug] 执行失败:", _0x245f04),
    );
    return {
      triggered: !0,
      category: _0x3ecd10,
    };
  },
);
gs("pocket:debugSetMood", async (_0x47fabb, { mood: _0x49ae5b }) => {
  try {
    const _0x101d83 = pr?.getAliceEmotionSystem();
    const _0x1b0006 = _0x101d83 ?? globalThis.__aliceEmotionSystem;
    const _0x25429b = {
      success: !1,
      error: "emotion system not available",
    };
    if (!_0x1b0006?.write) {
      return _0x25429b;
    }
    const _0x3a35f0 = {
      great: {
        sentiment: "positive",
        intensity: 3,
        text: "今天状态超好，感觉充满能量，什么都想做！",
      },
      good: {
        sentiment: "positive",
        intensity: 2,
        text: "今天心情不错，效率高，事情进展顺利。",
      },
      neutral: {
        sentiment: "neutral",
        intensity: 1,
        text: "平平淡淡的一天，没什么特别的。",
      },
      low: {
        sentiment: "negative",
        intensity: 2,
        text: "今天有点疲惫，提不起劲，需要休息。",
      },
      upset: {
        sentiment: "negative",
        intensity: 3,
        text: "今天心情很低落，发生了不开心的事。",
      },
      bad: {
        sentiment: "negative",
        intensity: 2,
        text: "今天有点不开心，需要做点什么调节一下。",
      },
      excited: {
        sentiment: "positive",
        intensity: 3,
        text: "太兴奋了！有好事发生，停不下来。",
      },
    };
    const _0x544798 = _0x3a35f0[_0x49ae5b] ?? _0x3a35f0.neutral;
    const _0x182884 = {
      content: _0x544798.text,
      category: "emotion",
      sentiment: _0x544798.sentiment,
      intensity: _0x544798.intensity,
    };
    _0x1b0006.write(_0x182884);
    console.log("[PocketDebug] 心情写入: " + _0x49ae5b);
    if (_0x101d83?.refreshSummary) {
      _0x101d83
        .refreshSummary()
        .then((_0x32f2f3) => {
          console.log(
            "[PocketDebug] summary 刷新完成，mood=" + _0x32f2f3?.mood,
          );
        })
        .catch((_0x3eb470) => {
          console.warn("[PocketDebug] summary 刷新失败:", _0x3eb470?.message);
        });
    }
    return {
      success: !0,
      mood: _0x49ae5b,
    };
  } catch (_0x10f628) {
    const _0x5c9e59 = {
      success: !1,
      error: _0x10f628.message,
    };
    return _0x5c9e59;
  }
});
gs("pocket:getUpcomingEvents", async (_0x23394b, { days: _0x33c08c }) => {
  const { getDayScriptForDate: _0x13e9c9 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0xfb05c) => _0xfb05c.dayscript);
  const _0x3df6e3 = Math.min(Math.max(_0x33c08c ?? 7, 1), 14);
  const _0x118a3a = [];
  for (let _0x1c4039 = 0; _0x1c4039 < _0x3df6e3; _0x1c4039++) {
    const _0x1cfd0a = new Date();
    _0x1cfd0a.setDate(_0x1cfd0a.getDate() + _0x1c4039);
    const _0x317eec = _0x1cfd0a.toISOString().slice(0, 10);
    const _0x17028a = _0x13e9c9(_0x317eec);
    if (_0x17028a.length > 0) {
      const _0x5d0f73 = _0x17028a.map(
        (_0x3c33b7) =>
          "  " +
          _0x3c33b7.time +
          " " +
          _0x3c33b7.activity +
          "@" +
          (_0x3c33b7.locationDetail ?? _0x3c33b7.location) +
          (_0x3c33b7.shouldPostMoment ? " [发帖]" : "") +
          (_0x3c33b7.status === "executed" ? " ✓" : ""),
      );
      _0x118a3a.push(_0x317eec + ":\n" + _0x5d0f73.join("\n"));
    }
  }
  return {
    summary: _0x118a3a.join("\n\n") || "暂无排班",
  };
});
gs("pocket:refillEvents", async () => {
  const {
    generateDayScript: _0x16470e,
    hasDayScriptForDate: _0x1834f3,
    deletePendingEntriesForDate: _0x118e94,
    getDayScriptForDate: _0x26019d,
    getScheduleModelId: _0x320503,
  } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x29e11b) => _0x29e11b.dayscript);
  const { callLLM: _0x5b19a0 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x43ba51) => _0x43ba51.callLLM);
  const _0xd0bd4f = await _0x320503();
  const _0x17eb4e = new Date().toISOString().slice(0, 10);
  _0x118e94(_0x17eb4e);
  await _0x16470e(_0x17eb4e, async (_0x1ad1c6, _0x30530f) =>
    _0x5b19a0(_0x1ad1c6, {
      ..._0x30530f,
      modelId: _0xd0bd4f,
    }),
  );
  return {
    summary:
      _0x26019d(_0x17eb4e)
        .map(
          (_0x7bff7c) =>
            _0x7bff7c.time +
            " " +
            _0x7bff7c.activity +
            "@" +
            (_0x7bff7c.locationDetail ?? _0x7bff7c.location) +
            (_0x7bff7c.shouldPostMoment ? " [发帖]" : ""),
        )
        .join("\n") || "生成失败",
  };
});
gs("pocket:userRequest", async (_0x3bbad9, { request: _0x1d34dd }) => {
  const _0x3a5e88 =
    typeof _0x1d34dd == "string" ? _0x1d34dd : String(_0x1d34dd ?? "");
  console.log("[pocket:userRequest] request:", _0x3a5e88);
  const _0x57bc1a = _0x3a5e88.match(
    /(?:去|旅行|出发|玩|逛|访问|飞)([^\s，。！？，,.!?]{2,6})/u,
  );
  const _0x3462f7 = _0x57bc1a?.[1]?.replace(/[吧啊呀了]{0,2}$/, "").trim();
  if (/回来|快回|回横琴|回家/.test(_0x3a5e88)) {
    const { getActiveTrip: _0x19d2c3, getUpcomingTrips: _0x3054d3 } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x2d805b) => _0x2d805b.db);
    const { cancelPlannedTrip: _0x33a608 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x5da727) => _0x5da727.trips);
    const _0x590efb = _0x19d2c3();
    const _0x516301 = new Date();
    const _0x125994 = _0x3054d3(
      _0x516301.getFullYear() +
        "-" +
        String(_0x516301.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(_0x516301.getDate()).padStart(2, "0"),
      1,
    );
    const _0x3be610 = _0x590efb ?? _0x125994[0];
    if (_0x3be610) {
      return {
        handled: true,
        message: await _0x33a608(_0x3be610.id),
      };
    } else {
      return {
        handled: true,
        message: Rt(it),
      };
    }
  }
  if (
    /取消|不去|算了|回来|回横琴/.test(_0x3a5e88) &&
    !/改|换|调整|后面|接下来|剩下|转去/.test(_0x3a5e88)
  ) {
    const { getActiveTrip: _0xf35de1, getUpcomingTrips: _0x43ea26 } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x44a1bf) => _0x44a1bf.db);
    const { cancelPlannedTrip: _0x4f0ba8 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x1d2667) => _0x1d2667.trips);
    const _0x48000a = _0xf35de1();
    const _0xe2b4b0 = new Date();
    const _0xbb7c76 = _0x43ea26(
      _0xe2b4b0.getFullYear() +
        "-" +
        String(_0xe2b4b0.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(_0xe2b4b0.getDate()).padStart(2, "0"),
      1,
    );
    const _0x242f00 = _0x48000a ?? _0xbb7c76[0];
    if (_0x242f00) {
      return {
        handled: true,
        message: await _0x4f0ba8(_0x242f00.id),
      };
    } else {
      return {
        handled: true,
        message: Rt(ct),
      };
    }
  }
  if (_0x3a5e88.trim()) {
    const { respondToUserTripRequest: _0x582d94, modifyTrip: _0x4195ae } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x50245e) => _0x50245e.trips);
    const { getActiveTrip: _0x39c35b, getUpcomingTrips: _0x589a94 } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x235480) => _0x235480.db);
    let _0x4023b9 = null;
    try {
      const { callLLM: _0x5e9abc } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0xdb983e) => _0xdb983e.callLLM);
      const { getScheduleModelId: _0x30fbfb } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x1533d9) => _0x1533d9.dayscript);
      const _0x49b915 = await _0x30fbfb();
      const _0x4a04f1 = new Date();
      const _0x5c5f78 = [
        "今天是 " +
          _0x4a04f1.getFullYear() +
          "-" +
          String(_0x4a04f1.getMonth() + 1).padStart(2, "0") +
          "-" +
          String(_0x4a04f1.getDate()).padStart(2, "0") +
          "。请把用户的旅行请求解析为 XML。",
        "<trip_request>",
        "  <intent>new 或 replace</intent>",
        "  <legs><leg><destination>城市名</destination><days>天数</days></leg></legs>",
        "  <departure_date>YYYY-MM-DD 或留空</departure_date>",
        "  <effective_date>YYYY-MM-DD 或留空</effective_date>",
        "</trip_request>",
        "规则：",
        "- 用户在调整当前或已计划旅行时，intent=replace；明确提出独立新旅行时，intent=new",
        "- 多个城市按顺序拆成多个 leg；只提总天数时按城市数量分配",
        "- 未提天数时每城默认 4 天；进行中路线替换未提日期时 effective_date 留空",
        "- 只输出 XML",
        "",
        "用户请求：" + _0x3a5e88,
      ].join("\n");
      const _0x3069c1 = await _0x5e9abc(_0x5c5f78, {
        modelId: _0x49b915,
        maxTokens: 300,
      });
      const _0x54e500 =
        _0x3069c1?.match(/<trip_request>[\s\S]*?<\/trip_request>/)?.[0] ?? "";
      const _0xc1d3c1 = (_0x24fff0, _0x13f7ba) =>
        _0x24fff0
          .match(
            new RegExp("<" + _0x13f7ba + ">([\\s\\S]*?)<\\/" + _0x13f7ba + ">"),
          )?.[1]
          ?.trim() ?? "";
      const _0x41ca24 = [..._0x54e500.matchAll(/<leg>([\s\S]*?)<\/leg>/g)]
        .map((_0x3c3e70) => ({
          destination: _0xc1d3c1(_0x3c3e70[1], "destination"),
          days: Math.max(
            1,
            Math.round(Number(_0xc1d3c1(_0x3c3e70[1], "days")) || 4),
          ),
        }))
        .filter((_0x46deba) => _0x46deba.destination.length > 0);
      if (_0x41ca24.length > 0) {
        const _0x4a3dec = _0xc1d3c1(_0x54e500, "intent");
        const _0xaa698e = _0xc1d3c1(_0x54e500, "departure_date");
        const _0x105156 = _0xc1d3c1(_0x54e500, "effective_date");
        _0x4023b9 = {
          intent: _0x4a3dec === "replace" ? "replace" : "new",
          legs: _0x41ca24,
          departureDate: /^\d{4}-\d{2}-\d{2}$/.test(_0xaa698e)
            ? _0xaa698e
            : undefined,
          effectiveDate: /^\d{4}-\d{2}-\d{2}$/.test(_0x105156)
            ? _0x105156
            : undefined,
        };
        console.log("[pocket:userRequest] parsed:", _0x4023b9);
      }
    } catch (_0x5cfddf) {
      console.warn(
        "[pocket:userRequest] LLM 解析旅行请求失败，回退正则单目的地:",
        String(_0x5cfddf?.message ?? _0x5cfddf),
      );
    }
    if (_0x4023b9) {
      const _0x13429f = new Date();
      const _0x54d584 =
        _0x13429f.getFullYear() +
        "-" +
        String(_0x13429f.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(_0x13429f.getDate()).padStart(2, "0");
      const _0x42d876 = _0x39c35b() ?? _0x589a94(_0x54d584, 1)[0];
      if (_0x4023b9.intent === "replace") {
        if (_0x42d876) {
          return {
            handled: true,
            message: await _0x4195ae(_0x42d876.id, {
              type: "replace_remaining_legs",
              legs: _0x4023b9.legs,
              effectiveDate: _0x4023b9.effectiveDate,
            }),
          };
        } else {
          return {
            handled: true,
            message: Rt(ct),
          };
        }
      }
      const _0x58c10e = {
        legs: _0x4023b9.legs,
        preferDepartureDate: _0x4023b9.departureDate,
      };
      const { message: _0x3089a3 } = await _0x582d94(_0x58c10e);
      const _0x901bf7 = {
        handled: !0,
        message: _0x3089a3,
      };
      return _0x901bf7;
    }
    if (_0x3462f7) {
      const _0x4273a6 = {
        destination: _0x3462f7,
        durationDays: 4,
      };
      const { message: _0xd07e6a } = await _0x582d94(_0x4273a6);
      const _0x24a4d1 = {
        handled: !0,
        message: _0xd07e6a,
      };
      return _0x24a4d1;
    }
  }
  return {
    handled: !1,
    message: Rt(lt),
  };
});
gs("persona:getDebugSnapshot", async () => {
  const _0x2e215f = globalThis.__alicePersonaSystem;
  if (_0x2e215f) {
    return _0x2e215f.getDebugSnapshot();
  } else {
    return {
      error: "PersonaSystem 未初始化",
    };
  }
});
gs("persona:triggerDailyRefresh", async () => {
  const _0x3dac72 = globalThis.__alicePersonaSystem;
  if (_0x3dac72) {
    await _0x3dac72.debugTriggerDailyRefresh();
    return {
      success: true,
    };
  } else {
    return {
      error: "PersonaSystem 未初始化",
    };
  }
});
gs("persona:regenerateDayScript", async () => {
  try {
    const { regenerateDayScript: _0x1a1f0f, getScheduleModelId: _0x458031 } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0xec66f1) => _0xec66f1.dayscript);
    const { callLLM: _0x4b0cf6 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2d5351) => _0x2d5351.callLLM);
    const _0x4ab1c0 = await _0x458031();
    const _0x4bfd91 = new Date();
    const _0x40a331 =
      _0x4bfd91.getFullYear() +
      "-" +
      String(_0x4bfd91.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(_0x4bfd91.getDate()).padStart(2, "0");
    return {
      success: !0,
      count: (
        await _0x1a1f0f(_0x40a331, (_0x42e27e, _0x3a3336) =>
          _0x4b0cf6(_0x42e27e, {
            ..._0x3a3336,
            modelId: _0x4ab1c0,
          }),
        )
      ).length,
    };
  } catch (_0x2dd0c9) {
    const _0x5eee05 = {
      error: _0x2dd0c9.message,
    };
    return _0x5eee05;
  }
});
gs(
  "persona:regenerateFutureDayScripts",
  async (_0x26d5fb, { days: _0x48891d = 6 } = {}) => {
    try {
      const {
        deletePendingEntriesForDate: _0x59dae6,
        generateDayScript: _0x4fbdee,
        getScheduleModelId: _0x37e8b8,
      } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x52cc0b) => _0x52cc0b.dayscript);
      const { callLLM: _0x1d212e } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x18d94b) => _0x18d94b.callLLM);
      const _0x3a25d7 = await _0x37e8b8();
      const _0x3e028c = (_0x1f1dd0, _0x1c62b8) =>
        _0x1d212e(_0x1f1dd0, {
          ..._0x1c62b8,
          modelId: _0x3a25d7,
        });
      const _0x4acd70 = [];
      for (let _0x5ef3b3 = 1; _0x5ef3b3 <= _0x48891d; _0x5ef3b3++) {
        const _0x45c149 = new Date();
        _0x45c149.setDate(_0x45c149.getDate() + _0x5ef3b3);
        const _0x44105b =
          _0x45c149.getFullYear() +
          "-" +
          String(_0x45c149.getMonth() + 1).padStart(2, "0") +
          "-" +
          String(_0x45c149.getDate()).padStart(2, "0");
        _0x59dae6(_0x44105b);
        try {
          await _0x4fbdee(_0x44105b, _0x3e028c);
          _0x4acd70.push(_0x44105b + " ✓");
          console.log("[DayScript] 重新生成未来行程: " + _0x44105b);
        } catch (_0x3d99aa) {
          _0x4acd70.push(_0x44105b + " ✗ " + _0x3d99aa.message);
          console.warn(
            "[DayScript] 未来行程生成失败 " + _0x44105b + ":",
            _0x3d99aa,
          );
        }
      }
      const _0xd3412b = {
        success: !0,
        results: _0x4acd70,
      };
      return _0xd3412b;
    } catch (_0x47b6b1) {
      const _0xd3c2a8 = {
        error: _0x47b6b1.message,
      };
      return _0xd3c2a8;
    }
  },
);
gs("persona:triggerWeeklyRefresh", async () => {
  const _0x5061ff = globalThis.__alicePersonaSystem;
  if (_0x5061ff) {
    await _0x5061ff.debugTriggerWeeklyRefresh();
    return {
      success: true,
    };
  } else {
    return {
      error: "PersonaSystem 未初始化",
    };
  }
});
gs("pocket:getScheduledScenarios", async () => {
  const { getDayScriptForDate: _0x4ad8cc } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x41daf6) => _0x41daf6.dayscript);
  const _0x2c09cb = [];
  for (let _0x151bcf = 0; _0x151bcf < 7; _0x151bcf++) {
    const _0x5573db = new Date();
    _0x5573db.setDate(_0x5573db.getDate() + _0x151bcf);
    const _0x471e71 = _0x4ad8cc(
      _0x5573db.getFullYear() +
        "-" +
        String(_0x5573db.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(_0x5573db.getDate()).padStart(2, "0"),
    );
    for (const _0x166d84 of _0x471e71) {
      if (_0x166d84.shouldPostMoment) {
        _0x2c09cb.push({
          date: _0x166d84.date,
          time: _0x166d84.time,
          location: _0x166d84.location,
          locationDetail: _0x166d84.locationDetail,
          scenario: _0x166d84.description || _0x166d84.activity,
          category:
            _0x166d84.momentCategory || _0x166d84.costCategory || "selfie",
          executed: _0x166d84.status === "executed",
          contentHint: _0x166d84.contentHint,
          weather: _0x166d84.weather,
          who: _0x166d84.who,
        });
      }
    }
  }
  return _0x2c09cb;
});
gs("pocket:getCoverImage", async () => {
  const { getCurrentCover: _0x447c34 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x2a84ef) => _0x2a84ef.cover);
  return _0x447c34();
});
gs("pocket:updateAvatarFromMoment", async () => {
  const { cropAvatarFromLatestMoment: _0x18c6e0 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x3d16a7) => _0x3d16a7.avatarCrop);
  const _0x357d6d = await _0x18c6e0();
  if (_0x357d6d.length > 0) {
    const _0x1a7bcc = globalThis.__aliceAvatarUpdatedNotifier;
    if (typeof _0x1a7bcc == "function") {
      _0x1a7bcc();
    }
    return {
      ok: !0,
      count: _0x357d6d.length,
    };
  }
  const _0x39a3dc = {
    ok: !1,
    error: "没有找到朋友圈图片、模型不支持视觉、或裁剪失败",
  };
  return _0x39a3dc;
});
gs("pocket:regenerateCover", async () => {
  const { generateCoverImage: _0x25b0cd } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x5cef35) => _0x5cef35.cover);
  const _0x3dcc37 = await _0x25b0cd();
  const _0x2c41d2 = {
    success: !1,
    error: "封面生成失败",
  };
  if (_0x3dcc37) {
    return {
      success: true,
      cover: _0x3dcc37,
    };
  } else {
    return _0x2c41d2;
  }
});
gs("pocket:getCoverHistory", async () => {
  const { getCoverHistory: _0x5040af } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x26ad99) => _0x26ad99.cover);
  return _0x5040af();
});
gs("moments:getConfig", async () => i.readMomentsConfig());
gs("moments:setConfig", async (_0x25ab15, _0x457ff6) => {
  const _0x3d7731 = i.writeMomentsConfig(_0x457ff6);
  if (_0x457ff6.enablePocket === false) {
    console.log("[moments:setConfig] 团建经费已关闭，余额保留");
  }
  return _0x3d7731;
});
gs("persona:getAliceState", async () => {
  try {
    const { getAliceState: _0x297f04, getRelationshipInfo: _0x37afc1 } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x2fce1f) => _0x2fce1f.state);
    const _0x5efc2c = _0x297f04();
    return {
      state: _0x5efc2c,
      relationship: _0x37afc1(_0x5efc2c),
    };
  } catch (_0x49fa6b) {
    const _0x229889 = {
      error: _0x49fa6b.message,
    };
    return _0x229889;
  }
});
gs("persona:getStateSummary", async () => {
  const _0x226963 = globalThis.__alicePersonaSystem;
  if (_0x226963) {
    return _0x226963.getStateSummary();
  } else {
    return null;
  }
});
gs("persona:getResidenceInfo", async () => {
  if (jo()) {
    return null;
  }
  try {
    const { getResidenceInfo: _0x294937 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2725e5) => _0x2725e5.relocation);
    return _0x294937();
  } catch (_0xb543c2) {
    console.error("[persona:getResidenceInfo] error:", _0xb543c2.message);
    return {
      error: _0xb543c2.message,
    };
  }
});
gs("persona:getLocationDebug", async () => {
  try {
    const { getAliceCurrentLocation: _0x30c594, getHomeBase: _0x1a1985 } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x5d2e83) => _0x5d2e83.trips);
    const { getAliceTimeContext: _0x2a8d64 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x224d45) => _0x224d45.aliceTime);
    const { getAliceState: _0x5ec86a } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x52bcdd) => _0x52bcdd.state);
    const {
      getUpcomingTrips: _0x28bc05,
      getActiveTrip: _0x1d3bbb,
      getLegsByTrip: _0x100092,
    } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2615d2) => _0x2615d2.db);
    const _0x5ddf36 = _0x5ec86a();
    const { location: _0x51d0d2 } = _0x30c594();
    const _0x3401a2 = _0x2a8d64();
    const _0x45d7e1 = _0x3401a2.localDate;
    const _0x128982 = _0x1d3bbb();
    const _0x16b15a = _0x28bc05(_0x45d7e1, 5).filter(
      (_0x30c671) => _0x30c671.id !== _0x128982?.id,
    );
    const _0x43feaa = (_0x383f56) => {
      let _0xe517ff = [];
      try {
        _0xe517ff = _0x100092(_0x383f56.id).map((_0x3df9ca) => ({
          legIndex: _0x3df9ca.legIndex,
          destination: _0x3df9ca.destination,
          timeZone: _0x3df9ca.timeZone,
          startDate: _0x3df9ca.startDate,
          endDate: _0x3df9ca.endDate,
          weatherHint: _0x3df9ca.weatherHint ?? "",
          hasItinerary: !!_0x3df9ca.itinerary?.days?.length,
        }));
      } catch {}
      const _0x35f70b = {
        id: _0x383f56.id,
        destination: _0x383f56.destination,
        destinationDetail: _0x383f56.destinationDetail ?? "",
        origin: _0x383f56.origin ?? "",
        timeZone: _0x383f56.timeZone ?? "",
        departureDate: _0x383f56.departureDate,
        returnDate: _0x383f56.returnDate,
        status: _0x383f56.status,
        weatherHint: _0x383f56.weatherHint ?? "",
        weatherDetail: _0x383f56.weatherDetail ?? null,
        itinerary: _0x383f56.itinerary ?? null,
        legs: _0xe517ff,
      };
      return _0x35f70b;
    };
    return {
      homeBase: _0x1a1985(),
      currentLocation: _0x51d0d2,
      locationDetail: _0x5ddf36.locationDetail ?? null,
      currentActivity: _0x5ddf36.currentActivity ?? null,
      aliceLocalTime:
        _0x3401a2.localDate +
        " " +
        String(_0x3401a2.hour).padStart(2, "0") +
        ":" +
        String(_0x3401a2.minute).padStart(2, "0"),
      aliceTimeZone: _0x3401a2.timeZone,
      aliceTimeSource: _0x3401a2.source,
      activeTrip: _0x128982 ? _0x43feaa(_0x128982) : null,
      upcomingTrips: _0x16b15a.map(_0x43feaa),
      recentTravelEvents: [],
    };
  } catch (_0x2eab44) {
    console.error("[persona:getLocationDebug] error:", _0x2eab44.message);
    return {
      error: _0x2eab44.message,
    };
  }
});
gs("persona:debugGenerateTravelJournal", async (_0x41640f, _0x2553dd) => {
  try {
    const { getTripById: _0x3bc89b } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x390af2) => _0x390af2.db);
    const _0x11c2d6 = _0x3bc89b(_0x2553dd.tripId);
    if (!_0x11c2d6) {
      return {
        error: "找不到该旅行",
      };
    }
    if (
      _0x2553dd.date < _0x11c2d6.departureDate ||
      _0x2553dd.date > _0x11c2d6.returnDate
    ) {
      return {
        error:
          "日期 " +
          _0x2553dd.date +
          " 不在旅行窗口 " +
          _0x11c2d6.departureDate +
          "~" +
          _0x11c2d6.returnDate +
          " 内",
      };
    }
    if (_0x2553dd.force) {
      const { getDb: _0x1ab198 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x22dc7e) => _0x22dc7e.db);
      _0x1ab198()
        .prepare("DELETE FROM travel_journals WHERE trip_id = ? AND date = ?")
        .run(_0x2553dd.tripId, _0x2553dd.date);
    }
    const _0x28cc49 = {
      allowGenImages: !0,
      allowNonCanonical: !0,
    };
    const { getScheduleModelId: _0x903f3c } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x24378d) => _0x24378d.dayscript);
    const { callLLM: _0x10fe1f } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x80e860) => _0x80e860.callLLM);
    const _0xbf6c78 = await _0x903f3c();
    const _0x1f2cf2 = async (_0x2d7d55, _0x4b88fb) =>
      _0x10fe1f(_0x2d7d55, {
        ..._0x4b88fb,
        modelId: _0xbf6c78,
      });
    const { generateTravelJournalForDay: _0x475997 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2fe7ed) => _0x2fe7ed.travelJournal);
    const _0xdf900b = await _0x475997(
      _0x11c2d6,
      _0x2553dd.date,
      _0x1f2cf2,
      _0x28cc49,
    );
    if (_0xdf900b) {
      return {
        success: true,
        ..._0xdf900b,
      };
    } else {
      return {
        error: "生成失败或被跳过（可勾选「强制重生」后重试）",
      };
    }
  } catch (_0x2279af) {
    console.error(
      "[persona:debugGenerateTravelJournal] error:",
      _0x2279af?.message ?? _0x2279af,
    );
    return {
      error: _0x2279af?.message ?? String(_0x2279af),
    };
  }
});
gs("persona:forceDeleteTrip", async (_0x26f29c, _0x927cb5) => {
  try {
    const {
      getTripById: _0x46e588,
      getActiveTrip: _0x313031,
      getUpcomingTrips: _0x577b20,
      updateTripStatus: _0x443081,
      clearUnexecutedMomentsForTrip: _0x6ef991,
    } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x281f4e) => _0x281f4e.db);
    const _0x57cca2 = _0x46e588(_0x927cb5.tripId);
    if (!_0x57cca2) {
      return {
        error: "找不到该旅行",
      };
    }
    _0x443081(_0x927cb5.tripId, "cancelled");
    _0x6ef991(_0x927cb5.tripId);
    const _0x5ba75f = _0x313031();
    const _0x363a57 = new Date();
    if (
      [
        _0x5ba75f,
        ..._0x577b20(
          _0x363a57.getFullYear() +
            "-" +
            String(_0x363a57.getMonth() + 1).padStart(2, "0") +
            "-" +
            String(_0x363a57.getDate()).padStart(2, "0"),
          10,
        ),
      ]
        .filter(Boolean)
        .some(
          (_0x4beefd) =>
            _0x4beefd.id !== _0x927cb5.tripId &&
            _0x4beefd.departureDate <= _0x57cca2.returnDate &&
            _0x4beefd.returnDate >= _0x57cca2.departureDate,
        )
    ) {
      console.log(
        "[forceDeleteTrip] 日期段与其他旅行重叠，跳过 todo 清理和剧本重排",
      );
    } else {
      try {
        const { clearDayScriptTodosForDate: _0x33e6d0 } =
          await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x3e59c3) => _0x3e59c3.todos);
        const _0x19bdd4 = new Date(_0x57cca2.departureDate + "T00:00:00");
        const _0x589509 = new Date(_0x57cca2.returnDate + "T00:00:00");
        let _0x51cebd = 0;
        while (_0x19bdd4 <= _0x589509 && _0x51cebd < 31) {
          _0x51cebd++;
          _0x33e6d0(
            _0x19bdd4.getFullYear() +
              "-" +
              String(_0x19bdd4.getMonth() + 1).padStart(2, "0") +
              "-" +
              String(_0x19bdd4.getDate()).padStart(2, "0"),
          );
          _0x19bdd4.setDate(_0x19bdd4.getDate() + 1);
        }
      } catch (_0x36b21e) {
        console.warn("[forceDeleteTrip] 清理 todo 失败:", _0x36b21e);
      }
      try {
        const { invalidateDayScriptsForDateRange: _0x2438a3 } =
          await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x2939a0) => _0x2939a0.dayscript);
        _0x2438a3(_0x57cca2.departureDate, _0x57cca2.returnDate);
      } catch (_0x3a7526) {
        console.warn("[forceDeleteTrip] 重排剧本失败:", _0x3a7526);
      }
    }
    console.log(
      "[forceDeleteTrip] 已取消旅行: " +
        _0x57cca2.destination +
        " " +
        _0x57cca2.departureDate +
        "~" +
        _0x57cca2.returnDate,
    );
    return {
      success: !0,
      destination: _0x57cca2.destination,
    };
  } catch (_0x112524) {
    console.error("[forceDeleteTrip] error:", _0x112524.message);
    return {
      error: _0x112524.message,
    };
  }
});
gs("persona:forceCancelAllTrips", async () => {
  try {
    const {
      getActiveTrip: _0xcbe5f7,
      getUpcomingTrips: _0x4ae64a,
      updateTripStatus: _0x4451e7,
      clearUnexecutedMomentsForTrip: _0xa76741,
    } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x540b8e) => _0x540b8e.db);
    const { clearDayScriptTodosForDate: _0x35ba9e } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0xa8688b) => _0xa8688b.todos);
    const { invalidateDayScriptsForDateRange: _0x2f7afe } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x37ea60) => _0x37ea60.dayscript);
    const _0x221cf6 = new Date();
    const _0x51e20d =
      _0x221cf6.getFullYear() +
      "-" +
      String(_0x221cf6.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(_0x221cf6.getDate()).padStart(2, "0");
    const _0xe216da = [_0xcbe5f7(), ..._0x4ae64a(_0x51e20d, 50)].filter(
      Boolean,
    );
    const _0x49b0f3 = {
      success: !0,
      count: 0,
    };
    if (!_0xe216da.length) {
      return _0x49b0f3;
    }
    let _0x3bf11e = "9999-12-31";
    let _0x53b8df = "0000-01-01";
    for (const _0x2be9be of _0xe216da) {
      _0x4451e7(_0x2be9be.id, "cancelled");
      _0xa76741(_0x2be9be.id);
      if (_0x2be9be.departureDate < _0x3bf11e) {
        _0x3bf11e = _0x2be9be.departureDate;
      }
      if (_0x2be9be.returnDate > _0x53b8df) {
        _0x53b8df = _0x2be9be.returnDate;
      }
    }
    try {
      const _0x123c26 = new Date(_0x3bf11e + "T00:00:00");
      const _0x529f87 = new Date(_0x53b8df + "T00:00:00");
      let _0xf60bb = 0;
      while (_0x123c26 <= _0x529f87 && _0xf60bb < 60) {
        _0xf60bb++;
        _0x35ba9e(
          _0x123c26.getFullYear() +
            "-" +
            String(_0x123c26.getMonth() + 1).padStart(2, "0") +
            "-" +
            String(_0x123c26.getDate()).padStart(2, "0"),
        );
        _0x123c26.setDate(_0x123c26.getDate() + 1);
      }
    } catch (_0x3a439b) {
      console.warn("[forceCancelAllTrips] 清理 todo 失败:", _0x3a439b);
    }
    try {
      _0x2f7afe(_0x3bf11e, _0x53b8df);
    } catch (_0x234a49) {
      console.warn("[forceCancelAllTrips] 重排剧本失败:", _0x234a49);
    }
    console.log(
      "[forceCancelAllTrips] 已取消 " +
        _0xe216da.length +
        " 条旅行: " +
        _0x3bf11e +
        "~" +
        _0x53b8df,
    );
    return {
      success: !0,
      count: _0xe216da.length,
    };
  } catch (_0x36e6ef) {
    console.error("[forceCancelAllTrips] error:", _0x36e6ef.message);
    return {
      error: _0x36e6ef.message,
    };
  }
});
gs("travel:hasCompletedTrips", async () => {
  const { getDb: _0x6edd52 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x5b1f18) => _0x5b1f18.db);
  const _0x4dfe4e = _0x6edd52()
    .prepare(
      "SELECT COUNT(*) AS cnt FROM alice_trips WHERE status != 'cancelled'",
    )
    .get();
  return (_0x4dfe4e?.cnt ?? 0) > 0;
});
gs("travel:getUnreadJournalCount", async () => {
  const { getUnreadJournalCount: _0x408c65 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x51e3f4) => _0x51e3f4.db);
  return _0x408c65();
});
gs("travel:getUnreadJournalCountByTrip", async () => {
  const { getUnreadJournalCountByTrip: _0x69df73 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x23512c) => _0x23512c.db);
  const _0x5472be = _0x69df73();
  console.log(
    "[Main] travel:getUnreadJournalCountByTrip 结果:",
    JSON.stringify(_0x5472be),
  );
  return _0x5472be;
});
gs("travel:markTripJournalsRead", async (_0xe99740, _0x41a459) => {
  const { markTripJournalsRead: _0x1b4151 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x1217b8) => _0x1217b8.db);
  _0x1b4151(_0x41a459.tripId);
});
gs("travel:markJournalRead", async (_0x10b62d, _0x3ce47e) => {
  const { markJournalRead: _0x17f6cc } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x30b792) => _0x30b792.db);
  _0x17f6cc(_0x3ce47e.journalId);
});
gs("travel:getCompletedTrips", async () => {
  if (jo()) {
    return [];
  }
  const { getDb: _0x2b6025, rowToTrip: _0x29a68e } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x3e4a5d) => _0x3e4a5d.db);
  return _0x2b6025()
    .prepare(
      "SELECT * FROM alice_trips WHERE status = 'completed' ORDER BY departure_date DESC",
    )
    .all()
    .map(_0x29a68e);
});
gs("travel:getActiveTrip", async () => {
  if (jo()) {
    return null;
  }
  const { getActiveTrip: _0x30c6a } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x44f474) => _0x44f474.db);
  return _0x30c6a();
});
gs("travel:getTimelineTrips", async () => {
  if (jo()) {
    return [];
  }
  const { getDb: _0x276fa4, rowToTrip: _0x5a1ffe } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x4eec32) => _0x4eec32.db);
  return _0x276fa4()
    .prepare(
      "\n    SELECT t.*, (\n      SELECT COUNT(*) FROM travel_journals j WHERE j.trip_id = t.id\n    ) AS journal_count\n    FROM alice_trips t\n    WHERE t.status IN ('planned','active','completed')\n    ORDER BY t.departure_date DESC, t.updated_at DESC\n  ",
    )
    .all()
    .map((_0x1a8bc1) => ({
      ..._0x5a1ffe(_0x1a8bc1),
      journalCount: Number(_0x1a8bc1.journal_count) || 0,
    }));
});
gs("travel:getTripPhotos", async (_0x340841, _0x3d9656) => {
  if (jo()) {
    return [];
  }
  const { getDb: _0x97e9a1 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x3e480d) => _0x3e480d.db);
  let _0x5f52e5;
  _0x5f52e5 = _0x3d9656?.tripId
    ? _0x97e9a1()
        .prepare(
          "\n      SELECT * FROM moments\n      WHERE json_extract(context_json, '$.tripId') = ?\n        AND images_json != '[]' AND images_json IS NOT NULL\n      ORDER BY created_at DESC\n    ",
        )
        .all(_0x3d9656.tripId)
    : _0x97e9a1()
        .prepare(
          "\n      SELECT * FROM moments\n      WHERE json_extract(context_json, '$.tripId') IS NOT NULL\n        AND images_json != '[]' AND images_json IS NOT NULL\n      ORDER BY created_at DESC\n    ",
        )
        .all();
  return _0x5f52e5.map((_0x32d2d0) => ({
    id: _0x32d2d0.id,
    type: _0x32d2d0.type,
    images: JSON.parse(_0x32d2d0.images_json || "[]"),
    text: _0x32d2d0.text,
    mood: _0x32d2d0.mood,
    context: JSON.parse(_0x32d2d0.context_json || "{}"),
    createdAt: _0x32d2d0.created_at,
  }));
});
gs("travel:getJournalsByTrip", async (_0x1e0aa4, _0x49af9f) => {
  if (jo()) {
    return [];
  }
  const { getJournalsByTrip: _0x15b085 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x4f7a0b) => _0x4f7a0b.db);
  return _0x15b085(_0x49af9f.tripId);
});
gs("travel:backfillJournals", async () => To());
gs("travel:readJournalContent", async (_0x5b9f99, _0x29833b) => {
  const { getWikiDir: _0x573f82 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x826813) => _0x826813.paths);
  const {
    join: _0x245fb6,
    normalize: _0x405067,
    dirname: _0x31a6c0,
  } = await Promise.resolve().then(() => u(require("path")));
  const {
    readFileSync: _0x5e4b24,
    existsSync: _0x1c954c,
    writeFileSync: _0x548e6e,
    mkdirSync: _0x252223,
  } = await Promise.resolve().then(() => u(require("fs")));
  if (!_0x29833b.path.endsWith(".html") && !_0x29833b.path.endsWith(".md")) {
    return {
      error: "不支持的文件类型",
    };
  }
  const _0xefedb = _0x573f82();
  const _0x48f5ff = _0x405067(_0x245fb6(_0xefedb, _0x29833b.path));
  if (!_0x48f5ff.startsWith(_0xefedb)) {
    return {
      error: "路径越界",
    };
  }
  if (_0x1c954c(_0x48f5ff)) {
    console.log("[travel:readJournalContent] ✅ 本地文件存在: " + _0x48f5ff);
    return {
      content: _0x5e4b24(_0x48f5ff, "utf-8"),
    };
  }
  console.log(
    "[travel:readJournalContent] 本地文件不存在: " +
      _0x48f5ff +
      "，尝试 COS 回退",
  );
  try {
    const { getDb: _0x22c617 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x3340c4) => _0x3340c4.db);
    const _0x5d7234 = _0x29833b.type === "html" ? "cos_html_key" : "cos_md_key";
    const _0xc4451f = _0x29833b.type === "html" ? "html_path" : "md_path";
    const _0x4ffed7 = _0x22c617()
      .prepare(
        "SELECT id, trip_id, date, html_path, md_path, cos_html_key, cos_md_key FROM travel_journals WHERE " +
          _0xc4451f +
          " = ?",
      )
      .all(_0x29833b.path);
    console.log(
      "[travel:readJournalContent] DB 查询 " +
        _0xc4451f +
        "='" +
        _0x29833b.path +
        "' 命中 " +
        _0x4ffed7.length +
        " 条:",
      JSON.stringify(
        _0x4ffed7.map((_0x5af6f) => ({
          id: _0x5af6f.id?.slice(0, 8),
          trip: _0x5af6f.trip_id?.slice(0, 8),
          date: _0x5af6f.date,
          cosHtml: _0x5af6f.cos_html_key || "(空)",
          cosMd: _0x5af6f.cos_md_key || "(空)",
        })),
      ),
    );
    const _0x5b935f = _0x4ffed7.find(
      (_0x184683) =>
        _0x184683[_0x5d7234] &&
        _0x184683[_0x5d7234] !== "" &&
        _0x184683[_0x5d7234] !== "LOST",
    );
    if (!_0x5b935f || !_0x5b935f[_0x5d7234]) {
      console.warn(
        "[travel:readJournalContent] ❌ 无可用 COS key (cosField=" +
          _0x5d7234 +
          ")",
      );
      return {
        error: "文件不存在且无 COS 备份",
      };
    }
    const _0x1bacac = _0x5b935f[_0x5d7234];
    const { CDN_DOMAIN: _0x1583ab } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x20ea38) => _0x20ea38.cosImageSync);
    const _0xab430b = _0x1583ab + "/" + _0x1bacac;
    console.log("[travel:readJournalContent] COS 下载: " + _0xab430b);
    const _0x2d3b71 = await fetch(_0xab430b, {
      signal: AbortSignal.timeout(15000),
    });
    if (!_0x2d3b71.ok) {
      console.error(
        "[travel:readJournalContent] ❌ COS HTTP " +
          _0x2d3b71.status +
          ": " +
          _0xab430b,
      );
      return {
        error: "COS 下载失败: HTTP " + _0x2d3b71.status,
      };
    }
    const _0x3a4b14 = await _0x2d3b71.text();
    console.log(
      "[travel:readJournalContent] ✅ COS 下载成功, 内容长度: " +
        _0x3a4b14.length,
    );
    try {
      const _0x539a31 = {
        recursive: !0,
      };
      _0x252223(_0x31a6c0(_0x48f5ff), _0x539a31);
      _0x548e6e(_0x48f5ff, _0x3a4b14, "utf-8");
      console.log("[travel:readJournalContent] ✅ 已回写本地: " + _0x48f5ff);
    } catch (_0x35ea0e) {
      console.warn("[travel:readJournalContent] 回写本地失败:", _0x35ea0e);
    }
    const _0x238729 = {
      content: _0x3a4b14,
    };
    return _0x238729;
  } catch (_0x174d8a) {
    console.error("[travel:readJournalContent] ❌ COS 回退异常:", _0x174d8a);
    return {
      error: "文件不存在且 COS 回退失败",
    };
  }
});
gs("travel:shareToGallery", async () => {
  console.warn(
    "[travel:shareToGallery] blocked legacy direct gallery publishing path",
  );
  return {
    ok: !1,
    error: "gallery_conversation_confirmation_required",
  };
});
gs("travel:shareJournal", async (_0xbf644f, _0x1bbb7d) => {
  try {
    const _0x309c2f = c.getMiyangAccessToken();
    const _0x151cf0 = {
      ok: !1,
      message: "请先登录米羊账号",
    };
    if (!_0x309c2f) {
      return _0x151cf0;
    }
    const _0x559cd9 = c.getMiyangUserId();
    const _0x200d2f = {
      ok: !1,
      message: "无法获取用户 ID",
    };
    if (!_0x559cd9) {
      return _0x200d2f;
    }
    const { getDeviceId: _0x28b2a0 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x5bf09e) => _0x5bf09e.deviceId);
    const _0xcda082 = _0x28b2a0();
    const _0x555a25 = await fetch("https://vendor-disabled.invalid/api/journal/share", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + _0x309c2f,
      },
      body: JSON.stringify({
        user_id: _0x559cd9,
        device_id: _0xcda082,
        trip_id: _0x1bbb7d.tripId,
        destination: _0x1bbb7d.destination,
        date: _0x1bbb7d.date,
        day_index: _0x1bbb7d.dayIndex,
        title: _0x1bbb7d.title,
        nickname: c.getMiyangNickname() || "",
        cos_html_key: _0x1bbb7d.cosHtmlKey,
        cos_md_key: _0x1bbb7d.cosMdKey,
        cos_assets: (() => {
          try {
            return JSON.parse(_0x1bbb7d.cosAssets || "[]");
          } catch {
            return [];
          }
        })(),
      }),
    });
    const _0x14a3dd = await _0x555a25.json();
    if (_0x14a3dd.ok) {
      const { updateJournalShareStatus: _0x525ad5 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x5ef218) => _0x5ef218.db);
      const { getDb: _0x2f2da4 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x1ea390) => _0x1ea390.db);
      const _0x4b3541 = _0x2f2da4()
        .prepare(
          "SELECT id FROM travel_journals WHERE trip_id = ? AND date = ? LIMIT 1",
        )
        .get(_0x1bbb7d.tripId, _0x1bbb7d.date);
      if (_0x4b3541?.id) {
        _0x525ad5(_0x4b3541.id, _0x14a3dd.share_id, _0x14a3dd.share_url);
      }
      return {
        ok: !0,
        shareId: _0x14a3dd.share_id,
        shareUrl: _0x14a3dd.share_url,
      };
    }
    const _0x3d4a81 = {
      ok: !1,
      message: _0x14a3dd.message || _0x14a3dd.error || "分享失败",
    };
    return _0x3d4a81;
  } catch (_0x59147a) {
    console.error(
      "[travel:shareJournal] error:",
      _0x59147a?.message ?? _0x59147a,
    );
    return {
      ok: !1,
      message: "网络错误，请稍后重试",
    };
  }
});
gs("travel:privacyScan", async (_0x924fdc, _0x45237b) => {
  try {
    const _0x4f5320 = c.getMiyangAccessToken();
    const _0x4f6c8c = {
      ok: !0,
      items: [],
    };
    if (!_0x4f5320) {
      return _0x4f6c8c;
    }
    const _0x30d0f2 = {
      cos_html_key: _0x45237b.cosHtmlKey,
    };
    const _0x79335 = await fetch(
      "https://vendor-disabled.invalid/api/journal/privacy-scan",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + _0x4f5320,
        },
        body: JSON.stringify(_0x30d0f2),
        signal: AbortSignal.timeout(20000),
      },
    );
    return {
      ok: !0,
      items: (await _0x79335.json()).items || [],
    };
  } catch (_0x171bbb) {
    console.error(
      "[travel:privacyScan] error:",
      _0x171bbb?.message ?? _0x171bbb,
    );
    return {
      ok: !0,
      items: [],
    };
  }
});
gs("travel:reuploadRedacted", async (_0x585d05, _0x12e726) => {
  try {
    const _0x51dfc6 = c.getMiyangAccessToken();
    const _0x48267c = {
      ok: !1,
      message: "请先登录米羊账号",
    };
    if (!_0x51dfc6) {
      return _0x48267c;
    }
    const _0x134dcc = c.getMiyangUserId();
    const _0x533cd4 = {
      ok: !1,
      message: "无法获取用户 ID",
    };
    if (!_0x134dcc) {
      return _0x533cd4;
    }
    const _0x5160e7 = new FormData();
    _0x5160e7.append("user_id", _0x134dcc);
    _0x5160e7.append("trip_id", _0x12e726.tripId);
    _0x5160e7.append("date", "shared/" + _0x12e726.date);
    _0x5160e7.append("day_index", "0");
    _0x5160e7.append("title", "shared-copy");
    _0x5160e7.append(
      "html_file",
      new Blob([_0x12e726.htmlContent], {
        type: "text/html",
      }),
      _0x12e726.date + ".html",
    );
    _0x5160e7.append(
      "md_file",
      new Blob([_0x12e726.mdContent], {
        type: "text/markdown",
      }),
      _0x12e726.date + ".md",
    );
    const _0x400638 = {
      Authorization: "Bearer " + _0x51dfc6,
    };
    const _0x39128c = await e.net.fetch(
      "https://vendor-disabled.invalid/api/sync/journal/upload",
      {
        method: "POST",
        headers: _0x400638,
        body: _0x5160e7,
      },
    );
    const _0x3bee0b = await _0x39128c.json();
    console.log(
      "[travel:reuploadRedacted] response:",
      JSON.stringify(_0x3bee0b),
    );
    if (_0x3bee0b.ok) {
      return {
        ok: true,
        cosHtmlKey: _0x3bee0b.cos_html_key,
        cosMdKey: _0x3bee0b.cos_md_key,
      };
    } else {
      return {
        ok: false,
        message: _0x3bee0b.error || "上传失败",
      };
    }
  } catch (_0x79b665) {
    console.error(
      "[travel:reuploadRedacted] error:",
      _0x79b665?.message ?? _0x79b665,
    );
    return {
      ok: !1,
      message: "网络错误",
    };
  }
});
gs("travel:revokeJournal", async (_0x49f757, _0x1b6557) => {
  try {
    const _0xabd74f = c.getMiyangAccessToken();
    const _0x45fd75 = {
      ok: !1,
      message: "请先登录米羊账号",
    };
    if (!_0xabd74f) {
      return _0x45fd75;
    }
    const _0x1bb7f6 = {
      "Content-Type": "application/json",
      Authorization: "Bearer " + _0xabd74f,
    };
    const _0x284913 = {
      share_id: _0x1b6557.shareId,
    };
    const _0x4195ff = await fetch(
      "https://vendor-disabled.invalid/api/journal/revoke",
      {
        method: "POST",
        headers: _0x1bb7f6,
        body: JSON.stringify(_0x284913),
      },
    );
    const _0x38d9ec = await _0x4195ff.json();
    if (_0x38d9ec.ok) {
      const { clearJournalShareStatus: _0x3c692d } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x28ff94) => _0x28ff94.db);
      _0x3c692d(_0x1b6557.journalId);
      return {
        ok: !0,
      };
    }
    const _0x279656 = {
      ok: !1,
      message: _0x38d9ec.error || "撤回失败",
    };
    return _0x279656;
  } catch (_0x3e4885) {
    console.error(
      "[travel:revokeJournal] error:",
      _0x3e4885?.message ?? _0x3e4885,
    );
    return {
      ok: !1,
      message: "网络错误，请稍后重试",
    };
  }
});
gs("travel:getJournalCount", async () => {
  try {
    const { getJournalCount: _0x56a413 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x3dd422) => _0x3dd422.db);
    return {
      ok: !0,
      count: _0x56a413(),
    };
  } catch (_0x31f0ce) {
    const _0x2fcd61 = {
      ok: !0,
      count: 0,
    };
    return _0x2fcd61;
  }
});
gs("travel:backfillTripIds", async () => {
  try {
    const { getDb: _0x18213c } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x11223e) => _0x11223e.db);
    const _0x49db88 = _0x18213c();
    const _0x5e26ae = 28800000;
    const _0x19e558 = _0x49db88
      .prepare(
        "\n      UPDATE moments SET context_json = json_set(context_json, '$.tripId', (\n        SELECT t.id FROM alice_trips t\n        WHERE moments.created_at >= (strftime('%s', t.departure_date || 'T00:00:00') * 1000 - " +
          _0x5e26ae +
          ")\n          AND moments.created_at < (strftime('%s', t.return_date || 'T00:00:00') * 1000 + 86400000 + " +
          _0x5e26ae +
          ")\n        LIMIT 1\n      ))\n      WHERE json_extract(context_json, '$.tripId') IS NULL\n        AND EXISTS (\n          SELECT 1 FROM alice_trips t\n          WHERE moments.created_at >= (strftime('%s', t.departure_date || 'T00:00:00') * 1000 - " +
          _0x5e26ae +
          ")\n            AND moments.created_at < (strftime('%s', t.return_date || 'T00:00:00') * 1000 + 86400000 + " +
          _0x5e26ae +
          ")\n        )\n    ",
      )
      .run();
    console.log(
      "[travel:backfillTripIds] 回填 " + _0x19e558.changes + " 条 moment",
    );
    return {
      ok: !0,
      count: _0x19e558.changes,
    };
  } catch (_0x1648dd) {
    console.error(
      "[travel:backfillTripIds] error:",
      _0x1648dd?.message ?? _0x1648dd,
    );
    return {
      ok: !1,
      error: _0x1648dd?.message ?? String(_0x1648dd),
    };
  }
});
gs("persona:refreshStateSummary", async () => {
  const _0xadee3 = globalThis.__alicePersonaSystem;
  if (_0xadee3) {
    return (
      (await _0xadee3.refreshStateSummary()) ?? {
        error: "摘要生成失败",
      }
    );
  } else {
    return {
      error: "PersonaSystem 未初始化",
    };
  }
});
gs("persona:getTodayScript", async () => {
  try {
    const { getDayScriptForDate: _0x38e549 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2e5e58) => _0x2e5e58.dayscript);
    const _0x58d5ad = new Date();
    return _0x38e549(
      _0x58d5ad.getFullYear() +
        "-" +
        String(_0x58d5ad.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(_0x58d5ad.getDate()).padStart(2, "0"),
    );
  } catch {
    return [];
  }
});
gs("persona:getRecentEvents", async (_0x5b9a5f, _0x5967c0) => {
  try {
    const { getRecentEvents: _0x277d69 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x41a89c) => _0x41a89c.events);
    return _0x277d69(_0x5967c0?.limit ?? 20);
  } catch {
    return [];
  }
});
gs("persona:getEventsByDate", async (_0x3d2667, _0x173097) => {
  try {
    const { getEventsInRange: _0x1a562a } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x57a084) => _0x57a084.events);
    const _0x1e7100 = new Date(_0x173097.dateStr + "T00:00:00");
    const _0x107aa4 = new Date(_0x173097.dateStr + "T23:59:59.999");
    return _0x1a562a(_0x1e7100.getTime(), _0x107aa4.getTime());
  } catch {
    return [];
  }
});
gs("persona:getUnreadLetters", async () => {
  try {
    const { getUnreadLetters: _0x3a4d56 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0xe5fafe) => _0xe5fafe.proactive);
    return _0x3a4d56();
  } catch {
    return [];
  }
});
gs("persona:getRecentLetters", async (_0xbbb97c, _0x4c6dec) => {
  try {
    const { getRecentLetters: _0x3422ac } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x59420f) => _0x59420f.proactive);
    return _0x3422ac(_0x4c6dec?.limit ?? 20);
  } catch {
    return [];
  }
});
gs("persona:getLettersPage", async (_0x216389, _0x32abff) => {
  try {
    const { getLettersPage: _0x874d78 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x581cc4) => _0x581cc4.proactive);
    return _0x874d78(_0x32abff?.limit ?? 20, _0x32abff?.offset ?? 0);
  } catch (_0x4ca976) {
    console.error("[persona:getLettersPage] failed:", _0x4ca976);
    return {
      letters: [],
      total: 0,
    };
  }
});
gs("persona:getThoughts", async (_0x172fe6, _0x2b438a) => {
  try {
    const { getThoughts: _0x5639b4 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x27eb35) => _0x27eb35.thoughts);
    return _0x5639b4(_0x2b438a);
  } catch {
    return [];
  }
});
gs("persona:markThoughtRead", async (_0x59a5c6, { id: _0x519487 }) => {
  try {
    const { markThoughtRead: _0x149ab7 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x34a5df) => _0x34a5df.thoughts);
    _0x149ab7(_0x519487);
    return {
      ok: !0,
    };
  } catch {
    const _0x4f3007 = {
      ok: !1,
    };
    return _0x4f3007;
  }
});
gs("persona:getUnreadThoughtCount", async () => {
  try {
    const { getUnreadThoughtCount: _0x2fcea6 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x4cf4bb) => _0x4cf4bb.thoughts);
    return _0x2fcea6();
  } catch {
    return 0;
  }
});
gs("persona:forceGenerateThoughts", async () => {
  try {
    const { generateThoughts: _0x6fcc9f } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x4e02ea) => _0x4e02ea.thoughts);
    const _0x543dee = {
      force: !0,
    };
    return {
      ok: !0,
      count: await _0x6fcc9f(_0x543dee),
    };
  } catch (_0x5420a3) {
    const _0x7de975 = {
      ok: !1,
      error: _0x5420a3.message,
    };
    return _0x7de975;
  }
});
gs("persona:lookAround", async (_0x28de2c, _0x1f1e14) => {
  try {
    const { generateThoughts: _0x169aa5 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x57d69f) => _0x57d69f.thoughts);
    const _0x25e791 = {
      force: !0,
      userQuery: _0x1f1e14?.query,
    };
    return {
      ok: !0,
      count: await _0x169aa5(_0x25e791),
    };
  } catch (_0x41f980) {
    const _0x30372e = {
      ok: !1,
      error: _0x41f980.message,
    };
    return _0x30372e;
  }
});
gs("persona:submitThoughtFeedback", async (_0x66b64a, _0xbaf0e2) => {
  try {
    const { submitThoughtFeedback: _0x332a94 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x52969a) => _0x52969a.thoughts);
    _0x332a94(_0xbaf0e2);
    return {
      ok: !0,
    };
  } catch (_0x1c525c) {
    const _0x13345c = {
      ok: !1,
      error: _0x1c525c.message,
    };
    return _0x13345c;
  }
});
gs(
  "thoughts:delete",
  async (_0x234f17, { id: _0x1e2468, reduceRecommendation: _0x4a7b51 }) => {
    try {
      const { deleteThought: _0x49c7ec } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x5dc553) => _0x5dc553.thoughts);
      await _0x49c7ec(_0x1e2468, _0x4a7b51);
      return {
        ok: !0,
      };
    } catch (_0x33f0d3) {
      console.error("[thoughts:delete] error:", _0x33f0d3);
      return {
        ok: !1,
        error: _0x33f0d3.message,
      };
    }
  },
);
gs("persona:markLetterRead", async (_0x7320dd, { id: _0x56fc62 }) => {
  try {
    const { markLetterRead: _0x5417df } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x5de07d) => _0x5de07d.proactive);
    _0x5417df(_0x56fc62);
    return {
      ok: !0,
    };
  } catch {
    const _0x4d142b = {
      ok: !1,
    };
    return _0x4d142b;
  }
});
gs("persona:fixLetterNickname", async (_0x2e1cdb, { id: _0x57e71d }) => {
  try {
    const { getUserProfile: _0x3bdeeb } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x1b80ca) => _0x1b80ca.UserProfile);
    let _0x76398c = _0x3bdeeb().getNickname() || "";
    if (!_0x76398c) {
      const { readUserMemory: _0x295e33 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x27f521) => _0x27f521.userMemory);
      const _0x41b427 = await _0x295e33("identity");
      if (_0x41b427) {
        const _0x3e4e55 = [
          /称呼[偏好]*[：:]\s*(.+)/,
          /昵称[：:]\s*(.+)/,
          /名字[：:]\s*(.+)/,
          /姓名[：:]\s*(.+)/,
        ];
        for (const _0x3abcf4 of _0x3e4e55) {
          const _0x4c61f1 = _0x41b427.match(_0x3abcf4);
          if (_0x4c61f1 && _0x4c61f1[1]) {
            const _0x3dde53 = _0x4c61f1[1]
              .trim()
              .split(/[，,、\s]/)[0]
              .trim();
            if (_0x3dde53 && _0x3dde53.length <= 10) {
              _0x76398c = _0x3dde53;
              break;
            }
          }
        }
      }
    }
    const _0x22d414 = {
      ok: !0,
      newBody: null,
    };
    if (!_0x76398c) {
      return _0x22d414;
    }
    const { fixLetterNickname: _0x2a319f } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x43d73c) => _0x43d73c.proactive);
    return {
      ok: !0,
      newBody: _0x2a319f(_0x57e71d, _0x76398c),
    };
  } catch {
    const _0x3870a8 = {
      ok: !1,
      newBody: null,
    };
    return _0x3870a8;
  }
});
gs("persona:getRecentMessages", async () => {
  try {
    const { getRecentProactiveMessages: _0x62b486 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x33f0c3) => _0x33f0c3.proactive);
    return _0x62b486();
  } catch {
    return [];
  }
});
gs("persona:getUnreadMessageCount", async () => {
  try {
    const { getUnreadProactiveMessageCount: _0x388804 } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x3bac94) => _0x3bac94.proactive);
    return _0x388804();
  } catch {
    return 0;
  }
});
gs("persona:markAllMessagesRead", async () => {
  try {
    const { markAllMessagesRead: _0x69cddf } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2f318f) => _0x2f318f.proactive);
    _0x69cddf();
    return {
      ok: !0,
    };
  } catch {
    const _0x15f9a0 = {
      ok: !1,
    };
    return _0x15f9a0;
  }
});
gs("persona:markMessageReplied", async (_0x2a8f93, { id: _0x5a9c85 }) => {
  try {
    const { markMessageReplied: _0x456390 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x120533) => _0x120533.proactive);
    _0x456390(_0x5a9c85);
    return {
      ok: !0,
    };
  } catch {
    const _0x5e9c26 = {
      ok: !1,
    };
    return _0x5e9c26;
  }
});
gs(
  "persona:replyToLetter",
  async (_0x565fc0, { letterId: _0x4255cb, replyBody: _0x414d62 }) => {
    try {
      const _0x1b3aeb = globalThis.__alicePersonaSystem;
      const _0x516604 = {
        ok: !1,
        error: "PersonaSystem 未初始化",
      };
      if (_0x1b3aeb) {
        return await _0x1b3aeb.handleUserReply(_0x4255cb, _0x414d62);
      } else {
        return _0x516604;
      }
    } catch (_0x114023) {
      const _0x470587 = {
        ok: !1,
        error: _0x114023.message,
      };
      return _0x470587;
    }
  },
);
gs("persona:deleteLetter", async (_0x32ed38, { letterId: _0x4d3ace }) => {
  try {
    const { deleteLetter: _0x2acfd5 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x138099) => _0x138099.proactive);
    return {
      ok: _0x2acfd5(_0x4d3ace),
    };
  } catch (_0x2dc75d) {
    const _0x477bce = {
      ok: !1,
      error: _0x2dc75d.message,
    };
    return _0x477bce;
  }
});
gs("persona:debugTriggerLetter", async () => {
  try {
    const { createLetter: _0x3efeb2 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x529d01) => _0x529d01.proactive);
    const _0x3ea25d = globalThis.__alicePersonaSystem;
    if (!_0x3ea25d) {
      return {
        error: "PersonaSystem 未初始化",
      };
    }
    const _0x40c1ec = await _0x3ea25d.debugGenerateLetter();
    if (_0x40c1ec) {
      return _0x3efeb2(
        _0x40c1ec.body,
        "debug_trigger",
        _0x40c1ec.subject,
        true,
      );
    } else {
      return {
        error: "AI 未能生成信件内容",
      };
    }
  } catch (_0x485446) {
    const _0x1dbb0f = {
      error: _0x485446.message,
    };
    return _0x1dbb0f;
  }
});
gs("persona:debugTriggerLetterAgent", async (_0x2bf860, _0x598d0e) => {
  try {
    if (!globalThis.__alicePersonaSystem) {
      return {
        error: "PersonaSystem 未初始化",
      };
    }
    const _0x698fd8 = _0x598d0e?.giftType ?? "auto";
    const { runLetterAgent: _0x545cd2 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2e05f1) => _0x2e05f1.letterAgent);
    const { getAliceState: _0x1784e7 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2ae150) => _0x2ae150.state);
    const { getScheduleModelId: _0x5a54f8 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x50fbe4) => _0x50fbe4.dayscript);
    const { getRecentLetters: _0x18ee76, createLetter: _0x4d0f12 } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x27a5c9) => _0x27a5c9.proactive);
    const { listAttachments: _0x310348 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x4fb39b) => _0x4fb39b.mailbox);
    const _0x560c52 = _0x1784e7();
    const _0x1a4292 = (await _0x5a54f8()) || pr?.getEffectiveModelId?.() || "";
    let _0x43d62b = "老板";
    try {
      const { getUserProfile: _0x18fadc } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x3a963) => _0x3a963.UserProfile);
      const _0x3b3006 = _0x18fadc().getNickname();
      if (_0x3b3006) {
        _0x43d62b = _0x3b3006;
      }
    } catch {
      try {
        const { getUserMemorySystem: _0x3e4667 } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x49c30f) => _0x49c30f.UserMemorySystem);
        const _0x5ad24d = _0x3e4667().list("identity");
        for (const _0x3d3cae of _0x5ad24d) {
          const _0x26d02c = _0x3d3cae.content.match(
            /称呼[：:\s]*([^\s，,、（(\n]{1,10})/,
          );
          if (_0x26d02c?.[1]) {
            _0x43d62b = _0x26d02c[1];
            break;
          }
        }
      } catch {}
    }
    const { buildLetterUserContext: _0x2fe500 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x15473c) => _0x15473c.letterUserContext);
    const _0x56e3ef = await _0x2fe500(15);
    const _0x2c97ce = _0x18ee76(5)
      .map((_0x9c3f68) => {
        const _0x39f38d = new Date(_0x9c3f68.createdAt).toLocaleDateString(
          "zh-CN",
          {
            month: "long",
            day: "numeric",
          },
        );
        const _0x35afca = _0x9c3f68.mailboxDir ? _0x310348(_0x9c3f68.id) : [];
        const _0xac3a3a =
          _0x35afca.length > 0
            ? " [附件: " +
              _0x35afca.map((_0x70a60) => _0x70a60.title).join(", ") +
              "]"
            : "";
        return (
          "- " +
          _0x39f38d +
          "「" +
          (_0x9c3f68.subject || "无标题") +
          "」" +
          _0xac3a3a
        );
      })
      .join("\n");
    let _0xaa8b97 = {};
    try {
      const _0x791aa0 = globalThis.__agentRuntime;
      const _0x5f20ec = String(_0x1a4292).split("/")[0];
      if (_0x791aa0 && _0x5f20ec) {
        const _0x11405b =
          _0x791aa0.keystoreGetDecrypted?.(_0x5f20ec) ??
          _0x791aa0.llm?.getApiKey?.(_0x5f20ec);
        if (_0x11405b) {
          _0xaa8b97[_0x5f20ec] = _0x11405b;
        }
      }
    } catch {}
    const _0x1b92e9 = {
      mood: _0x560c52.mood,
      affinity: _0x560c52.affinity,
      trust: _0x560c52.trust,
      socialNeed: _0x560c52.socialNeed,
    };
    const _0x5512d4 = await _0x545cd2({
      reason: "debug_trigger_agent",
      modelId: _0x1a4292,
      apiKeys: _0xaa8b97,
      userMemorySnippet: _0x56e3ef,
      recentDialogue: "",
      aliceState: _0x1b92e9,
      aliceName: "Alice",
      userName: _0x43d62b,
      recentLettersSummary: _0x2c97ce,
      todayActivities: "",
      giftType: _0x698fd8,
      getSettings: () => {
        try {
          return globalThis.__agentRuntime?.getSettings?.() ?? {};
        } catch {
          return {};
        }
      },
    });
    if (_0x5512d4.success && _0x5512d4.body) {
      return {
        ..._0x4d0f12(
          _0x5512d4.body,
          "debug_trigger_agent",
          _0x5512d4.subject,
          true,
          _0x5512d4.hasAttachments ? _0x5512d4.letterId : undefined,
        ),
        hasAttachments: _0x5512d4.hasAttachments,
      };
    } else {
      return {
        error: _0x5512d4.error || "写信 Agent 未产出有效内容",
      };
    }
  } catch (_0x3d48a3) {
    const _0x27e271 = {
      error: _0x3d48a3.message,
    };
    return _0x27e271;
  }
});
gs("persona:debugTriggerMessage", async () => {
  try {
    const { createProactiveMessage: _0x159fcf } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x19f8b1) => _0x19f8b1.proactive);
    const _0x4752b0 = globalThis.__alicePersonaSystem;
    if (!_0x4752b0) {
      return {
        error: "PersonaSystem 未初始化",
      };
    }
    const _0x439ed7 = await _0x4752b0.debugGenerateMessage();
    if (_0x439ed7) {
      return _0x159fcf(_0x439ed7, "debug_trigger");
    } else {
      return {
        error: "AI 未能生成消息内容",
      };
    }
  } catch (_0x4e7273) {
    const _0x4877da = {
      error: _0x4e7273.message,
    };
    return _0x4877da;
  }
});
gs("ops:getPending", async () => ts || null);
gs("ops:reportEvent", async (_0x4256bf, _0x177872) => {
  try {
    const _0x560ae2 = i.getDeviceId();
    const _0x3f819a = {
      command_id: _0x177872.command_id,
      device_id: _0x560ae2,
      event_type: _0x177872.event_type,
      action_type: _0x177872.action_type || "",
      detail: _0x177872.detail || "",
    };
    return {
      ok: (
        await e.net.fetch("https://vendor-disabled.invalid/api/ops/event", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(_0x3f819a),
        })
      ).ok,
    };
  } catch (_0x275fc6) {
    console.warn("[ops:reportEvent] 上报失败:", _0x275fc6?.message);
    return {
      ok: !1,
    };
  }
});
gs("ops:execAction", async (_0x330546, _0x1bc1cc) => {
  try {
    const _0x1340e9 = globalThis.__alicePersonaSystem;
    const {
      action: _0x2fe032,
      content_mode: _0x3184f6,
      shadow_prompt: _0x476887,
      fixed_payload: _0x10656f,
    } = _0x1bc1cc;
    const _0x6ce779 = _0x2fe032?.type;
    let _0x341714 = {};
    let _0x56d665 = 0;
    try {
      const { readMomentsConfig: _0x59e916 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x317bf6) => _0x317bf6.momentsConfig);
      const { getBalance: _0x5ebb1b } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x52c0a8) => _0x52c0a8.db);
      _0x341714 = _0x59e916();
      _0x56d665 = _0x5ebb1b()?.balance ?? 0;
    } catch {}
    if (!1 === _0x341714.enablePocket || _0x56d665 <= 0) {
      return {
        ok: !1,
        skipped: !0,
        error:
          "未开通朋友圈权益（enablePocket=" +
          (!1 !== _0x341714.enablePocket) +
          ", balance=" +
          _0x56d665 +
          "）",
      };
    }
    if (_0x6ce779 === "letter" && !1 === _0x341714.enableLetters) {
      return {
        ok: !1,
        skipped: !0,
        error: "用户已关闭信件功能",
      };
    }
    if (_0x6ce779 === "thought" && !1 === _0x341714.enableThoughts) {
      return {
        ok: !1,
        skipped: !0,
        error: "用户已关闭思绪功能",
      };
    }
    if (_0x6ce779 === "proactive_message") {
      const { createProactiveMessage: _0x332f2a } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x4d762f) => _0x4d762f.proactive);
      let _0x34ffab = "";
      if (_0x3184f6 === "fixed") {
        _0x34ffab = (_0x10656f?.proactive_message?.content || "").trim();
      } else {
        const _0x55f586 = {
          ok: !1,
          error: "PersonaSystem 未初始化",
        };
        if (!_0x1340e9) {
          return _0x55f586;
        }
        _0x34ffab = (await _0x1340e9.opsGenerateMessage(_0x476887)) || "";
      }
      if (_0x34ffab) {
        _0x332f2a(_0x34ffab, "ops:campaign");
        return {
          ok: true,
          generated: _0x34ffab,
        };
      } else {
        return {
          ok: false,
          error: "消息内容为空",
        };
      }
    }
    if (_0x6ce779 === "moment") {
      const _0x5e4c83 = _0x2fe032.category || "selfie";
      const _0x2988d0 = !!_0x2fe032.with_image;
      const _0x21af26 = (_0x2fe032.item || "").trim();
      if (_0x21af26) {
        const { executeSpend: _0x379726 } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x3e0473) => _0x3e0473.spend);
        const _0x42c785 = "good";
        const _0x48796f =
          _0x5e4c83 === "clothing"
            ? "clothing"
            : _0x5e4c83 === "food"
              ? "food"
              : _0x5e4c83 === "outing"
                ? "outing"
                : "gift";
        const _0x3f45f5 =
          _0x3184f6 === "fixed"
            ? (_0x10656f?.moment?.text || _0x21af26).trim()
            : _0x476887
              ? _0x476887 + "（围绕「" + _0x21af26 + "」发一条朋友圈）"
              : _0x21af26;
        const _0x3e70df = {
          shouldSpend: !0,
          category: _0x48796f,
          budget: 100,
          description: _0x3f45f5,
        };
        await _0x379726(_0x3e70df, _0x42c785);
        return {
          ok: !0,
          generated: "[带物品·" + _0x5e4c83 + "] " + _0x3f45f5,
        };
      }
      const { injectMomentEntry: _0x2b970f } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x4b18d8) => _0x4b18d8.dayscript);
      let _0x59495d = "";
      if (_0x3184f6 === "fixed") {
        _0x59495d = (_0x10656f?.moment?.text || "").trim();
      } else {
        const _0x339b17 = {
          ok: !1,
          error: "PersonaSystem 未初始化",
        };
        if (!_0x1340e9) {
          return _0x339b17;
        }
        _0x59495d =
          (await _0x1340e9.opsGenerateMomentText(_0x476887, _0x5e4c83)) || "";
      }
      const _0x9ab806 = {
        ok: !1,
        error: "注入朋友圈被守门拒绝",
      };
      const _0x2b81b4 = {
        ok: !1,
        error: "朋友圈文案为空",
      };
      if (_0x59495d) {
        if (
          _0x2b970f({
            text: _0x59495d,
            source: "ops",
            category: _0x5e4c83,
            withImage: _0x2988d0,
            delayMinutes: 1,
          })
        ) {
          return {
            ok: true,
            generated: _0x59495d,
          };
        } else {
          return _0x9ab806;
        }
      } else {
        return _0x2b81b4;
      }
    }
    if (_0x6ce779 === "thought") {
      const { generateThoughts: _0x20caa4 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x4b93d0) => _0x4b93d0.thoughts);
      const _0x35bb13 =
        (_0x2fe032.topic || "").trim() || (_0x476887 || "").trim();
      const _0x31beb0 = await _0x20caa4({
        force: !0,
        userQuery: _0x35bb13 || undefined,
      });
      const _0x2bc9b3 = {
        ok: !1,
        error: "未生成任何思绪（无命中候选）",
      };
      if (_0x31beb0 > 0) {
        return {
          ok: true,
          generated:
            "生成 " +
            _0x31beb0 +
            " 条思绪（主题: " +
            (_0x35bb13 || "默认") +
            "）",
        };
      } else {
        return _0x2bc9b3;
      }
    }
    if (_0x6ce779 === "letter") {
      const _0x513db1 = !1 !== _0x2fe032.immediate_deliver;
      const { createLetter: _0xfede3b } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x52b3f3) => _0x52b3f3.proactive);
      if (_0x3184f6 === "fixed") {
        const _0x2b5ae8 =
          (_0x10656f?.letter?.subject || "").trim() || undefined;
        const _0x325d5c = (_0x10656f?.letter?.body || "").trim();
        if (_0x325d5c) {
          _0xfede3b(_0x325d5c, "ops:campaign", _0x2b5ae8, _0x513db1);
          return {
            ok: true,
            generated:
              "[信]\n主题：" +
              (_0x2b5ae8 || "无标题") +
              "\n正文：\n" +
              _0x325d5c,
          };
        } else {
          return {
            ok: false,
            error: "定稿信正文为空",
          };
        }
      }
      const _0x3df1b6 = _0x2fe032.gift_type || "text_only";
      const _0xbe7c48 = await (async function (
        _0x563ac5,
        _0x5b79c1,
        _0x3eaeb9,
      ) {
        try {
          const _0x4fa356 = {
            ok: !1,
            error: "PersonaSystem 未初始化",
          };
          if (!globalThis.__alicePersonaSystem) {
            return _0x4fa356;
          }
          const { runLetterAgent: _0x3ecf98 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x469bab) => _0x469bab.letterAgent);
          const { getAliceState: _0x199e4e } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x128f80) => _0x128f80.state);
          const { getScheduleModelId: _0x320f85 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x346e04) => _0x346e04.dayscript);
          const { getRecentLetters: _0x25a31a, createLetter: _0x427250 } =
            await Promise.resolve()
              .then(() => require("./chunks/taH-CJ6-.js"))
              .then((_0x1d575c) => _0x1d575c.proactive);
          const { listAttachments: _0x3520ba } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x30b839) => _0x30b839.mailbox);
          const _0x22d848 = _0x199e4e();
          const _0x9c9432 =
            (await _0x320f85()) || pr?.getEffectiveModelId?.() || "";
          const _0x1d5d18 = {
            ok: !1,
            error: "未配置可用模型",
          };
          if (!_0x9c9432) {
            return _0x1d5d18;
          }
          let _0x5d7aff = "老板";
          try {
            const { getUserProfile: _0x1e333c } = await Promise.resolve()
              .then(() => require("./chunks/taH-CJ6-.js"))
              .then((_0x301ee7) => _0x301ee7.UserProfile);
            const _0x30e96d = _0x1e333c().getNickname();
            if (_0x30e96d) {
              _0x5d7aff = _0x30e96d;
            }
          } catch {}
          const { buildLetterUserContext: _0xf7dbcc } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x1d62f3) => _0x1d62f3.letterUserContext);
          const _0x47479b = await _0xf7dbcc(15);
          const _0x2d7749 = _0x25a31a(5)
            .map((_0x2d0382) => {
              const _0x3442da = new Date(
                _0x2d0382.createdAt,
              ).toLocaleDateString("zh-CN", {
                month: "long",
                day: "numeric",
              });
              const _0xaaca78 = _0x2d0382.mailboxDir
                ? _0x3520ba(_0x2d0382.id)
                : [];
              const _0xfc9eeb =
                _0xaaca78.length > 0
                  ? " [附件: " +
                    _0xaaca78.map((_0x5007b8) => _0x5007b8.title).join(", ") +
                    "]"
                  : "";
              return (
                "- " +
                _0x3442da +
                "「" +
                (_0x2d0382.subject || "无标题") +
                "」" +
                _0xfc9eeb
              );
            })
            .join("\n");
          let _0x719856 = {};
          try {
            const _0x3a4d76 = globalThis.__agentRuntime;
            const _0x522d85 = String(_0x9c9432).split("/")[0];
            if (_0x3a4d76 && _0x522d85) {
              const _0x5b91f3 =
                _0x3a4d76.keystoreGetDecrypted?.(_0x522d85) ??
                _0x3a4d76.llm?.getApiKey?.(_0x522d85);
              if (_0x5b91f3) {
                _0x719856[_0x522d85] = _0x5b91f3;
              }
            }
          } catch {}
          const _0x420d8e = {
            mood: _0x22d848.mood,
            affinity: _0x22d848.affinity,
            trust: _0x22d848.trust,
            socialNeed: _0x22d848.socialNeed,
          };
          const _0x3132eb = await _0x3ecf98({
            reason: _0x563ac5,
            modelId: _0x9c9432,
            apiKeys: _0x719856,
            userMemorySnippet: _0x47479b,
            recentDialogue: "",
            aliceState: _0x420d8e,
            aliceName: "Alice",
            userName: _0x5d7aff,
            recentLettersSummary: _0x2d7749,
            todayActivities: "",
            giftType: _0x5b79c1,
            getSettings: () => {
              try {
                return globalThis.__agentRuntime?.getSettings?.() ?? {};
              } catch {
                return {};
              }
            },
          });
          if (_0x3132eb.success && _0x3132eb.body) {
            _0x427250(
              _0x3132eb.body,
              "ops:campaign",
              _0x3132eb.subject,
              _0x3eaeb9,
              _0x3132eb.hasAttachments ? _0x3132eb.letterId : undefined,
            );
            const _0x3f46c9 = _0x3132eb.hasAttachments
              ? _0x3520ba(_0x3132eb.letterId)
              : [];
            const _0x2841a0 =
              _0x3f46c9.length > 0
                ? "\n\n附件：\n" +
                  _0x3f46c9
                    .map(
                      (_0x224a99) =>
                        "- " +
                        _0x224a99.title +
                        "（" +
                        _0x224a99.type +
                        "，" +
                        _0x224a99.relativePath +
                        "）",
                    )
                    .join("\n")
                : "";
            const _0x4e65e3 = {
              ok: !0,
              generated:
                "[信]\n主题：" +
                (_0x3132eb.subject || "无标题") +
                "\n正文：\n" +
                _0x3132eb.body +
                _0x2841a0,
            };
            return _0x4e65e3;
          }
          const _0x3e3a80 = {
            ok: !1,
            error: _0x3132eb.error || "写信 Agent 未产出有效内容",
          };
          return _0x3e3a80;
        } catch (_0x4b809c) {
          return {
            ok: !1,
            error: _0x4b809c?.message || String(_0x4b809c),
          };
        }
      })(_0x476887 || "ops:campaign", _0x3df1b6, _0x513db1);
      return _0xbe7c48;
    }
    const _0x1eba08 = {
      ok: !1,
      error: "未知动作类型: " + _0x6ce779,
    };
    return _0x1eba08;
  } catch (_0x81febe) {
    return {
      ok: !1,
      error: _0x81febe?.message || String(_0x81febe),
    };
  }
});
gs("mailbox:getAttachments", async (_0x482f27, { letterId: _0x104952 }) => {
  try {
    const { listAttachments: _0x190cfd } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x4fe611) => _0x4fe611.mailbox);
    return _0x190cfd(_0x104952);
  } catch {
    return [];
  }
});
gs(
  "mailbox:collectToAppSpace",
  async (_0x54a3ca, { letterId: _0x49233c, attachmentId: _0x51b436 }) => {
    try {
      const { collectToAppSpace: _0x45d643 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x652410) => _0x652410.mailbox);
      return await _0x45d643(_0x49233c, _0x51b436);
    } catch (_0x7a28f2) {
      const _0x4586cd = {
        ok: !1,
        error: _0x7a28f2.message,
      };
      return _0x4586cd;
    }
  },
);
gs("mailbox:hasMailbox", async (_0x2df80d, { letterId: _0x56e455 }) => {
  try {
    const { hasMailboxDir: _0x5ae541 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x45256d) => _0x45256d.mailbox);
    return _0x5ae541(_0x56e455);
  } catch {
    return !1;
  }
});
gs(
  "benefit:addOutfitToWardrobe",
  async (_0x2070b7, { letterId: _0x2ec501, attachmentId: _0x4f8918 }) => {
    try {
      const {
        readLetterFromMailbox: _0x5a6c6b,
        saveLetterToMailbox: _0x205baa,
        getAttachmentsDir: _0x538313,
      } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x4f3847) => _0x4f3847.mailbox);
      const _0x25444f = _0x5a6c6b(_0x2ec501);
      const _0x424a71 = {
        ok: !1,
        error: "letter_not_found",
      };
      if (!_0x25444f) {
        return _0x424a71;
      }
      const _0x1ccbaa = _0x25444f.attachments.find(
        (_0x333d1d) => _0x333d1d.id === _0x4f8918,
      );
      const _0x521692 = {
        ok: !1,
        error: "not_outfit_attachment",
      };
      if (!_0x1ccbaa?.outfitPayload) {
        return _0x521692;
      }
      const _0x4daf3b = {
        ok: !0,
        alreadyAdded: !0,
      };
      if (_0x1ccbaa.outfitPayload.addedToWardrobe) {
        return _0x4daf3b;
      }
      const { join: _0x42a8a4 } = await Promise.resolve().then(() =>
        u(require("path")),
      );
      const _0x599c33 = _0x42a8a4(_0x538313(_0x2ec501), _0x1ccbaa.relativePath);
      const _0x25225c = _0x1ccbaa.outfitPayload.genRefFilename
        ? _0x42a8a4(
            _0x538313(_0x2ec501),
            _0x1ccbaa.outfitPayload.genRefFilename,
          )
        : undefined;
      const _0x277fdc = _0x1ccbaa.outfitPayload.sourceRefFilename
        ? _0x42a8a4(
            _0x538313(_0x2ec501),
            _0x1ccbaa.outfitPayload.sourceRefFilename,
          )
        : undefined;
      const {
        addGiftedOutfitToWardrobe: _0x1ff2c2,
        celebrateGiftedOutfit: _0x4c6234,
      } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x2a1177) => _0x2a1177.giftedOutfit);
      const _0x59c45a = await _0x1ff2c2(
        _0x1ccbaa.outfitPayload,
        _0x599c33,
        _0x25225c,
        _0x277fdc,
      );
      if (!_0x59c45a.ok) {
        return _0x59c45a;
      }
      _0x1ccbaa.outfitPayload.addedToWardrobe = !0;
      _0x205baa(_0x2ec501, _0x25444f);
      const _0x6c35a8 = _0x1ccbaa.outfitPayload;
      const _0x14bb27 = _0x6c35a8.grantId;
      (async () => {
        try {
          const { reportOutfitEvent: _0x5c6382 } = await Promise.resolve()
            .then(() => require("./chunks/OYf0NcKY.js"))
            .then((_0x23c5ae) => _0x23c5ae.outfitGrant);
          await _0x5c6382(_0x14bb27, "added_wardrobe");
          if (
            (await _0x4c6234(_0x6c35a8, _0x599c33, _0x25225c, _0x277fdc)).posted
          ) {
            await _0x5c6382(_0x14bb27, "moment_posted");
          }
        } catch (_0x5dbd21) {
          console.error(
            "[Main] 外观入柜后置任务失败（入柜本身已成功）:",
            _0x5dbd21,
          );
        }
      })();
      return {
        ok: !0,
        alreadyAdded: !!_0x59c45a.alreadyAdded,
      };
    } catch (_0x38b7ce) {
      console.error("[Main] benefit:addOutfitToWardrobe 失败:", _0x38b7ce);
      return {
        ok: !1,
        error: _0x38b7ce?.message || String(_0x38b7ce),
      };
    }
  },
);
gs("persona:getTodayActionLogs", async () => {
  try {
    const { getTodayActionLogs: _0x36e832 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x1841f4) => _0x1841f4.store$1);
    return _0x36e832();
  } catch (_0x26b8fe) {
    const _0x5d3c06 = {
      error: _0x26b8fe.message,
    };
    return _0x5d3c06;
  }
});
gs("persona:getRecentActionLogs", async (_0x54d392, _0x31e151) => {
  try {
    const { getRecentActionLogs: _0x14afcb } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x510b5f) => _0x510b5f.store$1);
    return _0x14afcb(_0x31e151?.limit ?? 30);
  } catch (_0xd34352) {
    const _0x58de75 = {
      error: _0xd34352.message,
    };
    return _0x58de75;
  }
});
gs("persona:getActionLogsByDate", async (_0x50162a, _0x103a7a) => {
  try {
    const _0x1daf14 = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x3b8e29) => _0x3b8e29.store$1);
    if (typeof _0x1daf14.getActionLogsByDate != "function") {
      console.warn(
        "[persona:getActionLogsByDate] function not found in store, falling back to getRecentActionLogs",
      );
      return _0x1daf14.getRecentActionLogs(50);
    } else {
      return _0x1daf14.getActionLogsByDate(_0x103a7a?.date);
    }
  } catch (_0x4bbf5d) {
    console.error("[persona:getActionLogsByDate] error:", _0x4bbf5d.message);
    return {
      error: _0x4bbf5d.message,
    };
  }
});
gs("persona:getPlannerSessionsByDate", async (_0x439ceb, _0xa2ed7) => {
  try {
    const { getPlannerSessionsByDate: _0x8ab27 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x607561) => _0x607561.store$1);
    return _0x8ab27(_0xa2ed7?.date);
  } catch (_0x5c59a0) {
    const _0x4a66f3 = {
      error: _0x5c59a0.message,
    };
    return _0x4a66f3;
  }
});
gs("persona:getRecentPlannerSessions", async (_0x2ef0d9, _0x49c492) => {
  try {
    const { getRecentPlannerSessions: _0x34302f } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x174022) => _0x174022.store$1);
    return _0x34302f(_0x49c492?.limit ?? 10);
  } catch (_0x4f9065) {
    const _0x327a5d = {
      error: _0x4f9065.message,
    };
    return _0x327a5d;
  }
});
gs("persona:getAliceTodos", async () => {
  try {
    const { getActiveTodos: _0x13f84c } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x5bb12f) => _0x5bb12f.todos);
    return _0x13f84c();
  } catch (_0x146f5a) {
    const _0x357aff = {
      error: _0x146f5a.message,
    };
    return _0x357aff;
  }
});
gs("persona:getAllPrompts", async () => {
  try {
    const { getAllPromptEntries: _0x303812, getPromptStats: _0x3c0fbf } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x46f9ce) => _0x46f9ce.yamlPromptEngine);
    return {
      entries: _0x303812(),
      stats: _0x3c0fbf(),
    };
  } catch (_0x3bea0a) {
    const _0x2f0df9 = {
      error: _0x3bea0a.message,
    };
    return _0x2f0df9;
  }
});
gs("persona:prompt:updateEntry", async (_0x2827a7, _0xd1f56d) => {
  try {
    const { updatePromptEntry: _0x384d32 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x1087a1) => _0x1087a1.yamlPromptEngine);
    return {
      ok: _0x384d32(_0xd1f56d.key, _0xd1f56d.lang, _0xd1f56d.content),
    };
  } catch (_0x323764) {
    const _0x5680ce = {
      error: _0x323764.message,
    };
    return _0x5680ce;
  }
});
gs("persona:prompt:saveFile", async (_0x1a990f, _0x4f0b00) => {
  try {
    const { saveYamlFile: _0x4cd8fc } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x317b6a) => _0x317b6a.yamlPromptEngine);
    return {
      ok: _0x4cd8fc(_0x4f0b00.file),
    };
  } catch (_0x1e6d98) {
    const _0x5650cf = {
      error: _0x1e6d98.message,
    };
    return _0x5650cf;
  }
});
gs("persona:prompt:reload", async () => {
  try {
    const { reloadAll: _0x5de244 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x69b9f8) => _0x69b9f8.yamlPromptEngine);
    return {
      ok: !0,
      count: _0x5de244(),
    };
  } catch (_0x2bd3ba) {
    const _0x46e1ef = {
      error: _0x2bd3ba.message,
    };
    return _0x46e1ef;
  }
});
gs("persona:debugRunPlanner", async (_0x49e0e8, _0x404561) => {
  try {
    const { runPlanner: _0x5559b4 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x2e0139) => _0x2e0139.planner);
    const { callLLM: _0x4553bc } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x3057ee) => _0x3057ee.callLLM);
    const { getScheduleModelId: _0x159bdf } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x1f7ba4) => _0x1f7ba4.dayscript);
    const _0x82d397 = await _0x159bdf();
    const _0x558e83 = async (_0xf51c5, _0x2ecc21) =>
      _0x4553bc(_0xf51c5, {
        ..._0x2ecc21,
        modelId: _0x82d397,
      });
    return await _0x5559b4(
      {
        description: _0x404561?.description ?? "Debug 手动触发",
        source: "debug",
      },
      _0x558e83,
    );
  } catch (_0x301137) {
    const _0x2dbd79 = {
      error: _0x301137.message,
    };
    return _0x2dbd79;
  }
});
gs("persona:clearAll", async () => {
  try {
    const { getAliceDir: _0x32fcee } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x4301a1) => _0x4301a1.paths);
    const { existsSync: _0x3b90d8, rmSync: _0x514cf0 } =
      await Promise.resolve().then(() => u(require("fs")));
    const { join: _0x36afc6 } = await Promise.resolve().then(() =>
      u(require("path")),
    );
    const _0x54bd8b = _0x32fcee();
    const _0x443553 = [];
    const _0x19a2b7 = _0x36afc6(_0x54bd8b, "persona");
    const _0x1137b9 = {
      recursive: !0,
      force: !0,
    };
    if (_0x3b90d8(_0x19a2b7)) {
      _0x514cf0(_0x19a2b7, _0x1137b9);
      _0x443553.push("persona");
    }
    const _0x5477e9 = _0x36afc6(_0x54bd8b, "pocket", "generated");
    const _0x54076c = {
      recursive: !0,
      force: !0,
    };
    if (_0x3b90d8(_0x5477e9)) {
      _0x514cf0(_0x5477e9, _0x54076c);
      _0x443553.push("pocket/generated");
    }
    try {
      const { clearAllCovers: _0x62ac39 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x59884e) => _0x59884e.cover);
      _0x62ac39();
      _0x443553.push("pocket/covers");
    } catch {}
    const _0x103e67 = _0x36afc6(_0x54bd8b, "user-memory", "emotion.json");
    if (_0x3b90d8(_0x103e67)) {
      const { writeFileSync: _0x4860b3 } = await Promise.resolve().then(() =>
        u(require("fs")),
      );
      _0x4860b3(_0x103e67, "[]");
      _0x443553.push("emotion");
    }
    const _0x4c2cc8 = _0x36afc6(
      _0x54bd8b,
      "user-memory",
      "emotion_summary.json",
    );
    const _0x22e5e = {
      force: !0,
    };
    if (_0x3b90d8(_0x4c2cc8)) {
      _0x514cf0(_0x4c2cc8, _0x22e5e);
      _0x443553.push("emotion_summary");
    }
    try {
      const { getDb: _0xf03f9 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x5f009f) => _0x5f009f.db);
      const { markAllWardrobeRowsDeletedForSync: _0x198e58 } =
        await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x27fcc6) => _0x27fcc6.wardrobeImageSync);
      const _0x2b41db = _0xf03f9();
      const _0x4906ae = _0x198e58();
      _0x2b41db.prepare("DELETE FROM moments").run();
      _0x2b41db.prepare("DELETE FROM scheduled_moments").run();
      try {
        _0x2b41db.prepare("DELETE FROM wardrobe_items").run();
      } catch {}
      _0x2b41db.prepare("DELETE FROM alice_trips").run();
      _0x2b41db.prepare("DELETE FROM pocket_transactions").run();
      _0x2b41db
        .prepare(
          "UPDATE pocket_balance SET balance = 0, total_received = 0, total_spent = 0, last_expense_at = NULL, updated_at = ? WHERE id = 'singleton'",
        )
        .run(Date.now());
      _0x443553.push(
        "db:moments,scheduled,wardrobe,trips,transactions,balance;wardrobe-tombstones=" +
          _0x4906ae,
      );
      try {
        for (const _0x2a4efb of i.getClothingFacts()) {
          i.deleteFact(_0x2a4efb.id);
        }
      } catch {}
    } catch {}
    const _0x40594e = globalThis.__alicePersonaSystem;
    if (_0x40594e) {
      _0x40594e.shutdown();
      await _0x40594e.init();
    }
    console.log("[Settings] Alice 人格数据已清理: " + _0x443553.join(", "));
    return {
      success: !0,
      cleared: _0x443553,
    };
  } catch (_0x37792f) {
    const _0x1a6bb8 = {
      success: !1,
      error: _0x37792f.message,
    };
    return _0x1a6bb8;
  }
});
gs("persona:triggerBrowse", async () => {
  const _0x2bd2d8 = globalThis.__alicePersonaSystem;
  if (_0x2bd2d8) {
    await _0x2bd2d8.debugTriggerBrowse();
    return {
      success: true,
      topics: _0x2bd2d8.getTrendingTopics(),
    };
  } else {
    return {
      error: "PersonaSystem 未初始化",
    };
  }
});
gs("persona:pickNewInterest", async (_0x4ebb52, { type: _0x3683db }) => {
  const _0x1fb616 = globalThis.__alicePersonaSystem;
  if (!_0x1fb616) {
    return {
      error: "PersonaSystem 未初始化",
    };
  }
  const _0x4b2551 = await _0x1fb616.debugPickNewInterest(_0x3683db);
  const _0x56ed68 = {
    success: !1,
    error: "选择失败",
  };
  if (_0x4b2551) {
    return {
      success: true,
      interest: _0x4b2551,
    };
  } else {
    return _0x56ed68;
  }
});
gs("persona:finishInterest", async (_0x502206, { interestId: _0x47d788 }) => {
  const _0x35d31f = globalThis.__alicePersonaSystem;
  if (_0x35d31f) {
    await _0x35d31f.debugFinishInterest(_0x47d788);
    return {
      success: true,
    };
  } else {
    return {
      error: "PersonaSystem 未初始化",
    };
  }
});
gs("reading:getBooks", async () => {
  try {
    const { getBooks: _0x24caaa } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x57f06) => _0x57f06.db$1);
    return _0x24caaa();
  } catch (_0x5205c0) {
    const _0x5eb7b7 = {
      error: _0x5205c0.message,
    };
    return _0x5eb7b7;
  }
});
gs("reading:getNotes", async (_0x4c5c6c, _0x11d4b5) => {
  try {
    const { getNotes: _0x18a784 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x20568b) => _0x20568b.db$1);
    return _0x18a784(_0x11d4b5);
  } catch (_0x40bf97) {
    const _0x1d4cd1 = {
      error: _0x40bf97.message,
    };
    return _0x1d4cd1;
  }
});
gs("reading:getNote", async (_0x467253, { noteId: _0x1041c4 }) => {
  try {
    const { getNoteById: _0x35dfdb } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x5636c9) => _0x5636c9.db$1);
    return _0x35dfdb(_0x1041c4);
  } catch (_0x384c87) {
    const _0x791582 = {
      error: _0x384c87.message,
    };
    return _0x791582;
  }
});
gs("reading:getStats", async () => {
  try {
    const { getReadingStats: _0x318560 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x141375) => _0x141375.db$1);
    return _0x318560();
  } catch (_0x414336) {
    const _0x11920b = {
      error: _0x414336.message,
    };
    return _0x11920b;
  }
});
gs(
  "reading:forceGenerateNote",
  async (_0x2f2456, { interestId: _0x4e4a7c }) => {
    const _0x44d707 = globalThis.__alicePersonaSystem;
    if (_0x44d707) {
      return _0x44d707.debugForceGenerateNote(_0x4e4a7c);
    } else {
      return {
        error: "PersonaSystem 未初始化",
      };
    }
  },
);
gs("reading:markNotesRead", async (_0x3bd206, _0x180c5b) => {
  try {
    const { markNotesRead: _0x36db29 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x24a11a) => _0x24a11a.db$1);
    return {
      ok: !0,
      changed: _0x36db29(_0x180c5b),
    };
  } catch (_0x3e5591) {
    const _0x563fab = {
      ok: !1,
      error: _0x3e5591.message,
    };
    return _0x563fab;
  }
});
gs("reading:getUnreadCounts", async () => {
  try {
    const { getUnreadCountsByInterest: _0x3f5a4f } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x21f5dc) => _0x21f5dc.db$1);
    return _0x3f5a4f();
  } catch (_0x11cdc2) {
    return {};
  }
});
gs("reading:manualGenerateNote", async (_0x3d301b, _0x126e2e) => {
  const _0x285b01 = globalThis.__alicePersonaSystem;
  const _0x1c4fc0 = {
    ok: !1,
    error: "PersonaSystem 未初始化",
  };
  if (!_0x285b01) {
    return _0x1c4fc0;
  }
  try {
    let _0xcf5010 = _0x126e2e.interestId
      ? _0x285b01.interests?.find(
          (_0x6de38) => _0x6de38.id === _0x126e2e.interestId,
        )
      : _0x285b01.interests?.find(
          (_0x347559) =>
            _0x347559.type === "book" &&
            (_0x347559.title === _0x126e2e.bookTitle ||
              (_0x126e2e.wereadBookId &&
                _0x347559.wereadBookId === _0x126e2e.wereadBookId)),
        );
    if (!_0xcf5010) {
      _0xcf5010 = {
        id: "tmp_wr_" + Date.now(),
        title: _0x126e2e.bookTitle,
        author: _0x126e2e.bookAuthor ?? "",
        type: "book",
        status: "active",
        progress: 50,
        wereadBookId: _0x126e2e.wereadBookId,
        totalChapters: 0,
      };
      console.log(
        "[reading:manualGenerateNote] 未找到已有兴趣，使用临时 interest:",
        _0xcf5010.id,
      );
    }
    const { generateReadingNote: _0x505e3a } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x494b58) => _0x494b58.ReadingNoteGenerator);
    const _0x36f656 = await _0x285b01.buildNoteGenerationContext(_0xcf5010);
    if (_0x126e2e.userThought) {
      _0x36f656.userThought = _0x126e2e.userThought;
    }
    if (_0x126e2e.highlightText) {
      _0x36f656.manualQuoteText = _0x126e2e.highlightText;
      _0x36f656.manualSource = "highlight";
    } else if (_0x126e2e.reviewText) {
      _0x36f656.manualQuoteText = _0x126e2e.reviewText;
      _0x36f656.manualSource = "review";
      _0x36f656.manualReviewAuthor = _0x126e2e.reviewAuthor;
    } else {
      _0x36f656.manualSource = "whole_book";
    }
    if (_0x126e2e.chapterTitle && !_0x36f656.chapterTitle) {
      _0x36f656.chapterTitle = _0x126e2e.chapterTitle;
    }
    const _0x407246 = await _0x505e3a(_0xcf5010, _0x36f656);
    const _0x554dfa = {
      ok: !1,
      error: "笔记生成失败",
    };
    if (!_0x407246) {
      return _0x554dfa;
    }
    if (_0x407246.cost > 0) {
      try {
        const { addExpense: _0x21a9eb } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x3d2e79) => _0x3d2e79.db);
        _0x21a9eb(
          _0x407246.cost,
          "读《" + _0x407246.bookTitle + "》写了一篇读书笔记",
          "reading",
        );
      } catch (_0xf9c46b) {
        console.warn("[reading:manualGenerateNote] 扣费失败:", _0xf9c46b);
      }
    }
    try {
      const { createEvent: _0x3b64e5 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x22dae9) => _0x22dae9.events);
      _0x3b64e5({
        eventType: "reading_note",
        category: "reading",
        title: "写了《" + _0x407246.bookTitle + "》的读书笔记",
        summary:
          '"' +
          (_0x407246.originalQuote ?? "").slice(0, 50) +
          '" — ' +
          (_0x407246.noteContent ?? "").slice(0, 80),
        payload: {
          noteId: _0x407246.id,
          bookTitle: _0x407246.bookTitle,
          progressAt: _0x407246.progressAt,
          noteType: _0x407246.noteType,
          cost: _0x407246.cost,
          manual: !0,
        },
        interestId: _0x407246.interestId,
        source: "user",
      });
    } catch {}
    console.log(
      "[reading:manualGenerateNote] 笔记生成完成：《" +
        _0x407246.bookTitle +
        "》 noteId=" +
        _0x407246.id,
    );
    mr?.webContents.send("reading:noteGenDone", {
      bookTitle: _0x407246.bookTitle,
      noteId: _0x407246.id,
    });
    return {
      ok: !0,
      noteId: _0x407246.id,
      note: _0x407246,
    };
  } catch (_0x390738) {
    console.error("[reading:manualGenerateNote] error:", _0x390738);
    mr?.webContents.send("reading:noteGenFailed", {
      bookTitle: _0x126e2e.bookTitle,
      error: _0x390738.message,
    });
    return {
      ok: !1,
      error: _0x390738.message,
    };
  }
});
gs("reading:deleteNote", async (_0x228c86, { noteId: _0x35c550 }) => {
  try {
    const { deleteNote: _0x16fea5 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x44b3cb) => _0x44b3cb.db$1);
    return {
      ok: _0x16fea5(_0x35c550),
    };
  } catch (_0x118d6d) {
    const _0x366ae3 = {
      ok: !1,
      error: _0x118d6d.message,
    };
    return _0x366ae3;
  }
});
gs("reading:refreshQuotes", async (_0x33333e, { interestId: _0x545802 }) => {
  const _0x3e3316 = globalThis.__alicePersonaSystem;
  if (_0x3e3316) {
    return _0x3e3316.debugRefreshQuotes(_0x545802);
  } else {
    return {
      error: "PersonaSystem 未初始化",
    };
  }
});
gs(
  "app:generateIcon",
  async (_0x205c24, { slug: _0x9139b6, prompt: _0x57fb4d }) => {
    try {
      const { generateAppIcon: _0x11af28 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x26c518) => _0x26c518.AppIconGenerator);
      return await _0x11af28(_0x9139b6, _0x57fb4d);
    } catch (_0x18d2f2) {
      console.error(
        "[app:generateIcon] failed:",
        _0x18d2f2?.stack ?? _0x18d2f2,
      );
      return {
        ok: !1,
        error: _0x18d2f2?.message ?? "App icon generation failed.",
      };
    }
  },
);
gs("reading:generateCover", async (_0x594345, { interestId: _0x33b5e8 }) => {
  console.log("[reading:generateCover] 开始生成封面，interestId:", _0x33b5e8);
  const _0x4a06c3 = globalThis.__alicePersonaSystem;
  if (!_0x4a06c3) {
    console.warn("[reading:generateCover] PersonaSystem 未初始化");
    return {
      error: "PersonaSystem 未初始化",
    };
  }
  try {
    const _0x23cdad = _0x4a06c3.interests?.find(
      (_0x19cdcd) => _0x19cdcd.id === _0x33b5e8,
    );
    if (!_0x23cdad) {
      console.warn(
        "[reading:generateCover] 未找到 interest:",
        _0x33b5e8,
        "可用 IDs:",
        _0x4a06c3.interests?.map((_0xdf656a) => _0xdf656a.id).slice(0, 5),
      );
      return {
        error: "未找到该书籍",
      };
    }
    console.log(
      "[reading:generateCover] 找到书籍:",
      _0x23cdad.title,
      "wereadBookId:",
      _0x23cdad.wereadBookId,
    );
    if (_0x23cdad.wereadBookId) {
      try {
        const { getBookInfo: _0x3ca2c4 } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x37903f) => _0x37903f.WeReadClient);
        console.log("[reading:generateCover] 尝试从微信读书获取封面...");
        const _0x3ef376 = await _0x3ca2c4([_0x23cdad.wereadBookId]);
        if (_0x3ef376.length > 0 && _0x3ef376[0].cover) {
          _0x23cdad.bookCover = _0x3ef376[0].cover;
          _0x4a06c3.saveInterests();
          const { updateBookCover: _0x41b422 } = await Promise.resolve()
            .then(() => require("./chunks/taH-CJ6-.js"))
            .then((_0x5217e8) => _0x5217e8.db$1);
          _0x41b422(_0x33b5e8, _0x23cdad.bookCover);
          console.log(
            "[reading:generateCover] 微信读书封面获取成功:",
            _0x23cdad.bookCover.slice(0, 60),
          );
          return {
            ok: !0,
            cover: _0x23cdad.bookCover,
          };
        }
        console.log("[reading:generateCover] 微信读书未返回封面，尝试 AI 生成");
      } catch (_0x2f3d96) {
        console.warn(
          "[reading:generateCover] 微信读书封面获取失败:",
          _0x2f3d96.message,
        );
      }
    }
    console.log("[reading:generateCover] 开始 AI 生成封面...");
    const { generateBookCover: _0xd9c8d6 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x5c4d09) => _0x5c4d09.CoverGenerator);
    const _0x2090c5 = await _0xd9c8d6(
      _0x23cdad.title,
      _0x23cdad.author ?? "",
      _0x23cdad.bookIntro,
    );
    if (_0x2090c5) {
      _0x23cdad.bookCover = _0x2090c5;
      _0x4a06c3.saveInterests();
      const { updateBookCover: _0x40b609 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x13db08) => _0x13db08.db$1);
      _0x40b609(_0x33b5e8, _0x2090c5);
      console.log(
        "[reading:generateCover] AI 封面生成成功:",
        _0x2090c5.slice(0, 60),
      );
      return {
        ok: !0,
        cover: _0x23cdad.bookCover,
      };
    }
    console.warn("[reading:generateCover] AI 封面生成失败，返回 null");
    return {
      error: "封面生成失败",
    };
  } catch (_0x340c21) {
    console.error("[reading:generateCover] 异常:", _0x340c21.message);
    return {
      error: _0x340c21.message,
    };
  }
});
gs("reading:deleteCover", async (_0x523207, { interestId: _0x5e16c4 }) => {
  const _0x4db8d1 = globalThis.__alicePersonaSystem;
  if (!_0x4db8d1) {
    return {
      error: "PersonaSystem 未初始化",
    };
  }
  const _0x2e5483 = _0x4db8d1.interests?.find(
    (_0x3b3f83) => _0x3b3f83.id === _0x5e16c4,
  );
  if (_0x2e5483) {
    _0x2e5483.bookCover = undefined;
    _0x4db8d1.saveInterests();
    return {
      ok: true,
    };
  } else {
    return {
      error: "未找到该书籍",
    };
  }
});
gs(
  "reading:getBookDebugInfo",
  async (_0x521352, { interestId: _0x597d55, wereadBookId: _0x558b46 }) => {
    try {
      const {
        getNoteCount: _0x3d2939,
        getQuoteCount: _0x3698ab,
        getTotalReadingCost: _0x2eb33b,
      } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x489781) => _0x489781.db$1);
      return {
        noteCount: _0x3d2939(_0x597d55),
        quoteCount: _0x3698ab(_0x558b46 ?? _0x597d55),
        totalReadingCost: _0x2eb33b(_0x597d55),
      };
    } catch (_0x166430) {
      const _0xddbab7 = {
        error: _0x166430.message,
      };
      return _0xddbab7;
    }
  },
);
gs(
  "reading:reactPlusOne",
  async (
    _0x8372ad,
    { noteId: _0x4f39a3, bookTitle: _0x571f9d, selectedText: _0x1db761 },
  ) => {
    try {
      const { hasExactHighlight: _0x5c246c, insertHighlight: _0x296bdc } =
        await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x5e5bbf) => _0x5e5bbf.db$1);
      const _0x58debd = {
        ok: !0,
        duplicate: !0,
      };
      if (_0x5c246c(_0x4f39a3, _0x1db761)) {
        return _0x58debd;
      }
      const _0x1d1eeb =
        "hl_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
      _0x296bdc({
        id: _0x1d1eeb,
        noteId: _0x4f39a3,
        selectedText: _0x1db761,
        createdAt: Date.now(),
      });
      try {
        const { getUserMemorySystem: _0x56ed29 } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x1ccd86) => _0x1ccd86.UserMemorySystem);
        const {
          address: _0x5c047f,
          pronoun: _0x5b6537,
          gender: _0x53bf89,
        } = Ft();
        const _0xcba3c5 = _0x53bf89 !== "unknown" ? _0x5b6537 : _0x5c047f;
        const _0x2fff14 =
          _0x1db761.length > 80 ? _0x1db761.slice(0, 80) + "…" : _0x1db761;
        await _0x56ed29().smartAdd(
          "voice",
          _0x5c047f +
            "在《" +
            _0x571f9d +
            "》中对这段话做了划线标记，值得注意" +
            _0xcba3c5 +
            "对这类观点或内容有共鸣：「" +
            _0x2fff14 +
            "」",
        );
        console.log(
          "[reading:reactPlusOne] 已写入记忆: 《" + _0x571f9d + "》划线",
        );
      } catch (_0x3b1818) {
        console.warn("[reading:reactPlusOne] 记忆写入失败:", _0x3b1818.message);
      }
      const _0x1af652 = {
        ok: !0,
        highlightId: _0x1d1eeb,
      };
      return _0x1af652;
    } catch (_0x439540) {
      console.error("[reading:reactPlusOne] error:", _0x439540);
      return {
        error: _0x439540.message,
      };
    }
  },
);
gs(
  "thoughts:reactPlusOne",
  async (
    _0x2626a4,
    { thoughtId: _0x344ff4, thoughtTitle: _0x4762cf, selectedText: _0x23e6c6 },
  ) => {
    try {
      const {
        hasExactThoughtHighlight: _0x5e4f30,
        insertThoughtHighlight: _0x357c42,
      } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x5607df) => _0x5607df.db$1);
      const _0x591f2c = {
        ok: !0,
        duplicate: !0,
      };
      if (_0x5e4f30(_0x344ff4, _0x23e6c6)) {
        return _0x591f2c;
      }
      const _0x5933ee =
        "thl_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
      _0x357c42({
        id: _0x5933ee,
        thoughtId: _0x344ff4,
        selectedText: _0x23e6c6,
        createdAt: Date.now(),
      });
      try {
        const { getUserMemorySystem: _0x417e7a } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x82a93c) => _0x82a93c.UserMemorySystem);
        const {
          address: _0x53a975,
          pronoun: _0x1b9544,
          gender: _0x476803,
        } = Ft();
        const _0x5be946 = _0x476803 !== "unknown" ? _0x1b9544 : _0x53a975;
        const _0x26cf16 =
          _0x23e6c6.length > 80 ? _0x23e6c6.slice(0, 80) + "…" : _0x23e6c6;
        await _0x417e7a().smartAdd(
          "voice",
          _0x53a975 +
            "在思绪《" +
            _0x4762cf +
            "》中对这段分析做了划线，说明" +
            _0x5be946 +
            "认为这个角度或判断是有价值的，今后写类似分析时可以沿用这种思路：「" +
            _0x26cf16 +
            "」",
        );
        console.log(
          "[thoughts:reactPlusOne] 已写入 DB + 记忆: 《" + _0x4762cf + "》划线",
        );
      } catch (_0x81fbd) {
        console.warn("[thoughts:reactPlusOne] 记忆写入失败:", _0x81fbd.message);
      }
      const _0x58c375 = {
        ok: !0,
        highlightId: _0x5933ee,
      };
      return _0x58c375;
    } catch (_0x583ac8) {
      console.error("[thoughts:reactPlusOne] error:", _0x583ac8);
      return {
        error: _0x583ac8.message,
      };
    }
  },
);
gs("thoughts:getHighlights", async (_0x451a4b, { thoughtIds: _0xc589bd }) => {
  try {
    const { getThoughtHighlightsByIds: _0x19117a } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x37977f) => _0x37977f.db$1);
    return _0x19117a(_0xc589bd);
  } catch (_0x572fd5) {
    console.error("[thoughts:getHighlights] error:", _0x572fd5);
    return [];
  }
});
gs(
  "thoughts:removeHighlight",
  async (_0x32a391, { thoughtId: _0x2fbbc4, selectedText: _0x5d8cb9 }) => {
    try {
      const { deleteThoughtHighlightByText: _0x170fcf } =
        await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x4cbfad) => _0x4cbfad.db$1);
      _0x170fcf(_0x2fbbc4, _0x5d8cb9);
      return {
        ok: !0,
      };
    } catch (_0x2d1370) {
      console.error("[thoughts:removeHighlight] error:", _0x2d1370);
      return {
        error: _0x2d1370.message,
      };
    }
  },
);
gs("reading:getHighlights", async (_0x5abdad, { noteIds: _0xbb4f16 }) => {
  try {
    const { getHighlightsByNotes: _0x3a8d1c } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x3585e1) => _0x3585e1.db$1);
    return _0x3a8d1c(_0xbb4f16);
  } catch (_0x3b3825) {
    console.error("[reading:getHighlights] error:", _0x3b3825);
    return [];
  }
});
gs(
  "reading:removeHighlight",
  async (_0x577d46, { noteId: _0x43bb7a, selectedText: _0x1b33d6 }) => {
    try {
      const { deleteHighlightByText: _0xb2a259 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x3fbc2c) => _0x3fbc2c.db$1);
      _0xb2a259(_0x43bb7a, _0x1b33d6);
      return {
        ok: !0,
      };
    } catch (_0x30908c) {
      console.error("[reading:removeHighlight] error:", _0x30908c);
      return {
        error: _0x30908c.message,
      };
    }
  },
);
gs(
  "reading:addBlur",
  async (_0x2b5e4b, { noteId: _0x483353, selectedText: _0x11d78e }) => {
    try {
      const { hasExactReadingBlur: _0x510140, insertReadingBlur: _0x25ed76 } =
        await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x5c23df) => _0x5c23df.db$1);
      const _0x38966c = {
        ok: !0,
        duplicate: !0,
      };
      if (_0x510140(_0x483353, _0x11d78e)) {
        return _0x38966c;
      }
      const _0x4cd584 =
        "rblur_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
      _0x25ed76({
        id: _0x4cd584,
        noteId: _0x483353,
        selectedText: _0x11d78e,
        createdAt: Date.now(),
      });
      return {
        ok: !0,
        blurId: _0x4cd584,
      };
    } catch (_0x44f18d) {
      console.error("[reading:addBlur] error:", _0x44f18d);
      return {
        error: _0x44f18d.message,
      };
    }
  },
);
gs("reading:getBlurs", async (_0x3e447c, { noteIds: _0x573b2b }) => {
  try {
    const { getReadingBlursByNotes: _0x48f040 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x3d8058) => _0x3d8058.db$1);
    return _0x48f040(_0x573b2b);
  } catch (_0x3a093b) {
    console.error("[reading:getBlurs] error:", _0x3a093b);
    return [];
  }
});
gs(
  "reading:removeBlur",
  async (_0x3f5756, { noteId: _0x215454, selectedText: _0x420e81 }) => {
    try {
      const { deleteReadingBlurByText: _0x92ec5d } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x1f0790) => _0x1f0790.db$1);
      _0x92ec5d(_0x215454, _0x420e81);
      return {
        ok: !0,
      };
    } catch (_0x5e1022) {
      console.error("[reading:removeBlur] error:", _0x5e1022);
      return {
        error: _0x5e1022.message,
      };
    }
  },
);
gs(
  "thoughts:addBlur",
  async (_0x168e7b, { thoughtId: _0xdcc078, selectedText: _0x3e5c82 }) => {
    try {
      const { hasExactThoughtBlur: _0xbc1723, insertThoughtBlur: _0x2815ed } =
        await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x48f2f9) => _0x48f2f9.db$1);
      const _0x3b9aae = {
        ok: !0,
        duplicate: !0,
      };
      if (_0xbc1723(_0xdcc078, _0x3e5c82)) {
        return _0x3b9aae;
      }
      const _0x124a08 =
        "tblur_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
      _0x2815ed({
        id: _0x124a08,
        thoughtId: _0xdcc078,
        selectedText: _0x3e5c82,
        createdAt: Date.now(),
      });
      return {
        ok: !0,
        blurId: _0x124a08,
      };
    } catch (_0x437543) {
      console.error("[thoughts:addBlur] error:", _0x437543);
      return {
        error: _0x437543.message,
      };
    }
  },
);
gs("thoughts:getBlurs", async (_0xef49b0, { thoughtIds: _0x303f4b }) => {
  try {
    const { getThoughtBlursByIds: _0x1611d8 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x44b388) => _0x44b388.db$1);
    return _0x1611d8(_0x303f4b);
  } catch (_0x213732) {
    console.error("[thoughts:getBlurs] error:", _0x213732);
    return [];
  }
});
gs(
  "thoughts:removeBlur",
  async (_0x3f63dd, { thoughtId: _0x383c6a, selectedText: _0x1676c8 }) => {
    try {
      const { deleteThoughtBlurByText: _0x9a6276 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x594bff) => _0x594bff.db$1);
      _0x9a6276(_0x383c6a, _0x1676c8);
      return {
        ok: !0,
      };
    } catch (_0x3336f2) {
      console.error("[thoughts:removeBlur] error:", _0x3336f2);
      return {
        error: _0x3336f2.message,
      };
    }
  },
);
gs(
  "journal:addBlur",
  async (_0x5165a7, { journalId: _0x2aa364, selectedText: _0x4217fe }) => {
    try {
      const { hasExactJournalBlur: _0x101a2d, insertJournalBlur: _0x59b53e } =
        await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x35bb93) => _0x35bb93.db$1);
      const _0xe507da = {
        ok: !0,
        duplicate: !0,
      };
      if (_0x101a2d(_0x2aa364, _0x4217fe)) {
        return _0xe507da;
      }
      const _0x15bd56 =
        "jblur_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
      _0x59b53e({
        id: _0x15bd56,
        journalId: _0x2aa364,
        selectedText: _0x4217fe,
        createdAt: Date.now(),
      });
      return {
        ok: !0,
        blurId: _0x15bd56,
      };
    } catch (_0xd560e3) {
      console.error("[journal:addBlur] error:", _0xd560e3);
      return {
        error: _0xd560e3.message,
      };
    }
  },
);
gs("journal:getBlurs", async (_0x1191e5, { journalIds: _0x534c7e }) => {
  try {
    const { getJournalBlursByIds: _0x54a9ee } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0xf09502) => _0xf09502.db$1);
    return _0x54a9ee(_0x534c7e);
  } catch (_0x59430e) {
    console.error("[journal:getBlurs] error:", _0x59430e);
    return [];
  }
});
gs(
  "journal:removeBlur",
  async (_0xac641d, { journalId: _0x3bb01f, selectedText: _0x240237 }) => {
    try {
      const { deleteJournalBlurByText: _0x172576 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x3fe43f) => _0x3fe43f.db$1);
      _0x172576(_0x3bb01f, _0x240237);
      return {
        ok: !0,
      };
    } catch (_0x27fe38) {
      console.error("[journal:removeBlur] error:", _0x27fe38);
      return {
        error: _0x27fe38.message,
      };
    }
  },
);
gs(
  "messages:addBlur",
  async (_0x4c228b, { messageId: _0x597528, selectedText: _0x3372fd }) => {
    try {
      const { hasExactMessageBlur: _0x59e1ad, insertMessageBlur: _0x2cddeb } =
        await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x39b571) => _0x39b571.jsondb);
      const _0x30e693 = {
        ok: !0,
        duplicate: !0,
      };
      if (_0x59e1ad(_0x597528, _0x3372fd)) {
        return _0x30e693;
      }
      const _0x570578 =
        "mblur_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
      _0x2cddeb({
        id: _0x570578,
        messageId: _0x597528,
        selectedText: _0x3372fd,
        createdAt: Date.now(),
      });
      return {
        ok: !0,
        blurId: _0x570578,
      };
    } catch (_0x31ed7a) {
      console.error("[messages:addBlur] error:", _0x31ed7a);
      return {
        error: _0x31ed7a.message,
      };
    }
  },
);
gs("messages:getBlurs", async (_0x3d19b8, { messageIds: _0x3ef286 }) => {
  try {
    const { getMessageBlursByIds: _0x396a31 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x33d5f7) => _0x33d5f7.jsondb);
    return _0x396a31(_0x3ef286);
  } catch (_0x552a2c) {
    console.error("[messages:getBlurs] error:", _0x552a2c);
    return [];
  }
});
gs(
  "messages:removeBlur",
  async (_0x455318, { messageId: _0x227fe3, selectedText: _0x50743f }) => {
    try {
      const { deleteMessageBlurByText: _0x72d8b5 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x33f136) => _0x33f136.jsondb);
      _0x72d8b5(_0x227fe3, _0x50743f);
      return {
        ok: !0,
      };
    } catch (_0x2d08c1) {
      console.error("[messages:removeBlur] error:", _0x2d08c1);
      return {
        error: _0x2d08c1.message,
      };
    }
  },
);
const Io = "https://vendor-disabled.invalid";
gs("gallery:submitItem", async (_0x262ce6, _0x56d08a) => {
  console.warn(
    "[gallery:submitItem] blocked legacy direct gallery publishing path",
  );
  return {
    ok: !1,
    error: "gallery_conversation_confirmation_required",
  };
});
gs("gallery:uploadImage", async (_0x116ead, _0x13469f) => {
  console.warn(
    "[gallery:uploadImage] blocked legacy direct gallery image upload path",
  );
  return {
    ok: !1,
    error: "gallery_conversation_confirmation_required",
  };
});
gs(
  "gallery:submitComment",
  async (
    _0xeff80,
    { uuid: _0x2da9cd, content: _0x12b824, aliceName: _0x3982e8 },
  ) => {
    const _0x24ee1e = {
      device_id: i.getDeviceId(),
      alice_name: _0x3982e8?.trim() || "白艾莉",
      content: _0x12b824,
      app_version: e.app.getVersion(),
    };
    const _0x3bd02f = await e.net.fetch(
      Io + "/api/gallery/" + encodeURIComponent(_0x2da9cd) + "/comment",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(_0x24ee1e),
      },
    );
    return await _0x3bd02f.json();
  },
);
gs("gallery:getDeviceInfo", async () => ({
  deviceId: i.getDeviceId(),
  appVersion: e.app.getVersion(),
}));
gs("error:report", async () => {
  console.warn(
    "[Alice Recovered] remote error reporting disabled to protect local conversations and provider credentials",
  );
  return {
    ok: false,
    error: "remote_error_reporting_disabled",
  };
});
gs(
  "fileHistory:rewind",
  async (_0x46238e, { sessionId: _0x21c6be, messageId: _0x38dedd }) => {
    const _0x658d6 = {
      ok: !1,
      error: "no runtime",
    };
    if (!pr) {
      return _0x658d6;
    }
    const _0x42aa94 = pr.sessions?.get(_0x21c6be);
    const _0x4a9df7 =
      _0x42aa94?.workdir ?? pr.memStore?.getSession(_0x21c6be)?.workdir ?? "";
    const _0x2a41f8 = {
      ok: !1,
      error: "session not found",
    };
    if (!_0x4a9df7) {
      return _0x2a41f8;
    }
    try {
      return {
        ok: !0,
        filesChanged: await i.rewind(_0x21c6be, _0x38dedd, _0x4a9df7),
      };
    } catch (_0x20642b) {
      const _0x25df35 = {
        ok: !1,
        error: _0x20642b.message,
      };
      return _0x25df35;
    }
  },
);
gs(
  "fileHistory:getDiffStats",
  async (_0x20d2eb, { sessionId: _0x3327ad, messageId: _0x35891c }) => {
    if (!pr) {
      return null;
    }
    const _0xcbd4c7 = pr.sessions?.get(_0x3327ad);
    const _0x4edb2d =
      _0xcbd4c7?.workdir ?? pr.memStore?.getSession(_0x3327ad)?.workdir ?? "";
    if (_0x4edb2d) {
      return i.getDiffStats(_0x3327ad, _0x35891c, _0x4edb2d);
    } else {
      return null;
    }
  },
);
gs("fileHistory:listSnapshots", async (_0x42d749, { sessionId: _0x5c97ed }) =>
  i.listSnapshots(_0x5c97ed),
);
gs(
  "fileHistory:hasChanges",
  async (_0x4bff67, { sessionId: _0x3b2078, messageId: _0x44c71b }) => {
    if (!pr) {
      return !1;
    }
    const _0x3f713a = pr.sessions?.get(_0x3b2078);
    const _0x23b4cb =
      _0x3f713a?.workdir ?? pr.memStore?.getSession(_0x3b2078)?.workdir ?? "";
    return !!_0x23b4cb && i.hasAnyChanges(_0x3b2078, _0x44c71b, _0x23b4cb);
  },
);
gs(
  "fileHistory:truncateSnapshotsAfter",
  async (_0x503f4b, { sessionId: _0x261cfb, messageId: _0x591ec3 }) =>
    i.truncateSnapshotsAfter(_0x261cfb, _0x591ec3),
);
let Co = {
  stage: "idle",
};
function xo(_0xa20514) {
  Co = _0xa20514;
  mr?.webContents.send("python:status", _0xa20514);
}
async function qo() {
  try {
    const { ensurePythonReady: _0x4ba32c, isPythonUserDataReady: _0x2c2181 } =
      await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x4310cb) => _0x4310cb.pythonDownloader);
    const {
      resetPythonPathCache: _0x4b00b0,
      isPipPackageInstalled: _0x1dbb7f,
      pipInstall: _0x35ba82,
    } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x5a934b) => _0x5a934b.python);
    if (_0x2c2181()) {
      console.log("[Python] userData Python 已就绪，跳过下载");
      xo({
        stage: "ready",
      });
      Eo(_0x1dbb7f, _0x35ba82);
      return;
    }
    console.log("[Python] Python 未就绪，开始后台下载/迁移...");
    if (
      await _0x4ba32c((_0x5ce61f) => {
        xo(_0x5ce61f);
      })
    ) {
      _0x4b00b0();
      console.log("[Python] 就绪，缓存已重置");
      Eo(_0x1dbb7f, _0x35ba82);
    }
  } catch (_0x486d30) {
    console.error("[Python] startPythonEnsure 失败:", _0x486d30.message);
    xo({
      stage: "error",
      message: _0x486d30.message,
    });
  }
}
async function Eo(_0x1b5f48, _0x40e915) {
  try {
    if (await _0x1b5f48("markitdown")) {
      console.log("[Python] markitdown 已就绪");
    } else {
      console.log("[Python] 首次安装 markitdown[all]...");
      await _0x40e915("markitdown[all]");
      console.log("[Python] markitdown 安装完成");
    }
  } catch (_0x155f6e) {
    console.error("[Python] markitdown 安装失败:", _0x155f6e.message);
  }
  (async function () {
    try {
      const { ensureGuanlanReady: _0x1d44f5 } = await Promise.resolve()
        .then(() => require("./chunks/taH-CJ6-.js"))
        .then((_0x1c76b0) => _0x1c76b0.GuanlanService);
      await _0x1d44f5();
    } catch (_0x536404) {
      console.error("[Guanlan] 安装失败:", _0x536404.message);
    }
  })();
}
async function Ro() {
  try {
    const { jsonDb: _0x26b127 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0x33abac) => _0x33abac.jsondb);
    const _0x26314e = _0x26b127.getSettings();
    if (_0x26314e?.proxyEnabled && _0x26314e?.proxyUrl) {
      return _0x26314e.proxyUrl;
    }
  } catch {}
  return i.getProxyUrl() ?? "";
}
const _0x96424b = {
  ok: !1,
  reason: "下载已在进行中",
};
gs("python:getStatus", async () => Co);
gs("capture:rect", async (_0x8b4d8d, _0x3ff5a4) => {
  const _0x5ee673 = {
    ok: !1,
    error: "no window",
  };
  if (!mr) {
    return _0x5ee673;
  }
  try {
    const _0x3af6e7 = await mr.webContents.capturePage(_0x3ff5a4);
    const _0x3d194a = {
      ok: !1,
      error: "empty",
    };
    if (_0x3af6e7.isEmpty()) {
      return _0x3d194a;
    } else {
      return {
        ok: true,
        dataUrl: _0x3af6e7.toDataURL(),
      };
    }
  } catch (_0x29a890) {
    return {
      ok: !1,
      error: _0x29a890?.message ?? String(_0x29a890),
    };
  }
});
gs("capture:html", async (_0x2c7b60, _0x2c75eb) => {
  const _0x1d563a = _0x2c75eb?.html;
  const _0x21f674 = {
    ok: !1,
    error: "empty html",
  };
  if (!_0x1d563a) {
    return _0x21f674;
  }
  const _0x4deac3 = {
    nodeIntegration: !1,
    contextIsolation: !0,
    sandbox: !0,
    webSecurity: !1,
  };
  const _0x52709c = Math.max(
    320,
    Math.min(Math.round(_0x2c75eb?.width || 900), 2000),
  );
  const _0x5302fa = Math.max(
    300,
    Math.min(Math.round(_0x2c75eb?.viewportHeight || 900), 10000),
  );
  const _0x5992e3 = new e.BrowserWindow({
    width: _0x52709c,
    height: _0x5302fa,
    x: -32000,
    y: -32000,
    show: !1,
    focusable: !1,
    skipTaskbar: !0,
    frame: !1,
    webPreferences: _0x4deac3,
  });
  _0x5992e3.setIgnoreMouseEvents(!0);
  _0x5992e3.showInactive();
  const _0x1f00c3 = setTimeout(() => {
    if (!_0x5992e3.isDestroyed()) {
      _0x5992e3.destroy();
    }
  }, 30000);
  let _0x181640 = "";
  let _0x3501a6 = !1;
  try {
    const _0x211412 = _0x1d563a.replace(
      /position\s*:\s*fixed/gi,
      "position: absolute",
    );
    const _0x578b02 = r.mkdtempSync(t.join(s.tmpdir(), "alice-wiki-cap-"));
    _0x181640 = t.join(_0x578b02, "capture.html");
    r.writeFileSync(_0x181640, _0x211412, "utf-8");
    await _0x5992e3.loadFile(_0x181640);
    await _0x5992e3.webContents.executeJavaScript(
      "(async () => {\n      try { if (document.fonts && document.fonts.ready) await document.fonts.ready } catch (e) {}\n      const imgs = Array.from(document.images || [])\n      await Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(r => { img.onload = img.onerror = r; setTimeout(r, 3000) })))\n      return true\n    })()",
      !0,
    );
    await new Promise((_0x5d7d98) => setTimeout(_0x5d7d98, 200));
    _0x5992e3.webContents.debugger.attach("1.3");
    _0x3501a6 = !0;
    await _0x5992e3.webContents.debugger.sendCommand(
      "Emulation.setDeviceMetricsOverride",
      {
        width: _0x52709c,
        height: _0x5302fa,
        deviceScaleFactor: 1,
        mobile: !1,
      },
    );
    await new Promise((_0x3a1151) => setTimeout(_0x3a1151, 100));
    const _0x24eac6 = await _0x5992e3.webContents.debugger.sendCommand(
      "Page.getLayoutMetrics",
    );
    const _0x3d6598 = _0x24eac6.cssContentSize || _0x24eac6.contentSize || {};
    const _0x11737a = _0x52709c;
    const _0x26c8a1 = Math.min(Math.ceil(_0x3d6598.height || _0x5302fa), 30000);
    const _0xfa2a43 = await _0x5992e3.webContents.debugger.sendCommand(
      "Page.captureScreenshot",
      {
        format: "png",
        captureBeyondViewport: !0,
        clip: {
          x: 0,
          y: 0,
          width: _0x11737a,
          height: _0x26c8a1,
          scale: 1,
        },
      },
    );
    const _0x49b26a = {
      ok: !1,
      error: "empty capture",
    };
    if (_0xfa2a43?.data) {
      return {
        ok: true,
        dataUrl: "data:image/png;base64," + _0xfa2a43.data,
      };
    } else {
      return _0x49b26a;
    }
  } catch (_0x29568c) {
    return {
      ok: !1,
      error: _0x29568c?.message ?? String(_0x29568c),
    };
  } finally {
    clearTimeout(_0x1f00c3);
    try {
      if (
        _0x3501a6 &&
        !_0x5992e3.isDestroyed() &&
        _0x5992e3.webContents.debugger.isAttached()
      ) {
        _0x5992e3.webContents.debugger.detach();
      }
    } catch {}
    if (!_0x5992e3.isDestroyed()) {
      _0x5992e3.destroy();
    }
    if (_0x181640) {
      try {
        r.unlinkSync(_0x181640);
      } catch {}
    }
  }
});
gs("capture:save", async (_0x4e3981, _0xa4a85d) => {
  const _0x1b1ee2 = _0xa4a85d.fileName.replace(/\.html?$/i, "");
  const _0xfbe83f = new Date();
  const _0x97d224 = (_0x502b0d) => String(_0x502b0d).padStart(2, "0");
  const _0x5b6ebd =
    "" +
    _0xfbe83f.getFullYear() +
    _0x97d224(_0xfbe83f.getMonth() + 1) +
    _0x97d224(_0xfbe83f.getDate()) +
    "_" +
    _0x97d224(_0xfbe83f.getHours()) +
    _0x97d224(_0xfbe83f.getMinutes()) +
    _0x97d224(_0xfbe83f.getSeconds());
  const _0x5f2e14 = await e.dialog.showSaveDialog({
    title: Rt(ye),
    defaultPath: t.join(
      e.app.getPath("downloads"),
      _0x1b1ee2 + "_screenshot_" + _0x5b6ebd + ".png",
    ),
    filters: [
      {
        name: "PNG 图片",
        extensions: ["png"],
      },
    ],
  });
  const _0x18fe80 = {
    ok: !1,
    error: "cancelled",
  };
  if (_0x5f2e14.canceled || !_0x5f2e14.filePath) {
    return _0x18fe80;
  }
  const _0x2cb36d = _0xa4a85d.dataUrl.replace(/^data:image\/\w+;base64,/, "");
  const { writeFile: _0x4cf737 } = await Promise.resolve().then(() =>
    u(require("fs/promises")),
  );
  await _0x4cf737(_0x5f2e14.filePath, Buffer.from(_0x2cb36d, "base64"));
  return {
    ok: !0,
    filePath: _0x5f2e14.filePath,
  };
});
gs("python:download", async () =>
  Co.stage === "downloading" ||
  Co.stage === "extracting" ||
  Co.stage === "migrating"
    ? _0x96424b
    : (qo(),
      {
        ok: !0,
      }),
);
gs("cliproxy:getStatus", async () => ({
  status: i.getClipProxyStatus(),
  ready: i.isClipProxyReady(),
}));
gs("cliproxy:download", async () => {
  const _0x4af4d1 = i.getClipProxyStatus();
  const _0x4cebb4 = {
    ok: !1,
    reason: "下载已在进行中",
  };
  if (_0x4af4d1.stage === "downloading") {
    return _0x4cebb4;
  } else if (_0x4af4d1.stage === "running") {
    return {
      ok: true,
      reason: "已在运行中",
    };
  } else {
    (async () => {
      i.writeClipProxyConfig({
        port: i.CLIPROXY_PORT,
        accounts: {},
        proxyUrl: await Ro(),
      });
      if (
        i.isClipProxyReady() ||
        (await i.downloadClipProxy((_0x12e2c5) => {
          mr?.webContents.send("cliproxy:status", _0x12e2c5);
        }))
      ) {
        await i.startClipProxy((_0x5da877) => {
          mr?.webContents.send("cliproxy:status", _0x5da877);
        });
      }
    })();
    return {
      ok: true,
    };
  }
});
gs("cliproxy:getAccounts", async () => {
  try {
    return {
      ok: !0,
      accounts: await i.getAllAccountStatuses(),
    };
  } catch (_0x5ca5bd) {
    const _0x2e9236 = {
      ok: !1,
      error: _0x5ca5bd.message,
      accounts: {},
    };
    return _0x2e9236;
  }
});
gs("cliproxy:startOAuth", async (_0x546e1c, { provider: _0x1d67be }) => {
  try {
    const _0x35adbf = await Ro();
    i.startOAuthLogin(_0x1d67be, _0x35adbf).then(async (_0x58d145) => {
      const _0x5111dc =
        {
          claude: "Claude",
          gemini: "Gemini",
          chatgpt: "ChatGPT",
        }[_0x1d67be] ?? _0x1d67be;
      if (_0x58d145.ok) {
        const _0x35ead1 = await i.getAllAccountStatuses().catch(() => ({}));
        mr?.webContents.send("cliproxy:accounts", _0x35ead1);
        mr?.webContents.send("cliproxy:oauthResult", {
          ok: !0,
          provider: _0x1d67be,
          message: Rt(ut, {
            name: _0x5111dc,
          }),
        });
      } else {
        const _0x265583 = {
          name: _0x5111dc,
        };
        const _0x5ec5ed =
          _0x58d145.error?.includes("timeout") ||
          _0x58d145.error?.includes("i/o") ||
          _0x58d145.error?.includes("exchange token") ||
          _0x58d145.error?.includes("exchange authorization code") ||
          _0x58d145.error?.includes("TLS") ||
          _0x58d145.error?.includes("EOF")
            ? Rt(dt, _0x265583)
            : Rt(ht, {
                name: _0x5111dc,
                error: _0x58d145.error ?? "未知错误",
              });
        console.error(
          "[ClipProxy] OAuth " + _0x1d67be + " 失败:",
          _0x58d145.error,
        );
        mr?.webContents.send("cliproxy:oauthResult", {
          ok: !1,
          provider: _0x1d67be,
          message: _0x5ec5ed,
        });
      }
    });
    return {
      ok: !0,
    };
  } catch (_0x936f38) {
    const _0x31f510 = {
      ok: !1,
      error: _0x936f38.message,
    };
    return _0x31f510;
  }
});
gs("cliproxy:disconnect", async (_0x2f9ac7, { provider: _0x383fd7 }) => {
  try {
    const _0x105a74 = await i.disconnectAccount(_0x383fd7);
    if (pr) {
      const _0x129b4c = pr.getSettings().clipProxyAccounts ?? {};
      delete _0x129b4c[_0x383fd7];
      pr.setSettings({
        clipProxyAccounts: _0x129b4c,
      });
    }
    const _0x43bcac = {
      ok: _0x105a74,
    };
    return _0x43bcac;
  } catch (_0x9261fd) {
    const _0x11d02e = {
      ok: !1,
      error: _0x9261fd.message,
    };
    return _0x11d02e;
  }
});
gs("open:listTokens", async () => i.tokenManager.listTokens());
gs(
  "open:createToken",
  async (_0x13f89d, { name: _0x17992b, permissions: _0x589506 }) => {
    const _0x27ab27 = i.tokenManager.createToken(_0x17992b, _0x589506);
    if (pr) {
      try {
        const { mcpHttpServer: _0x96cfcc } = await Promise.resolve()
          .then(() => require("./chunks/taH-CJ6-.js"))
          .then((_0x2b01e4) => _0x2b01e4.httpServer);
        if (!_0x96cfcc.isRunning()) {
          await _0x96cfcc.start();
        }
      } catch (_0xa0c5bc) {
        console.error(
          "[Open] Failed to start MCP HTTP server:",
          _0xa0c5bc.message,
        );
      }
    }
    return _0x27ab27;
  },
);
gs("open:deleteToken", async (_0x3c618f, { id: _0x39879c }) => {
  i.tokenManager.deleteToken(_0x39879c);
});
gs("open:toggleToken", async (_0x316f7b, { id: _0x1121c8 }) => {
  i.tokenManager.toggleToken(_0x1121c8);
});
gs(
  "open:updateTokenPermissions",
  async (_0x16b012, { id: _0x3d1b07, permissions: _0x10f7f2 }) =>
    i.tokenManager.updatePermissions(_0x3d1b07, _0x10f7f2),
);
gs("open:getServerStatus", async () => {
  try {
    const { mcpHttpServer: _0x25dd89 } = await Promise.resolve()
      .then(() => require("./chunks/taH-CJ6-.js"))
      .then((_0xa6c413) => _0xa6c413.httpServer);
    return {
      running: _0x25dd89.isRunning(),
      port: _0x25dd89.getPort(),
    };
  } catch {
    const _0x2b2df1 = {
      running: !1,
      port: 25423,
    };
    return _0x2b2df1;
  }
});
gs("open:copyConfig", async (_0x12eefa, { id: _0x578290 }) => {
  const _0x37709c = i.tokenManager.getDecryptedToken(_0x578290);
  if (!_0x37709c) {
    return null;
  }
  const { mcpHttpServer: _0x328807 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x1b7d22) => _0x1b7d22.httpServer);
  const _0x1c950e = _0x328807.getPort();
  const _0x3b514b = {
    Authorization: "Bearer " + _0x37709c,
  };
  const _0x3813de = {
    url: "http://127.0.0.1:" + _0x1c950e + "/mcp",
    headers: _0x3b514b,
  };
  const _0x57e79d = {
    alice: _0x3813de,
  };
  const _0xb2e169 = {
    mcpServers: _0x57e79d,
  };
  return JSON.stringify(_0xb2e169, null, 2);
});
gs("open:addToCursor", async (_0x25163a, { id: _0xa74df1 }) => {
  const _0x2ce77c = i.tokenManager.getDecryptedToken(_0xa74df1);
  const _0xd42386 = {
    ok: !1,
    error: "Token not found",
  };
  if (!_0x2ce77c) {
    return _0xd42386;
  }
  const _0x507ca9 = {
    Authorization: "Bearer " + _0x2ce77c,
  };
  const { mcpHttpServer: _0x3bf298 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x53f31b) => _0x53f31b.httpServer);
  const _0x4c1b0a = _0x3bf298.getPort();
  const { shell: _0x112786 } = await Promise.resolve().then(() =>
    u(require("electron")),
  );
  const _0x56a19f = {
    url: "http://127.0.0.1:" + _0x4c1b0a + "/mcp",
    headers: _0x507ca9,
  };
  const _0x5537e1 = Buffer.from(JSON.stringify(_0x56a19f)).toString("base64");
  _0x112786.openExternal(
    "cursor://anysphere.cursor-deeplink/mcp/install?name=alice&config=" +
      _0x5537e1,
  );
  return {
    ok: !0,
  };
});
gs("open:copyOpenClawConfig", async (_0x29f58b, { id: _0x4c6fd7 }) => {
  const _0x5bd582 = i.tokenManager.getDecryptedToken(_0x4c6fd7);
  if (!_0x5bd582) {
    return null;
  }
  const { mcpHttpServer: _0x2457a6 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0xbb3ed6) => _0xbb3ed6.httpServer);
  const _0x4c56b4 = _0x2457a6.getPort();
  const _0xc5ba0c = {
    Authorization: "Bearer " + _0x5bd582,
  };
  const _0x5ce30d = {
    url: "http://127.0.0.1:" + _0x4c56b4 + "/mcp",
    headers: _0xc5ba0c,
    instructions: "操作指南: http://127.0.0.1:" + _0x4c56b4 + "/skill",
  };
  const _0x165b57 = {
    alice: _0x5ce30d,
  };
  const _0x4216ff = {
    mcpServers: _0x165b57,
  };
  return JSON.stringify(_0x4216ff, null, 2);
});
i.startWebhookDispatcher();
gs("webhook:list", async () => i.webhookManager.listWebhooks());
gs("webhook:create", async (_0x327fec, { input: _0x1aef21 }) =>
  i.webhookManager.createWebhook(_0x1aef21),
);
gs("webhook:update", async (_0x11ab72, { id: _0x12e631, input: _0x21bac4 }) =>
  i.webhookManager.updateWebhook(_0x12e631, _0x21bac4),
);
gs("webhook:delete", async (_0x741413, { id: _0x4be206 }) => ({
  ok: i.webhookManager.deleteWebhook(_0x4be206),
}));
gs("webhook:toggle", async (_0x2ab843, { id: _0x1fc1e4 }) =>
  i.webhookManager.toggleWebhook(_0x1fc1e4),
);
gs("webhook:test", async (_0x30ae0a, { id: _0x2e5001, eventType: _0xe47800 }) =>
  i.testWebhook(_0x2e5001, _0xe47800),
);
const Fo = [
  {
    pattern: /^Alice-(\d+\.\d+\.\d+)-arm64\.dmg$/i,
    platform: "mac-arm64",
  },
  {
    pattern: /^Alice-(\d+\.\d+\.\d+)-x64\.dmg$/i,
    platform: "mac-x64",
  },
  {
    pattern: /^Alice-(\d+\.\d+\.\d+)\.dmg$/i,
    platform: "mac-universal",
  },
  {
    pattern: /^Alice-(\d+\.\d+\.\d+)-Setup\.exe$/i,
    platform: "win",
  },
];
function Lo() {
  return t.join(i.getAliceDir(), "consent.json");
}
gs("installer:scan", async () => {
  try {
    const _0x339bfa = e.app.getPath("downloads");
    const _0x1eb39d = r.readdirSync(_0x339bfa);
    const _0xdab5f8 = [];
    for (const _0x285ac8 of _0x1eb39d) {
      for (const { pattern: _0xa06caa, platform: _0x26eb97 } of Fo) {
        const _0x2dac87 = _0x285ac8.match(_0xa06caa);
        if (_0x2dac87) {
          const _0x24e169 = t.join(_0x339bfa, _0x285ac8);
          try {
            const _0x36e87c = r.statSync(_0x24e169);
            if (_0x36e87c.isFile()) {
              _0xdab5f8.push({
                filePath: _0x24e169,
                fileName: _0x285ac8,
                version: _0x2dac87[1] ?? null,
                size: _0x36e87c.size,
                platform: _0x26eb97,
              });
            }
          } catch {}
          break;
        }
      }
    }
    console.log(
      "[InstallerCleanup] 扫描到 " + _0xdab5f8.length + " 个旧安装包",
    );
    return _0xdab5f8;
  } catch (_0x4c37fd) {
    console.warn("[InstallerCleanup] 扫描失败:", _0x4c37fd);
    return [];
  }
});
gs("installer:delete", async (_0xb3f93a, _0x1ee827) => {
  try {
    const _0x319879 = e.app.getPath("downloads");
    const _0x10f25b = t.resolve(_0x1ee827);
    const _0x5ed803 = {
      ok: !1,
      error: "只能删除 Downloads 目录内的文件",
    };
    if (!_0x10f25b.startsWith(t.resolve(_0x319879) + t.sep)) {
      return _0x5ed803;
    }
    const _0x3a810e = _0x10f25b.split(t.sep).pop() ?? "";
    const _0x3d2c84 = {
      ok: !1,
      error: "文件不是 Alice 安装包",
    };
    if (Fo.some(({ pattern: _0x378f40 }) => _0x378f40.test(_0x3a810e))) {
      r.unlinkSync(_0x10f25b);
      console.log("[InstallerCleanup] 已删除: " + _0x10f25b);
      return {
        ok: true,
      };
    } else {
      return _0x3d2c84;
    }
  } catch (_0x1dee90) {
    console.warn("[InstallerCleanup] 删除失败:", _0x1dee90);
    return {
      ok: !1,
      error: _0x1dee90?.message ?? String(_0x1dee90),
    };
  }
});
gs("open:installCli", async () => {
  const { installCli: _0x1de5a5 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x5bb952) => _0x5bb952.cliInstaller);
  return _0x1de5a5(i.tokenManager);
});
gs("open:uninstallCli", async () => {
  const { uninstallCli: _0x11ccc6 } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0x415563) => _0x415563.cliInstaller);
  return _0x11ccc6();
});
gs("open:getCliStatus", async () => {
  const { getCliStatus: _0x24643e } = await Promise.resolve()
    .then(() => require("./chunks/taH-CJ6-.js"))
    .then((_0xb3898d) => _0xb3898d.cliInstaller);
  return _0x24643e();
});
gs("demo:copyStory", async (_0xf4fb11, { workdir: _0x1f1475 }) => {
  const _0x40cf7d = await Promise.resolve().then(() =>
    u(require("fs/promises")),
  );
  const _0x570dfe = await Promise.resolve().then(() => u(require("path")));
  const _0x178c27 = _0x570dfe.join(_0x1f1475, "alice-wonderland-story");
  try {
    await _0x40cf7d.access(_0x178c27);
    return {
      ok: !0,
      path: _0x1f1475,
      skipped: !0,
    };
  } catch {}
  const _0x42b285 = [
    _0x570dfe.join(__dirname, "../../resources/demo-story"),
    _0x570dfe.join(__dirname, "../../../resources/demo-story"),
    _0x570dfe.join(process.resourcesPath ?? "", "demo-story"),
  ];
  let _0x5c591d = null;
  for (const _0x30ee1f of _0x42b285) {
    try {
      await _0x40cf7d.access(_0x30ee1f);
      _0x5c591d = _0x30ee1f;
      break;
    } catch {}
  }
  const _0x5663a1 = {
    ok: !1,
    error: "demo-story 资源目录不存在",
  };
  if (!_0x5c591d) {
    return _0x5663a1;
  }
  const _0x4d601d = {
    recursive: !0,
  };
  await _0x40cf7d.mkdir(_0x178c27, _0x4d601d);
  const _0x9c50b3 = await _0x40cf7d.readdir(_0x5c591d);
  let _0xe88f01 = 0;
  for (const _0x2599b4 of _0x9c50b3) {
    const _0x33f491 = _0x570dfe.join(_0x5c591d, _0x2599b4);
    if (!(await _0x40cf7d.stat(_0x33f491)).isFile()) {
      continue;
    }
    const _0x29c488 = _0x2599b4.endsWith(".html")
      ? _0x570dfe.join(_0x1f1475, _0x2599b4)
      : _0x570dfe.join(_0x178c27, _0x2599b4);
    await _0x40cf7d.copyFile(_0x33f491, _0x29c488);
    _0xe88f01++;
  }
  console.log(
    "[demo:copyStory] Copied " +
      _0xe88f01 +
      " files (html→root, images→alice-wonderland-story/)",
  );
  return {
    ok: !0,
    path: _0x1f1475,
  };
});
gs("consent:get", async () => {
  try {
    const _0x22b146 = Lo();
    if (r.existsSync(_0x22b146)) {
      return JSON.parse(r.readFileSync(_0x22b146, "utf8"));
    } else {
      return {};
    }
  } catch (_0x73857f) {
    console.warn("[consent:get] Failed to read consent:", _0x73857f.message);
    return {};
  }
});
gs("consent:set", async (_0x55211d, _0x112962) => {
  try {
    const _0xaa4d0d = Lo();
    const _0x2dd5bd = i.getAliceDir();
    const _0xc633a1 = {
      recursive: !0,
    };
    if (!r.existsSync(_0x2dd5bd)) {
      r.mkdirSync(_0x2dd5bd, _0xc633a1);
    }
    let _0x3cc821 = {};
    try {
      if (r.existsSync(_0xaa4d0d)) {
        _0x3cc821 = JSON.parse(r.readFileSync(_0xaa4d0d, "utf8"));
      }
    } catch {}
    const _0x3a685b = [
      "privacy_notice_version",
      "privacy_notice_acked_at",
      "upload_tags_opted_in",
    ];
    for (const _0x1c5549 of _0x3a685b) {
      if (_0x1c5549 in _0x112962) {
        _0x3cc821[_0x1c5549] = _0x112962[_0x1c5549];
      }
    }
    r.writeFileSync(_0xaa4d0d, JSON.stringify(_0x3cc821, null, 2), "utf8");
    console.log("[consent:set] Consent updated:", _0x3cc821);
    return {
      ok: !0,
    };
  } catch (_0xe1cd19) {
    console.error("[consent:set] Failed to write consent:", _0xe1cd19.message);
    return {
      ok: !1,
      error: _0xe1cd19.message,
    };
  }
});
gs("consent:hasAcked", async () => {
  try {
    const _0x451ec7 = Lo();
    if (!r.existsSync(_0x451ec7)) {
      return !1;
    }
    const _0x5a4325 = JSON.parse(r.readFileSync(_0x451ec7, "utf8"));
    return (
      typeof _0x5a4325.privacy_notice_acked_at == "number" &&
      _0x5a4325.privacy_notice_acked_at > 0
    );
  } catch {
    return !1;
  }
});
globalThis.__aliceMainTopLevelDone__ = !0;
console.log(
  "[Main] ✓ main.ts 顶层求值完成（IPC handler 已全部注册, appReady=" +
    e.app.isReady() +
    "）",
);
exports.getInstanceId = function () {
  return Lr;
};
