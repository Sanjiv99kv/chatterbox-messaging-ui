import { useState } from 'react';
import { Phone, ChevronDown, MessageCircle, Lock, ArrowRight } from 'lucide-react';

interface PhoneLoginScreenProps {
  onSendOtp: (phone: string) => void;
}

const countryCodes = [
  { code: '+1', country: 'United States', flag: '🇺🇸' },
  { code: '+44', country: 'United Kingdom', flag: '🇬🇧' },
  { code: '+91', country: 'India', flag: '🇮🇳' },
  { code: '+81', country: 'Japan', flag: '🇯🇵' },
  { code: '+49', country: 'Germany', flag: '🇩🇪' },
  { code: '+33', country: 'France', flag: '🇫🇷' },
  { code: '+86', country: 'China', flag: '🇨🇳' },
  { code: '+55', country: 'Brazil', flag: '🇧🇷' },
  { code: '+971', country: 'UAE', flag: '🇦🇪' },
  { code: '+65', country: 'Singapore', flag: '🇸🇬' },
];

export function PhoneLoginScreen({ onSendOtp }: PhoneLoginScreenProps) {
  const [phone, setPhone] = useState('');
  const [selectedCode, setSelectedCode] = useState(countryCodes[2]);
  const [showCodes, setShowCodes] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isValid = phone.length >= 7;

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left branding panel - hidden on small screens */}
      <div className="hidden lg:flex lg:w-[45%] bg-primary relative overflow-hidden flex-col items-center justify-center p-12">
        {/* Decorative circles */}
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-primary-foreground/5" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-primary-foreground/5" />
        <div className="absolute top-1/4 right-10 w-40 h-40 rounded-full bg-primary-foreground/5" />

        <div className="relative z-10 text-center max-w-sm">
          <div className="w-24 h-24 rounded-3xl bg-primary-foreground/15 backdrop-blur-sm flex items-center justify-center mx-auto mb-8 shadow-lg">
            <MessageCircle className="w-12 h-12 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold text-primary-foreground mb-4 tracking-tight">ChatApp</h1>
          <p className="text-primary-foreground/70 text-lg leading-relaxed">
            Simple, reliable, private messaging. Connect with friends and family instantly.
          </p>

          <div className="mt-12 space-y-4 text-left">
            {[
              { icon: '🔒', text: 'End-to-end encrypted messages' },
              { icon: '📞', text: 'Crystal clear voice & video calls' },
              { icon: '🌍', text: 'Available in 180+ countries' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-primary-foreground/80">
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right login form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-[420px]">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-10">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">ChatApp</h1>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">Welcome back</h2>
            <p className="text-muted-foreground">Enter your phone number to continue</p>
          </div>

          <div className="space-y-5">
            {/* Country selector */}
            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Country</label>
              <div className="relative">
                <button
                  onClick={() => setShowCodes(!showCodes)}
                  className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl border border-input bg-card text-foreground text-sm hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{selectedCode.flag}</span>
                    <span className="font-medium">{selectedCode.country}</span>
                    <span className="text-muted-foreground">{selectedCode.code}</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${showCodes ? 'rotate-180' : ''}`} />
                </button>
                {showCodes && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowCodes(false)} />
                    <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-xl shadow-2xl z-50 max-h-56 overflow-y-auto scrollbar-thin">
                      {countryCodes.map(cc => (
                        <button
                          key={cc.code}
                          onClick={() => { setSelectedCode(cc); setShowCodes(false); }}
                          className={`w-full text-left px-4 py-3 text-sm hover:bg-sidebar-hover transition-colors flex items-center gap-3 ${
                            cc.code === selectedCode.code ? 'bg-primary/5 text-primary' : ''
                          }`}
                        >
                          <span className="text-lg">{cc.flag}</span>
                          <span className="font-medium flex-1">{cc.country}</span>
                          <span className="text-muted-foreground">{cc.code}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Phone number */}
            <div>
              <label className="block text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Phone Number</label>
              <div className={`flex items-center rounded-xl border-2 transition-all bg-card overflow-hidden ${
                isFocused ? 'border-primary shadow-sm shadow-primary/10' : 'border-input'
              }`}>
                <div className="flex items-center gap-1 px-4 py-3.5 border-r border-input bg-secondary/50">
                  <span className="text-sm">{selectedCode.flag}</span>
                  <span className="text-sm font-semibold text-foreground">{selectedCode.code}</span>
                </div>
                <div className="flex-1 relative">
                  <input
                    type="tel"
                    placeholder="Enter phone number"
                    value={phone}
                    onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className="w-full px-4 py-3.5 bg-transparent text-foreground placeholder:text-muted-foreground text-sm font-medium focus:outline-none"
                    maxLength={15}
                  />
                </div>
                {isValid && (
                  <div className="pr-3">
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <svg className="w-3 h-3 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Submit */}
            <button
              onClick={() => isValid && onSendOtp(`${selectedCode.code}${phone}`)}
              disabled={!isValid}
              className={`w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                isValid
                  ? 'bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/25 active:scale-[0.98]'
                  : 'bg-muted text-muted-foreground cursor-not-allowed'
              }`}
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 py-1">
              <div className="flex-1 h-px bg-border" />
              <span className="text-xs text-muted-foreground">or</span>
              <div className="flex-1 h-px bg-border" />
            </div>

            {/* QR Code option */}
            <button className="w-full py-3 rounded-xl border border-border text-foreground font-medium text-sm hover:bg-sidebar-hover transition-colors flex items-center justify-center gap-2">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="3" height="3" />
                <rect x="18" y="18" width="3" height="3" />
                <rect x="18" y="14" width="3" height="1" />
                <rect x="14" y="18" width="1" height="3" />
              </svg>
              Link with QR Code
            </button>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center space-y-3">
            <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <Lock className="w-3 h-3" />
              <span>Your data is end-to-end encrypted</span>
            </div>
            <p className="text-xs text-muted-foreground">
              By continuing, you agree to our{' '}
              <button className="text-primary hover:underline">Terms of Service</button>
              {' '}and{' '}
              <button className="text-primary hover:underline">Privacy Policy</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
