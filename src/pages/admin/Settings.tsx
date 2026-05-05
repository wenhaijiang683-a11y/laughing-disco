import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Save,  Sun, Moon, ToggleLeft, ToggleRight } from 'lucide-react'

export default function AdminSettings() {
  const navigate = useNavigate()
  const [switches, setSwitches] = useState({
    recharge: true,
    withdraw: true,
    register: true,
    trade: true,
    ticker: true,
  })
  const [theme, setTheme] = useState('light')
  const [lang, setLang] = useState('zh-CN')

  const toggle = (key: string) => {
    setSwitches(prev => ({ ...prev, [key]: !prev[key as keyof typeof prev] }))
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="flex items-center gap-3 px-4 py-3 bg-[#003366] text-white">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="font-semibold">系统设置</h1>
      </div>
      <div className="p-4 max-w-lg mx-auto space-y-4">
        {/* Basic Config */}
        <div className="bg-card border rounded-xl p-4">
          <h3 className="font-semibold mb-3">基础配置</h3>
          <div className="space-y-3">
            <div>
              <label className="text-sm text-muted-foreground">网站名称</label>
              <input type="text" defaultValue="香港交易所" className="w-full mt-1 px-3 py-2 bg-muted rounded-lg text-sm outline-none" />
            </div>
            <div>
              <label className="text-sm text-muted-foreground">客服微信</label>
              <input type="text" defaultValue="HKEX888" className="w-full mt-1 px-3 py-2 bg-muted rounded-lg text-sm outline-none" />
            </div>
          </div>
        </div>

        {/* Feature Switches */}
        <div className="bg-card border rounded-xl p-4">
          <h3 className="font-semibold mb-3">功能开关</h3>
          <div className="space-y-3">
            {[
              { key: 'recharge', label: '充值功能', desc: '控制用户充值入口' },
              { key: 'withdraw', label: '提现功能', desc: '控制用户提现入口' },
              { key: 'register', label: '注册功能', desc: '控制新用户注册' },
              { key: 'trade', label: '模拟交易', desc: '控制模拟交易功能' },
              { key: 'ticker', label: '跑马灯', desc: '控制顶部公告滚动' },
            ].map(item => (
              <div key={item.key} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <button onClick={() => toggle(item.key)}>
                  {switches[item.key as keyof typeof switches] ? (
                    <ToggleRight className="w-8 h-8 text-[#003366]" />
                  ) : (
                    <ToggleLeft className="w-8 h-8 text-muted-foreground" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Style Config */}
        <div className="bg-card border rounded-xl p-4">
          <h3 className="font-semibold mb-3">样式配置</h3>
          <div className="space-y-3">
            <div>
              <label className="text-sm text-muted-foreground">默认主题</label>
              <div className="flex gap-2 mt-1">
                <button onClick={() => setTheme('light')} className={`flex-1 py-2 rounded-lg text-sm flex items-center justify-center gap-1 ${theme === 'light' ? 'bg-[#003366] text-white' : 'bg-muted'}`}><Sun className="w-4 h-4" /> 浅色</button>
                <button onClick={() => setTheme('dark')} className={`flex-1 py-2 rounded-lg text-sm flex items-center justify-center gap-1 ${theme === 'dark' ? 'bg-[#003366] text-white' : 'bg-muted'}`}><Moon className="w-4 h-4" /> 深色</button>
              </div>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">默认语言</label>
              <div className="flex gap-2 mt-1">
                {['zh-CN', 'zh-TW', 'en'].map(l => (
                  <button key={l} onClick={() => setLang(l)} className={`flex-1 py-2 rounded-lg text-sm ${lang === l ? 'bg-[#003366] text-white' : 'bg-muted'}`}>
                    {l === 'zh-CN' ? '简体' : l === 'zh-TW' ? '繁體' : 'English'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <button onClick={() => alert('设置已保存')} className="w-full py-3 bg-[#003366] text-white rounded-xl font-medium flex items-center justify-center gap-2">
          <Save className="w-4 h-4" /> 保存设置
        </button>
      </div>
    </div>
  )
}
