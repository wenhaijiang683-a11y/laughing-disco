import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { ArrowLeft } from 'lucide-react'
import { useEffect, useRef } from 'react'

const CS_CHANNEL_URL = 'https://47.238.145.221:1520/chat/index?channelId=cdc4155fe5b5433b8c4bc747935c64d6'

export default function Service() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const hasNavigated = useRef(false)

  // 拦截手机返回键/手势返回，确保直接返回SPA上一页
  useEffect(() => {
    const handlePopState = () => {
      if (hasNavigated.current) return
      hasNavigated.current = true
      window.removeEventListener('popstate', handlePopState)
      navigate(-1)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [navigate])

  const getChannelUrl = () => {
    const params = new URLSearchParams()
    params.set('channelId', 'cdc4155fe5b5433b8c4bc747935c64d6')
    if (user?.name) params.set('visitorName', user.name)
    if (user?.phone) params.set('visitorPhone', user.phone)
    if (user?.id) params.set('visitorId', user.id)
    return `${CS_CHANNEL_URL}&${params.toString()}`
  }

  return (
    <div className="h-[100dvh] flex flex-col bg-white">
      {/* 只保留返回键 */}
      <button
        onClick={() => navigate(-1)}
        className="shrink-0 flex items-center gap-2 px-4 py-2.5 bg-[#003366] text-white text-sm hover:bg-[#002855] active:bg-[#001a33] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        返回
      </button>

      {/* WB客服iframe */}
      <iframe
        src={getChannelUrl()}
        className="flex-1 w-full border-0"
        title="在线客服"
        allow="camera; microphone"
      />
    </div>
  )
}
