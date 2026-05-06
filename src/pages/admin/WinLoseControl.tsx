import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { trpc } from '@/providers/trpc'
import { ArrowLeft, TrendingUp, TrendingDown, Users, Timer, Play, Square } from 'lucide-react'
import { addAdminLog } from './AdminLogs'

// 时间间隔选项（分钟）和对应的百分比
const INTERVAL_OPTIONS = [
  { min: 5, percent: 3 },
  { min: 10, percent: 6 },
  { min: 15, percent: 9 },
  { min: 20, percent: 12 },
  { min: 30, percent: 18 },
  { min: 60, percent: 36 },
]

export default function WinLoseControl() {
  const navigate = useNavigate()
  const [intervalIdx, setIntervalIdx] = useState(0) // 默认5分钟
  const [isAutoWin, setIsAutoWin] = useState(false)
  const [isAutoLose, setIsAutoLose] = useState(false)
  const [actionCount, setActionCount] = useState(0)
  const [nextTrigger, setNextTrigger] = useState('')
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const usersQuery = trpc.user.getAll.useQuery()
  const allUsers = usersQuery.data || []

  const { min: intervalMin, percent } = INTERVAL_OPTIONS[intervalIdx]
  const intervalMs = intervalMin * 60 * 1000

  // 自动刷新用户数据
  useEffect(() => {
    const timer = setInterval(() => usersQuery.refetch(), 3000)
    return () => clearInterval(timer)
  }, [usersQuery])

  // 倒计时显示
  useEffect(() => {
    if (!isAutoWin && !isAutoLose) {
      setNextTrigger('')
      return
    }
    const endTime = Date.now() + intervalMs
    countdownRef.current = setInterval(() => {
      const remaining = Math.max(0, endTime - Date.now())
      const m = Math.floor(remaining / 60000)
      const s = Math.floor((remaining % 60000) / 1000)
      setNextTrigger(`${m}分${s}秒后执行`)
      if (remaining <= 0) clearInterval(countdownRef.current!)
    }, 1000)
    return () => { if (countdownRef.current) clearInterval(countdownRef.current) }
  }, [isAutoWin, isAutoLose, intervalMin, intervalMs])

  // 自动赢/输定时器
  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    if (isAutoWin) {
      timerRef.current = setInterval(() => handleBulkWin(), intervalMs)
    } else if (isAutoLose) {
      timerRef.current = setInterval(() => handleBulkLose(), intervalMs)
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [isAutoWin, isAutoLose, intervalMs])

  // 计算用户的盈亏金额（持仓市值 × 百分比）
  const calcAmount = (user: any) => {
    const holdValue = user.holdValue || 0
    return Math.round(holdValue * percent / 100)
  }

  // 有持仓的用户
  const activeUsers = allUsers.filter((u: any) => (u.holdValue || 0) > 0)
  const totalHoldValue = activeUsers.reduce((sum: number, u: any) => sum + (u.holdValue || 0), 0)
  const totalWinAmount = Math.round(totalHoldValue * percent / 100)

  // 让用户赢
  const handleWin = useCallback((user: any) => {
    const amount = calcAmount(user)
    if (amount <= 0) return
    const records = JSON.parse(localStorage.getItem('admin_profit_loss_records') || '[]')
    records.unshift({
      id: Date.now(),
      userId: user.dbId || user.id,
      userName: user.name,
      type: '盈利',
      amount,
      percent: percent + '%',
      reason: `自动盈利（持仓¥${(user.holdValue || 0).toLocaleString()} × ${percent}%）`,
      time: new Date().toLocaleString(),
    })
    localStorage.setItem('admin_profit_loss_records', JSON.stringify(records))
    addAdminLog(`用户盈利 ¥${amount.toLocaleString()}`, user.name, '盈亏控制')
    setActionCount(c => c + 1)
  }, [percent])

  // 让用户亏
  const handleLose = useCallback((user: any) => {
    const amount = calcAmount(user)
    if (amount <= 0) return
    const records = JSON.parse(localStorage.getItem('admin_profit_loss_records') || '[]')
    records.unshift({
      id: Date.now(),
      userId: user.dbId || user.id,
      userName: user.name,
      type: '亏损',
      amount,
      percent: percent + '%',
      reason: `自动亏损（持仓¥${(user.holdValue || 0).toLocaleString()} × ${percent}%）`,
      time: new Date().toLocaleString(),
    })
    localStorage.setItem('admin_profit_loss_records', JSON.stringify(records))
    addAdminLog(`用户亏损 ¥${amount.toLocaleString()}`, user.name, '盈亏控制')
    setActionCount(c => c + 1)
  }, [percent])

  // 一键全部赢
  const handleBulkWin = useCallback(() => {
    activeUsers.forEach((u: any) => handleWin(u))
  }, [activeUsers, handleWin])

  // 一键全部亏
  const handleBulkLose = useCallback(() => {
    activeUsers.forEach((u: any) => handleLose(u))
  }, [activeUsers, handleLose])

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-[#003366] text-white">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="font-semibold">盈亏控制台</h1>
        {(isAutoWin || isAutoLose) && <span className="ml-auto text-xs bg-white/20 px-2 py-1 rounded-full">{nextTrigger}</span>}
      </div>

      <div className="p-4 max-w-7xl mx-auto space-y-4 pb-32">

        {/* 统计卡片 */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card border rounded-xl p-3 text-center">
            <p className="text-xs text-muted-foreground">持仓用户</p>
            <p className="text-xl font-bold text-[#003366]">{activeUsers.length}</p>
          </div>
          <div className="bg-card border rounded-xl p-3 text-center">
            <p className="text-xs text-muted-foreground">总持仓市值</p>
            <p className="text-lg font-bold">¥{totalHoldValue.toLocaleString()}</p>
          </div>
          <div className="bg-card border rounded-xl p-3 text-center">
            <p className="text-xs text-muted-foreground">{intervalMin}分钟盈亏额</p>
            <p className="text-lg font-bold text-amber-600">¥{totalWinAmount.toLocaleString()}</p>
          </div>
        </div>

        {/* 时间间隔选择 */}
        <div className="bg-card border rounded-xl p-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2"><Timer className="w-4 h-4" /> 时间间隔 & 盈亏比例</h3>
          <p className="text-xs text-muted-foreground mb-3">5分钟3%，10分钟6%，以此类推，最高60分钟36%</p>
          <div className="grid grid-cols-3 gap-2">
            {INTERVAL_OPTIONS.map((opt, idx) => (
              <button key={opt.min} onClick={() => { setIntervalIdx(idx); setIsAutoWin(false); setIsAutoLose(false) }}
                className={`py-3 rounded-xl text-sm font-medium transition-all ${
                  intervalIdx === idx ? 'bg-[#003366] text-white' : 'bg-muted text-muted-foreground'
                }`}>
                <div className="text-lg">{opt.min}分钟</div>
                <div className="text-xs opacity-80">{opt.percent}%</div>
              </button>
            ))}
          </div>
        </div>

        {/* 一键操作区 */}
        <div className="grid grid-cols-2 gap-3">
          {/* 一键全赢 */}
          <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <h3 className="font-semibold text-green-800">一键全赢</h3>
            </div>
            <p className="text-xs text-green-600 mb-3">
              {activeUsers.length} 人持仓，每人盈利 {percent}%（{intervalMin}分钟）
            </p>
            <button onClick={handleBulkWin}
              className="w-full py-3 bg-green-500 text-white rounded-xl font-bold text-lg hover:bg-green-600 active:scale-95 transition-all">
              + 全部盈利 {percent}%
            </button>
            {/* 连续赢 */}
            <button onClick={() => { setIsAutoLose(false); setIsAutoWin(!isAutoWin) }}
              className={`w-full mt-2 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-1 transition-all ${
                isAutoWin ? 'bg-green-600 text-white' : 'bg-green-100 text-green-700'
              }`}>
              {isAutoWin ? <><Square className="w-4 h-4" /> 停止连续赢</> : <><Play className="w-4 h-4" /> 连续赢（每{intervalMin}分钟{percent}%）</>}
            </button>
            {isAutoWin && (
              <p className="text-xs text-green-600 mt-1 text-center">● 运行中，已执行 {actionCount} 次</p>
            )}
          </div>

          {/* 一键全亏 */}
          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-5 h-5 text-red-600" />
              <h3 className="font-semibold text-red-800">一键全亏</h3>
            </div>
            <p className="text-xs text-red-600 mb-3">
              {activeUsers.length} 人持仓，每人亏损 {percent}%（{intervalMin}分钟）
            </p>
            <button onClick={handleBulkLose}
              className="w-full py-3 bg-red-500 text-white rounded-xl font-bold text-lg hover:bg-red-600 active:scale-95 transition-all">
              - 全部亏损 {percent}%
            </button>
            {/* 连续亏 */}
            <button onClick={() => { setIsAutoWin(false); setIsAutoLose(!isAutoLose) }}
              className={`w-full mt-2 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-1 transition-all ${
                isAutoLose ? 'bg-red-600 text-white' : 'bg-red-100 text-red-700'
              }`}>
              {isAutoLose ? <><Square className="w-4 h-4" /> 停止连续亏</> : <><Play className="w-4 h-4" /> 连续亏（每{intervalMin}分钟{percent}%）</>}
            </button>
            {isAutoLose && (
              <p className="text-xs text-red-600 mt-1 text-center">● 运行中，已执行 {actionCount} 次</p>
            )}
          </div>
        </div>

        {/* 用户列表 */}
        <div className="bg-card border rounded-xl overflow-hidden">
          <div className="px-4 py-3 bg-muted flex items-center justify-between">
            <h3 className="font-semibold text-sm flex items-center gap-2"><Users className="w-4 h-4" /> 持仓用户明细</h3>
            <span className="text-xs text-muted-foreground">点击单独控制</span>
          </div>
          {activeUsers.length === 0 ? (
            <div className="p-6 text-center text-muted-foreground text-sm">暂无持仓用户</div>
          ) : (
            <div className="divide-y">
              {activeUsers.map((user: any) => {
                const amount = calcAmount(user)
                return (
                  <div key={user.dbId || user.id} className="flex items-center justify-between px-4 py-3 hover:bg-muted/50">
                    <div>
                      <p className="font-medium text-sm">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.phone}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm">持仓 ¥{(user.holdValue || 0).toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">{intervalMin}分钟 {percent}% = ¥{amount.toLocaleString()}</p>
                    </div>
                    <div className="flex gap-1 ml-2">
                      <button onClick={() => handleWin(user)}
                        className="px-3 py-1.5 bg-green-500 text-white rounded-lg text-xs font-medium">
                        赢
                      </button>
                      <button onClick={() => handleLose(user)}
                        className="px-3 py-1.5 bg-red-500 text-white rounded-lg text-xs font-medium">
                        亏
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
