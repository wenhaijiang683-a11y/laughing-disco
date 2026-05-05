import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ipoList } from '../../data/stockData'
import { ArrowLeft, Plus, Edit3, Trash2 } from 'lucide-react'

export default function AdminIpo() {
  const navigate = useNavigate()
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="flex items-center gap-3 px-4 py-3 bg-[#003366] text-white">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="font-semibold">新股管理</h1>
      </div>
      <div className="p-4 max-w-7xl mx-auto space-y-4">
        <button onClick={() => setShowForm(true)} className="w-full py-3 bg-[#003366] text-white rounded-xl text-sm font-medium flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" /> 添加新股
        </button>

        <div className="space-y-3">
          {ipoList.map(ipo => (
            <div key={ipo.code} className="bg-card border rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{ipo.name} <span className="text-xs text-muted-foreground">{ipo.code}</span></p>
                  <p className="text-xs text-muted-foreground mt-1">保荐人: {ipo.sponsor}</p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${ipo.status === '招股中' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>{ipo.status}</span>
              </div>
              <p className="text-sm mt-2">发行价: {ipo.issuePrice}港元 | 上市日: {ipo.listingDate}</p>
              <div className="flex gap-2 mt-3">
                <button className="flex-1 py-2 border rounded-lg text-sm flex items-center justify-center gap-1"><Edit3 className="w-3 h-3" /> 编辑</button>
                <button onClick={() => alert('已删除')} className="flex-1 py-2 border border-red-200 text-red-500 rounded-lg text-sm flex items-center justify-center gap-1"><Trash2 className="w-3 h-3" /> 删除</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-[60] flex items-end" onClick={() => setShowForm(false)}>
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative w-full bg-background rounded-t-2xl p-4 animate-slide-up" onClick={e => e.stopPropagation()}>
            <div className="w-10 h-1 bg-muted rounded-full mx-auto mb-4" />
            <h3 className="font-semibold text-lg">添加新股</h3>
            <div className="mt-4 space-y-3">
              <input type="text" placeholder="股票名称" className="w-full px-3 py-2.5 bg-muted rounded-lg text-sm outline-none" />
              <input type="text" placeholder="股票代码" className="w-full px-3 py-2.5 bg-muted rounded-lg text-sm outline-none" />
              <input type="text" placeholder="发行价区间" className="w-full px-3 py-2.5 bg-muted rounded-lg text-sm outline-none" />
              <input type="text" placeholder="保荐人" className="w-full px-3 py-2.5 bg-muted rounded-lg text-sm outline-none" />
              <input type="date" placeholder="上市日期" className="w-full px-3 py-2.5 bg-muted rounded-lg text-sm outline-none" />
              <button onClick={() => { setShowForm(false); alert('添加成功') }} className="w-full py-3 bg-[#003366] text-white rounded-xl font-medium">确认添加</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
