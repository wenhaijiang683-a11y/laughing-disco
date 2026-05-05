import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { Users, DollarSign, TrendingUp, Clock, ArrowLeft, Zap, BarChart3, Settings, Shield, RefreshCw } from 'lucide-react'
import { getAllUsers, getRechargeRecords, getWithdrawRecords } from '../../utils/userData'

function AdminNavLink({ to, children, className }: { to: string; children: React.ReactNode; className?: string }) {
  return (
    <Link to={to} className={className} onClick={(e) => { e.stopPropagation() }}>
      {children}
    </Link>
  )
}

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    totalUsers: 0,
    onlineUsers: 0,
    todayReg: 0,
    totalRecharge: 0,
    totalWithdraw: 0,
    platformProfit: 0,
  })
  const [pendingItems, setPendingItems] = useState([
    { label: '待审核实名', count: 0, path: '/admin/auth-review' },
    { label: '待审核绑卡', count: 0, path: '/admin/bank-review' },
    { label: '待审核充值', count: 0, path: '/admin/recharge' },
    { label: '待审核提现', count: 0, path: '/admin/withdraw' },
  ])

  const refreshStats = useCallback(() => {
    const users = getAllUsers()
    const rechargeRecords = getRechargeRecords()
    const withdrawRecords = getWithdrawRecords()
    const today = new Date().toISOString().slice(0, 10)
    // 兼容各种日期格式比较
    const todayRegCount = users.filter(u => {
      if (!u.regTime || u.regTime === '-') return false
      const regDate = new Date(u.regTime).toISOString().slice(0, 10)
      return regDate === today
    }).length

    setStats({
      totalUsers: users.length,
      onlineUsers: users.filter(u => u.isOnline).length,
      todayReg: todayRegCount,
      totalRecharge: rechargeRecords.filter(r => r.status === '已到账').reduce((s, r) => s + r.amount, 0),
      totalWithdraw: withdrawRecords.filter(r => r.status === '已放款').reduce((s, r) => s + r.amount, 0),
      platformProfit: 0,
    })

    setPendingItems([
      { label: '待审核实名', count: 0, path: '/admin/auth-review' },
      { label: '待审核绑卡', count: 0, path: '/admin/bank-review' },
      { label: '待审核充值', count: rechargeRecords.filter(r => r.status === '审核中').length, path: '/admin/recharge' },
      { label: '待审核提现', count: withdrawRecords.filter(r => r.status === '审核中').length, path: '/admin/withdraw' },
    ])
  }, [])

  useEffect(() => {
    refreshStats()

    // 监听localStorage变化
    const handleStorage = (e: StorageEvent) => {
      if (e.key?.startsWith('hkex_') || e.key?.startsWith('reg_') || e.key === 'user_data') {
        refreshStats()
      }
    }
    window.addEventListener('storage', handleStorage)

    // 页面重新可见时刷新
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') refreshStats()
    }
    document.addEventListener('visibilitychange', handleVisibility)

    // 定时刷新兜底
    const timer = setInterval(refreshStats, 3000)

    return () => {
      window.removeEventListener('storage', handleStorage)
      document.removeEventListener('visibilitychange', handleVisibility)
      clearInterval(timer)
    }
  }, [refreshStats])

  const statCards = [
    { label: '注册用户', value: stats.totalUsers.toString(), icon: Users, color: 'bg-blue-500' },
    { label: '在线用户', value: stats.onlineUsers.toString(), icon: Zap, color: 'bg-purple-500' },
    { label: '今日注册', value: stats.todayReg.toString(), icon: Users, color: 'bg-green-500' },
    { label: '充值总额', value: '¥' + stats.totalRecharge.toLocaleString(), icon: DollarSign, color: 'bg-amber-500' },
    { label: '提现总额', value: '¥' + stats.totalWithdraw.toLocaleString(), icon: DollarSign, color: 'bg-rose-500' },
    { label: '平台盈亏', value: '¥' + stats.platformProfit.toLocaleString(), icon: TrendingUp, color: 'bg-emerald-500' },
  ]

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center gap-3 px-4 py-3 bg-[#003366] text-white">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="font-semibold">数据看板</h1>
        <button onClick={refreshStats} className="ml-auto p-1.5 hover:bg-white/10 rounded-lg transition-colors" title="刷新数据">
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      <div className="pt-14 p-4 max-w-7xl mx-auto space-y-4">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {statCards.map(s => (
            <div key={s.label} className="bg-card border rounded-xl p-4">
              <div className={`w-8 h-8 ${s.color} rounded-lg flex items-center justify-center`}>
                <s.icon className="w-4 h-4 text-white" />
              </div>
              <p className="text-2xl font-bold mt-2">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Pending Review */}
        <div className="bg-card border rounded-xl p-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-500" /> 待审核事项
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {pendingItems.map(item => (
              <AdminNavLink
                key={item.label}
                to={item.path}
                className="p-3 bg-muted rounded-lg text-left hover:bg-[#003366]/10 transition-colors block"
              >
                <p className="text-2xl font-bold text-[#003366]">{item.count}</p>
                <p className="text-xs text-muted-foreground mt-1">{item.label}</p>
              </AdminNavLink>
            ))}
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="bg-card border rounded-xl p-4">
          <h3 className="font-semibold mb-3">功能导航</h3>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
            {[
              { label: '股票管理', icon: BarChart3, path: '/admin/stocks', color: 'bg-blue-500' },
              { label: '用户管理', icon: Users, path: '/admin/users', color: 'bg-green-500' },
              { label: '实名审核', icon: Shield, path: '/admin/auth-review', color: 'bg-amber-500' },
              { label: '系统设置', icon: Settings, path: '/admin/settings', color: 'bg-gray-500' },
            ].map(item => (
              <AdminNavLink key={item.label} to={item.path}
                className="flex flex-col items-center gap-1.5 p-3 bg-muted rounded-lg hover:bg-[#003366]/10 transition-colors">
                <div className={`w-8 h-8 ${item.color} rounded-lg flex items-center justify-center`}>
                  <item.icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-[10px] text-muted-foreground">{item.label}</span>
              </AdminNavLink>
            ))}
          </div>
        </div>

        {/* No Data Hint */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center">
          <p className="text-sm text-amber-800">数据统计基于真实用户操作</p>
          <p className="text-xs text-amber-600 mt-1">有用户注册、充值、提现后，此处将自动更新</p>
        </div>
      </div>
    </div>
  )
}
