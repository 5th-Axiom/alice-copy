# Ripgrep Binaries

`core/tools/search.ts` 的 grep 工具优先使用这里的随包二进制，其次探测系统安装位置，
最后才回退到系统 `grep`。回退路径只有 POSIX 扩展正则，`\d` `\w` 等 PCRE 语法与
multiline 都不可用，所以这三份二进制必须齐全。

| 文件 | 平台 | 当前版本 | 说明 |
|---|---|---|---|
| `rg` | macOS | 15.2.0 | `lipo` 合成的 universal 二进制（x86_64 + arm64），带 PCRE2 |
| `rg-linux` | Linux x86_64 | 15.2.0 | static-pie，musl 构建，不依赖 glibc 版本 |
| `rg.exe` | Windows x86_64 | 14.x | 2024-09 入库 |

下载地址：https://github.com/BurntSushi/ripgrep/releases

## 升级步骤（macOS universal）

两个架构的包分别下载后用 `lipo` 合成，因为 `getBundledRg()` 在 darwin 上只找无后缀的 `rg`，
单架构二进制会让另一半用户静默退化到系统 `grep`。

```bash
V=15.2.0
B=https://github.com/BurntSushi/ripgrep/releases/download/$V
curl -fLO $B/ripgrep-$V-aarch64-apple-darwin.tar.gz
curl -fLO $B/ripgrep-$V-x86_64-apple-darwin.tar.gz
curl -fLO $B/ripgrep-$V-x86_64-unknown-linux-musl.tar.gz
# 逐个核对同名 .sha256 后再解包
for f in *.tar.gz; do tar xzf "$f"; done
lipo -create -output rg ripgrep-$V-aarch64-apple-darwin/rg ripgrep-$V-x86_64-apple-darwin/rg
cp ripgrep-$V-x86_64-unknown-linux-musl/rg rg-linux
chmod +x rg rg-linux
```

升级后记得更新上面表格里的版本号，并确认 `lipo -info rg` 同时列出 `x86_64` 与 `arm64`。

## 打包与签名

`electron-builder.yml` 的公共 `extraResources` 把整个目录复制到 `process.resourcesPath/ripgrep`，
三个平台的包都会带上全部三份文件。macOS 侧 `signIgnore` 按扩展名排除脚本与数据文件，
无后缀的 `rg` 会正常参与签名与公证，与 `resources/calendar/cal-query-darwin` 同一处理方式。
