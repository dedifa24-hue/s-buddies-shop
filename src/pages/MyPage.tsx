import { MapPin, Package, Ticket, ChevronRight, LogOut, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function MyPage() {
  const { isAuthenticated, currentUser, logout } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="py-24 max-w-lg mx-auto w-full text-center flex flex-col items-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mb-6">
          <User size={32} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">로그인이 필요합니다</h1>
        <p className="text-gray-500 mb-8">마이페이지는 로그인 후 이용하실 수 있습니다.<br/>상단 우측의 유저 아이콘을 클릭해 로그인해주세요.</p>
      </div>
    );
  }

  return (
    <div className="py-8 max-w-5xl mx-auto w-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Dashboard</h1>
          <p className="text-gray-500 mt-2">반갑습니다, {currentUser?.name}님. S-Buddies와 함께하는 일상을 확인해보세요.</p>
        </div>
        <div className="hidden sm:flex flex-col items-end">
          <div className="w-14 h-14 rounded-full bg-sb-main flex items-center justify-center text-white font-bold text-xl shadow-md mb-2">
            {currentUser?.name?.charAt(0).toUpperCase()}
          </div>
          <button 
            onClick={logout}
            className="text-xs text-gray-400 hover:text-gray-900 flex items-center gap-1 transition-colors"
          >
            <LogOut size={12} /> 로그아웃
          </button>
        </div>
      </div>

      {/* Mobile Logout (shown only on small screens) */}
      <div className="sm:hidden mb-6 flex justify-end">
        <button 
          onClick={logout}
          className="text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1 transition-colors bg-white px-3 py-1.5 rounded-lg border border-gray-100"
        >
          <LogOut size={14} /> 로그아웃
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {/* Quick Stats */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
            <Package size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">배송 중</p>
            <p className="text-2xl font-bold">1<span className="text-sm font-normal text-gray-400 ml-1">건</span></p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
            <Ticket size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">보유 쿠폰</p>
            <p className="text-2xl font-bold">2<span className="text-sm font-normal text-gray-400 ml-1">장</span></p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
            <MapPin size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">기본 배송지</p>
            <p className="text-sm font-bold truncate max-w-[120px]">등록된 배송지 없음</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Recent Orders */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">최근 주문 내역</h2>
              <button className="text-sm text-gray-500 hover:text-sb-main transition-colors flex items-center gap-1">
                전체보기 <ChevronRight size={16} />
              </button>
            </div>
            
            <div className="space-y-4">
              {[1, 2].map((order) => (
                <div key={order} className="flex flex-col sm:flex-row gap-4 p-4 border border-gray-100 rounded-2xl hover:border-gray-200 transition-colors">
                  <div className="w-20 h-20 bg-gray-100 rounded-xl flex-shrink-0"></div>
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs text-gray-400 font-medium tracking-widest">2026.05.{10 - order}</span>
                      <span className={`text-xs font-bold px-2 py-1 rounded-md ${order === 1 ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                        {order === 1 ? '배송중' : '배송완료'}
                      </span>
                    </div>
                    <Link to={`/product/${order}`} className="font-bold text-gray-900 hover:text-sb-main transition-colors mb-1 block">
                      Signature Custom Keycap
                    </Link>
                    <p className="text-sm text-gray-500">옵션: Deep Green / "HELLO"</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          {/* Coupons Area */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-6">내 쿠폰함</h2>
            <div className="space-y-4">
              <div className="relative overflow-hidden bg-gradient-to-r from-sb-main to-[#005c4a] rounded-2xl p-5 text-white">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full translate-x-8 -translate-y-8"></div>
                <h3 className="font-bold text-lg mb-1">웰컴 10% 할인 쿠폰</h3>
                <p className="text-sm text-white/80 mb-4">가입 축하 기념 전 상품 적용</p>
                <div className="flex justify-between items-end border-t border-white/20 pt-3">
                  <span className="text-xs text-white/70">~ 2026.06.01 까지</span>
                  <button className="text-xs font-bold bg-white text-sb-main px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
                    적용하기
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Quick Links */}
          <section className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-4">고객 센터</h2>
            <ul className="space-y-3">
              <li><button className="text-gray-600 hover:text-sb-main transition-colors text-sm w-full text-left flex justify-between">1:1 문의 내역 <ChevronRight size={16}/></button></li>
              <li><button className="text-gray-600 hover:text-sb-main transition-colors text-sm w-full text-left flex justify-between">공지사항 <ChevronRight size={16}/></button></li>
              <li><button className="text-gray-600 hover:text-sb-main transition-colors text-sm w-full text-left flex justify-between">이용약관 <ChevronRight size={16}/></button></li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
