import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type MockupType = 'keycap' | 'keyring';

export default function CustomPreview() {
  const [text, setText] = useState('');
  const [mockupType, setMockupType] = useState<MockupType>('keycap');
  const [color, setColor] = useState('#003e32');

  return (
    <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
      <div className="flex flex-col md:flex-row gap-8 items-center">
        {/* Preview Area */}
        <div className="w-full md:w-1/2 aspect-square bg-gray-50 rounded-2xl flex items-center justify-center relative overflow-hidden">
          <div className="absolute top-4 left-4">
            <span className="sb-badge bg-white shadow-sm">Live Preview</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={mockupType}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="relative flex items-center justify-center w-full h-full"
            >
              {mockupType === 'keycap' ? (
                /* Keycap Mockup Placeholder */
                <div 
                  className="w-48 h-48 rounded-xl shadow-lg border-b-8 border-gray-300 relative flex items-center justify-center transition-colors duration-300"
                  style={{ backgroundColor: color }}
                >
                  <div className="absolute inset-2 border-t-2 border-white/20 rounded-lg"></div>
                  <motion.span 
                    key={text}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-3xl font-bold tracking-widest text-white/90 drop-shadow-sm uppercase"
                  >
                    {text || "S-BUDDIES"}
                  </motion.span>
                </div>
              ) : (
                /* Keyring Mockup Placeholder */
                <div className="relative flex flex-col items-center mt-12">
                  <div className="w-12 h-12 border-4 border-gray-300 rounded-full mb-[-10px] z-10 shadow-sm bg-transparent"></div>
                  <div className="w-4 h-8 bg-gray-300 rounded-sm mb-[-5px] z-0"></div>
                  <div 
                    className="w-32 h-40 rounded-full shadow-md relative flex items-center justify-center transition-colors duration-300 border-2 border-white/20"
                    style={{ backgroundColor: color }}
                  >
                    <motion.span 
                      key={text}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-xl font-bold tracking-widest text-white/90 drop-shadow-sm rotate-[-10deg] uppercase"
                    >
                      {text || "TAG"}
                    </motion.span>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls Area */}
        <div className="w-full md:w-1/2 flex flex-col gap-6">
          <div>
            <span className="sb-category mb-2 block">Customization</span>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Make it Yours</h3>
            <p className="text-gray-500 text-sm">실시간으로 반영되는 나만의 굿즈를 확인해보세요.</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Item Type</label>
              <div className="flex gap-2">
                <button 
                  onClick={() => setMockupType('keycap')}
                  className={`flex-1 py-3 rounded-xl border transition-all active:scale-95 font-medium text-sm ${mockupType === 'keycap' ? 'border-sb-main bg-sb-main-light text-sb-main' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                >
                  Keycap
                </button>
                <button 
                  onClick={() => setMockupType('keyring')}
                  className={`flex-1 py-3 rounded-xl border transition-all active:scale-95 font-medium text-sm ${mockupType === 'keyring' ? 'border-sb-main bg-sb-main-light text-sb-main' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                >
                  Keyring
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Custom Text</label>
              <input 
                type="text" 
                value={text}
                onChange={(e) => setText(e.target.value.substring(0, 10))}
                placeholder="Enter up to 10 letters"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sb-main/20 focus:border-sb-main transition-colors uppercase"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Base Color</label>
              <div className="flex gap-3">
                {['#003e32', '#1a2c56', '#e11d48', '#d97706', '#4b5563'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className={`w-10 h-10 rounded-full border-2 transition-transform active:scale-90 ${color === c ? 'border-gray-900 scale-110' : 'border-transparent hover:scale-105'}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>
          
          <button className="sb-button sb-button-primary w-full mt-4">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
