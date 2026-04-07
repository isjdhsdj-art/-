import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Shield, 
  Terminal, 
  Zap, 
  Trash2, 
  UserMinus, 
  PlusCircle, 
  MessageSquare, 
  Image as ImageIcon, 
  Settings, 
  Activity,
  LogOut,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

interface Guild {
  id: string;
  name: string;
}

export default function App() {
  const [token, setToken] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [botUser, setBotUser] = useState("");
  const [guilds, setGuilds] = useState<Guild[]>([]);
  const [selectedGuild, setSelectedGuild] = useState("");
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [spamMessage, setSpamMessage] = useState("Cyber Attack!");
  const [spamCount, setSpamCount] = useState(10);
  const [roomName, setRoomName] = useState("cyber-room");
  const [roomCount, setRoomCount] = useState(5);
  const [roleName, setRoleName] = useState("Cyber");
  const [roleCount, setRoleCount] = useState(5);
  const [serverName, setServerName] = useState("");
  const [serverIcon, setServerIcon] = useState("");

  const addLog = (msg: string) => {
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 50));
  };

  const handleLogin = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await fetch("/api/bot/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await res.json();
      if (data.success) {
        setIsLoggedIn(true);
        setBotUser(data.user);
        setGuilds(data.guilds);
        addLog(`تم تسجيل الدخول بنجاح كـ ${data.user}`);
      } else {
        addLog(`خطأ: ${data.error}`);
      }
    } catch (err) {
      addLog("فشل الاتصال بالسيرفر");
    } finally {
      setLoading(false);
    }
  };

  const runAction = async (action: string, extraData: any = {}) => {
    if (!selectedGuild) {
      addLog("يرجى اختيار سيرفر أولاً");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/bot/action", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, guildId: selectedGuild, action, data: extraData }),
      });
      const data = await res.json();
      if (data.success) {
        addLog(`تم تنفيذ العملية: ${action}`);
      } else {
        addLog(`خطأ في التنفيذ: ${data.error}`);
      }
    } catch (err) {
      addLog("فشل في تنفيذ العملية");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-4 md:p-8" dir="rtl">
      {/* Header */}
      <header className="w-full max-w-6xl flex justify-between items-center mb-12 border-b border-cyber-green pb-4">
        <div className="flex items-center gap-3">
          <Shield className="w-10 h-10 text-cyber-green animate-pulse" />
          <h1 className="text-3xl font-bold tracking-tighter text-cyber-green uppercase">
            Cyber <span className="text-white">Panel</span>
          </h1>
        </div>
        <div className="text-xs font-mono opacity-50">
          الحربييي
        </div>
      </header>

      {!isLoggedIn ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md cyber-border bg-cyber-gray p-8 rounded-lg"
        >
          <div className="flex items-center gap-2 mb-6">
            <Terminal className="w-5 h-5" />
            <h2 className="text-xl font-bold">تسجيل دخول البوت</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm mb-2 opacity-70">توكن البوت (Bot Token)</label>
              <input 
                type="password"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="MTAy..."
                className="w-full bg-black border border-cyber-green p-3 text-cyber-green font-mono focus:outline-none focus:ring-1 focus:ring-cyber-green"
              />
            </div>
            <button 
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-cyber-green text-black font-bold py-3 hover:bg-opacity-80 transition-all disabled:opacity-50"
            >
              {loading ? "جاري الاتصال..." : "تفعيل البوت"}
            </button>
          </div>
        </motion.div>
      ) : (
        <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sidebar / Stats */}
          <div className="lg:col-span-3 space-y-6">
            <div className="cyber-border bg-cyber-gray p-6 rounded-lg">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-5 h-5" />
                <h3 className="font-bold">حالة البوت</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="opacity-70">الاسم:</span>
                  <span className="text-white">{botUser}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">الحالة:</span>
                  <span className="text-cyber-green">متصل</span>
                </div>
              </div>
              <button 
                onClick={() => setIsLoggedIn(false)}
                className="mt-6 w-full border border-red-500 text-red-500 py-2 text-xs hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" /> تسجيل خروج
              </button>
            </div>

            <div className="cyber-border bg-cyber-gray p-6 rounded-lg">
              <h3 className="font-bold mb-4">اختر السيرفر</h3>
              <select 
                value={selectedGuild}
                onChange={(e) => setSelectedGuild(e.target.value)}
                className="w-full bg-black border border-cyber-green p-2 text-sm text-cyber-green focus:outline-none"
              >
                <option value="">-- اختر سيرفر --</option>
                {guilds.map(g => (
                  <option key={g.id} value={g.id}>{g.name}</option>
                ))}
              </select>
            </div>

            <div className="cyber-border bg-black p-4 rounded-lg h-[300px] overflow-y-auto font-mono text-[10px] space-y-1">
              <div className="text-cyber-green opacity-50 mb-2 border-b border-cyber-green border-opacity-20 pb-1">سجل العمليات (LOGS)</div>
              {logs.map((log, i) => (
                <div key={i} className="border-l border-cyber-green pl-2">{log}</div>
              ))}
              {logs.length === 0 && <div className="opacity-30">بانتظار العمليات...</div>}
            </div>
          </div>

          {/* Main Dashboard */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {/* Action Cards */}
            <ActionCard 
              title="تصفية الأعضاء" 
              icon={<UserMinus />} 
              desc="طرد جميع الأعضاء من السيرفر"
              onAction={() => runAction("ban_members")}
              loading={loading}
              danger
            />
            <ActionCard 
              title="تصفية البوتات" 
              icon={<Zap />} 
              desc="طرد جميع البوتات الأخرى"
              onAction={() => runAction("ban_bots")}
              loading={loading}
              danger
            />
            <ActionCard 
              title="حذف الرومات" 
              icon={<Trash2 />} 
              desc="مسح جميع القنوات الصوتية والكتابية"
              onAction={() => runAction("delete_channels")}
              loading={loading}
              danger
            />
            <ActionCard 
              title="حذف الرتب" 
              icon={<Settings />} 
              desc="مسح جميع الرتب الموجودة"
              onAction={() => runAction("delete_roles")}
              loading={loading}
              danger
            />
            <ActionCard 
              title="حذف الايموجيات" 
              icon={<ImageIcon />} 
              desc="مسح جميع الايموجيات المخصصة"
              onAction={() => runAction("delete_emojis")}
              loading={loading}
              danger
            />

            {/* Complex Actions */}
            <div className="cyber-border bg-cyber-gray p-5 rounded-lg space-y-4">
              <div className="flex items-center gap-2 text-cyber-green">
                <MessageSquare className="w-5 h-5" />
                <h3 className="font-bold">سبام الرومات</h3>
              </div>
              <input 
                value={spamMessage}
                onChange={(e) => setSpamMessage(e.target.value)}
                placeholder="الرسالة..."
                className="w-full bg-black border border-cyber-green p-2 text-xs"
              />
              <input 
                type="number"
                value={spamCount}
                onChange={(e) => setSpamCount(Number(e.target.value))}
                placeholder="العدد"
                className="w-full bg-black border border-cyber-green p-2 text-xs"
              />
              <button 
                onClick={() => runAction("spam_channels", { message: spamMessage, count: spamCount })}
                className="w-full bg-cyber-green text-black font-bold py-2 text-sm"
              >
                بدء السبام
              </button>
            </div>

            <div className="cyber-border bg-cyber-gray p-5 rounded-lg space-y-4">
              <div className="flex items-center gap-2 text-cyber-green">
                <PlusCircle className="w-5 h-5" />
                <h3 className="font-bold">إنشاء رومات</h3>
              </div>
              <input 
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
                placeholder="اسم الروم..."
                className="w-full bg-black border border-cyber-green p-2 text-xs"
              />
              <input 
                type="number"
                value={roomCount}
                onChange={(e) => setRoomCount(Number(e.target.value))}
                placeholder="العدد"
                className="w-full bg-black border border-cyber-green p-2 text-xs"
              />
              <button 
                onClick={() => runAction("create_channels", { name: roomName, count: roomCount })}
                className="w-full bg-cyber-green text-black font-bold py-2 text-sm"
              >
                إنشاء
              </button>
            </div>

            <div className="cyber-border bg-cyber-gray p-5 rounded-lg space-y-4">
              <div className="flex items-center gap-2 text-cyber-green">
                <Settings className="w-5 h-5" />
                <h3 className="font-bold">إنشاء رتب</h3>
              </div>
              <input 
                value={roleName}
                onChange={(e) => setRoleName(e.target.value)}
                placeholder="اسم الرتبة..."
                className="w-full bg-black border border-cyber-green p-2 text-xs"
              />
              <input 
                type="number"
                value={roleCount}
                onChange={(e) => setRoleCount(Number(e.target.value))}
                placeholder="العدد"
                className="w-full bg-black border border-cyber-green p-2 text-xs"
              />
              <button 
                onClick={() => runAction("create_roles", { name: roleName, count: roleCount })}
                className="w-full bg-cyber-green text-black font-bold py-2 text-sm"
              >
                إنشاء
              </button>
            </div>

            <div className="cyber-border bg-cyber-gray p-5 rounded-lg space-y-4 md:col-span-2 xl:col-span-1">
              <div className="flex items-center gap-2 text-cyber-green">
                <Activity className="w-5 h-5" />
                <h3 className="font-bold">إعدادات السيرفر</h3>
              </div>
              <input 
                value={serverName}
                onChange={(e) => setServerName(e.target.value)}
                placeholder="اسم السيرفر الجديد..."
                className="w-full bg-black border border-cyber-green p-2 text-xs"
              />
              <input 
                value={serverIcon}
                onChange={(e) => setServerIcon(e.target.value)}
                placeholder="رابط الصورة..."
                className="w-full bg-black border border-cyber-green p-2 text-xs"
              />
              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => runAction("change_name", { name: serverName })}
                  className="bg-cyber-green text-black font-bold py-2 text-xs"
                >
                  تغيير الاسم
                </button>
                <button 
                  onClick={() => runAction("change_icon", { url: serverIcon })}
                  className="bg-cyber-green text-black font-bold py-2 text-xs"
                >
                  تغيير الصورة
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Matrix Rain Effect Placeholder */}
      <div className="matrix-bg">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="absolute text-[10px] font-mono" style={{ left: `${i * 5}%`, top: `${Math.random() * 100}%` }}>
            {Math.random() > 0.5 ? "1" : "0"}
          </div>
        ))}
      </div>
    </div>
  );
}

function ActionCard({ title, icon, desc, onAction, loading, danger = false }: any) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={`cyber-border bg-cyber-gray p-5 rounded-lg flex flex-col justify-between cyber-glow transition-all ${danger ? 'border-red-900 border-opacity-50' : ''}`}
    >
      <div>
        <div className={`flex items-center gap-2 mb-2 ${danger ? 'text-red-500' : 'text-cyber-green'}`}>
          {icon}
          <h3 className="font-bold">{title}</h3>
        </div>
        <p className="text-xs opacity-60 mb-4">{desc}</p>
      </div>
      <button 
        onClick={onAction}
        disabled={loading}
        className={`w-full py-2 font-bold text-sm transition-all ${danger ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-cyber-green text-black hover:bg-opacity-80'}`}
      >
        تنفيذ
      </button>
    </motion.div>
  );
}
