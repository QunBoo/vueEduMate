import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import express from 'express'

const here = dirname(fileURLToPath(import.meta.url))
const readJson = (file) =>
  JSON.parse(readFileSync(join(here, 'data', file), 'utf8'))

const courses = readJson('courses.json')
const users = readJson('users.json')

const app = express()
app.use(express.json())

// 第 8 章之前先不管跨域，这里直接全放开
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  if (req.method === 'OPTIONS') {
    res.sendStatus(204)
    return
  }
  next()
})

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`)
  next()
})

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body ?? {}

  if (!username || !password) {
    res.status(400).json({ message: '用户名和密码都不能为空' })
    return
  }

  const user = users.find(
    (item) => item.username === username && item.password === password,
  )
  if (!user) {
    res.status(401).json({ message: '用户名或密码错误' })
    return
  }

  const { password: _password, ...profile } = user
  res.json({ token: `mock-token-${profile.username}`, user: profile })
})

app.get('/api/courses', (req, res) => {
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1)
  const size = Math.min(50, Math.max(1, Number.parseInt(req.query.size, 10) || 10))
  const keyword = String(req.query.keyword ?? '').trim().toLowerCase()

  const matched = keyword
    ? courses.filter((course) =>
        [course.title, course.teacher, course.category].some((field) =>
          field.toLowerCase().includes(keyword),
        ),
      )
    : courses

  const start = (page - 1) * size
  res.json({
    list: matched.slice(start, start + size),
    total: matched.length,
    page,
    size,
    pages: Math.ceil(matched.length / size),
  })
})

app.use('/api', (req, res) => {
  res.status(404).json({ message: `没有这个接口：${req.method} ${req.originalUrl}` })
})

const port = Number(process.env.PORT) || 5175
app.listen(port, () => {
  console.log(`EduAdmin mock server → http://localhost:${port}`)
  console.log('  POST /api/auth/login')
  console.log('  GET  /api/courses?page=1&size=10&keyword=vue')
})
