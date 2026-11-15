// Synced with Badge Canonical 18 Sculpted SVGs
const XIYOU_AVATAR_LIST = [
  {
    id: 'mythic_qinglong',
    name: '青龙栖云',
    category: 'mythic',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="xy-ql-bg" cx="42%" cy="32%" r="72%">
          <stop offset="0%" stop-color="#1b594e"/>
          <stop offset="65%" stop-color="#0d312c"/>
          <stop offset="100%" stop-color="#061917"/>
        </radialGradient>
        <linearGradient id="xy-ql-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f7e3a1"/>
          <stop offset="55%" stop-color="#d4a64a"/>
          <stop offset="100%" stop-color="#966c1d"/>
        </linearGradient>
        <linearGradient id="xy-ql-jade" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stop-color="#a7ebd4"/>
          <stop offset="55%" stop-color="#35a885"/>
          <stop offset="100%" stop-color="#13604a"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-ql-bg)"/>
      <circle cx="60" cy="60" r="54" fill="none" stroke="url(#xy-ql-gold)" stroke-width="1.2" opacity="0.5"/>
      <circle cx="60" cy="60" r="46" fill="none" stroke="#8ad9be" stroke-width="0.6" stroke-dasharray="2 5" opacity="0.35"/>
      <path d="M24 78 Q38 69 52 75 Q68 82 96 72" fill="none" stroke="#5ec2a2" stroke-width="1.4" opacity="0.32" stroke-linecap="round"/>
      <path d="M44 40 C34 26 24 22 18 25 C25 30 31 37 39 45 Z" fill="url(#xy-ql-gold)"/>
      <path d="M76 40 C86 26 96 22 102 25 C95 30 89 37 81 45 Z" fill="url(#xy-ql-gold)"/>
      <path d="M36 62 C24 61 19 52 24 46 C27 52 32 54 38 56" fill="none" stroke="url(#xy-ql-jade)" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M84 62 C96 61 101 52 96 46 C93 52 88 54 82 56" fill="none" stroke="url(#xy-ql-jade)" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M60 32 C44 32 37 46 39 62 C41 78 52 89 60 94 C68 89 79 78 81 62 C83 46 76 32 60 32 Z" fill="url(#xy-ql-jade)" stroke="#d9f7ec" stroke-width="0.8"/>
      <path d="M60 36 C51 36 46 47 47 59 C48 70 55 78 60 82 C65 78 72 70 73 59 C74 47 69 36 60 36 Z" fill="#175242" opacity="0.45"/>
      <path d="M44 53 Q50 49 55 53" fill="none" stroke="url(#xy-ql-gold)" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M76 53 Q70 49 65 53" fill="none" stroke="url(#xy-ql-gold)" stroke-width="1.8" stroke-linecap="round"/>
      <ellipse cx="49" cy="57" rx="4.2" ry="2.6" fill="#fcf0c8"/>
      <ellipse cx="71" cy="57" rx="4.2" ry="2.6" fill="#fcf0c8"/>
      <circle cx="49" cy="57" r="1.6" fill="#0d2621"/>
      <circle cx="71" cy="57" r="1.6" fill="#0d2621"/>
      <circle cx="60" cy="43" r="4.6" fill="url(#xy-ql-gold)"/>
      <circle cx="58.6" cy="41.6" r="1.4" fill="#fffdf5"/>
    </svg>`
  },
  {
    id: 'mythic_wusheng',
    name: '玄甲武圣',
    category: 'mythic',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="xy-ws-bg" cx="50%" cy="35%" r="68%">
          <stop offset="0%" stop-color="#5c2118"/>
          <stop offset="70%" stop-color="#2c100c"/>
          <stop offset="100%" stop-color="#140604"/>
        </radialGradient>
        <linearGradient id="xy-ws-brass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f7de9a"/>
          <stop offset="50%" stop-color="#cb943c"/>
          <stop offset="100%" stop-color="#7c5218"/>
        </linearGradient>
        <linearGradient id="xy-ws-steel" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#525a66"/>
          <stop offset="100%" stop-color="#232830"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-ws-bg)"/>
      <circle cx="60" cy="60" r="54" fill="none" stroke="url(#xy-ws-brass)" stroke-width="1.2" opacity="0.45"/>
      <path d="M60 15 C56 24 54 31 54 36 H66 C66 31 64 24 60 15 Z" fill="#c23b2b"/>
      <path d="M36 42 Q22 25 18 33 Q24 44 36 49 Z" fill="url(#xy-ws-brass)"/>
      <path d="M84 42 Q98 25 102 33 Q96 44 84 49 Z" fill="url(#xy-ws-brass)"/>
      <path d="M35 47 C35 30 85 30 85 47 L88 73 C88 86 60 98 60 98 C60 98 32 86 32 73 Z" fill="url(#xy-ws-steel)" stroke="url(#xy-ws-brass)" stroke-width="2"/>
      <path d="M39 51 H81 L76 64 H44 Z" fill="#12151a" stroke="url(#xy-ws-brass)" stroke-width="1"/>
      <rect x="46" y="55" width="9" height="3.2" rx="1.5" fill="#f7de9a"/>
      <rect x="65" y="55" width="9" height="3.2" rx="1.5" fill="#f7de9a"/>
      <path d="M38 74 Q60 88 82 74 L76 89 Q60 98 44 89 Z" fill="url(#xy-ws-brass)"/>
      <path d="M47 75 H73" stroke="#3c2208" stroke-width="1.4" opacity="0.55"/>
    </svg>`
  },
  {
    id: 'mythic_xianzi',
    name: '绛雪瑶仙',
    category: 'mythic',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="xy-xz-bg" cx="50%" cy="32%" r="72%">
          <stop offset="0%" stop-color="#622645"/>
          <stop offset="65%" stop-color="#2e1328"/>
          <stop offset="100%" stop-color="#170815"/>
        </radialGradient>
        <linearGradient id="xy-xz-silk" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fceef2"/>
          <stop offset="100%" stop-color="#e3b8c9"/>
        </linearGradient>
        <linearGradient id="xy-xz-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f9e6b3"/>
          <stop offset="100%" stop-color="#c99342"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-xz-bg)"/>
      <circle cx="60" cy="60" r="48" fill="none" stroke="url(#xy-xz-gold)" stroke-width="0.9" opacity="0.45"/>
      <circle cx="60" cy="54" r="30" fill="#fceef2" opacity="0.09"/>
      <path d="M22 92 Q36 74 52 84 Q72 92 98 78" fill="none" stroke="#f0c8d7" stroke-width="3" opacity="0.45" stroke-linecap="round"/>
      <ellipse cx="60" cy="36" rx="14" ry="11" fill="#1b1420"/>
      <path d="M36 56 C35 35 85 35 84 56 L86 78 C78 86 42 86 34 78 Z" fill="#1d1522"/>
      <path d="M47 28 L60 22 L73 28 L68 35 H52 Z" fill="url(#xy-xz-gold)"/>
      <circle cx="60" cy="27" r="2.6" fill="#d94e67"/>
      <path d="M44 50 C44 42 76 42 76 50 C76 66 67 76 60 77 C53 76 44 66 44 50 Z" fill="url(#xy-xz-silk)"/>
      <path d="M60 46 L62.2 49 L60 52 L57.8 49 Z" fill="#c93b52"/>
      <path d="M49 55 Q52.5 53 56 55" fill="none" stroke="#2c1d2b" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M64 55 Q67.5 53 71 55" fill="none" stroke="#2c1d2b" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M56 66 Q60 68.5 64 66" fill="none" stroke="#c93b52" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M33 96 C41 80 79 80 87 96 Z" fill="#a8324c"/>
      <path d="M45 83 L60 94 L75 83" fill="none" stroke="url(#xy-xz-gold)" stroke-width="1.8"/>
    </svg>`
  },
  {
    id: 'mythic_daozun',
    name: '太虚道君',
    category: 'mythic',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="xy-dz-bg" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#274066"/>
          <stop offset="68%" stop-color="#132036"/>
          <stop offset="100%" stop-color="#09101c"/>
        </radialGradient>
        <linearGradient id="xy-dz-robe" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#d9e5f0"/>
          <stop offset="100%" stop-color="#90a7bd"/>
        </linearGradient>
        <linearGradient id="xy-dz-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f7e2a3"/>
          <stop offset="100%" stop-color="#bd8e3a"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-dz-bg)"/>
      <circle cx="60" cy="60" r="46" fill="none" stroke="url(#xy-dz-gold)" stroke-width="1" stroke-dasharray="9 4" opacity="0.45"/>
      <rect x="37" y="34" width="46" height="3" rx="1.5" fill="url(#xy-dz-gold)"/>
      <path d="M51 35 C51 24 69 24 69 35 Z" fill="#182233" stroke="url(#xy-dz-gold)" stroke-width="1.4"/>
      <circle cx="60" cy="24" r="3" fill="#6ac4b8"/>
      <path d="M44 47 C44 37 76 37 76 47 C76 62 68 72 60 72 C52 72 44 62 44 47 Z" fill="#f3e5d7"/>
      <path d="M48 63 Q60 70 72 63 L65 89 Q60 93 55 89 Z" fill="#e8eef4"/>
      <path d="M49 52 Q53 50 56 52" fill="none" stroke="#243040" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M64 52 Q67 50 71 52" fill="none" stroke="#243040" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M26 102 C34 80 86 80 94 102 Z" fill="url(#xy-dz-robe)"/>
      <path d="M42 82 L60 100 L78 82" fill="none" stroke="#203857" stroke-width="3.2"/>
    </svg>`
  },
  {
    id: 'cyber_pioneer',
    name: '云檐领航者',
    category: 'cyber',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="xy-cp-bg" cx="45%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#19524c"/>
          <stop offset="68%" stop-color="#0d2630"/>
          <stop offset="100%" stop-color="#061218"/>
        </radialGradient>
        <linearGradient id="xy-cp-visor" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#48c9a8"/>
          <stop offset="50%" stop-color="#9ff3dc"/>
          <stop offset="100%" stop-color="#30a58b"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-cp-bg)"/>
      <circle cx="60" cy="60" r="52" fill="none" stroke="#53c7aa" stroke-width="0.8" opacity="0.35"/>
      <path d="M24 102 C30 82 90 82 96 102 Z" fill="#1e2d36" stroke="#45857b" stroke-width="1.2"/>
      <path d="M42 86 H78 L72 95 H48 Z" fill="#d9a84c" opacity="0.9"/>
      <path d="M34 55 C34 31 86 31 86 55 C86 73 74 84 60 84 C46 84 34 73 34 55 Z" fill="#eef4f2" stroke="#99b3ad" stroke-width="1.5"/>
      <path d="M39 50 C46 43 74 43 81 50 C82 61 73 67 60 67 C47 67 38 61 39 50 Z" fill="#102128"/>
      <path d="M44 53 H76" stroke="url(#xy-cp-visor)" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M46 49 Q56 46 68 48" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.45" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'cyber_hacker',
    name: '隐夜行者',
    category: 'cyber',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="xy-ch-bg" cx="50%" cy="38%" r="68%">
          <stop offset="0%" stop-color="#28354d"/>
          <stop offset="70%" stop-color="#141a26"/>
          <stop offset="100%" stop-color="#090c12"/>
        </radialGradient>
        <linearGradient id="xy-ch-hood" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2c3545"/>
          <stop offset="100%" stop-color="#131821"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-ch-bg)"/>
      <path d="M24 104 C28 74 36 30 60 28 C84 30 92 74 96 104 Z" fill="url(#xy-ch-hood)" stroke="#536885" stroke-width="1.2"/>
      <path d="M41 56 C41 40 79 40 79 56 C79 70 70 80 60 80 C50 80 41 70 41 56 Z" fill="#0b0f17"/>
      <rect x="44" y="51" width="13" height="7" rx="2.5" fill="#1e3c45" stroke="#5ec7b4" stroke-width="1.2"/>
      <rect x="63" y="51" width="13" height="7" rx="2.5" fill="#1e3c45" stroke="#5ec7b4" stroke-width="1.2"/>
      <line x1="57" y1="54.5" x2="63" y2="54.5" stroke="#5ec7b4" stroke-width="1.5"/>
      <circle cx="48" cy="54" r="1.3" fill="#a8f5e5"/>
      <circle cx="67" cy="54" r="1.3" fill="#a8f5e5"/>
      <path d="M36 82 Q60 90 84 82 L80 96 Q60 101 40 96 Z" fill="#1f2c3d" stroke="#475c7a" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'cyber_quantum',
    name: '弦波观测师',
    category: 'cyber',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="xy-cq-bg" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stop-color="#273c6e"/>
          <stop offset="70%" stop-color="#131e3b"/>
          <stop offset="100%" stop-color="#080d1c"/>
        </radialGradient>
        <linearGradient id="xy-cq-ring" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#9ad4f5"/>
          <stop offset="100%" stop-color="#5889d6"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-cq-bg)"/>
      <ellipse cx="60" cy="60" rx="40" ry="15" transform="rotate(-28 60 60)" fill="none" stroke="url(#xy-cq-ring)" stroke-width="1.8" opacity="0.8"/>
      <ellipse cx="60" cy="60" rx="40" ry="15" transform="rotate(28 60 60)" fill="none" stroke="#d4b36a" stroke-width="1.4" opacity="0.72"/>
      <ellipse cx="60" cy="60" rx="15" ry="40" fill="none" stroke="#7fb9e8" stroke-width="1.2" opacity="0.55"/>
      <circle cx="60" cy="60" r="14" fill="#0d172e" stroke="#9ad4f5" stroke-width="1.8"/>
      <circle cx="60" cy="60" r="6.5" fill="#e6f2fa"/>
      <circle cx="91" cy="43" r="3" fill="#f7de9a"/>
      <circle cx="29" cy="77" r="2.5" fill="#9ad4f5"/>
    </svg>`
  },
  {
    id: 'cyber_mecha',
    name: '赤金铁卫',
    category: 'cyber',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="xy-cm-bg" cx="50%" cy="35%" r="68%">
          <stop offset="0%" stop-color="#522124"/>
          <stop offset="70%" stop-color="#271012"/>
          <stop offset="100%" stop-color="#120608"/>
        </radialGradient>
        <linearGradient id="xy-cm-plate" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#b83b33"/>
          <stop offset="100%" stop-color="#6b1d18"/>
        </linearGradient>
        <linearGradient id="xy-cm-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f7de99"/>
          <stop offset="100%" stop-color="#b5832c"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-cm-bg)"/>
      <path d="M34 52 L24 38 L39 43 Z" fill="url(#xy-cm-gold)"/>
      <path d="M86 52 L96 38 L81 43 Z" fill="url(#xy-cm-gold)"/>
      <path d="M36 42 L60 28 L84 42 L81 78 L60 92 L39 78 Z" fill="url(#xy-cm-plate)" stroke="url(#xy-cm-gold)" stroke-width="1.6"/>
      <path d="M44 45 L60 36 L76 45 L72 68 L60 76 L48 68 Z" fill="url(#xy-cm-gold)"/>
      <path d="M43 52 H77 L71 61 H49 Z" fill="#171214"/>
      <path d="M48 56 H56" stroke="#8de8d7" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M64 56 H72" stroke="#8de8d7" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M53 76 H67 L60 85 Z" fill="#2c1618"/>
    </svg>`
  },
  {
    id: 'cyber_oracle',
    name: '玄枢智械',
    category: 'cyber',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="xy-co-bg" cx="50%" cy="35%" r="68%">
          <stop offset="0%" stop-color="#274f4b"/>
          <stop offset="68%" stop-color="#112429"/>
          <stop offset="100%" stop-color="#071014"/>
        </radialGradient>
        <linearGradient id="xy-co-shell" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f2f4ef"/>
          <stop offset="100%" stop-color="#bcc8c4"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-co-bg)"/>
      <path d="M36 98 L45 78 H75 L84 98 Z" fill="#27393b" stroke="#6db3a6" stroke-width="1.2"/>
      <rect x="34" y="32" width="52" height="50" rx="22" fill="url(#xy-co-shell)"/>
      <rect x="40" y="42" width="40" height="24" rx="11" fill="#101c1f"/>
      <circle cx="51" cy="54" r="4" fill="#6be0c2"/>
      <circle cx="69" cy="54" r="4" fill="#6be0c2"/>
      <circle cx="49.8" cy="52.6" r="1.3" fill="#ffffff"/>
      <circle cx="67.8" cy="52.6" r="1.3" fill="#ffffff"/>
      <rect x="29" y="47" width="6" height="16" rx="3" fill="#cfa14c"/>
      <rect x="85" y="47" width="6" height="16" rx="3" fill="#cfa14c"/>
    </svg>`
  },
  {
    id: 'retro_hero',
    name: '碧林勇者',
    category: 'retro',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="xy-rh-bg" cx="50%" cy="35%" r="68%">
          <stop offset="0%" stop-color="#275c3c"/>
          <stop offset="70%" stop-color="#13301f"/>
          <stop offset="100%" stop-color="#09170f"/>
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-rh-bg)"/>
      <path d="M24 102 C30 80 90 80 96 102 Z" fill="#1d5435"/>
      <path d="M40 83 L60 95 L80 83" fill="none" stroke="#d4a64a" stroke-width="2.2"/>
      <path d="M36 48 C36 27 80 22 92 38 C82 38 78 44 77 50 Z" fill="#2c7a4d" stroke="#18472c" stroke-width="1.2"/>
      <path d="M42 52 C42 40 78 40 78 52 C78 68 69 78 60 79 C51 78 42 68 42 52 Z" fill="#f7dec6"/>
      <path d="M41 51 Q52 41 62 48 Q71 42 79 51 L78 43 Q60 36 42 43 Z" fill="#d9a648"/>
      <circle cx="52" cy="58" r="2.6" fill="#1f3b2c"/>
      <circle cx="68" cy="58" r="2.6" fill="#1f3b2c"/>
      <circle cx="51.2" cy="57" r="0.9" fill="#ffffff"/>
      <circle cx="67.2" cy="57" r="0.9" fill="#ffffff"/>
    </svg>`
  },
  {
    id: 'retro_mage',
    name: '星夜吟游',
    category: 'retro',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="xy-rm-bg" cx="50%" cy="35%" r="68%">
          <stop offset="0%" stop-color="#433275"/>
          <stop offset="70%" stop-color="#1f173d"/>
          <stop offset="100%" stop-color="#0f0b21"/>
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-rm-bg)"/>
      <circle cx="28" cy="36" r="1.5" fill="#f2d98a"/>
      <circle cx="92" cy="40" r="1.8" fill="#f2d98a"/>
      <circle cx="88" cy="78" r="1.2" fill="#b7cdf7"/>
      <path d="M26 102 C34 80 86 80 94 102 Z" fill="#271e4a" stroke="#c9a050" stroke-width="1.2"/>
      <ellipse cx="60" cy="50" rx="34" ry="8" fill="#2d2257" stroke="#c9a050" stroke-width="1.4"/>
      <path d="M39 48 L60 15 L81 48 Z" fill="#3a2d6e"/>
      <rect x="44" y="42" width="32" height="5" rx="2" fill="#c9a050"/>
      <ellipse cx="60" cy="66" rx="16" ry="13" fill="#0f0c1d"/>
      <circle cx="53" cy="66" r="2.8" fill="#f2d98a"/>
      <circle cx="67" cy="66" r="2.8" fill="#f2d98a"/>
    </svg>`
  },
  {
    id: 'retro_pilot',
    name: '晴空飞侠',
    category: 'retro',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="xy-rp-bg" cx="50%" cy="35%" r="68%">
          <stop offset="0%" stop-color="#6b4428"/>
          <stop offset="70%" stop-color="#342012"/>
          <stop offset="100%" stop-color="#170d06"/>
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-rp-bg)"/>
      <path d="M24 102 C31 81 89 81 96 102 Z" fill="#52321e"/>
      <path d="M40 83 L60 95 L80 83" fill="#eae0d0"/>
      <path d="M37 52 C37 30 83 30 83 52 V73 C78 80 42 80 37 73 Z" fill="#6b4229"/>
      <path d="M44 55 C44 46 76 46 76 55 C76 69 68 78 60 78 C52 78 44 69 44 55 Z" fill="#f2d4ba"/>
      <rect x="40" y="38" width="17" height="12" rx="5" fill="#9bd1e8" stroke="#c99542" stroke-width="2.2"/>
      <rect x="63" y="38" width="17" height="12" rx="5" fill="#9bd1e8" stroke="#c99542" stroke-width="2.2"/>
      <line x1="57" y1="44" x2="63" y2="44" stroke="#c99542" stroke-width="2.5"/>
      <path d="M44 42 L49 41" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
      <path d="M67 42 L72 41" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
      <circle cx="53" cy="59" r="2.2" fill="#2a1d15"/>
      <circle cx="67" cy="59" r="2.2" fill="#2a1d15"/>
    </svg>`
  },
  {
    id: 'retro_astronomer',
    name: '观星司天',
    category: 'retro',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="xy-ra-bg" cx="50%" cy="35%" r="68%">
          <stop offset="0%" stop-color="#274763"/>
          <stop offset="68%" stop-color="#122130"/>
          <stop offset="100%" stop-color="#08101a"/>
        </radialGradient>
        <linearGradient id="xy-ra-brass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f7e2a3"/>
          <stop offset="100%" stop-color="#b88435"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-ra-bg)"/>
      <circle cx="60" cy="60" r="42" fill="none" stroke="url(#xy-ra-brass)" stroke-width="2.6"/>
      <circle cx="60" cy="60" r="32" fill="none" stroke="url(#xy-ra-brass)" stroke-width="1.2" opacity="0.7"/>
      <ellipse cx="60" cy="60" rx="42" ry="18" transform="rotate(-35 60 60)" fill="none" stroke="url(#xy-ra-brass)" stroke-width="2"/>
      <path d="M55 44 A16 16 0 1 0 74 68 A12 12 0 1 1 55 44 Z" fill="#f7e8bd"/>
      <path d="M72 41 L74 46 L79 48 L74 50 L72 55 L70 50 L65 48 L70 46 Z" fill="#f7de99"/>
    </svg>`
  },
  {
    id: 'minimal_prism',
    name: '翠微棱镜',
    category: 'minimal',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="xy-mp-bg" cx="50%" cy="40%" r="68%">
          <stop offset="0%" stop-color="#1e4d46"/>
          <stop offset="100%" stop-color="#0b1d20"/>
        </radialGradient>
        <linearGradient id="xy-mp-f1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#b6f0df"/>
          <stop offset="100%" stop-color="#379e82"/>
        </linearGradient>
        <linearGradient id="xy-mp-f2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#379e82"/>
          <stop offset="100%" stop-color="#155748"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-mp-bg)"/>
      <circle cx="60" cy="60" r="48" fill="none" stroke="#8ad9be" stroke-width="0.9" opacity="0.35"/>
      <polygon points="60,21 91,60 60,99 29,60" fill="#0d2925"/>
      <polygon points="60,21 91,60 60,64" fill="url(#xy-mp-f1)"/>
      <polygon points="60,21 29,60 60,64" fill="#d9faef" opacity="0.9"/>
      <polygon points="60,64 91,60 60,99" fill="url(#xy-mp-f2)"/>
      <polygon points="60,64 29,60 60,99" fill="#237560"/>
    </svg>`
  },
  {
    id: 'minimal_celestial',
    name: '山海日轮',
    category: 'minimal',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="xy-mc-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#2c3548"/>
          <stop offset="65%" stop-color="#61433e"/>
          <stop offset="100%" stop-color="#261c21"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-mc-sky)"/>
      <circle cx="60" cy="49" r="20" fill="#d96b4e"/>
      <circle cx="60" cy="49" r="26" fill="none" stroke="#f0c79e" stroke-width="0.9" opacity="0.45"/>
      <path d="M8 82 Q34 55 58 76 Q78 58 112 80 V120 H8 Z" fill="#1d242e"/>
      <path d="M8 90 Q42 74 72 88 Q94 78 112 92 V120 H8 Z" fill="#10151c"/>
    </svg>`
  },
  {
    id: 'minimal_jade',
    name: '太初环璧',
    category: 'minimal',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="xy-mj-bg" cx="50%" cy="40%" r="68%">
          <stop offset="0%" stop-color="#175948"/>
          <stop offset="100%" stop-color="#071f19"/>
        </radialGradient>
        <linearGradient id="xy-mj-ring" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#a7ebd6"/>
          <stop offset="50%" stop-color="#359c7f"/>
          <stop offset="100%" stop-color="#145745"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-mj-bg)"/>
      <circle cx="60" cy="60" r="32" fill="url(#xy-mj-ring)" stroke="#d3f7eb" stroke-width="1.4"/>
      <circle cx="60" cy="60" r="13" fill="#08241d" stroke="#8ad9be" stroke-width="1.4"/>
      <line x1="60" y1="22" x2="60" y2="33" stroke="#dec078" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="60" y1="87" x2="60" y2="98" stroke="#dec078" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="22" y1="60" x2="33" y2="60" stroke="#dec078" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="87" y1="60" x2="98" y2="60" stroke="#dec078" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'minimal_crane',
    name: '松涧栖鹤',
    category: 'minimal',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="xy-mcr-bg" cx="50%" cy="38%" r="68%">
          <stop offset="0%" stop-color="#314e59"/>
          <stop offset="100%" stop-color="#132126"/>
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-mcr-bg)"/>
      <circle cx="48" cy="44" r="20" fill="#e8ddc8" opacity="0.22"/>
      <path d="M40 90 C46 72 56 64 70 64 C82 64 90 74 88 86 C75 84 62 86 40 90 Z" fill="#f2efe6"/>
      <path d="M64 68 C63 54 57 44 58 34 C59 29 63 27 67 28 C70 29 70 33 67 36 C65 44 70 56 71 68 Z" fill="#f7f4ec"/>
      <path d="M68 29 L82 32 L68 33 Z" fill="#3a332b"/>
      <circle cx="62.5" cy="28" r="2.6" fill="#c93b34"/>
      <path d="M45 78 C54 71 69 72 78 78" fill="none" stroke="#222a30" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'minimal_fox',
    name: '赤霞灵狐',
    category: 'minimal',
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="xy-mf-bg" cx="50%" cy="35%" r="68%">
          <stop offset="0%" stop-color="#613025"/>
          <stop offset="100%" stop-color="#21100d"/>
        </radialGradient>
        <linearGradient id="xy-mf-fur" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#df7a47"/>
          <stop offset="100%" stop-color="#a84323"/>
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="60" fill="url(#xy-mf-bg)"/>
      <path d="M34 50 L31 24 L52 39 Z" fill="url(#xy-mf-fur)"/>
      <path d="M86 50 L89 24 L68 39 Z" fill="url(#xy-mf-fur)"/>
      <path d="M36 46 L35 30 L47 40 Z" fill="#2c1614"/>
      <path d="M84 46 L85 30 L73 40 Z" fill="#2c1614"/>
      <path d="M31 54 C31 40 89 40 89 54 C89 69 72 86 60 90 C48 86 31 69 31 54 Z" fill="url(#xy-mf-fur)"/>
      <path d="M33 60 Q48 70 60 90 Q41 82 33 60 Z" fill="#f7efe4"/>
      <path d="M87 60 Q72 70 60 90 Q79 82 87 60 Z" fill="#f7efe4"/>
      <circle cx="48" cy="57" r="2.6" fill="#1e1412"/>
      <circle cx="72" cy="57" r="2.6" fill="#1e1412"/>
      <circle cx="47.2" cy="56.1" r="0.9" fill="#ffffff"/>
      <circle cx="71.2" cy="56.1" r="0.9" fill="#ffffff"/>
      <circle cx="60" cy="88" r="3" fill="#1e1412"/>
    </svg>`
  }
];

function getXiYouTianShuAvatarSvg(id) {
  const found = XIYOU_AVATAR_LIST.find(a => a.id === id);
  return (found || XIYOU_AVATAR_LIST[0]).svg;
}

function getXiYouTianShuAvatarDataUrl(id) {
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(getXiYouTianShuAvatarSvg(id));
}

if (typeof window !== 'undefined') {
  window.XiYouTianShuAvatars = {
    XIYOU_AVATAR_LIST,
    getXiYouTianShuAvatarSvg,
    getXiYouTianShuAvatarDataUrl
  };
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { XIYOU_AVATAR_LIST, getXiYouTianShuAvatarSvg, getXiYouTianShuAvatarDataUrl };
}
