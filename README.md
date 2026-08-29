# Alice 0.5.44 本地恢复工程

这是从本机 `/Applications/Alice.app` 恢复出的、可运行的 macOS arm64
Electron 客户端。恢复目标是发行版行为兼容，不冒充无法逆向得到的原始开发仓库。

## 目录

- `app/`：实际运行目录。renderer、preload、worker 和原生模块使用发行包版本；
  主进程使用可在解包开发环境正常启动的恢复入口。
- `resources/`：发行包放在 ASAR 外的模型、语音、日历、内置应用、ripgrep、
  图片参考素材和图标。
- `src-recovered/`：便于阅读和继续重构的 main、preload、renderer、Agent worker
  与 embedding worker 恢复视图。
- `app/package.alice-original.json`：发行版原始 package metadata。
- `docs/RECOVERY.md`：来源、架构、还原边界和验证记录。

工程没有复制 `~/.alice`。它不包含你原 Alice 的对话、模型密钥、登录信息或
master key。

## 启动独立客户端

```bash
cd /Users/circle/git/alice
npm install
npm install --prefix app
npm run verify
npm start
```

默认数据全部写入项目内的 `.runtime/`，不会与已安装 Alice 的本地数据库争用。
首次启动会出现 Alice 自己的存储位置和隐私选择页面。恢复版已绕过发送消息前的
米羊登录与生日门控；在设置中配置模型供应商后即可直接对话和调用工具。

隔离模式会自动映射 `/Users/circle/git/a2a4/backend/.env` 中的非敏感模型结构：

- 对话供应商：DeepSeek OpenAI-compatible endpoint；
- High / Low model：当前都为 `deepseek-chat`；
- 对话和子 Agent 使用 High，压缩、标题、分类、记忆与调度使用 Low；
- a2a4 的 DashScope `text-embedding-v4` 只作可视化参考，恢复版继续使用 Alice
  自带的本地向量索引，避免在未授权时复制第二套凭据。

打开「设置 → 模型」即可看到“A2A4 模型运行时”。Endpoint、High / Low model、
角色路由和调用策略都会直接呈现；DeepSeek API Key 由你在该面板填写，并通过 Alice
原有本机钥匙库存储。项目不会从 a2a4 的 `.env` 或备份文件复制、打印任何密钥。

恢复版不会连接 Alice/米羊旧云接口。启动脚本会把发行包中的旧服务地址替换为
不可解析的禁用地址，并在主进程、页面层和独立 Agent Worker 中拦截 Fetch、
HTTP(S)、Electron 网络栈、XHR、WebSocket、Beacon、自动更新与外链。依赖旧云
服务的功能会显示友好提示，且不会发送请求数据；DeepSeek 和用户主动配置的
第三方服务不受影响。启动和验收还会递归扫描全部活动代码与配置，发现旧域名残留
时自动清除或拒绝通过。

首次运行可能会：

- 下载/安装 Alice 自带 Python 环境所需的可选依赖；
- 请求日历、麦克风等系统权限；
- 创建名为 `Alice` 的系统日历；
- 访问你明确配置的模型服务；恢复版已禁用米羊模型组。

“独立”只表示本地数据隔离，不表示网络离线。

米羊模型组已从恢复版的选择器与模型路由中移除。若需要恢复发行版的强制登录行为，
可以执行：

```bash
npm run restore:login-gate
```

再次执行 `npm start` 会按恢复版默认重新应用绕过。

## 可选：打开原 Alice profile

```bash
cd /Users/circle/git/alice
npm run start:profile
```

该模式会在已安装 Alice 正在运行时拒绝启动。使用前请备份 `~/.alice`；macOS
安全存储兼容性仍可能依赖原应用签名身份。常规开发建议使用默认隔离模式。

## 恢复边界

已恢复发行包中的 JavaScript、原生模块和外置资源，并实测主窗口、Agent Runtime、
IPC/工具子系统、本地 embedding 模型与内置应用启动。无法精确恢复的是打包前已被
删除的信息：原 TypeScript/React 模块边界、原符号名、注释、source map、测试、
完整构建配置和 Git 历史；Miyang 服务器端实现也不在桌面包内。

自动更新、Alice/米羊账号云端能力和 macOS 正式签名身份不属于此开发启动器。
第三方模型能力仍取决于对应服务可用性与用户凭据。
