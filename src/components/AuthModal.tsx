import { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login, signup } = useAuth();

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setName('');
    setErrorMsg('');
  };

  const handleClose = () => {
    resetForm();
    setActiveTab('login');
    setIsSuccess(false);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !password || (activeTab === 'signup' && !name)) {
      setErrorMsg('모든 필드를 입력해주세요.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('비밀번호는 6자리 이상이어야 합니다.');
      return;
    }

    setIsLoading(true);

    try {
      if (activeTab === 'login') {
        await login(email, password);
        handleClose();
      } else {
        await signup(email, password, name);
        setIsSuccess(true);
        setTimeout(() => {
          handleClose();
        }, 3000);
      }
    } catch (err: any) {
      // Firebase error code translation
      let message = '오류가 발생했습니다.';
      if (err.code === 'auth/email-already-in-use') message = '이미 가입된 이메일입니다.';
      else if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') message = '이메일 또는 비밀번호가 일치하지 않습니다.';
      else if (err.code === 'auth/weak-password') message = '비밀번호는 6자리 이상이어야 합니다.';
      else if (err.code === 'auth/invalid-email') message = '유효하지 않은 이메일 형식입니다.';
      else if (err.code === 'auth/configuration-not-found') message = 'Firebase 인증 기능이 켜져있지 않습니다. 콘솔에서 이메일 로그인을 활성화해주세요.';
      else if (err.message) message = err.message;
      
      setErrorMsg(message);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-3xl p-8 w-full max-w-md relative shadow-2xl"
          >
            <button 
              onClick={handleClose}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors"
            >
              <X size={24} />
            </button>
            
            <div className="text-center mb-6 mt-2">
              <h2 className="text-2xl font-bold tracking-widest text-sb-main mb-2">S-BUDDIES</h2>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-100 mb-6">
              <button
                className={`flex-1 pb-3 text-sm font-bold transition-colors ${activeTab === 'login' ? 'border-b-2 border-gray-900 text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
                onClick={() => { setActiveTab('login'); setErrorMsg(''); }}
              >
                로그인
              </button>
              <button
                className={`flex-1 pb-3 text-sm font-bold transition-colors ${activeTab === 'signup' ? 'border-b-2 border-gray-900 text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
                onClick={() => { setActiveTab('signup'); setErrorMsg(''); }}
              >
                회원가입
              </button>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-xl font-medium">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {activeTab === 'signup' && (
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">이름</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="이름을 입력해주세요"
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sb-main/20 focus:border-sb-main transition-colors text-sm"
                  />
                </div>
              )}
              
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">이메일</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="hello@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sb-main/20 focus:border-sb-main transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">비밀번호</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="6자리 이상 입력해주세요"
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sb-main/20 focus:border-sb-main transition-colors text-sm"
                />
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full sb-button sb-button-primary mt-6 !py-4"
              >
                {isLoading ? '처리 중...' : (activeTab === 'login' ? '로그인' : '회원가입 완료')}
              </button>
            </form>

            <p className="text-center text-xs text-gray-400 mt-8">
              가입 시 S-Buddies의 이용약관 및 개인정보처리방침에 동의하게 됩니다.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-8 w-full max-w-md text-center shadow-2xl"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
              className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle size={40} className="text-green-500" />
            </motion.div>
            <h2 className="text-2xl font-bold mb-2">환영합니다, {name}님!</h2>
            <p className="text-gray-500 mb-6">가입 기념 10% 할인 쿠폰이 발급되었습니다.<br/>마이페이지에서 확인해보세요.</p>
            <button 
              onClick={handleClose}
              className="sb-button sb-button-primary w-full"
            >
              쇼핑 시작하기
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
