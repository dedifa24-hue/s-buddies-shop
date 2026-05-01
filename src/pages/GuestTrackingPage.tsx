import { Search, Package } from 'lucide-react';

export default function GuestTrackingPage() {
  return (
    <div className="py-12 max-w-2xl mx-auto w-full min-h-[60vh] flex flex-col justify-center">
      <div className="text-center mb-10">
        <span className="sb-category mb-2 block">Track Order</span>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">비회원 주문조회</h1>
        <p className="text-gray-500">주문번호와 비밀번호를 입력하시면 배송 상태를 확인하실 수 있습니다.</p>
      </div>

      <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-100 shadow-sm">
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">주문번호</label>
            <input 
              type="text" 
              placeholder="예: SB-20260501-1234"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sb-main/20 focus:border-sb-main transition-colors uppercase tracking-wider"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">주문 시 설정한 비밀번호</label>
            <input 
              type="password" 
              placeholder="비밀번호를 입력해주세요"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sb-main/20 focus:border-sb-main transition-colors"
            />
          </div>

          <button className="sb-button sb-button-primary w-full mt-4 flex items-center justify-center gap-2 py-4">
            <Search size={20} /> 조회하기
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-gray-100 flex items-start gap-4">
          <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0 text-gray-400">
            <Package size={20} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-1">배송 안내</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              커스텀 제작 상품의 경우 결제 완료 후 영업일 기준 3~5일의 제작 기간이 소요됩니다.<br/>
              주문 상태가 '제작 중'으로 변경된 이후에는 취소 및 옵션 변경이 불가합니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
