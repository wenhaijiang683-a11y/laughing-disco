import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { stockList } from '../../data/stockData'
import { ArrowLeft, Edit3, Save } from 'lucide-react'

export default function AdminMarketControl() {
  const navigate = useNavigate()
  const [selectedStock, setSelectedStock] = useState(stockList[0])
  const [editPrice, setEditPrice] = useState('')
  const [editChange, setEditChange] = useState('')

  const handleUpdate = () => {
    alert('行情数据已更新，前台将实时同步')
    setEditPrice('')
    setEditChange('')
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="flex items-center gap-3 px-4 py-3 bg-[#003366] text-white">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="font-semibold">行情控盘</h1>
      </div>
      <div className="p-4 max-w-7xl mx-auto space-y-4">
        {/* Stock Select */}
        <div className="bg-card border rounded-xl p-4">
          <label className="text-sm text-muted-foreground">选择股票</label>
          <select
            onChange={e => setSelectedStock(stockList.find(s => s.code === e.target.value) || stockList[0])}
            className="w-full mt-1 px-3 py-2 bg-muted rounded-lg text-sm outline-none"
          >
            {stockList.map(s => (
              <option key={s.code} value={s.code}>{s.name} ({s.code}) - {s.market}</option>
            ))}
          </select>
        </div>

        {/* Current Data */}
        <div className="bg-card border rounded-xl p-4">
          <h3 className="font-semibold mb-3">当前行情 - {selectedStock.name} ({selectedStock.code})</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <div className="bg-muted rounded-lg p-3">
              <p className="text-xs text-muted-foreground">现价</p>
              <p className="text-xl font-bold">{selectedStock.price.toFixed(2)}</p>
            </div>
            <div className="bg-muted rounded-lg p-3">
              <p className="text-xs text-muted-foreground">涨跌幅</p>
              <p className={`text-xl font-bold ${selectedStock.changePercent >= 0 ? 'text-up' : 'text-down'}`}>
                {selectedStock.changePercent >= 0 ? '+' : ''}{selectedStock.changePercent.toFixed(2)}%
              </p>
            </div>
            <div className="bg-muted rounded-lg p-3">
              <p className="text-xs text-muted-foreground">最高</p>
              <p className="text-xl font-bold">{selectedStock.high.toFixed(2)}</p>
            </div>
            <div className="bg-muted rounded-lg p-3">
              <p className="text-xs text-muted-foreground">最低</p>
              <p className="text-xl font-bold">{selectedStock.low.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Edit Panel */}
        <div className="bg-card border rounded-xl p-4">
          <h3 className="font-semibold mb-3 flex items-center gap-2"><Edit3 className="w-4 h-4" /> 编辑行情</h3>
          <div className="space-y-3">
            <div>
              <label className="text-sm text-muted-foreground">新价格</label>
              <input type="number" value={editPrice} onChange={e => setEditPrice(e.target.value)} placeholder={selectedStock.price.toString()}
                className="w-full mt-1 px-3 py-2.5 bg-muted rounded-lg text-sm outline-none" />
            </div>
            <div>
              <label className="text-sm text-muted-foreground">涨跌幅 (%)</label>
              <input type="number" value={editChange} onChange={e => setEditChange(e.target.value)} placeholder={selectedStock.changePercent.toString()} step="0.01"
                className="w-full mt-1 px-3 py-2.5 bg-muted rounded-lg text-sm outline-none" />
            </div>
            <button onClick={handleUpdate} className="w-full py-3 bg-[#003366] text-white rounded-xl font-medium flex items-center justify-center gap-2">
              <Save className="w-4 h-4" /> 更新行情数据
            </button>
          </div>
        </div>

        {/* Global Config */}
        <div className="bg-card border rounded-xl p-4">
          <h3 className="font-semibold mb-3">全局配置</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span>行情刷新频率</span>
              <select className="px-3 py-1.5 bg-muted rounded-lg text-sm outline-none">
                <option>1秒</option>
                <option>3秒</option>
                <option>5秒</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <span>市场整体走势</span>
              <select className="px-3 py-1.5 bg-muted rounded-lg text-sm outline-none">
                <option>正常波动</option>
                <option> bullish（看涨）</option>
                <option>bearish（看跌）</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
