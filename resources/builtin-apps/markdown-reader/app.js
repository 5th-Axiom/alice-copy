/**
 * Markdown Reader — 纯前端阅读器
 * 通过 AliceFS 桥接读取本地文件，AliceStorage 持久化配置与进度
 *
 * Copyright (c) 2025 Miyang Tech (Zhuhai Hengqin) Co., Ltd.
 * MIT License
 */

;(function () {
  'use strict'

  /* ╔══════════════════════════════════════════════════════════╗
     ║  简易 Markdown → HTML 解析器                            ║
     ╚══════════════════════════════════════════════════════════╝ */
  const MD = {
    parse(src) {
      if (!src) return ''
      let html = this._escapeHtml(src)
      html = this._fencedCode(html)
      html = this._headings(html)
      html = this._hr(html)
      html = this._blockquote(html)
      html = this._table(html)
      html = this._lists(html)
      html = this._inline(html)
      html = this._paragraphs(html)
      return html
    },

    _escapeHtml(s) {
      return s
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
    },

    _fencedCode(s) {
      return s.replace(/^```(\w*)\n([\s\S]*?)^```$/gm, (_, lang, code) => {
        return `<pre><code class="language-${lang || 'text'}">${code.trimEnd()}</code></pre>`
      })
    },

    _headings(s) {
      return s.replace(/^(#{1,6})\s+(.+)$/gm, (_, hashes, text) => {
        const level = hashes.length
        const id = text.replace(/[^\w\u4e00-\u9fff]+/g, '-').replace(/^-|-$/g, '').toLowerCase()
        return `<h${level} id="${id}">${this._inlineOnly(text)}</h${level}>`
      })
    },

    _hr(s) {
      return s.replace(/^[-*_]{3,}\s*$/gm, '<hr>')
    },

    _blockquote(s) {
      return s.replace(/^(?:&gt;\s?.+\n?)+/gm, (block) => {
        const inner = block.replace(/^&gt;\s?/gm, '')
        return `<blockquote>${this._inline(inner).trim()}</blockquote>`
      })
    },

    _table(s) {
      return s.replace(/^(\|.+\|)\n(\|[-|: ]+\|)\n((?:\|.+\|\n?)+)/gm, (_, headerRow, _sep, bodyRows) => {
        const parseRow = (row) => row.replace(/^\||\|$/g, '').split('|').map(c => c.trim())
        const headers = parseRow(headerRow)
        const rows = bodyRows.trim().split('\n').map(parseRow)
        let html = '<table><thead><tr>'
        headers.forEach(h => { html += `<th>${this._inlineOnly(h)}</th>` })
        html += '</tr></thead><tbody>'
        rows.forEach(r => {
          html += '<tr>'
          r.forEach(c => { html += `<td>${this._inlineOnly(c)}</td>` })
          html += '</tr>'
        })
        html += '</tbody></table>'
        return html
      })
    },

    _lists(s) {
      // 无序列表
      s = s.replace(/^(?:[-*+]\s+.+\n?)+/gm, (block) => {
        const items = block.trim().split(/\n/).map(line =>
          `<li>${this._inlineOnly(line.replace(/^[-*+]\s+/, ''))}</li>`
        )
        return `<ul>${items.join('')}</ul>`
      })
      // 有序列表
      s = s.replace(/^(?:\d+\.\s+.+\n?)+/gm, (block) => {
        const items = block.trim().split(/\n/).map(line =>
          `<li>${this._inlineOnly(line.replace(/^\d+\.\s+/, ''))}</li>`
        )
        return `<ol>${items.join('')}</ol>`
      })
      return s
    },

    _inline(s) {
      return this._inlineOnly(s)
    },

    _inlineOnly(s) {
      // 行内代码（先处理，避免被其他规则干扰）
      s = s.replace(/`([^`]+)`/g, '<code>$1</code>')
      // 图片
      s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1">')
      // 链接
      s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      // 粗斜体
      s = s.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
      // 粗体
      s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      s = s.replace(/__(.+?)__/g, '<strong>$1</strong>')
      // 斜体
      s = s.replace(/\*(.+?)\*/g, '<em>$1</em>')
      s = s.replace(/_(.+?)_/g, '<em>$1</em>')
      // 删除线
      s = s.replace(/~~(.+?)~~/g, '<del>$1</del>')
      return s
    },

    _paragraphs(s) {
      return s.split(/\n{2,}/).map(block => {
        block = block.trim()
        if (!block) return ''
        if (/^<(h[1-6]|ul|ol|li|blockquote|pre|table|thead|tbody|tr|hr|img|div)/.test(block)) return block
        return `<p>${block.replace(/\n/g, '<br>')}</p>`
      }).join('\n')
    },
  }

  /* ╔══════════════════════════════════════════════════════════╗
     ║  自动滚屏 (requestAnimationFrame)                       ║
     ╚══════════════════════════════════════════════════════════╝ */
  class AutoScroll {
    constructor(scrollEl) {
      this.el = scrollEl
      this.running = false
      this.speedLevel = 3
      this.baseSpeed = 15
      this.mult = 1.6
      this.lastTime = 0
      this.rafId = null
      this.wasRunning = false
    }
    pxPerSec() { return this.baseSpeed * Math.pow(this.mult, this.speedLevel - 1) }
    start() {
      if (this.running) return
      this.running = true
      this.wasRunning = true
      this.lastTime = performance.now()
      this._loop()
    }
    stop() {
      if (!this.running) return
      this.running = false
      if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null }
    }
    toggle() { this.running ? this.stop() : this.start(); return this.running }
    isRunning() { return this.running }
    increaseSpeed() { if (this.speedLevel < 8) this.speedLevel++; return this.speedLevel }
    decreaseSpeed() { if (this.speedLevel > 1) this.speedLevel--; return this.speedLevel }
    getSpeed() { return this.speedLevel }
    resetPosition() { this.el.scrollTop = 0; this.lastTime = performance.now() }

    _loop() {
      if (!this.running) return
      const now = performance.now()
      const dt = now - this.lastTime
      this.lastTime = now
      const px = (this.pxPerSec() / 1000) * dt
      this.el.scrollBy(0, px)

      const maxScroll = this.el.scrollHeight - this.el.clientHeight
      if (this.el.scrollTop >= maxScroll - 2) {
        this.stop()
        window.dispatchEvent(new CustomEvent('scrollReachBottom'))
        return
      }
      this.rafId = requestAnimationFrame(() => this._loop())
    }
  }

  /* ╔══════════════════════════════════════════════════════════╗
     ║  数据层：书库管理 + 阅读进度                             ║
     ╚══════════════════════════════════════════════════════════╝ */
  const Storage = window.AliceStorage
  const FS = window.AliceFS

  function loadConfig() {
    try {
      const raw = Storage.getItem('config')
      return raw ? JSON.parse(raw) : {}
    } catch { return {} }
  }
  function saveConfig(cfg) { Storage.setItem('config', JSON.stringify(cfg)) }

  function getDirs() { return loadConfig().dirs || [] }
  function setDirs(dirs) { const c = loadConfig(); c.dirs = dirs; saveConfig(c) }

  function getReadingProgress(bookKey) {
    const raw = Storage.getItem(`progress_${bookKey}`)
    try { return raw ? JSON.parse(raw) : null } catch { return null }
  }
  function saveReadingProgress(bookKey, data) {
    Storage.setItem(`progress_${bookKey}`, JSON.stringify(data))
  }

  function getSettings() {
    try {
      const raw = Storage.getItem('reader_settings')
      return raw ? JSON.parse(raw) : { fontSize: 18, theme: 'light', width: 800 }
    } catch { return { fontSize: 18, theme: 'light', width: 800 } }
  }
  function saveSettings(s) { Storage.setItem('reader_settings', JSON.stringify(s)) }

  /* ╔══════════════════════════════════════════════════════════╗
     ║  书库视图控制器                                          ║
     ╚══════════════════════════════════════════════════════════╝ */
  class LibraryController {
    constructor() {
      this.books = []
      this.dirs = getDirs()
      this.grid = document.getElementById('booksGrid')
      this.empty = document.getElementById('emptyState')
      this.searchBox = document.getElementById('searchBox')
      this.searchInput = document.getElementById('searchInput')
      this.dirTags = document.getElementById('dirTags')

      document.getElementById('addDirBtn').addEventListener('click', () => this.addDir())
      this.searchInput.addEventListener('input', () => this.renderBooks())

      this.renderDirTags()
      this.scanAll()
    }

    async addDir() {
      if (!FS) { console.error('[Library] AliceFS not available'); return }
      console.log('[Library] selectDir...')
      const res = await FS.selectDir()
      console.log('[Library] selectDir result:', res)
      if (!res.ok || !res.path) return
      if (this.dirs.includes(res.path)) return
      this.dirs.push(res.path)
      setDirs(this.dirs)
      this.renderDirTags()
      await this.scanAll()
    }

    removeDir(path) {
      this.dirs = this.dirs.filter(d => d !== path)
      setDirs(this.dirs)
      this.renderDirTags()
      this.scanAll()
    }

    renderDirTags() {
      this.dirTags.innerHTML = ''
      this.dirs.forEach(dir => {
        const tag = document.createElement('div')
        tag.className = 'dir-tag'
        const shortName = dir.split('/').filter(Boolean).slice(-2).join('/')
        tag.innerHTML = `<span class="dir-tag-name" title="${dir}">${shortName}</span>`
        const removeBtn = document.createElement('button')
        removeBtn.className = 'dir-tag-remove'
        removeBtn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
        removeBtn.addEventListener('click', (e) => { e.stopPropagation(); this.removeDir(dir) })
        tag.appendChild(removeBtn)
        this.dirTags.appendChild(tag)
      })
    }

    async scanAll() {
      if (!FS) { console.warn('[Library] AliceFS not available, cannot scan'); return }
      this.books = []
      console.log('[Library] scanAll start, dirs:', this.dirs)
      for (const dir of this.dirs) {
        console.log('[Library] listing dir:', dir)
        const res = await FS.listDir(dir)
        console.log('[Library] listDir result:', JSON.stringify(res).slice(0, 500))
        if (!res.ok || !res.entries) { console.warn('[Library] listDir failed for', dir, res.error); continue }
        const entries = res.entries || []

        // 策略 1：目录本身直接包含 .md 文件 → 整个目录就是一本书
        const topMdFiles = entries.filter(e => !e.isDir && e.name.endsWith('.md'))
        if (topMdFiles.length > 0) {
          // 优先从 README.md 的 # 标题提取书名，否则 fallback 到目录名
          let bookName = dir.split('/').filter(Boolean).pop() || dir
          const readmeEntry = topMdFiles.find(f => f.name.toLowerCase() === 'readme.md')
          if (readmeEntry && FS) {
            try {
              const readmeRes = await FS.readFile(dir + '/' + readmeEntry.name)
              if (readmeRes.ok && readmeRes.content) {
                const titleMatch = readmeRes.content.match(/^#\s+(.+)/m)
                if (titleMatch) bookName = titleMatch[1].trim()
              }
            } catch {}
          }
          console.log('[Library] found book (self):', bookName, topMdFiles.length, 'chapters')
          const progress = getReadingProgress(bookName)
          this.books.push({
            name: bookName,
            path: dir,
            chapterCount: topMdFiles.length,
            chapters: topMdFiles.map(f => f.name).sort(),
            lastChapter: progress?.chapter || 0,
          })
        }

        // 策略 2：子文件夹里含 .md → 每个子文件夹视为一本书（书库模式）
        for (const entry of entries) {
          if (!entry.isDir || entry.name.startsWith('.')) continue
          const sub = await FS.listDir(entry.path)
          if (!sub.ok) continue
          const mdFiles = (sub.entries || []).filter(e => !e.isDir && e.name.endsWith('.md'))
          if (mdFiles.length === 0) continue
          // 优先从 README.md 的 # 标题提取书名
          let subBookName = entry.name
          const subReadme = mdFiles.find(f => f.name.toLowerCase() === 'readme.md')
          if (subReadme && FS) {
            try {
              const readmeRes = await FS.readFile(entry.path + '/' + subReadme.name)
              if (readmeRes.ok && readmeRes.content) {
                const titleMatch = readmeRes.content.match(/^#\s+(.+)/m)
                if (titleMatch) subBookName = titleMatch[1].trim()
              }
            } catch {}
          }
          console.log('[Library] found book (sub):', subBookName, mdFiles.length, 'chapters')
          const progress = getReadingProgress(subBookName)
          this.books.push({
            name: subBookName,
            path: entry.path,
            chapterCount: mdFiles.length,
            chapters: mdFiles.map(f => f.name).sort(),
            lastChapter: progress?.chapter || 0,
          })
        }
      }
      console.log('[Library] scanAll done, found', this.books.length, 'books')
      this.books.sort((a, b) => a.name.localeCompare(b.name, 'zh'))
      this.renderBooks()

      // 自动打开指定书籍（由 novel_write 写入 autoOpenBook 触发）
      const autoOpen = Storage.getItem('autoOpenBook')
      if (autoOpen) {
        Storage.removeItem('autoOpenBook')
        const target = this.books.find(b => b.path === autoOpen)
        if (target) {
          console.log('[Library] autoOpen:', target.name)
          app.openBook(target)
        }
      }
    }

    renderBooks() {
      const query = this.searchInput.value.trim().toLowerCase()
      const filtered = query
        ? this.books.filter(b => b.name.toLowerCase().includes(query))
        : this.books

      this.grid.innerHTML = ''
      this.empty.style.display = filtered.length ? 'none' : 'flex'
      this.searchBox.style.display = this.books.length > 0 ? 'flex' : 'none'

      filtered.forEach(book => {
        const card = document.createElement('div')
        card.className = 'book-card'
        const progressPct = book.chapterCount > 0 && book.lastChapter > 0
          ? Math.round((book.lastChapter / book.chapterCount) * 100)
          : 0
        card.innerHTML = `
          <div class="book-card-icon">📚</div>
          <div class="book-card-title">${book.name}</div>
          <div class="book-card-meta">
            <span>${book.chapterCount} 章</span>
            ${progressPct > 0 ? `<span>已读 ${progressPct}%</span>` : ''}
          </div>
          ${progressPct > 0 ? `<div class="book-card-progress"><div class="book-card-progress-fill" style="width:${progressPct}%"></div></div>` : ''}
        `
        card.addEventListener('click', () => app.openBook(book))
        this.grid.appendChild(card)
      })
    }
  }

  /* ╔══════════════════════════════════════════════════════════╗
     ║  阅读器控制器                                            ║
     ╚══════════════════════════════════════════════════════════╝ */
  class ReaderController {
    constructor() {
      this.book = null
      this.chapters = []
      this.currentChapter = 0
      this.totalChapters = 0
      this.loadedChapters = new Set()
      this.settings = getSettings()

      this.contentEl = document.getElementById('markdownContent')
      this.contentContainer = document.getElementById('contentContainer')
      this.contentWrapper = document.querySelector('.content-wrapper')
      this.chapterInfo = document.getElementById('chapterInfo')
      this.bookTitleEl = document.getElementById('bookTitle')
      this.progressFill = document.getElementById('progressFill')
      this.playPauseBtn = document.getElementById('playPauseBtn')
      this.playIcon = document.getElementById('playIcon')
      this.pauseIcon = document.getElementById('pauseIcon')
      this.speedDisplay = document.getElementById('speedDisplay')
      this.header = document.getElementById('readerHeader')
      this.tocSidebar = document.getElementById('tocSidebar')
      this.tocOverlay = document.getElementById('tocOverlay')
      this.tocList = document.getElementById('tocList')
      this.settingsPanel = document.getElementById('settingsPanel')

      this.autoScroll = new AutoScroll(this.contentWrapper)
      this._bindEvents()
      this.applySettings()
    }

    _bindEvents() {
      document.getElementById('backBtn').addEventListener('click', () => app.showLibrary())
      document.getElementById('playPauseBtn').addEventListener('click', () => this._toggleAutoScroll())
      document.getElementById('speedUpBtn').addEventListener('click', () => { this.autoScroll.increaseSpeed(); this._updateSpeedDisplay() })
      document.getElementById('speedDownBtn').addEventListener('click', () => { this.autoScroll.decreaseSpeed(); this._updateSpeedDisplay() })
      document.getElementById('prevChapterBtn').addEventListener('click', () => this.loadChapter(this.currentChapter - 1))
      document.getElementById('nextChapterBtn').addEventListener('click', () => this.loadChapter(this.currentChapter + 1))

      // 目录
      document.getElementById('tocBtn').addEventListener('click', () => this._toggleToc(true))
      document.getElementById('tocCloseBtn').addEventListener('click', () => this._toggleToc(false))
      this.tocOverlay.addEventListener('click', () => this._toggleToc(false))

      // 设置
      document.getElementById('settingsBtn').addEventListener('click', (e) => {
        e.stopPropagation()
        this.settingsPanel.classList.toggle('show')
      })
      this.settingsPanel.addEventListener('click', e => e.stopPropagation())
      document.addEventListener('click', (e) => {
        if (this.settingsPanel.classList.contains('show') && !this.settingsPanel.contains(e.target)) {
          this.settingsPanel.classList.remove('show')
        }
      })

      // 字体
      document.getElementById('fontSizeUp').addEventListener('click', (e) => { e.stopPropagation(); if (this.settings.fontSize < 28) { this.settings.fontSize += 2; this.applySettings(); saveSettings(this.settings) } })
      document.getElementById('fontSizeDown').addEventListener('click', (e) => { e.stopPropagation(); if (this.settings.fontSize > 12) { this.settings.fontSize -= 2; this.applySettings(); saveSettings(this.settings) } })

      // 主题
      document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation()
          document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'))
          btn.classList.add('active')
          this.settings.theme = btn.dataset.theme
          this.applySettings()
          saveSettings(this.settings)
        })
      })

      // 宽度
      document.getElementById('widthUp').addEventListener('click', (e) => { e.stopPropagation(); if (this.settings.width < 1200) { this.settings.width += 50; this.applySettings(); saveSettings(this.settings) } })
      document.getElementById('widthDown').addEventListener('click', (e) => { e.stopPropagation(); if (this.settings.width > 500) { this.settings.width -= 50; this.applySettings(); saveSettings(this.settings) } })

      // 自动追加下一章
      window.addEventListener('scrollReachBottom', () => this._handleReachBottom())

      // 滚动进度 + 智能交互
      let hideTimer = null
      let resumeTimer = null
      let wasAutoScrolling = false

      this.contentWrapper.addEventListener('scroll', () => {
        this._updateProgress()

        if (this.autoScroll.isRunning()) return
        this.header.classList.remove('hidden')
        clearTimeout(hideTimer)
        clearTimeout(resumeTimer)

        if (wasAutoScrolling || this.autoScroll.wasRunning) {
          wasAutoScrolling = true
          resumeTimer = setTimeout(() => {
            if (wasAutoScrolling) {
              this.autoScroll.start()
              this._updatePlayBtn()
              wasAutoScrolling = false
              hideTimer = setTimeout(() => this.header.classList.add('hidden'), 3000)
            }
          }, 2000)
        }
      })

      this.contentWrapper.addEventListener('wheel', () => {
        if (this.autoScroll.isRunning()) {
          this.autoScroll.stop()
          this._updatePlayBtn()
          wasAutoScrolling = true
          this.header.classList.remove('hidden')
          clearTimeout(resumeTimer)
          clearTimeout(hideTimer)
          resumeTimer = setTimeout(() => {
            this.autoScroll.start()
            this._updatePlayBtn()
            wasAutoScrolling = false
            hideTimer = setTimeout(() => this.header.classList.add('hidden'), 3000)
          }, 2000)
        }
      }, { passive: true })

      // 定期保存进度
      this._saveInterval = setInterval(() => this._saveProgress(), 5000)
    }

    open(book) {
      this.book = book
      this.chapters = book.chapters
      this.totalChapters = this.chapters.length
      this.loadedChapters.clear()
      this.bookTitleEl.textContent = book.name
      this.autoScroll.wasRunning = false

      const progress = getReadingProgress(book.name)
      const startChapter = (progress?.chapter && progress.chapter >= 1 && progress.chapter <= this.totalChapters)
        ? progress.chapter : 1

      this._buildToc()
      this.loadChapter(startChapter)
      this._updateSpeedDisplay()

      // 恢复滚动位置
      if (progress?.scroll) {
        setTimeout(() => { this.contentWrapper.scrollTop = progress.scroll }, 300)
      }
    }

    async loadChapter(idx, append = false) {
      if (idx < 1 || idx > this.totalChapters) return
      if (!FS) return

      if (!append) {
        this.autoScroll.stop()
        this._updatePlayBtn()
        this.contentEl.innerHTML = '<div class="loading">正在加载</div>'
        this.loadedChapters.clear()
      }

      const filename = this.chapters[idx - 1]
      const filePath = this.book.path + '/' + filename
      const res = await FS.readFile(filePath)

      if (!res.ok) {
        if (!append) this.contentEl.innerHTML = `<div class="error">加载失败: ${res.error || '未知错误'}</div>`
        return
      }

      const htmlContent = MD.parse(res.content || '')
      this.currentChapter = idx
      this.loadedChapters.add(idx)

      if (append) {
        const sep = document.createElement('div')
        sep.className = 'chapter-divider'
        sep.innerHTML = `<span class="chapter-divider-text">第 ${idx} 章</span>`
        const div = document.createElement('div')
        div.className = 'chapter-content'
        div.dataset.chapter = idx
        div.innerHTML = htmlContent
        this.contentEl.appendChild(sep)
        this.contentEl.appendChild(div)
      } else {
        this.contentEl.innerHTML = `<div class="chapter-content" data-chapter="${idx}">${htmlContent}</div>`
        this.autoScroll.resetPosition()
      }

      this._updateUI()
      this._saveProgress()
    }

    _buildToc() {
      this.tocList.innerHTML = ''
      this.chapters.forEach((filename, i) => {
        const btn = document.createElement('button')
        btn.className = 'toc-item'
        const title = filename.replace(/\.md$/i, '')
        btn.innerHTML = `<span class="toc-item-idx">${i + 1}</span>${title}`
        btn.addEventListener('click', () => { this._toggleToc(false); this.loadChapter(i + 1) })
        this.tocList.appendChild(btn)
      })
    }

    _toggleToc(show) {
      this.tocSidebar.classList.toggle('show', show)
      this.tocOverlay.classList.toggle('show', show)
      if (show) this._highlightTocItem()
    }

    _highlightTocItem() {
      this.tocList.querySelectorAll('.toc-item').forEach((el, i) => {
        el.classList.toggle('active', i === this.currentChapter - 1)
      })
      const active = this.tocList.querySelector('.toc-item.active')
      if (active) active.scrollIntoView({ block: 'center', behavior: 'smooth' })
    }

    _toggleAutoScroll() {
      const isNow = this.autoScroll.toggle()
      this._updatePlayBtn()
      if (isNow) {
        setTimeout(() => this.header.classList.add('hidden'), 3000)
      } else {
        this.header.classList.remove('hidden')
      }
    }

    _updatePlayBtn() {
      const on = this.autoScroll.isRunning()
      this.playIcon.style.display = on ? 'none' : 'block'
      this.pauseIcon.style.display = on ? 'block' : 'none'
    }

    _updateSpeedDisplay() {
      this.speedDisplay.textContent = this.autoScroll.getSpeed()
      document.getElementById('speedDownBtn').disabled = this.autoScroll.getSpeed() <= 1
      document.getElementById('speedUpBtn').disabled = this.autoScroll.getSpeed() >= 8
    }

    _updateUI() {
      this.chapterInfo.textContent = `${this.currentChapter} / ${this.totalChapters}`
      document.getElementById('prevChapterBtn').disabled = this.currentChapter <= 1
      document.getElementById('nextChapterBtn').disabled = this.currentChapter >= this.totalChapters
      this._updateProgress()
    }

    _updateProgress() {
      if (!this.contentWrapper) return
      const scrollTop = this.contentWrapper.scrollTop
      const scrollHeight = this.contentWrapper.scrollHeight - this.contentWrapper.clientHeight
      const pct = scrollHeight > 0 ? Math.min(100, (scrollTop / scrollHeight) * 100) : 0
      this.progressFill.style.width = pct + '%'
    }

    async _handleReachBottom() {
      const next = this.currentChapter + 1
      if (next <= this.totalChapters && !this.loadedChapters.has(next)) {
        await this.loadChapter(next, true)
        setTimeout(() => { this.autoScroll.start(); this._updatePlayBtn() }, 200)
      }
    }

    _saveProgress() {
      if (!this.book || this.currentChapter < 1) return
      saveReadingProgress(this.book.name, {
        chapter: this.currentChapter,
        scroll: this.contentWrapper.scrollTop,
        timestamp: Date.now(),
      })
    }

    applySettings() {
      this.contentEl.style.fontSize = this.settings.fontSize + 'px'
      document.getElementById('fontSizeDisplay').textContent = this.settings.fontSize + 'px'
      document.body.className = 'theme-' + this.settings.theme
      if (this.contentContainer) this.contentContainer.style.maxWidth = this.settings.width + 'px'
      document.getElementById('widthDisplay').textContent = this.settings.width + 'px'
      document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.theme === this.settings.theme)
      })
    }

    destroy() {
      this._saveProgress()
      this.autoScroll.stop()
      clearInterval(this._saveInterval)
    }
  }

  /* ╔══════════════════════════════════════════════════════════╗
     ║  App Controller (视图路由)                               ║
     ╚══════════════════════════════════════════════════════════╝ */
  class App {
    constructor() {
      this.libraryView = document.getElementById('libraryView')
      this.readerView = document.getElementById('readerView')
      this.library = new LibraryController()
      this.reader = new ReaderController()
    }

    showLibrary() {
      this.reader.autoScroll.stop()
      this.reader._updatePlayBtn()
      this.reader._saveProgress()
      this.readerView.classList.remove('active')
      this.libraryView.classList.add('active')
      this.library.scanAll()
    }

    openBook(book) {
      this.libraryView.classList.remove('active')
      this.readerView.classList.add('active')
      this.reader.open(book)
    }
  }

  /* ── 启动 ── */
  let app
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { app = new App() })
  } else {
    app = new App()
  }
  window._mdReaderApp = app
})()
