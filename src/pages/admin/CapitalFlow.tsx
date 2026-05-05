import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Download, Search } from 'lucide-react'

interface FlowItem {
  id: number
  type: string
  title: string
  amount: number
  time: string
}

export default function AdminCapitalFlow() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState('全部')
  const [search, setSearch] = useState('')
  const [flows, setFlows] = useState<FlowItem[]>([])

  useEffect(() => {
    try {
      const saved = localStorage.getItem('user_capital_flow')
      if (saved) setFlows(JSON.parse(saved))
    } catch { /* ignore */ }
  }, [])

  const filtered = flows.filter(f => {
    if (filter !== '全部' && f.type !== filter) return false
    if (search && !f.title.includes(search)) return false
    return true
  })

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center gap-3 px-4 py-3 bg-[#003366] text-white">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="font-semibold">资金流水</h1>
      </div>
      <div className="pt-14 p-4 max-w-7xl mx-auto space-y-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="搜索流水" className="w-full pl-9 pr-4 py-2 bg-card border rounded-lg text-sm outline-none" />
          </div>
          <button onClick={() => alert('导出CSV')} className="px-3 py-2 bg-card border rounded-lg text-sm flex items-center gap-1"><Download className="w-4 h-4" /> 导出</button>
        </div>
        <div className="flex gap-1 bg-muted rounded-lg p-1">
          {['全部', '收入', '支出'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`flex-1 py-2 text-sm font-medium rounded-md ${filter === f ? 'bg-white dark:bg-card shadow-sm text-[#003366]' : 'text-muted-foreground'}`}>{f}</button>
          ))}
        </div>
        {flows.length === 0 ? (
          <div className="bg-card border rounded-xl p-8 text-center text-muted-foreground">
            <p className="text-sm">暂无资金流水记录</p>
            <p className="text-xs mt-1">用户进行交易后将自动显示在此处</p>
          </div>
        ) : (
          <div className="bg-card border rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted"><tr><th className="px-4 py-3 text-left">类型</th><th className="px-4 py-3 text-left">说明</th><th className="px-4 py-3 text-right">金额</th><th className="px-4 py-3 text-left">时间</th></tr></thead>
              <tbody className="divide-y">
                {filtered.map(f => (
                  <tr key={f.id} className="hover:bg-muted/50">
                    <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full ${f.type === '收入' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{f.type}</span></td>
                    <td className="px-4 py-3">{f.title}</td>
                    <td className={`px-4 py-3 text-right font-medium ${f.amount >= 0 ? 'text-up' : 'text-down'}`}>{f.amount >= 0 ? '+' : ''}¥{Math.abs(f.amount).toLocaleString()}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{f.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
