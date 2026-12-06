/**
 * 讲义里的代码统一用 "\n" 表示换行，避免在 Markdown 属性里被换行号截断。
 * 这里还原成真实换行，并去掉首尾空行。
 *
 * 注意：如果示例代码本身要出现字面量 \n（例如讲解字符串转义），
 * 请改用模板字符串写作，不要走这个函数。
 */
export function toCode(value) {
  if (typeof value !== 'string') return ''
  return value.replace(/\\n/g, '\n').replace(/^\n+|\n+$/g, '')
}
