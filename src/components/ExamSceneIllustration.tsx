import React from 'react';
import { SceneKey } from '../types/aptis';

interface ExamSceneIllustrationProps {
  sceneId: SceneKey;
  caption?: string;
  className?: string;
}

/**
 * Bộ tranh minh họa SVG vector đa lớp sắc nét 100% offline/localhost cho Speaking Part 2 & Part 3.
 * Giàu chi tiết bối cảnh, con người, hành động và đồ vật để thí sinh có đủ ý mô tả trong 45 giây.
 */
export const ExamSceneIllustration: React.FC<ExamSceneIllustrationProps> = ({
  sceneId,
  caption,
  className = '',
}) => {
  return (
    <figure
      className={`overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm ${className}`}
    >
      <div className="aspect-[16/10] w-full bg-slate-100">
        {sceneId === 'cafe-remote-work' && <CafeRemoteWorkSvg />}
        {sceneId === 'mountain-hiking' && <MountainHikingSvg />}
        {sceneId === 'beach-vacation' && <BeachVacationSvg />}
        {sceneId === 'family-dinner' && <FamilyDinnerSvg />}
        {sceneId === 'park-photography' && <ParkPhotographySvg />}
        {sceneId === 'bicycle-commute' && <BicycleCommuteSvg />}
        {sceneId === 'city-traffic' && <CityTrafficSvg />}
        {sceneId === 'home-office-tech' && <HomeOfficeTechSvg />}
        {sceneId === 'traditional-library' && <TraditionalLibrarySvg />}
        {sceneId === 'online-learning-desk' && <OnlineLearningDeskSvg />}
      </div>
      {caption && (
        <figcaption className="border-t border-slate-200 bg-slate-50 px-3.5 py-2 text-center text-xs font-semibold text-slate-600">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

/* ============================================================================
 * SCENE 1: WORKING IN A BUSY MODERN CAFÉ (SPEAKING PART 2)
 * Chi tiết: Cửa sổ lớn nhìn ra phố cây xanh, người phụ nữ gõ laptop + tách cà phê
 * bốc khói + sổ tay + tai nghe, đôi bạn trò chuyện phía sau, quầy barista & bánh.
 * ============================================================================ */
const CafeRemoteWorkSvg: React.FC = () => (
  <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="A young woman working on a laptop in a sunny modern café">
    <defs>
      <linearGradient id="cafeWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FDF6EC" />
        <stop offset="100%" stopColor="#F3E5D0" />
      </linearGradient>
      <linearGradient id="skyOutside" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#BAE6FD" />
        <stop offset="100%" stopColor="#E0F2FE" />
      </linearGradient>
      <linearGradient id="woodTable" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#92400E" />
        <stop offset="50%" stopColor="#B45309" />
        <stop offset="100%" stopColor="#78350F" />
      </linearGradient>
    </defs>

    {/* Tường quán cà phê */}
    <rect width="640" height="400" fill="url(#cafeWall)" />
    {/* Sàn gỗ */}
    <rect y="305" width="640" height="95" fill="#D6C2A5" />

    {/* Cửa sổ lớn nhìn ra phố */}
    <rect x="24" y="28" width="290" height="190" rx="6" fill="url(#skyOutside)" stroke="#78350F" strokeWidth="6" />
    {/* Tòa nhà phố & cây xanh ngoài cửa sổ */}
    <rect x="42" y="110" width="55" height="105" fill="#CBD5E1" />
    <rect x="108" y="88" width="68" height="127" fill="#94A3B8" />
    <rect x="195" y="120" width="55" height="95" fill="#CBD5E1" />
    <circle cx="80" cy="185" r="32" fill="#22C55E" opacity="0.85" />
    <circle cx="255" cy="175" r="38" fill="#16A34A" opacity="0.85" />
    <line x1="169" y1="28" x2="169" y2="218" stroke="#78350F" strokeWidth="5" />
    <line x1="24" y1="130" x2="314" y2="130" stroke="#78350F" strokeWidth="4" />

    {/* Đèn treo trần ấm áp */}
    <line x1="150" y1="0" x2="150" y2="45" stroke="#1E293B" strokeWidth="2.5" />
    <path d="M130 62 Q150 38 170 62 Z" fill="#1E293B" />
    <circle cx="150" cy="64" r="7" fill="#FDE047" />
    <line x1="460" y1="0" x2="460" y2="48" stroke="#1E293B" strokeWidth="2.5" />
    <path d="M440 65 Q460 41 480 65 Z" fill="#1E293B" />
    <circle cx="460" cy="67" r="7" fill="#FDE047" />

    {/* Quầy Barista bên phải phía sau */}
    <rect x="355" y="155" width="265" height="150" fill="#475569" rx="4" />
    <rect x="350" y="148" width="275" height="14" fill="#78350F" rx="3" />
    {/* Bảng menu treo tường */}
    <rect x="390" y="42" width="185" height="75" rx="5" fill="#1E293B" stroke="#92400E" strokeWidth="4" />
    <text x="410" y="68" fill="#FDE68A" fontSize="13" fontWeight="bold" fontFamily="sans-serif">COFFEE &amp; PASTRY</text>
    <line x1="410" y1="80" x2="545" y2="80" stroke="#94A3B8" strokeWidth="2" />
    <line x1="410" y1="93" x2="520" y2="93" stroke="#94A3B8" strokeWidth="2" />
    <line x1="410" y1="105" x2="535" y2="105" stroke="#94A3B8" strokeWidth="2" />
    {/* Máy pha Espresso */}
    <rect x="490" y="108" width="70" height="40" rx="4" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />
    <rect x="502" y="122" width="46" height="18" fill="#1E293B" />
    {/* Tủ kính bánh ngọt */}
    <rect x="372" y="114" width="90" height="34" rx="4" fill="#E0F2FE" fillOpacity="0.65" stroke="#64748B" strokeWidth="2" />
    <ellipse cx="395" cy="137" rx="12" ry="6" fill="#D97706" />
    <ellipse cx="425" cy="137" rx="12" ry="6" fill="#B45309" />
    <ellipse cx="448" cy="138" rx="9" ry="5" fill="#F59E0B" />
    {/* Barista mặc tạp dề xanh đậm */}
    <circle cx="468" cy="108" r="14" fill="#FDBA74" />
    <path d="M454 104 Q468 88 482 104 Z" fill="#1E293B" />
    <rect x="453" y="122" width="30" height="28" rx="6" fill="#0F2537" />

    {/* Đôi bạn trò chuyện ở bàn phía sau bên trái */}
    <circle cx="78" cy="212" r="15" fill="#FED7AA" />
    <path d="M62 210 Q78 190 94 210 Z" fill="#451A03" />
    <rect x="61" y="228" width="34" height="42" rx="10" fill="#2563EB" />
    <circle cx="152" cy="215" r="15" fill="#FDBA74" />
    <path d="M138 210 Q152 192 167 212 Z" fill="#1E293B" />
    <rect x="135" y="231" width="34" height="40" rx="10" fill="#059669" />
    <rect x="85" y="254" width="60" height="8" rx="3" fill="#78350F" />
    <rect x="112" y="262" width="6" height="44" fill="#451A03" />

    {/* Chậu cây xanh trang trí góc phải */}
    <rect x="572" y="272" width="36" height="38" rx="4" fill="#B45309" />
    <ellipse cx="590" cy="242" rx="22" ry="30" fill="#15803D" />
    <ellipse cx="572" cy="252" rx="16" ry="20" fill="#22C55E" />
    <ellipse cx="608" cy="254" rx="15" ry="18" fill="#16A34A" />

    {/* NHÂN VẬT CHÍNH TIỀN CẢNH: Phụ nữ trẻ làm việc với laptop */}
    {/* Ghế */}
    <rect x="180" y="245" width="72" height="90" rx="10" fill="#334155" />
    {/* Tóc & đầu */}
    <circle cx="242" cy="186" r="24" fill="#FDBA74" />
    <path d="M214 186 Q218 152 248 156 Q272 162 266 196 Q254 176 230 178 Z" fill="#3E2723" />
    {/* Tai nghe chụp tai */}
    <path d="M220 182 Q242 152 264 182" fill="none" stroke="#1E293B" strokeWidth="4.5" />
    <rect x="216" y="178" width="9" height="16" rx="4" fill="#1D4ED8" />
    {/* Mắt & nụ cười tập trung */}
    <circle cx="252" cy="184" r="2.2" fill="#1E293B" />
    <path d="M250 194 Q256 198 261 194" fill="none" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
    {/* Áo len màu xanh navy & cánh tay gõ phím */}
    <path d="M210 214 Q242 206 270 222 L288 278 L205 278 Z" fill="#0F2537" />
    <path d="M254 236 L310 274 L302 284 L244 252 Z" fill="#173652" />
    <circle cx="310" cy="276" r="7" fill="#FDBA74" />

    {/* Bàn gỗ tiền cảnh */}
    <rect x="175" y="280" width="320" height="18" rx="5" fill="url(#woodTable)" />
    <rect x="210" y="298" width="12" height="92" fill="#451A03" />
    <rect x="448" y="298" width="12" height="92" fill="#451A03" />

    {/* Laptop bạc mở trên bàn */}
    <polygon points="300,280 375,280 398,218 325,218" fill="#E2E8F0" stroke="#475569" strokeWidth="3" />
    <rect x="285" y="274" width="96" height="7" rx="2" fill="#94A3B8" />
    <circle cx="356" cy="249" r="5" fill="#94A3B8" />

    {/* Tách Cappuccino bốc khói */}
    <rect x="415" y="256" width="26" height="22" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
    <path d="M441 260 Q450 265 441 273" fill="none" stroke="#64748B" strokeWidth="2.5" />
    <ellipse cx="428" cy="279" rx="18" ry="3.5" fill="#CBD5E1" />
    <path d="M423 250 Q420 242 425 236" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
    <path d="M432 248 Q436 240 431 233" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />

    {/* Sổ tay, bút và điện thoại đặt trên bàn */}
    <rect x="210" y="268" width="58" height="12" rx="2" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
    <line x1="220" y1="264" x2="262" y2="264" stroke="#1D4ED8" strokeWidth="3" strokeLinecap="round" />
    <rect x="456" y="272" width="24" height="8" rx="2" fill="#0F172A" />
  </svg>
);

/* ============================================================================
 * SCENE 2: MOUNTAIN HIKING & CAMPING (SPEAKING PART 3 — LEFT)
 * Chi tiết: Núi tuyết, rừng thông, đường mòn, 2 người leo núi đeo ba lô cầm gậy,
 * lều cắm trại màu cam, biển chỉ đường gỗ, mặt trời & chim bay.
 * ============================================================================ */
const MountainHikingSvg: React.FC = () => (
  <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="Two hikers walking along a sunny mountain trail">
    <defs>
      <linearGradient id="mtnSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#E0F2FE" />
      </linearGradient>
    </defs>

    {/* Bầu trời & mặt trời */}
    <rect width="640" height="400" fill="url(#mtnSky)" />
    <circle cx="535" cy="70" r="32" fill="#FEF08A" />
    {/* Mây */}
    <g fill="#FFFFFF" opacity="0.9">
      <ellipse cx="145" cy="68" rx="38" ry="16" />
      <ellipse cx="172" cy="62" rx="28" ry="14" />
      <ellipse cx="400" cy="86" rx="34" ry="13" />
    </g>

    {/* Dãy núi phủ tuyết */}
    <polygon points="0,255 150,95 310,255" fill="#64748B" />
    <polygon points="150,95 112,135 135,130 150,145 168,128 190,137" fill="#F8FAFC" />
    <polygon points="210,260 390,78 580,260" fill="#475569" />
    <polygon points="390,78 345,125 372,118 392,136 414,119 438,128" fill="#FFFFFF" />
    <polygon points="440,265 595,120 640,175 640,265" fill="#64748B" />

    {/* Sườn đồi xanh & đường mòn đất */}
    <path d="M0 245 Q190 205 360 250 Q510 290 640 235 L640 400 L0 400 Z" fill="#16A34A" />
    <path d="M0 290 Q240 265 440 315 Q560 345 640 320 L640 400 L0 400 Z" fill="#15803D" />
    <path d="M110 400 Q235 335 315 292 Q365 268 425 256 L445 262 Q382 282 342 308 Q275 352 195 400 Z" fill="#D97706" opacity="0.85" />

    {/* Rừng thông */}
    {[45, 92, 515, 565, 608].map((x, idx) => (
      <g key={x} transform={`translate(${x}, ${215 + (idx % 2) * 18})`}>
        <rect x="-4" y="34" width="8" height="20" fill="#78350F" />
        <polygon points="0,0 -22,38 22,38" fill="#14532D" />
        <polygon points="0,-16 -17,16 17,16" fill="#166534" />
      </g>
    ))}

    {/* Lều cắm trại màu cam trên bãi cỏ phía xa */}
    <polygon points="455,274 495,235 535,274" fill="#EA580C" />
    <polygon points="484,274 495,250 506,274" fill="#431407" />

    {/* Biển chỉ đường bằng gỗ */}
    <rect x="405" y="285" width="7" height="58" fill="#78350F" />
    <polygon points="398,292 442,292 450,300 442,308 398,308" fill="#B45309" />

    {/* Người leo núi 1 (Nữ, ba lô đỏ, gậy trekking) */}
    <g transform="translate(215, 228)">
      {/* Ba lô */}
      <rect x="-24" y="28" width="22" height="44" rx="7" fill="#DC2626" />
      {/* Chân */}
      <line x1="2" y1="78" x2="-8" y2="122" stroke="#1E293B" strokeWidth="9" strokeLinecap="round" />
      <line x1="12" y1="78" x2="26" y2="120" stroke="#1E293B" strokeWidth="9" strokeLinecap="round" />
      {/* Thân áo khoác vàng */}
      <rect x="-8" y="30" width="28" height="50" rx="10" fill="#EAB308" />
      {/* Đầu & mũ lưỡi trai */}
      <circle cx="8" cy="14" r="14" fill="#FDBA74" />
      <path d="M-6 10 Q8 -4 22 10 Z" fill="#1D4ED8" />
      <rect x="8" y="7" width="19" height="4" rx="2" fill="#1D4ED8" />
      {/* Tay & gậy trekking */}
      <line x1="14" y1="42" x2="36" y2="62" stroke="#EAB308" strokeWidth="7" strokeLinecap="round" />
      <line x1="36" y1="58" x2="44" y2="124" stroke="#334155" strokeWidth="3" />
    </g>

    {/* Người leo núi 2 (Nam, ba lô xanh, chỉ tay về đỉnh núi) */}
    <g transform="translate(310, 236)">
      <rect x="-22" y="26" width="20" height="42" rx="6" fill="#0F2537" />
      <line x1="2" y1="74" x2="-6" y2="115" stroke="#334155" strokeWidth="8.5" strokeLinecap="round" />
      <line x1="12" y1="74" x2="24" y2="114" stroke="#334155" strokeWidth="8.5" strokeLinecap="round" />
      <rect x="-6" y="28" width="26" height="48" rx="9" fill="#0284C7" />
      <circle cx="8" cy="13" r="13.5" fill="#FED7AA" />
      <path d="M-5 10 Q8 -3 21 10 Z" fill="#451A03" />
      <line x1="14" y1="38" x2="40" y2="26" stroke="#0284C7" strokeWidth="7" strokeLinecap="round" />
      <line x1="-2" y1="44" x2="-24" y2="64" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
      <line x1="-24" y1="60" x2="-30" y2="118" stroke="#334155" strokeWidth="2.8" />
    </g>
  </svg>
);

/* ============================================================================
 * SCENE 3: RELAXING BEACH HOLIDAY (SPEAKING PART 3 — RIGHT)
 * Chi tiết: Biển xanh, thuyền buồm, hàng dừa, ô dù bãi biển sọc xanh-trắng,
 * 2 người nằm ghế dài đọc sách/uống nước, bóng bãi biển, người bơi ngoài khơi.
 * ============================================================================ */
const BeachVacationSvg: React.FC = () => (
  <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="People relaxing under umbrellas on a sunny sandy beach">
    <defs>
      <linearGradient id="beachSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0EA5E9" />
        <stop offset="100%" stopColor="#BAE6FD" />
      </linearGradient>
      <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0284C7" />
        <stop offset="100%" stopColor="#38BDF8" />
      </linearGradient>
    </defs>

    {/* Trời & Mặt trời */}
    <rect width="640" height="175" fill="url(#beachSky)" />
    <circle cx="95" cy="64" r="32" fill="#FDE047" />
    <ellipse cx="485" cy="58" rx="40" ry="15" fill="#FFFFFF" opacity="0.9" />

    {/* Biển xanh & sóng trắng */}
    <rect y="165" width="640" height="105" fill="url(#oceanGrad)" />
    <path d="M0 245 Q120 232 240 248 Q380 262 520 244 Q585 236 640 246 L640 272 L0 272 Z" fill="#E0F2FE" opacity="0.8" />

    {/* Thuyền buồm ngoài khơi */}
    <polygon points="445,175 495,175 485,186 455,186" fill="#78350F" />
    <polygon points="470,173 470,120 495,168" fill="#FFFFFF" />
    <polygon points="466,173 466,132 448,168" fill="#FEF08A" />

    {/* Người đang bơi ngoài biển */}
    <circle cx="315" cy="212" r="7" fill="#FDBA74" />
    <path d="M298 220 Q315 214 334 220" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />

    {/* Bãi cát vàng */}
    <path d="M0 258 Q220 242 420 262 Q540 272 640 254 L640 400 L0 400 Z" fill="#FDE68A" />
    <path d="M0 320 Q320 302 640 326 L640 400 L0 400 Z" fill="#FCD34D" opacity="0.55" />

    {/* Cây dừa bên trái */}
    <path d="M28 360 Q45 250 75 155" fill="none" stroke="#92400E" strokeWidth="14" strokeLinecap="round" />
    <g transform="translate(75, 152)" fill="#15803D">
      <path d="M0 0 Q-48 -24 -76 8 Q-36 -2 0 0 Z" />
      <path d="M0 0 Q-28 -44 10 -62 Q-6 -28 0 0 Z" />
      <path d="M0 0 Q42 -36 74 -8 Q34 -14 0 0 Z" />
      <path d="M0 0 Q52 4 68 38 Q32 14 0 0 Z" />
    </g>

    {/* Ô bãi biển 1 (sọc xanh - trắng) & ghế dài người đọc sách */}
    <line x1="215" y1="215" x2="215" y2="345" stroke="#475569" strokeWidth="5" />
    <path d="M135 230 Q215 168 295 230 Z" fill="#1D4ED8" />
    <path d="M175 230 Q215 174 255 230 Z" fill="#FFFFFF" />
    {/* Ghế dài 1 */}
    <line x1="150" y1="335" x2="275" y2="335" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
    <line x1="150" y1="335" x2="132" y2="298" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
    {/* Người nằm đọc sách */}
    <circle cx="164" cy="296" r="13" fill="#FDBA74" />
    <rect x="172" y="308" width="54" height="20" rx="8" fill="#EF4444" />
    <rect x="220" y="318" width="42" height="12" rx="5" fill="#FDBA74" />
    {/* Cuốn sách mở */}
    <polygon points="188,292 208,286 210,305 190,310" fill="#FFFFFF" stroke="#0F2537" strokeWidth="2" />

    {/* Ô bãi biển 2 (sọc cam - trắng) & người thư giãn uống nước */}
    <line x1="468" y1="224" x2="468" y2="352" stroke="#475569" strokeWidth="5" />
    <path d="M392 238 Q468 178 544 238 Z" fill="#F97316" />
    <path d="M430 238 Q468 184 506 238 Z" fill="#FFFFFF" />
    <line x1="408" y1="342" x2="532" y2="342" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
    <line x1="532" y1="342" x2="548" y2="306" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
    <circle cx="516" cy="304" r="13" fill="#FED7AA" />
    <rect x="456" y="316" width="52" height="20" rx="8" fill="#0EA5E9" />
    <rect x="416" y="325" width="42" height="12" rx="5" fill="#FED7AA" />

    {/* Bóng bãi biển sặc sỡ trên cát */}
    <circle cx="340" cy="352" r="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    <path d="M340 332 A20 20 0 0 1 360 352 L340 352 Z" fill="#EF4444" />
    <path d="M320 352 A20 20 0 0 1 340 332 L340 352 Z" fill="#1D4ED8" />
    <path d="M340 352 L360 352 A20 20 0 0 1 340 372 Z" fill="#EAB308" />
  </svg>
);

/* ============================================================================
 * SCENE 4: FAMILY DINNER AT HOME (DỰ PHÒNG CHO CÁC ĐỀ MỞ RỘNG)
 * ============================================================================ */
const FamilyDinnerSvg: React.FC = () => (
  <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="A happy family sharing dinner around a warm dining table">
    <rect width="640" height="400" fill="#FEF3C7" />
    <rect y="290" width="640" height="110" fill="#D97706" opacity="0.25" />
    <rect x="120" y="235" width="400" height="26" rx="8" fill="#92400E" />
    <rect x="155" y="261" width="16" height="105" fill="#78350F" />
    <rect x="468" y="261" width="16" height="105" fill="#78350F" />
    {/* 4 thành viên */}
    {[
      { x: 185, c: '#1D4ED8' },
      { x: 275, c: '#DC2626' },
      { x: 365, c: '#059669' },
      { x: 455, c: '#7C3AED' },
    ].map((m) => (
      <g key={m.x}>
        <circle cx={m.x} cy="160" r="22" fill="#FDBA74" />
        <rect x={m.x - 24} y="185" width="48" height="52" rx="14" fill={m.c} />
      </g>
    ))}
    {/* Món ăn trên bàn */}
    <ellipse cx="320" cy="230" rx="46" ry="12" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
    <ellipse cx="220" cy="232" rx="22" ry="7" fill="#FFFFFF" />
    <ellipse cx="420" cy="232" rx="22" ry="7" fill="#FFFFFF" />
  </svg>
);

/* ============================================================================
 * SCENE 5: WILDLIFE & NATURE PHOTOGRAPHY IN A BOTANICAL PARK (TEST 02 PART 2)
 * ============================================================================ */
const ParkPhotographySvg: React.FC = () => (
  <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="A photographer taking photos of birds and flowers in a sunny park">
    <defs>
      <linearGradient id="parkSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7DD3FC" />
        <stop offset="100%" stopColor="#E0F2FE" />
      </linearGradient>
      <linearGradient id="parkLawn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4ADE80" />
        <stop offset="100%" stopColor="#15803D" />
      </linearGradient>
    </defs>
    <rect width="640" height="235" fill="url(#parkSky)" />
    <circle cx="545" cy="68" r="34" fill="#FEF08A" />
    <ellipse cx="135" cy="65" rx="46" ry="18" fill="#FFFFFF" opacity="0.88" />
    <ellipse cx="340" cy="54" rx="58" ry="20" fill="#FFFFFF" opacity="0.82" />
    {/* Đồi và hồ nước phía xa */}
    <path d="M0 235 Q170 175 340 220 T640 205 L640 400 L0 400 Z" fill="url(#parkLawn)" />
    <ellipse cx="465" cy="265" rx="135" ry="36" fill="#38BDF8" opacity="0.75" />
    <ellipse cx="465" cy="265" rx="110" ry="24" fill="#7DD3FC" opacity="0.6" />
    {/* Lối đi đá trong công viên */}
    <path d="M160 400 Q245 310 355 245 L395 250 Q305 320 265 400 Z" fill="#E2E8F0" />
    {/* Cây xanh lớn bên phải có chim đậu */}
    <rect x="495" y="118" width="24" height="120" fill="#78350F" />
    <circle cx="482" cy="110" r="48" fill="#16A34A" />
    <circle cx="532" cy="115" r="44" fill="#15803D" />
    <circle cx="508" cy="82" r="42" fill="#22C55E" />
    {/* Cành cây & hai chú chim */}
    <line x1="495" y1="162" x2="418" y2="148" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
    <ellipse cx="435" cy="142" rx="11" ry="7" fill="#F59E0B" />
    <circle cx="425" cy="138" r="5" fill="#D97706" />
    <polygon points="420,138 413,140 420,142" fill="#78350F" />
    <ellipse cx="460" cy="147" rx="10" ry="6" fill="#3B82F6" />
    <circle cx="451" cy="143" r="5" fill="#1D4ED8" />
    {/* Bụi hoa nhiều màu phía trước */}
    {[60, 95, 130, 560, 595].map((x, idx) => (
      <g key={x}>
        <circle cx={x} cy="340" r="18" fill="#166534" />
        <circle cx={x - 6} cy="332" r="5" fill={idx % 2 === 0 ? '#F43F5E' : '#FACC15'} />
        <circle cx={x + 7} cy="336" r="5" fill={idx % 2 === 0 ? '#FB923C' : '#EC4899'} />
      </g>
    ))}
    {/* Nhiếp ảnh gia cùng chân máy Tripod & DSLR */}
    <line x1="248" y1="250" x2="215" y2="378" stroke="#334155" strokeWidth="4" />
    <line x1="248" y1="250" x2="248" y2="382" stroke="#1E293B" strokeWidth="4" />
    <line x1="248" y1="250" x2="282" y2="378" stroke="#334155" strokeWidth="4" />
    {/* Máy ảnh ống kính tele */}
    <rect x="228" y="222" width="38" height="24" rx="4" fill="#0F172A" />
    <rect x="264" y="226" width="34" height="16" rx="3" fill="#1E293B" />
    <rect x="296" y="224" width="8" height="20" rx="2" fill="#475569" />
    {/* Người chụp ảnh đội mũ & đeo balo */}
    <rect x="155" y="228" width="28" height="58" rx="8" fill="#B45309" />
    <rect x="172" y="225" width="42" height="78" rx="14" fill="#0F766E" />
    <rect x="176" y="296" width="15" height="72" rx="6" fill="#1E293B" />
    <rect x="196" y="296" width="15" height="72" rx="6" fill="#1E293B" />
    <circle cx="198" cy="198" r="18" fill="#FDBA74" />
    <path d="M178 192 Q198 175 218 192 Z" fill="#334155" />
    <rect x="198" y="188" width="24" height="5" rx="2" fill="#334155" />
    <path d="M208 238 L234 234" stroke="#0F766E" strokeWidth="11" strokeLinecap="round" />
  </svg>
);

/* ============================================================================
 * SCENE 6: BICYCLE COMMUTING ON GREEN CITY LANE (TEST 02 PART 3A)
 * ============================================================================ */
const BicycleCommuteSvg: React.FC = () => (
  <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="People cycling to work along a tree-lined green bicycle lane">
    <rect width="640" height="210" fill="#BAE6FD" />
    <circle cx="560" cy="62" r="28" fill="#FEF08A" />
    {/* Các tòa nhà hiện đại phía xa */}
    <rect x="30" y="95" width="72" height="115" fill="#94A3B8" />
    <rect x="115" y="70" width="85" height="140" fill="#CBD5E1" />
    <rect x="220" y="105" width="68" height="105" fill="#94A3B8" />
    <rect x="410" y="82" width="92" height="128" fill="#CBD5E1" />
    <rect x="515" y="112" width="84" height="98" fill="#94A3B8" />
    {/* Hàng cây xanh ven đường */}
    {[70, 195, 345, 485, 590].map((x) => (
      <g key={x}>
        <rect x={x - 5} y="175" width="10" height="42" fill="#78350F" />
        <circle cx={x} cy="158" r="28" fill="#22C55E" />
      </g>
    ))}
    {/* Làn đường xanh dành riêng cho xe đạp */}
    <rect y="210" width="640" height="190" fill="#64748B" />
    <rect y="238" width="640" height="118" fill="#15803D" />
    <line x1="0" y1="297" x2="640" y2="297" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="22 18" />
    {/* Người đi xe đạp chính (áo xanh, mũ bảo hiểm, giỏ xe) */}
    <circle cx="235" cy="320" r="32" fill="none" stroke="#0F172A" strokeWidth="6" />
    <circle cx="345" cy="320" r="32" fill="none" stroke="#0F172A" strokeWidth="6" />
    <polyline points="235,320 278,278 332,278 345,320" fill="none" stroke="#EF4444" strokeWidth="5" />
    <line x1="278" y1="278" x2="288" y2="320" stroke="#EF4444" strokeWidth="5" />
    <rect x="336" y="254" width="24" height="20" rx="3" fill="#D97706" />
    <rect x="262" y="222" width="32" height="56" rx="11" fill="#1D4ED8" />
    <circle cx="282" cy="202" r="15" fill="#FDBA74" />
    <path d="M267 198 Q282 182 298 198 Z" fill="#FACC15" />
    <line x1="288" y1="238" x2="328" y2="262" stroke="#1D4ED8" strokeWidth="9" strokeLinecap="round" />
    {/* Người đi xe đạp thứ hai phía sau */}
    <circle cx="470" cy="276" r="22" fill="none" stroke="#1E293B" strokeWidth="4" />
    <circle cx="542" cy="276" r="22" fill="none" stroke="#1E293B" strokeWidth="4" />
    <polyline points="470,276 502,248 534,248 542,276" fill="none" stroke="#0EA5E9" strokeWidth="4" />
    <rect x="492" y="208" width="24" height="40" rx="8" fill="#EC4899" />
    <circle cx="505" cy="194" r="11" fill="#FDBA74" />
  </svg>
);

/* ============================================================================
 * SCENE 7: HEAVY URBAN TRAFFIC JAM (TEST 02 PART 3B)
 * ============================================================================ */
const CityTrafficSvg: React.FC = () => (
  <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="Cars stuck in heavy city traffic during rush hour">
    <defs>
      <linearGradient id="smogSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#94A3B8" />
        <stop offset="100%" stopColor="#E2E8F0" />
      </linearGradient>
    </defs>
    <rect width="640" height="210" fill="url(#smogSky)" />
    {/* Nhà cao tầng đô thị */}
    <rect x="20" y="52" width="90" height="158" fill="#475569" />
    <rect x="125" y="30" width="105" height="180" fill="#334155" />
    <rect x="250" y="68" width="82" height="142" fill="#64748B" />
    <rect x="350" y="40" width="110" height="170" fill="#475569" />
    <rect x="480" y="60" width="130" height="150" fill="#334155" />
    {/* Cột đèn giao thông đèn đỏ */}
    <rect x="575" y="96" width="10" height="124" fill="#1E293B" />
    <rect x="564" y="98" width="32" height="72" rx="6" fill="#0F172A" />
    <circle cx="580" cy="116" r="8" fill="#EF4444" />
    <circle cx="580" cy="135" r="8" fill="#475569" />
    <circle cx="580" cy="154" r="8" fill="#475569" />
    {/* Mặt đường nhựa đông đúc */}
    <rect y="210" width="640" height="190" fill="#334155" />
    <line x1="0" y1="298" x2="640" y2="298" stroke="#FACC15" strokeWidth="4" strokeDasharray="26 16" />
    {/* Hàng ô tô nối đuôi nhau */}
    {[
      { x: 40, y: 230, c: '#DC2626' },
      { x: 215, y: 230, c: '#2563EB' },
      { x: 390, y: 230, c: '#D97706' },
      { x: 105, y: 312, c: '#0F172A' },
      { x: 305, y: 312, c: '#E2E8F0' },
      { x: 485, y: 312, c: '#475569' },
    ].map((car, i) => (
      <g key={i}>
        <rect x={car.x} y={car.y + 18} width="135" height="34" rx="8" fill={car.c} stroke="#0F172A" strokeWidth="2" />
        <path d={`M${car.x + 22} ${car.y + 18} L${car.x + 38} ${car.y} L${car.x + 98} ${car.y} L${car.x + 114} ${car.y + 18} Z`} fill="#93C5FD" stroke="#0F172A" strokeWidth="2" />
        <circle cx={car.x + 30} cy={car.y + 52} r="12" fill="#0F172A" />
        <circle cx={car.x + 106} cy={car.y + 52} r="12" fill="#0F172A" />
        {/* Đèn phanh đỏ */}
        <rect x={car.x + 2} y={car.y + 24} width="7" height="12" rx="2" fill="#EF4444" />
        {/* Khói xe */}
        <circle cx={car.x - 10} cy={car.y + 44} r="8" fill="#CBD5E1" opacity="0.55" />
        <circle cx={car.x - 22} cy={car.y + 38} r="11" fill="#CBD5E1" opacity="0.4" />
      </g>
    ))}
  </svg>
);

/* ============================================================================
 * SCENE 8: REMOTE WORKER AT HIGH-TECH HOME OFFICE (TEST 03 PART 2)
 * ============================================================================ */
const HomeOfficeTechSvg: React.FC = () => (
  <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="A remote software engineer attending a video call with dual monitors at a home desk">
    <rect width="640" height="400" fill="#F1F5F9" />
    {/* Cửa sổ ánh sáng tự nhiên bên trái */}
    <rect x="28" y="34" width="165" height="185" rx="6" fill="#E0F2FE" stroke="#64748B" strokeWidth="5" />
    <line x1="110" y1="34" x2="110" y2="219" stroke="#64748B" strokeWidth="4" />
    {/* Kệ sách & cây xanh trang trí */}
    <rect x="455" y="52" width="150" height="12" rx="3" fill="#92400E" />
    <rect x="468" y="22" width="16" height="30" fill="#1D4ED8" />
    <rect x="487" y="26" width="14" height="26" fill="#0D9488" />
    <rect x="505" y="20" width="18" height="32" fill="#DC2626" />
    <rect x="555" y="30" width="24" height="22" rx="3" fill="#B45309" />
    <circle cx="567" cy="22" r="14" fill="#22C55E" />
    {/* Bàn làm việc gỗ sáng */}
    <rect x="75" y="256" width="490" height="22" rx="5" fill="#B45309" />
    <rect x="105" y="278" width="16" height="122" fill="#334155" />
    <rect x="519" y="278" width="16" height="122" fill="#334155" />
    {/* Hai màn hình máy tính (Code + Video Call) */}
    <rect x="165" y="138" width="148" height="96" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="4" />
    <rect x="175" y="148" width="128" height="76" fill="#1E293B" />
    {/* Giao diện video call 4 ô */}
    <rect x="182" y="154" width="54" height="30" rx="3" fill="#38BDF8" />
    <rect x="242" y="154" width="54" height="30" rx="3" fill="#818CF8" />
    <rect x="182" y="189" width="54" height="30" rx="3" fill="#34D399" />
    <rect x="242" y="189" width="54" height="30" rx="3" fill="#FB923C" />
    <rect x="228" y="234" width="22" height="22" fill="#475569" />
    {/* Màn hình thứ 2 hiển thị code */}
    <rect x="330" y="138" width="148" height="96" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="4" />
    <rect x="340" y="148" width="128" height="76" fill="#0F2537" />
    <line x1="352" y1="164" x2="428" y2="164" stroke="#38BDF8" strokeWidth="4" />
    <line x1="364" y1="178" x2="448" y2="178" stroke="#4ADE80" strokeWidth="4" />
    <line x1="364" y1="192" x2="435" y2="192" stroke="#FACC15" strokeWidth="4" />
    <line x1="352" y1="206" x2="410" y2="206" stroke="#F472B6" strokeWidth="4" />
    <rect x="393" y="234" width="22" height="22" fill="#475569" />
    {/* Người làm việc từ xa đeo tai nghe ngồi ghế công thái học */}
    <rect x="286" y="274" width="72" height="118" rx="16" fill="#1E293B" />
    <circle cx="322" cy="225" r="24" fill="#FDBA74" />
    <path d="M296 225 Q322 192 348 225" fill="none" stroke="#0F172A" strokeWidth="6" />
    <rect x="292" y="218" width="10" height="18" rx="4" fill="#1D4ED8" />
    <rect x="342" y="218" width="10" height="18" rx="4" fill="#1D4ED8" />
    {/* Cốc cà phê & bàn phím */}
    <rect x="495" y="230" width="24" height="26" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
  </svg>
);

/* ============================================================================
 * SCENE 9: TRADITIONAL UNIVERSITY LIBRARY (TEST 03 PART 3A)
 * ============================================================================ */
const TraditionalLibrarySvg: React.FC = () => (
  <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="Students reading printed books in a quiet traditional library">
    <rect width="640" height="400" fill="#FEF3C7" />
    {/* Kệ sách cao sát trần */}
    <rect x="24" y="24" width="592" height="210" rx="4" fill="#78350F" />
    {[48, 108, 168].map((y) => (
      <g key={y}>
        <rect x="36" y={y} width="568" height="46" fill="#451A03" />
        {[44, 68, 92, 120, 148, 174, 210, 238, 268, 304, 336, 368, 405, 438, 468, 502, 535, 566].map((x, idx) => (
          <rect
            key={x}
            x={x}
            y={y + 6}
            width="18"
            height="40"
            fill={['#DC2626', '#1D4ED8', '#15803D', '#D97706', '#7C3AED'][idx % 5]}
          />
        ))}
      </g>
    ))}
    {/* Bàn đọc sách gỗ lớn & đèn bàn xanh cổ điển */}
    <rect x="70" y="278" width="500" height="26" rx="4" fill="#92400E" />
    <rect x="95" y="304" width="18" height="96" fill="#78350F" />
    <rect x="527" y="304" width="18" height="96" fill="#78350F" />
    {/* Đèn thư viện xanh lá */}
    <rect x="315" y="236" width="10" height="42" fill="#B45309" />
    <path d="M290 240 Q320 215 350 240 Z" fill="#15803D" />
    {/* Hai sinh viên đọc sách giấy và ghi chép */}
    <circle cx="195" cy="212" r="20" fill="#FDBA74" />
    <rect x="168" y="234" width="54" height="44" rx="12" fill="#1D4ED8" />
    <polygon points="165,278 195,266 225,278" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
    <circle cx="445" cy="212" r="20" fill="#FDBA74" />
    <rect x="418" y="234" width="54" height="44" rx="12" fill="#0F766E" />
    <polygon points="415,278 445,266 475,278" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
    {/* Chồng sách tham khảo */}
    <rect x="246" y="256" width="42" height="10" fill="#DC2626" />
    <rect x="242" y="266" width="46" height="12" fill="#1E3A8A" />
  </svg>
);

/* ============================================================================
 * SCENE 10: ONLINE LEARNING WITH LAPTOP & TABLET (TEST 03 PART 3B)
 * ============================================================================ */
const OnlineLearningDeskSvg: React.FC = () => (
  <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="A student studying an online video course on a laptop and tablet at home">
    <rect width="640" height="400" fill="#EFF6FF" />
    {/* Bảng ghi chú ghim trên tường */}
    <rect x="62" y="42" width="195" height="125" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
    <rect x="78" y="58" width="50" height="38" fill="#FEF08A" />
    <rect x="138" y="58" width="50" height="38" fill="#BBF7D0" />
    <rect x="196" y="58" width="46" height="38" fill="#FBCFE8" />
    <rect x="78" y="106" width="164" height="42" rx="4" fill="#DBEAFE" />
    {/* Đồng hồ treo tường */}
    <circle cx="545" cy="88" r="36" fill="#FFFFFF" stroke="#1E293B" strokeWidth="4" />
    <line x1="545" y1="88" x2="545" y2="64" stroke="#1E293B" strokeWidth="3" />
    <line x1="545" y1="88" x2="564" y2="96" stroke="#1D4ED8" strokeWidth="3" />
    {/* Bàn học hiện đại */}
    <rect x="65" y="268" width="510" height="22" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
    <rect x="95" y="290" width="16" height="110" fill="#94A3B8" />
    <rect x="529" y="290" width="16" height="110" fill="#94A3B8" />
    {/* Laptop mở bài giảng video trực tuyến */}
    <rect x="225" y="164" width="190" height="100" rx="8" fill="#0F172A" />
    <rect x="235" y="174" width="170" height="80" fill="#1E3A8A" />
    {/* Nút Play và giảng viên trên màn hình */}
    <circle cx="320" cy="212" r="20" fill="#38BDF8" opacity="0.85" />
    <polygon points="314,202 332,212 314,222" fill="#FFFFFF" />
    <rect x="205" y="262" width="230" height="8" rx="3" fill="#475569" />
    {/* Máy tính bảng & bút cảm ứng bên phải */}
    <rect x="448" y="212" width="82" height="54" rx="6" fill="#1E293B" />
    <rect x="455" y="218" width="68" height="42" fill="#FFFFFF" />
    <line x1="464" y1="230" x2="512" y2="230" stroke="#3B82F6" strokeWidth="3" />
    <line x1="464" y1="242" x2="504" y2="242" stroke="#94A3B8" strokeWidth="3" />
    {/* Học viên đeo tai nghe */}
    <circle cx="158" cy="198" r="22" fill="#FDBA74" />
    <rect x="128" y="222" width="60" height="46" rx="14" fill="#7C3AED" />
    <path d="M134 198 Q158 168 182 198" fill="none" stroke="#0F172A" strokeWidth="5" />
  </svg>
);
