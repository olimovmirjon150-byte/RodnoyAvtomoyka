export default function CarArt() {
  return (
    <svg className="car-art" viewBox="0 0 650 340" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="body" x1="150" y1="100" x2="450" y2="290" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4b4638"/><stop offset=".35" stopColor="#23241f"/><stop offset=".7" stopColor="#111310"/><stop offset="1" stopColor="#53432a"/>
        </linearGradient>
        <linearGradient id="glass" x1="300" y1="80" x2="410" y2="190" gradientUnits="userSpaceOnUse">
          <stop stopColor="#70674d"/><stop offset=".4" stopColor="#252821"/><stop offset="1" stopColor="#101310"/>
        </linearGradient>
        <linearGradient id="edge"><stop stopColor="#796033"/><stop offset=".5" stopColor="#ffe1a1"/><stop offset="1" stopColor="#ac803e"/></linearGradient>
        <radialGradient id="tire"><stop stopColor="#77705d"/><stop offset=".3" stopColor="#292a23"/><stop offset=".65" stopColor="#080a08"/><stop offset="1" stopColor="#34342a"/></radialGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="4"/></filter>
      </defs>
      <ellipse cx="331" cy="283" rx="276" ry="20" fill="#d3a548" opacity=".16" filter="url(#glow)"/>
      <path d="M48 260 Q275 243 601 261 M70 276 Q320 258 608 277" stroke="#b28a45" opacity=".28"/>
      <path d="M66 211 Q81 192 144 174 L222 151 Q277 93 330 83 Q397 68 456 104 L514 152 Q568 160 590 184 L602 221 Q592 245 553 254 L154 266 Q94 261 68 244 Z" fill="url(#body)" stroke="url(#edge)" strokeWidth="2"/>
      <path d="M224 151 Q283 101 332 92 Q388 82 439 107 L487 150 L353 166 Z" fill="url(#glass)" stroke="#b69a61" strokeWidth="1.5"/>
      <path d="M246 149 Q291 110 333 100 L352 157 Z M363 98 Q400 95 433 114 L471 147 L369 157 Z" fill="#151914" stroke="#6f654d"/>
      <path d="M335 96 L355 163 M361 96 L369 161 M146 174 Q226 173 353 166 L514 152 M76 212 Q172 192 274 189 L511 168 Q554 166 586 184" stroke="#b79654" strokeWidth="1.4"/>
      <path d="M91 203 Q133 184 211 176 L173 195 Z" fill="#f2d28b" opacity=".9"/>
      <path d="M77 218 L126 214 L116 228 L73 231 Z" fill="#d9b86d"/>
      <path d="M78 237 L140 233 L151 246 L94 248 Z" fill="#080a08" stroke="#665531"/>
      <path d="M204 201 L226 246 L451 232 L485 179 M355 168 L347 240 M229 250 L463 238" stroke="#73613c" strokeWidth="1.5"/>
      <path d="M290 182 l23 -3 M404 172 l23 -3" stroke="#e4c580" strokeWidth="3" strokeLinecap="round"/>
      <path d="M190 179 Q205 168 220 177 L223 184 L196 187 Z" fill="#29291f" stroke="#c3a264"/>
      <path d="M548 173 l34 11 6 9 -30 -5 Z" fill="#e2b85f"/>
      {[170, 507].map((x, i) => <g key={x} transform={'translate(' + x + ' ' + (i ? 230 : 239) + ')'}>
        <ellipse rx="38" ry="43" fill="#10120e" stroke="#9c8149" strokeWidth="2"/>
        <ellipse rx="32" ry="37" fill="url(#tire)" stroke="#5e563f"/>
        <ellipse rx="23" ry="28" fill="#191b15" stroke="#c5a665" strokeWidth="2"/>
        {[0,60,120,180,240,300].map(a => <path key={a} transform={'rotate(' + a + ')'} d="M-3 -5 L-6 -24 L0 -27 L4 -8 Z" fill="#9c8759" stroke="#d7b773" strokeWidth=".6"/>)}
        <ellipse rx="7" ry="8" fill="#5e5235" stroke="#d6b877"/>
      </g>)}
      <path d="M119 196 Q222 168 350 166 M370 163 Q445 154 501 153" stroke="#f2cc77" strokeWidth="1.5" opacity=".65"/>
    </svg>
  );
}
