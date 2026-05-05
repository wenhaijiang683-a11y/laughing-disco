import React, { createContext, useContext, useState, useCallback } from 'react'
import { syncCurrentUserToDB } from '../utils/userData'

export interface User {
  id: string
  name: string
  phone: string
  avatar: string
  password: string
  balance: number
  holdValue: number
  frozen: number
  totalProfit: number
  todayProfit: number
  points: number
  isRealName: boolean
  isBankBound: boolean
}

export interface Admin {
  username: string
  name: string
  role: 'superadmin'
}

interface AuthContextType {
  user: User | null
  admin: Admin | null
  login: (phone: string, password: string) => boolean
  adminLogin: (username: string, password: string) => boolean
  logout: () => void
  adminLogout: () => void
  updateUser: (u: Partial<User>) => void
}

// 新用户初始状态 - 余额为0、未认证、无银行卡
const createNewUser = (phone: string, name: string, password: string): User => ({
  id: 'U' + Date.now().toString().slice(-5),
  name: name || '用户' + phone.slice(-4),
  phone: phone,
  avatar: '',
  password: password,
  balance: 0,
  holdValue: 0,
  frozen: 0,
  totalProfit: 0,
  todayProfit: 0,
  points: 0,
  isRealName: false,
  isBankBound: false,
})

const Context = createContext<AuthContextType>({
  user: null, admin: null, login: () => false, adminLogin: () => false, logout: () => {}, adminLogout: () => {}, updateUser: () => {}
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // 初始化时读取已有用户数据
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user_data')
    return saved ? JSON.parse(saved) : null
  })
  const [admin, setAdmin] = useState<Admin | null>(() => {
    const token = localStorage.getItem('admin_token')
    return token ? { username: 'whxj', name: '超级管理员', role: 'superadmin' } : null
  })

  const login = useCallback((phone: string, password: string) => {
    if (!phone || !password) return false

    // 优先读取已存在的user_data（保留头像、昵称等更改）
    const savedData = localStorage.getItem('user_data')
    let newUser: User

    if (savedData) {
      const parsed = JSON.parse(savedData)
      // 如果已有数据的手机号匹配，直接恢复
      if (parsed.phone === phone) {
        newUser = { ...parsed }
      } else {
        // 手机号不同但有注册记录
        const regData = localStorage.getItem('reg_' + phone)
        if (regData) {
          const reg = JSON.parse(regData)
          newUser = { ...createNewUser(phone, reg.name, reg.password || password), name: reg.name || parsed.name, avatar: parsed.avatar || '' }
        } else {
          newUser = createNewUser(phone, '', password)
        }
      }
    } else {
      // 全新用户
      const regData = localStorage.getItem('reg_' + phone)
      if (regData) {
        const parsed = JSON.parse(regData)
        newUser = createNewUser(phone, parsed.name, parsed.password || password)
      } else {
        // 直接登录（兼容模式）
        newUser = createNewUser(phone, '', password)
      }
    }

    localStorage.setItem('user_token', 'token_' + Date.now())
    localStorage.setItem('user_data', JSON.stringify(newUser))
    setUser(newUser)
    // 同步到统一用户数据库
    syncCurrentUserToDB()
    return true
  }, [])

  const adminLogin = useCallback((username: string, password: string) => {
    if (username === 'whxj' && password === 'FF888999') {
      localStorage.setItem('admin_token', 'admin_' + Date.now())
      setAdmin({ username: 'whxj', name: '超级管理员', role: 'superadmin' })
      return true
    }
    return false
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('user_token')
    setUser(null)
  }, [])

  const adminLogout = useCallback(() => {
    localStorage.removeItem('admin_token')
    setAdmin(null)
  }, [])

  const updateUser = useCallback((u: Partial<User>) => {
    setUser(prev => {
      if (!prev) return null
      const updated = { ...prev, ...u }
      localStorage.setItem('user_data', JSON.stringify(updated))
      // 同步到统一用户数据库
      syncCurrentUserToDB()
      return updated
    })
  }, [])

  return (
    <Context.Provider value={{ user, admin, login, adminLogin, logout, adminLogout, updateUser }}>
      {children}
    </Context.Provider>
  )
}

export const useAuth = () => useContext(Context)
