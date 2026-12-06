import hljs from 'highlight.js/lib/core'

import bash from 'highlight.js/lib/languages/bash'
import css from 'highlight.js/lib/languages/css'
import java from 'highlight.js/lib/languages/java'
import javascript from 'highlight.js/lib/languages/javascript'
import json from 'highlight.js/lib/languages/json'
import python from 'highlight.js/lib/languages/python'
import typescript from 'highlight.js/lib/languages/typescript'
import xml from 'highlight.js/lib/languages/xml'

hljs.registerLanguage('bash', bash)
hljs.registerLanguage('css', css)
hljs.registerLanguage('java', java)
hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('json', json)
hljs.registerLanguage('python', python)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('xml', xml)

/** 讲义里常用简写，统一映射到已注册的语法 */
const ALIASES = {
  js: 'javascript',
  ts: 'typescript',
  html: 'xml',
  sh: 'bash',
  shell: 'bash',
  py: 'python',
}

export function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

const SFC_BLOCK = /<(template|script|style)\b[^>]*>[\s\S]*?<\/\1>/g

/**
 * highlight.js 没有 vue 语法，这里把单文件组件按块拆开：
 * 标签本身当文本，template 用 xml，script 用 js，style 用 css。
 */
function highlightSfc(code) {
  let out = ''
  let last = 0

  for (const match of code.matchAll(SFC_BLOCK)) {
    const [block, name] = match
    out += escapeHtml(code.slice(last, match.index))

    const openEnd = block.indexOf('>') + 1
    const openTag = block.slice(0, openEnd)
    const inner = block.slice(openEnd, block.length - `</${name}>`.length)
    const lang = name === 'template' ? 'xml' : name === 'style' ? 'css' : 'javascript'

    out += `<span class="hljs-tag">${escapeHtml(openTag)}</span>`
    out += highlight(inner, lang)
    out += `<span class="hljs-tag">${escapeHtml(`</${name}>`)}</span>`

    last = match.index + block.length
  }

  return out + escapeHtml(code.slice(last))
}

/** 返回可直接 v-html 的高亮结果 */
export function highlight(code, lang = 'text') {
  if (typeof code !== 'string' || code === '') return ''

  const name = ALIASES[lang] ?? lang
  if (name === 'vue') return highlightSfc(code)

  if (!hljs.getLanguage(name)) return escapeHtml(code)

  try {
    return hljs.highlight(code, { language: name, ignoreIllegals: true }).value
  } catch {
    return escapeHtml(code)
  }
}
