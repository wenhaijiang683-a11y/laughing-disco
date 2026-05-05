import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { newsList } from '../../data/stockData'
import { ArrowLeft, Plus, Edit3, Trash2 } from 'lucide-react'

export default function AdminNews() {
  const navigate = useNavigate()
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="flex items-center gap-3 px-4 py-3 bg-[#003366] text-white">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="font-semibold">资讯管理</h1>
      </div>
      <div className="p-4 max-w-7xl mx-auto space-y-4">
        <button onClick={() => setShowForm(true)} className="w-full py-3 bg-[#003366] text-white rounded-xl text-sm font-medium flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" /> 发布资讯
        </button>

        <div className="space-y-3">
          {newsList.map(news => (
            <div key={news.id} className="bg-card border rounded-xl p-4">
              <div className="flex items-start gap-3">
                <span className="shrink-0 px-2 py-0.5 bg-[#003366]/10 text-[#003366] text-xs rounded">{news.category}</span>
                <div className="flex-1">
                  <p className="font-medium text-sm">{news.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{news.source} · {news.time}</p>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <button className="flex-1 py-1.5 border rounded-lg text-xs flex items-center justify-center gap-1"><Edit3 className="w-3 h-3" /> 编辑</button>
                <button onClick={() => alert('已删除')} className="flex-1 py-1.5 border border-red-200 text-red-500 rounded-lg text-xs flex items-center justify-center gap-1"><Trash2 className="w-3 h-3" /> 删除</button>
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
            <h3 className="font-semibold text-lg">发布资讯</h3>
            <div className="mt-4 space-y-3">
              <input type="text" placeholder="标题" className="w-full px-3 py-2.5 bg-muted rounded-lg text-sm outline-none" />
              <select className="w-full px-3 py-2.5 bg-muted rounded-lg text-sm outline-none">
                <option>要闻</option><option>公告</option><option>研报</option>
              </select>
              <textarea placeholder="内容" className="w-full px-3 py-2.5 bg-muted rounded-lg text-sm outline-none h-32 resize-none" />
              <button onClick={() => { setShowForm(false); alert('发布成功') }} className="w-full py-3 bg-[#003366] text-white rounded-xl font-medium">确认发布</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
