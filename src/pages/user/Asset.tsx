import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { ArrowLeft, Wallet, TrendingUp, TrendingDown, Eye, EyeOff, Lock } from 'lucide-react'

interface CapitalFlowItem {
  id: number
  type: string
  title: string
  amount: number
  time: string
}

export default function Asset() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [showBalance, setShowBalance] = useState(true)
  const [filter, setFilter] = useState('全部')
  const [capitalFlow, setCapitalFlow] = useState<CapitalFlowItem[]>([])

  useEffect(() => {
    try {
      const saved = localStorage.getItem('user_capital_flow')
      if (saved) setCapitalFlow(JSON.parse(saved))
    } catch { /* ignore */ }
  }, [])

  if (!user) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <p className="text-muted-foreground">请先登录</p>
        <button onClick={() => navigate('/login')} className="mt-4 px-6 py-2 bg-[#003366] text-white rounded-lg">去登录</button>
      </div>
    )
  }

  const total = user.balance + user.holdValue
  const filtered = filter === '全部' ? capitalFlow : capitalFlow.filter(f => f.type === filter)

  return (
    <div className="pb-16 md:pb-4 max-w-lg mx-auto">
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center gap-3 px-4 py-3 bg-[#003366] text-white">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="font-semibold">资产钱包</h1>
      </div>

      <div className="pt-14 p-4 space-y-4">
        {/* Total Asset Card */}
        <div className="bg-gradient-to-br from-[#003366] to-[#004080] rounded-2xl p-5 text-white">
          <div className="flex items-center justify-between">
            <span className="text-white/70 text-sm">总资产</span>
            <button onClick={() => setShowBalance(!showBalance)}>
              {showBalance ? <Eye className="w-4 h-4 text-white/70" /> : <EyeOff className="w-4 h-4 text-white/70" />}
            </button>
          </div>
          <p className="text-2xl font-bold mt-2">{showBalance ? `¥${total.toLocaleString()}` : '****'}</p>
          <div className={`flex items-center gap-1 mt-1 text-sm ${user.todayProfit >= 0 ? 'text-red-300' : 'text-green-300'}`}>
            {user.todayProfit >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span>今日盈亏 {user.todayProfit >= 0 ? '+' : ''}¥{user.todayProfit.toLocaleString()}</span>
          </div>
        </div>

        {/* Detail Cards */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: '可用资金', value: user.balance, icon: Wallet },
            { label: '持仓市值', value: user.holdValue, icon: TrendingUp },
            { label: '冻结金额', value: user.frozen, icon: Lock },
            { label: '累计盈亏', value: user.totalProfit, icon: user.totalProfit >= 0 ? TrendingUp : TrendingDown },
          ].map(item => (
            <div key={item.label} className="bg-card border rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                <item.icon className="w-3.5 h-3.5" />
                {item.label}
              </div>
              <p className={`text-base font-bold mt-1 ${item.label === '累计盈亏' && item.value < 0 ? 'text-down' : ''}`}>
                ¥{item.value.toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="flex gap-3">
          <button onClick={() => navigate('/user/recharge')} className="flex-1 py-2.5 bg-[#003366] text-white rounded-xl text-sm font-medium">
            充值
          </button>
          <button onClick={() => navigate('/user/withdraw')} className="flex-1 py-2.5 border border-[#003366] text-[#003366] rounded-xl text-sm font-medium">
            提现
          </button>
        </div>

        {/* Capital Flow */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">资金流水</h3>
            <div className="flex gap-1">
              {['全部', '收入', '支出'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1 rounded-full text-xs ${filter === f ? 'bg-[#003366] text-white' : 'bg-muted text-muted-foreground'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          {capitalFlow.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground text-sm border rounded-xl">
              <p>暂无资金流水</p>
              <p className="text-xs mt-1">交易后将自动显示在此处</p>
            </div>
          ) : (
            <div className="space-y-2">
              {filtered.map(item => (
                <div key={item.id} className="bg-card border rounded-xl p-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.time}</p>
                  </div>
                  <span className={`text-sm font-semibold ${item.amount >= 0 ? 'text-up' : 'text-down'}`}>
                    {item.amount >= 0 ? '+' : ''}¥{Math.abs(item.amount).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
