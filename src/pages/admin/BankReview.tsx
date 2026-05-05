import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle, XCircle, Building2, FileText } from 'lucide-react'
import { getBankCards, getAllUsers } from '../../utils/userData'
import { rejectReasons } from '../../data/stockData'

interface BankItem {
  id: number
  userId: string
  name: string
  phone: string
  bank: string
  cardNo: string
  submitTime: string
  status: 'pending' | 'approved' | 'rejected'
}

export default function AdminBankReview() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('pending')
  const [showReject, setShowReject] = useState(false)
  const [rejectReason, setRejectReason] = useState('')
  const [bankData, setBankData] = useState<BankItem[]>([])

  useEffect(() => {
    // 从localStorage读取银行卡数据
    const users = getAllUsers()
    const cards = getBankCards()
    const items: BankItem[] = []
    
    cards.forEach(card => {
      const user = users.find(u => u.bankCard?.includes(card.bank))
      items.push({
        id: card.id,
        userId: user?.id || '-',
        name: user?.name || '未知用户',
        phone: user?.phone || '-',
        bank: card.bank,
        cardNo: card.cardNo,
        submitTime: new Date().toLocaleString(),
        status: 'approved',
      })
    })
    setBankData(items)
  }, [])

  const pending = bankData.filter(b => b.status === 'pending')
  const approved = bankData.filter(b => b.status === 'approved' || b.status === 'rejected')

  const handleApprove = (id: number) => {
    setBankData(prev => prev.map(b => b.id === id ? { ...b, status: 'approved' as const } : b))
    alert('审核通过！')
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center gap-3 px-4 py-3 bg-[#003366] text-white">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="font-semibold">银行卡审核</h1>
      </div>
      <div className="pt-14 p-4 max-w-7xl mx-auto space-y-4">
        <div className="flex gap-1 bg-muted rounded-lg p-1 mb-4">
          {['pending', 'approved'].map(k => (
            <button key={k} onClick={() => setTab(k)} className={`flex-1 py-2 text-sm font-medium rounded-md ${tab === k ? 'bg-white dark:bg-card shadow-sm text-[#003366]' : 'text-muted-foreground'}`}>
              {k === 'pending' ? `待审核 (${pending.length})` : '已绑卡'}
            </button>
          ))}
        </div>
        
        {tab === 'pending' && (
          <>
            {pending.length === 0 ? (
              <div className="bg-card border rounded-xl p-8 text-center text-muted-foreground">
                <FileText className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">暂无待审核银行卡</p>
                <p className="text-xs mt-1">用户绑定银行卡后将自动显示在此处</p>
              </div>
            ) : (
              pending.map(b => (
                <div key={b.id} className="bg-card border rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-[#003366]/10 rounded-xl flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-[#003366]" />
                    </div>
                    <div>
                      <p className="font-semibold">{b.bank}</p>
                      <p className="text-sm text-muted-foreground">{b.cardNo}</p>
                    </div>
                  </div>
                  <p className="text-sm"><span className="text-muted-foreground">申请人:</span> {b.name} ({b.phone})</p>
                  <p className="text-xs text-muted-foreground mt-1">提交时间: {b.submitTime}</p>
                  <div className="h-24 bg-muted rounded-lg mt-3 flex items-center justify-center text-xs text-muted-foreground">银行卡照片</div>
                  <div className="flex gap-2 mt-3">
                    <button onClick={() => handleApprove(b.id)} className="flex-1 py-2 bg-green-500 text-white rounded-lg text-sm flex items-center justify-center gap-1"><CheckCircle className="w-4 h-4" /> 通过</button>
                    <button onClick={() => setShowReject(true)} className="flex-1 py-2 bg-red-500 text-white rounded-lg text-sm flex items-center justify-center gap-1"><XCircle className="w-4 h-4" /> 驳回</button>
                  </div>
                </div>
              ))
            )}
          </>
        )}
        
        {tab === 'approved' && (
          <>
            {approved.length === 0 ? (
              <div className="bg-card border rounded-xl p-8 text-center text-muted-foreground text-sm">
                暂无已绑卡记录
              </div>
            ) : (
              <div className="bg-card border rounded-xl overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-muted"><tr><th className="px-4 py-3 text-left">用户</th><th className="px-4 py-3 text-left">银行</th><th className="px-4 py-3 text-left">卡号</th></tr></thead>
                  <tbody className="divide-y">
                    {approved.map(b => (
                      <tr key={b.id} className="hover:bg-muted/50">
                        <td className="px-4 py-3"><p className="font-medium">{b.name}</p><p className="text-xs text-muted-foreground">{b.phone}</p></td>
                        <td className="px-4 py-3">{b.bank}</td>
                        <td className="px-4 py-3 text-muted-foreground">{b.cardNo}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
      
      {showReject && (
        <div className="fixed inset-0 z-[60] flex items-end p-0" onClick={() => setShowReject(false)}>
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative w-full bg-background rounded-t-2xl p-4 animate-slide-up" onClick={e => e.stopPropagation()}>
            <h3 className="font-semibold">驳回原因</h3>
            <div className="space-y-2 mt-3 max-h-[200px] overflow-y-auto">
              {rejectReasons.slice(2, 6).map((r, i) => (
                <button key={i} onClick={() => setRejectReason(r)} className={`w-full text-left px-3 py-2 rounded-lg text-sm ${rejectReason === r ? 'bg-[#003366]/10 text-[#003366]' : 'hover:bg-muted'}`}>{r}</button>
              ))}
            </div>
            <button onClick={() => { setShowReject(false); alert('已驳回') }} className="w-full mt-3 py-3 bg-red-500 text-white rounded-xl text-sm">确认驳回</button>
          </div>
        </div>
      )}
    </div>
  )
}
