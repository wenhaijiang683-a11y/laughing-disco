import { useState, useEffect, useCallback } from 'react'
import { checkAutoReply } from '@/utils/autoReply'

interface Message {
  id: number
  from: 'system' | 'user' | 'admin'
  content: string
  time: string
  userId: string
  read: boolean
  type?: string
  image?: string
}

const STORAGE_KEY = 'hkex_chat_messages'

export function useChatSync(userId: string, _role?: 'user' | 'admin') {
  const [messages, setMessages] = useState<Message[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    const all: Message[] = stored ? JSON.parse(stored) : []
    return all.filter(m => m.userId === userId)
  })

  // Listen for storage changes (cross-tab sync)
  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const stored = localStorage.getItem(STORAGE_KEY)
        const all: Message[] = stored ? JSON.parse(stored) : []
        setMessages(all.filter(m => m.userId === userId))
      }
    }
    window.addEventListener('storage', handler)
    return () => window.removeEventListener('storage', handler)
  }, [userId])

  // Periodic sync for same-tab
  useEffect(() => {
    const interval = setInterval(() => {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (!stored) return
      const all: Message[] = JSON.parse(stored)
      const myMessages = all.filter(m => m.userId === userId)
      if (myMessages.length !== messages.length) {
        setMessages(myMessages)
      }
    }, 500)
    return () => clearInterval(interval)
  }, [userId, messages.length])

  const sendMessage = useCallback((content: string, from: 'user' | 'admin') => {
    const now = new Date()
    const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
    const newMsg: Message = {
      id: Date.now(),
      from,
      content,
      time,
      userId,
      read: from === 'admin'
    }

    const stored = localStorage.getItem(STORAGE_KEY)
    const all: Message[] = stored ? JSON.parse(stored) : []
    const updated = [...all, newMsg]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    setMessages(prev => [...prev, newMsg])

    // 用户发送消息时，检查关键词自动回复
    if (from === 'user') {
      const autoReply = checkAutoReply(content)
      if (autoReply) {
        setTimeout(() => {
          const replyTime = `${new Date().getHours().toString().padStart(2, '0')}:${new Date().getMinutes().toString().padStart(2, '0')}`
          const replyMsg: Message = {
            id: Date.now(),
            from: 'admin',
            content: autoReply,
            time: replyTime,
            userId,
            read: false
          }
          const stored2 = localStorage.getItem(STORAGE_KEY)
          const all2: Message[] = stored2 ? JSON.parse(stored2) : []
          localStorage.setItem(STORAGE_KEY, JSON.stringify([...all2, replyMsg]))
          setMessages(prev => [...prev, replyMsg])
        }, 500)
      }
    }
  }, [userId])

  const markAsRead = useCallback(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return
    const all: Message[] = JSON.parse(stored)
    const updated = all.map(m => {
      if (m.userId === userId && m.from === 'user' && !m.read) {
        return { ...m, read: true }
      }
      return m
    })
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    setMessages(prev => prev.map(m => m.from === 'user' ? { ...m, read: true } : m))
  }, [userId])

  return { messages, sendMessage, markAsRead }
}

export function useAllChatMessages() {
  const [allMessages, setAllMessages] = useState<Record<string, Message[]>>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    const all: Message[] = stored ? JSON.parse(stored) : []
    const grouped: Record<string, Message[]> = {}
    all.forEach(m => {
      if (!grouped[m.userId]) grouped[m.userId] = []
      grouped[m.userId].push(m)
    })
    return grouped
  })

  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const stored = localStorage.getItem(STORAGE_KEY)
        const all: Message[] = stored ? JSON.parse(stored) : []
        const grouped: Record<string, Message[]> = {}
        all.forEach(m => {
          if (!grouped[m.userId]) grouped[m.userId] = []
          grouped[m.userId].push(m)
        })
        setAllMessages(grouped)
      }
    }
    window.addEventListener('storage', handler)
    return () => window.removeEventListener('storage', handler)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (!stored) return
      const all: Message[] = JSON.parse(stored)
      const grouped: Record<string, Message[]> = {}
      all.forEach(m => {
        if (!grouped[m.userId]) grouped[m.userId] = []
        grouped[m.userId].push(m)
      })
      setAllMessages(grouped)
    }, 500)
    return () => clearInterval(interval)
  }, [])

  const sendToUser = useCallback((userId: string, content: string) => {
    const now = new Date()
    const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
    const newMsg: Message = {
      id: Date.now(),
      from: 'admin',
      content,
      time,
      userId,
      read: true
    }
    const stored = localStorage.getItem(STORAGE_KEY)
    const all: Message[] = stored ? JSON.parse(stored) : []
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...all, newMsg]))
    setAllMessages(prev => ({
      ...prev,
      [userId]: [...(prev[userId] || []), newMsg]
    }))
  }, [])

  const unreadCount = (userId: string) => {
    const msgs = allMessages[userId] || []
    return msgs.filter(m => m.from === 'user' && !m.read).length
  }

  return { allMessages, sendToUser, unreadCount }
}

export const getUserMessages = (userId: string): Message[] => {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) return []
  const all: Message[] = JSON.parse(stored)
  return all.filter(m => m.userId === userId)
}

export const addSystemMessage = (userId: string, content: string) => {
  const now = new Date()
  const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
  const stored = localStorage.getItem(STORAGE_KEY)
  const all: Message[] = stored ? JSON.parse(stored) : []
  const newMsg: Message = {
    id: Date.now(),
    from: 'system',
    content,
    time,
    userId,
    read: false
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...all, newMsg]))
}
