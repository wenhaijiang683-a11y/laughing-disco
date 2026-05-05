import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle, XCircle, FileText } from 'lucide-react'
import { getAllUsers } from '../../utils/userData'
import { rejectReasons } from '../../data/stockData'

interface AuthItem {
  id: string
  name: string
  phone: string
  realName: string
  idCard: string
  submitTime: string
  status: 'pending' | 'approved' | 'rejected'
}

export default function AdminAuthReview() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('pending')
  const [showReject, setShowReject] = useState<string | null>(null)
  const [rejectReason, setRejectReason] = useState('')
  const [authData, setAuthData] = useState<AuthItem[]>([])

  useEffect(() => {
    // 从localStorage读取实名认证数据
    const users = getAllUsers()
    const items: AuthItem[] = []
    // 检查是否有实名认证提交
    const authSubmitted = localStorage.getItem('auth_submitted')
    if (authSubmitted) {
      try {
        const auth = JSON.parse(authSubmitted)
        items.push({
          id: auth.userId || 'U00001',
          name: auth.name || '未知用户',
          phone: auth.phone || '-',
          realName: auth.realName || '-',
          idCard: auth.idCard ? auth.idCard.replace(/(\d{4})\d{10}(\d{4})/, '$1**********$2') : '-',
          submitTime: auth.submitTime || '-',
          status: auth.status || 'pending',
        })
      } catch { /* ignore */ }
    }
    // 已认证的用户
    users.filter(u => u.isRealName).forEach(u => {
      items.push({
        id: u.id,
        name: u.name,
        phone: u.phone,
        realName: u.realName || u.name,
        idCard: u.idCard ? u.idCard.replace(/(\d{4})\d{10}(\d{4})/, '$1**********$2') : '-',
        submitTime: u.regTime,
        status: 'approved',
      })
    })
    setAuthData(items)
  }, [])

  const pendingData = authData.filter(d => d.status === 'pending')
  const approvedData = authData.filter(d => d.status === 'approved' || d.status === 'rejected')

  const handleApprove = (id: string, phone?: string) => {
    // 更新用户认证状态 - 先从统一数据库找
    const db = JSON.parse(localStorage.getItem('hkex_users_db') || '{}')
    const targetPhone = phone || id // 兼容
    if (db[targetPhone]) {
      db[targetPhone].isRealName = true
      localStorage.setItem('hkex_users_db', JSON.stringify(db))
    }
    // 同时更新当前登录用户（如果匹配）
    const userData = JSON.parse(localStorage.getItem('user_data') || '{}')
    if (userData.phone === targetPhone || !targetPhone.startsWith('U')) {
      userData.isRealName = true
      localStorage.setItem('user_data', JSON.stringify(userData))
    }
    localStorage.removeItem('auth_submitted')
    setAuthData(prev => prev.map(d => d.id === id ? { ...d, status: 'approved' as const } : d))
    alert('审核通过！')
  }

  const handleReject = (id: string) => {
    if (!rejectReason) { alert('请选择驳回原因'); return }
    localStorage.removeItem('auth_submitted')
    setAuthData(prev => prev.map(d => d.id === id ? { ...d, status: 'rejected' as const } : d))
    setShowReject(null)
    alert('已驳回: ' + rejectReason)
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center gap-3 px-4 py-3 bg-[#003366] text-white">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="font-semibold">实名认证审核</h1>
      </div>

      <div className="pt-14 p-4 max-w-7xl mx-auto space-y-4">
        <div className="flex gap-1 bg-muted rounded-lg p-1">
          {[
            { key: 'pending', label: `待审核 (${pendingData.length})` },
            { key: 'approved', label: '已审核' },
          ].map(t => (
            <button key={t.key} onClick={() => setTab(t.key)} className={`flex-1 py-2 text-sm font-medium rounded-md ${tab === t.key ? 'bg-white dark:bg-card shadow-sm text-[#003366]' : 'text-muted-foreground'}`}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'pending' && (
          <>
            {pendingData.length === 0 ? (
              <div className="bg-card border rounded-xl p-8 text-center text-muted-foreground">
                <FileText className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">暂无待审核实名认证</p>
                <p className="text-xs mt-1">用户提交实名认证后将自动显示在此处</p>
              </div>
            ) : (
              <div className="space-y-3">
                {pendingData.map(d => (
                  <div key={d.id} className="bg-card border rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">{d.name} <span className="text-xs text-muted-foreground font-normal">{d.id}</span></p>
                        <p className="text-xs text-muted-foreground mt-1">{d.phone}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{d.submitTime}</span>
                    </div>
                    <div className="mt-3 space-y-1 text-sm">
                      <p><span className="text-muted-foreground">姓名:</span> {d.realName}</p>
                      <p><span className="text-muted-foreground">身份证:</span> {d.idCard}</p>
                    </div>
                    <div className="flex gap-3 mt-3">
                      <div className="flex-1 h-20 bg-muted rounded-lg flex items-center justify-center text-xs text-muted-foreground">身份证正面</div>
                      <div className="flex-1 h-20 bg-muted rounded-lg flex items-center justify-center text-xs text-muted-foreground">身份证反面</div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button onClick={() => handleApprove(d.id, d.phone)} className="flex-1 py-2 bg-green-500 text-white rounded-lg text-sm flex items-center justify-center gap-1">
                        <CheckCircle className="w-4 h-4" /> 通过
                      </button>
                      <button onClick={() => setShowReject(d.id)} className="flex-1 py-2 bg-red-500 text-white rounded-lg text-sm flex items-center justify-center gap-1">
                        <XCircle className="w-4 h-4" /> 驳回
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {tab === 'approved' && (
          <>
            {approvedData.length === 0 ? (
              <div className="bg-card border rounded-xl p-8 text-center text-muted-foreground text-sm">
                暂无已审核记录
              </div>
            ) : (
              <div className="bg-card border rounded-xl overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-muted"><tr><th className="px-4 py-3 text-left">用户</th><th className="px-4 py-3 text-left">姓名</th><th className="px-4 py-3 text-left">状态</th><th className="px-4 py-3 text-left">审核时间</th></tr></thead>
                  <tbody className="divide-y">
                    {approvedData.map(d => (
                      <tr key={d.id} className="hover:bg-muted/50">
                        <td className="px-4 py-3"><p className="font-medium">{d.name}</p><p className="text-xs text-muted-foreground">{d.phone}</p></td>
                        <td className="px-4 py-3">{d.realName}</td>
                        <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full ${d.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{d.status === 'approved' ? '已通过' : '已驳回'}</span></td>
                        <td className="px-4 py-3 text-xs text-muted-foreground">{d.submitTime}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>

      {/* Reject Modal */}
      {showReject && (
        <div className="fixed inset-0 z-[60] flex items-end md:items-center justify-center p-0 md:p-4" onClick={() => setShowReject(null)}>
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative w-full md:w-96 bg-background rounded-t-2xl md:rounded-2xl p-4 animate-slide-up" onClick={e => e.stopPropagation()}>
            <div className="w-10 h-1 bg-muted rounded-full mx-auto mb-4" />
            <h3 className="font-semibold">驳回原因</h3>
            <div className="mt-3 space-y-2 max-h-[200px] overflow-y-auto">
              {rejectReasons.map((r, i) => (
                <button key={i} onClick={() => setRejectReason(r)} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${rejectReason === r ? 'bg-[#003366]/10 text-[#003366]' : 'hover:bg-muted'}`}>
                  {r}
                </button>
              ))}
            </div>
            <textarea value={rejectReason} onChange={e => setRejectReason(e.target.value)} placeholder="其他原因..." className="w-full mt-3 px-3 py-2 bg-muted rounded-lg text-sm outline-none h-20 resize-none" />
            <button onClick={() => handleReject(showReject)} className="w-full mt-3 py-3 bg-red-500 text-white rounded-xl text-sm font-medium">确认驳回</button>
          </div>
        </div>
      )}
    </div>
  )
}
