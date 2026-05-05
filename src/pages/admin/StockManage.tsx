import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft, Plus, Trash2, Edit3, TrendingUp, TrendingDown, Search, Check, X
} from 'lucide-react'

interface StockItem {
  code: string
  name: string
  nameEn: string
  price: number
  change: number
  changePercent: number
  market: string
  volume: string
  turnover: string
  high: number
  low: number
  open: number
  prevClose: number
  marketCap: string
  pe: string
  dividend: string
  week52High: number
  week52Low: number
}

const defaultStocks: StockItem[] = [
  { code: '00700', name: '腾讯控股', nameEn: 'Tencent', price: 388.20, change: 8.20, changePercent: 2.16, volume: '1.2亿', turnover: '46.5亿', high: 391.00, low: 382.50, open: 385.00, prevClose: 380.00, market: '港股', marketCap: '3.72万亿', pe: '18.5', dividend: '0.80%', week52High: 420.00, week52Low: 310.00 },
  { code: '03690', name: '美团-W', nameEn: 'Meituan', price: 128.50, change: -0.65, changePercent: -0.50, volume: '8500万', turnover: '10.9亿', high: 130.00, low: 127.00, open: 129.00, prevClose: 129.15, market: '港股', marketCap: '8023亿', pe: '35.2', dividend: '0%', week52High: 145.00, week52Low: 95.00 },
  { code: '09988', name: '阿里巴巴', nameEn: 'Alibaba', price: 82.15, change: 1.05, changePercent: 1.29, volume: '1.5亿', turnover: '12.3亿', high: 83.50, low: 81.20, open: 81.50, prevClose: 81.10, market: '港股', marketCap: '1.68万亿', pe: '15.8', dividend: '1.20%', week52High: 95.00, week52Low: 65.00 },
  { code: '01810', name: '小米集团', nameEn: 'Xiaomi', price: 18.56, change: 0.32, changePercent: 1.75, volume: '2.1亿', turnover: '3.9亿', high: 18.80, low: 18.30, open: 18.40, prevClose: 18.24, market: '港股', marketCap: '4652亿', pe: '22.3', dividend: '0%', week52High: 21.00, week52Low: 14.50 },
  { code: '01299', name: '友邦保险', nameEn: 'AIA', price: 56.80, change: -0.40, changePercent: -0.70, volume: '4200万', turnover: '2.4亿', high: 57.50, low: 56.50, open: 57.00, prevClose: 57.20, market: '港股', marketCap: '6825亿', pe: '18.2', dividend: '1.50%', week52High: 65.00, week52Low: 50.00 },
  { code: '02318', name: '中国平安', nameEn: 'Ping An', price: 42.35, change: 0.55, changePercent: 1.32, volume: '6800万', turnover: '2.9亿', high: 42.80, low: 41.90, open: 42.00, prevClose: 41.80, market: '港股', marketCap: '7523亿', pe: '8.5', dividend: '3.20%', week52High: 50.00, week52Low: 35.00 },
  { code: '00883', name: '中国海洋石油', nameEn: 'CNOOC', price: 18.92, change: 0.28, changePercent: 1.50, volume: '1.8亿', turnover: '3.4亿', high: 19.10, low: 18.70, open: 18.70, prevClose: 18.64, market: '港股', marketCap: '8925亿', pe: '6.8', dividend: '5.60%', week52High: 21.00, week52Low: 15.00 },
  { code: '00005', name: '汇丰控股', nameEn: 'HSBC', price: 68.45, change: -0.25, changePercent: -0.36, volume: '3200万', turnover: '2.2亿', high: 69.00, low: 68.20, open: 68.60, prevClose: 68.70, market: '港股', marketCap: '1.25万亿', pe: '7.2', dividend: '4.80%', week52High: 72.00, week52Low: 58.00 },
  { code: '06060', name: '众安在线', nameEn: 'ZhongAn', price: 25.30, change: 1.20, changePercent: 4.98, volume: '1500万', turnover: '3800万', high: 25.80, low: 24.50, open: 24.60, prevClose: 24.10, market: '港股', marketCap: '372亿', pe: 'N/A', dividend: '0%', week52High: 30.00, week52Low: 20.00 },
  { code: '01024', name: '快手-W', nameEn: 'Kuaishou', price: 52.35, change: 1.85, changePercent: 3.66, volume: '7200万', turnover: '3.8亿', high: 53.00, low: 51.20, open: 51.50, prevClose: 50.50, market: '港股', marketCap: '2285亿', pe: 'N/A', dividend: '0%', week52High: 65.00, week52Low: 40.00 },
  { code: '002594', name: '比亚迪', nameEn: 'BYD', price: 245.80, change: 5.20, changePercent: 2.16, volume: '3800万', turnover: '9.3亿', high: 248.00, low: 242.00, open: 243.00, prevClose: 240.60, market: '沪深', marketCap: '7152亿', pe: '28.5', dividend: '0.60%', week52High: 280.00, week52Low: 200.00 },
  { code: '300750', name: '宁德时代', nameEn: 'CATL', price: 198.50, change: -2.30, changePercent: -1.15, volume: '5200万', turnover: '10.3亿', high: 202.00, low: 196.00, open: 200.00, prevClose: 200.80, market: '沪深', marketCap: '8725亿', pe: '22.8', dividend: '0.80%', week52High: 230.00, week52Low: 160.00 },
  { code: 'AAPL', name: '苹果', nameEn: 'Apple', price: 189.52, change: 2.18, changePercent: 1.16, volume: '5200万', turnover: '98.5亿', high: 190.00, low: 188.00, open: 188.50, prevClose: 187.34, market: '美股', marketCap: '2.95万亿', pe: '30.2', dividend: '0.50%', week52High: 199.62, week52Low: 164.08 },
  { code: 'NVDA', name: '英伟达', nameEn: 'NVIDIA', price: 875.28, change: 15.42, changePercent: 1.79, volume: '3800万', turnover: '332亿', high: 880.00, low: 868.00, open: 870.00, prevClose: 859.86, market: '美股', marketCap: '2.16万亿', pe: '72.5', dividend: '0.03%', week52High: 974.00, week52Low: 405.00 },
  { code: 'TSLA', name: '特斯拉', nameEn: 'Tesla', price: 175.34, change: -3.21, changePercent: -1.80, volume: '1.1亿', turnover: '193亿', high: 180.00, low: 173.00, open: 178.00, prevClose: 178.55, market: '美股', marketCap: '5578亿', pe: '42.8', dividend: '0%', week52High: 299.29, week52Low: 152.37 },
  { code: 'BTC', name: '比特币', nameEn: 'Bitcoin', price: 67532.18, change: 1256.32, changePercent: 1.89, volume: '50万', turnover: '338亿', high: 69000.00, low: 66000.00, open: 66500.00, prevClose: 66275.86, market: '数字货币', marketCap: '1.32万亿', pe: 'N/A', dividend: '0%', week52High: 74000.00, week52Low: 52000.00 },
  { code: 'ETH', name: '以太坊', nameEn: 'Ethereum', price: 3521.45, change: -45.23, changePercent: -1.27, volume: '200万', turnover: '70亿', high: 3600.00, low: 3450.00, open: 3580.00, prevClose: 3566.68, market: '数字货币', marketCap: '4230亿', pe: 'N/A', dividend: '0%', week52High: 4000.00, week52Low: 2800.00 },
  { code: 'XAU', name: '现货黄金', nameEn: 'Gold', price: 2345.60, change: 12.80, changePercent: 0.55, volume: '-', turnover: '-', high: 2358.00, low: 2332.00, open: 2338.00, prevClose: 2332.80, market: '贵金属', marketCap: '-', pe: 'N/A', dividend: '0%', week52High: 2450.00, week52Low: 2100.00 },
  { code: 'XAG', name: '现货白银', nameEn: 'Silver', price: 28.35, change: 0.45, changePercent: 1.61, volume: '-', turnover: '-', high: 28.80, low: 27.90, open: 28.00, prevClose: 27.90, market: '贵金属', marketCap: '-', pe: 'N/A', dividend: '0%', week52High: 32.00, week52Low: 24.00 },
  { code: 'CBDC', name: '央行数字货币', nameEn: 'e-CNY', price: 7.24, change: 0.02, changePercent: 0.28, volume: '8000万', turnover: '5.8亿', high: 7.25, low: 7.22, open: 7.23, prevClose: 7.22, market: '数字货币', marketCap: '-', pe: 'N/A', dividend: '0%', week52High: 7.35, week52Low: 6.95 },
]

function getStocks(): StockItem[] {
  try {
    const saved = localStorage.getItem('admin_stocks')
    if (saved) return JSON.parse(saved)
  } catch { /* ignore */ }
  localStorage.setItem('admin_stocks', JSON.stringify(defaultStocks))
  return defaultStocks
}

function saveStocks(stocks: StockItem[]) {
  localStorage.setItem('admin_stocks', JSON.stringify(stocks))
}

export default function StockManage() {
  const navigate = useNavigate()
  const [stocks, setStocks] = useState<StockItem[]>([])
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState<string | null>(null)
  const [showAdd, setShowAdd] = useState(false)
  const [editForm, setEditForm] = useState<Partial<StockItem>>({})
  const [newForm, setNewForm] = useState<Partial<StockItem>>({
    code: '', name: '', nameEn: '', price: 0, change: 0, changePercent: 0,
    market: '港股', volume: '-', turnover: '-', high: 0, low: 0, open: 0, prevClose: 0,
    marketCap: '-', pe: '-', dividend: '0%', week52High: 0, week52Low: 0,
  })

  useEffect(() => {
    setStocks(getStocks())
  }, [])

  const filtered = search
    ? stocks.filter(s => s.name.includes(search) || s.code.includes(search) || s.market.includes(search))
    : stocks

  const startEdit = (stock: StockItem) => {
    setEditing(stock.code)
    setEditForm({ ...stock })
  }

  const saveEdit = () => {
    if (!editForm.code || !editForm.name) return
    const updated = stocks.map(s => s.code === editing ? { ...s, ...editForm } as StockItem : s)
    setStocks(updated)
    saveStocks(updated)
    setEditing(null)
  }

  const addStock = () => {
    if (!newForm.code || !newForm.name) { alert('请填写代码和名称'); return }
    if (stocks.find(s => s.code === newForm.code)) { alert('股票代码已存在'); return }
    const stock: StockItem = {
      code: newForm.code || '', name: newForm.name || '', nameEn: newForm.nameEn || '',
      price: Number(newForm.price) || 0, change: Number(newForm.change) || 0,
      changePercent: Number(newForm.changePercent) || 0, market: newForm.market || '港股',
      volume: newForm.volume || '-', turnover: newForm.turnover || '-',
      high: Number(newForm.high) || 0, low: Number(newForm.low) || 0,
      open: Number(newForm.open) || 0, prevClose: Number(newForm.prevClose) || 0,
      marketCap: newForm.marketCap || '-', pe: newForm.pe || '-',
      dividend: newForm.dividend || '0%', week52High: Number(newForm.week52High) || 0,
      week52Low: Number(newForm.week52Low) || 0,
    }
    const updated = [...stocks, stock]
    setStocks(updated)
    saveStocks(updated)
    setShowAdd(false)
    setNewForm({ code: '', name: '', nameEn: '', price: 0, change: 0, changePercent: 0, market: '港股', volume: '-', turnover: '-', high: 0, low: 0, open: 0, prevClose: 0, marketCap: '-', pe: '-', dividend: '0%', week52High: 0, week52Low: 0 })
  }

  const deleteStock = (code: string) => {
    if (!confirm('确认删除该股票？')) return
    const updated = stocks.filter(s => s.code !== code)
    setStocks(updated)
    saveStocks(updated)
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center gap-3 px-4 py-3 bg-[#003366] text-white">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="font-semibold">股票管理</h1>
        <span className="ml-auto text-xs bg-white/20 px-2 py-0.5 rounded-full">{stocks.length}只</span>
      </div>

      <div className="pt-14 p-4 max-w-7xl mx-auto space-y-4">
        {/* Search & Add */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="搜索股票代码/名称/市场" className="w-full pl-9 pr-4 py-2.5 bg-card border rounded-lg text-sm outline-none" />
          </div>
          <button onClick={() => setShowAdd(true)}
            className="px-4 py-2.5 bg-[#003366] text-white rounded-lg text-sm flex items-center gap-1">
            <Plus className="w-4 h-4" /> 添加
          </button>
        </div>

        {/* Stock List */}
        {filtered.length === 0 ? (
          <div className="bg-card border rounded-xl p-8 text-center text-muted-foreground text-sm">
            <p>暂无股票</p>
            <button onClick={() => setShowAdd(true)} className="text-[#003366] mt-2 text-xs">点击添加第一只股票</button>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map(stock => (
              <div key={stock.code} className="bg-card border rounded-xl p-3">
                {editing === stock.code ? (
                  /* Edit Mode */
                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <input value={editForm.name || ''} onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))}
                        placeholder="名称" className="px-2 py-1.5 bg-muted rounded border text-sm" />
                      <input value={editForm.code || ''} onChange={e => setEditForm(f => ({ ...f, code: e.target.value }))}
                        placeholder="代码" className="px-2 py-1.5 bg-muted rounded border text-sm" />
                      <input type="number" value={editForm.price || 0} onChange={e => setEditForm(f => ({ ...f, price: parseFloat(e.target.value) }))}
                        placeholder="价格" className="px-2 py-1.5 bg-muted rounded border text-sm" />
                      <input type="number" value={editForm.changePercent || 0} onChange={e => setEditForm(f => ({ ...f, changePercent: parseFloat(e.target.value) }))}
                        placeholder="涨跌幅%" className="px-2 py-1.5 bg-muted rounded border text-sm" />
                      <select value={editForm.market || ''} onChange={e => setEditForm(f => ({ ...f, market: e.target.value }))}
                        className="px-2 py-1.5 bg-muted rounded border text-sm">
                        <option value="港股">港股</option><option value="沪深">沪深</option><option value="美股">美股</option>
                        <option value="数字货币">数字货币</option><option value="贵金属">贵金属</option>
                      </select>
                      <input value={editForm.marketCap || ''} onChange={e => setEditForm(f => ({ ...f, marketCap: e.target.value }))}
                        placeholder="市值" className="px-2 py-1.5 bg-muted rounded border text-sm" />
                    </div>
                    <div className="flex gap-2">
                      <button onClick={saveEdit} className="flex-1 py-1.5 bg-green-500 text-white rounded text-xs flex items-center justify-center gap-1"><Check className="w-3 h-3" /> 保存</button>
                      <button onClick={() => setEditing(null)} className="flex-1 py-1.5 bg-gray-300 text-gray-700 rounded text-xs flex items-center justify-center gap-1"><X className="w-3 h-3" /> 取消</button>
                    </div>
                  </div>
                ) : (
                  /* View Mode */
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-[#003366]/10 rounded-lg flex items-center justify-center">
                        <span className="text-xs font-bold text-[#003366]">{stock.name[0]}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium flex items-center gap-1">
                          {stock.name}
                          <span className={`text-[9px] px-1 rounded ${
                            stock.market === '数字货币' ? 'bg-orange-100 text-orange-600' :
                            stock.market === '贵金属' ? 'bg-amber-100 text-amber-600' :
                            'bg-blue-100 text-blue-600'
                          }`}>{stock.market}</span>
                        </p>
                        <p className="text-xs text-muted-foreground">{stock.code} · {stock.marketCap}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-sm font-bold">{stock.price > 1000 ? stock.price.toLocaleString(undefined, {maximumFractionDigits: 0}) : stock.price.toFixed(2)}</p>
                        <p className={`text-xs flex items-center justify-end gap-0.5 ${stock.changePercent >= 0 ? 'text-up' : 'text-down'}`}>
                          {stock.changePercent >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                        </p>
                      </div>
                      <div className="flex gap-1">
                        <button onClick={() => startEdit(stock)} className="p-1.5 hover:bg-[#003366]/10 rounded" title="编辑">
                          <Edit3 className="w-3.5 h-3.5 text-[#003366]" />
                        </button>
                        <button onClick={() => deleteStock(stock.code)} className="p-1.5 hover:bg-red-50 rounded" title="删除">
                          <Trash2 className="w-3.5 h-3.5 text-red-500" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Stock Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-0 md:p-4" onClick={() => setShowAdd(false)}>
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative w-full md:w-[500px] bg-background rounded-t-2xl md:rounded-2xl p-6 animate-slide-up md:animate-scale-in max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="w-10 h-1 bg-muted rounded-full mx-auto mb-4" />
            <h3 className="font-semibold text-lg">添加股票</h3>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="col-span-2"><label className="text-xs text-muted-foreground">股票代码 *</label><input value={newForm.code} onChange={e => setNewForm(f => ({ ...f, code: e.target.value }))} placeholder="如 00700" className="w-full px-3 py-2 bg-muted rounded-lg outline-none mt-1" /></div>
              <div className="col-span-2"><label className="text-xs text-muted-foreground">股票名称 *</label><input value={newForm.name} onChange={e => setNewForm(f => ({ ...f, name: e.target.value }))} placeholder="如 腾讯控股" className="w-full px-3 py-2 bg-muted rounded-lg outline-none mt-1" /></div>
              <div><label className="text-xs text-muted-foreground">英文名称</label><input value={newForm.nameEn} onChange={e => setNewForm(f => ({ ...f, nameEn: e.target.value }))} placeholder="Tencent" className="w-full px-3 py-2 bg-muted rounded-lg outline-none mt-1" /></div>
              <div><label className="text-xs text-muted-foreground">市场</label>
                <select value={newForm.market} onChange={e => setNewForm(f => ({ ...f, market: e.target.value }))} className="w-full px-3 py-2 bg-muted rounded-lg outline-none mt-1">
                  <option value="港股">港股</option><option value="沪深">沪深</option><option value="美股">美股</option>
                  <option value="数字货币">数字货币</option><option value="贵金属">贵金属</option>
                </select>
              </div>
              <div><label className="text-xs text-muted-foreground">价格</label><input type="number" value={newForm.price} onChange={e => setNewForm(f => ({ ...f, price: parseFloat(e.target.value) }))} className="w-full px-3 py-2 bg-muted rounded-lg outline-none mt-1" /></div>
              <div><label className="text-xs text-muted-foreground">涨跌幅%</label><input type="number" step="0.01" value={newForm.changePercent} onChange={e => setNewForm(f => ({ ...f, changePercent: parseFloat(e.target.value) }))} className="w-full px-3 py-2 bg-muted rounded-lg outline-none mt-1" /></div>
              <div><label className="text-xs text-muted-foreground">涨跌额</label><input type="number" step="0.01" value={newForm.change} onChange={e => setNewForm(f => ({ ...f, change: parseFloat(e.target.value) }))} className="w-full px-3 py-2 bg-muted rounded-lg outline-none mt-1" /></div>
              <div><label className="text-xs text-muted-foreground">市值</label><input value={newForm.marketCap} onChange={e => setNewForm(f => ({ ...f, marketCap: e.target.value }))} placeholder="3.72万亿" className="w-full px-3 py-2 bg-muted rounded-lg outline-none mt-1" /></div>
              <div><label className="text-xs text-muted-foreground">今开</label><input type="number" value={newForm.open} onChange={e => setNewForm(f => ({ ...f, open: parseFloat(e.target.value) }))} className="w-full px-3 py-2 bg-muted rounded-lg outline-none mt-1" /></div>
              <div><label className="text-xs text-muted-foreground">昨收</label><input type="number" value={newForm.prevClose} onChange={e => setNewForm(f => ({ ...f, prevClose: parseFloat(e.target.value) }))} className="w-full px-3 py-2 bg-muted rounded-lg outline-none mt-1" /></div>
              <div><label className="text-xs text-muted-foreground">最高</label><input type="number" value={newForm.high} onChange={e => setNewForm(f => ({ ...f, high: parseFloat(e.target.value) }))} className="w-full px-3 py-2 bg-muted rounded-lg outline-none mt-1" /></div>
              <div><label className="text-xs text-muted-foreground">最低</label><input type="number" value={newForm.low} onChange={e => setNewForm(f => ({ ...f, low: parseFloat(e.target.value) }))} className="w-full px-3 py-2 bg-muted rounded-lg outline-none mt-1" /></div>
            </div>
            <button onClick={addStock} className="w-full mt-4 py-3 bg-[#003366] text-white rounded-xl font-medium">确认添加</button>
          </div>
        </div>
      )}
    </div>
  )
}
