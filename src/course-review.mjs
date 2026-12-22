// Fixed snapshots of the checks documented in docs/course-review.md.
// These are deliberately independent of the build. Recheck changed lessons
// against the source before replacing a snapshot.
const checked = {
  'y1-beginner-1-l01': { vocabulary: '75h-b5p075', grammar: '4od-r44tk5', exercises: 'p3f-1jduda9' },
  'y1-beginner-1-l02': { vocabulary: 'ak4-shloe6', grammar: '48p-4wg9cf', exercises: 'vet-1mr1ya3' },
  'y1-beginner-1-l03': { vocabulary: '9o2-o5fln1', grammar: '2pn-kfexfq', exercises: 'peu-1vj70kv' },
  'y1-beginner-1-l04': { vocabulary: 'bmr-1iffigr', grammar: '4b9-nve1o5', exercises: 'wgb-v3ix1' },
  'y1-beginner-1-l05': { vocabulary: 'dag-uv3wo2', grammar: '428-p3zzyx', exercises: 'zxu-1gre5y5' },
  'y1-beginner-1-l06': { vocabulary: 'b6z-1gloas7', grammar: '4h9-154heyy', exercises: 'zx1-u9p22d' },
  'y1-beginner-1-l07': { vocabulary: '9wf-boy73z', grammar: '3fi-1oddc51', exercises: 'qwo-1qyrjv4' },
  'y1-beginner-1-l08': { vocabulary: 'cmo-whs08d', grammar: '5gy-y5anck', exercises: '10l2-1cxro2r' },
  'y1-beginner-1-l09': { vocabulary: 'c4i-xo43a7', grammar: '447-yln0np', exercises: 'xy6-6wdxm6' },
  'y1-beginner-1-l10': { vocabulary: 'aad-fm0nsi', grammar: '4eg-1aqgoy', exercises: 'y1l-9qqugy' },
  'y1-beginner-1-l11': { vocabulary: 'dtv-1lcylep', grammar: '4ox-18qosf7', exercises: 'w8k-fxg83v' },
  'y1-beginner-1-l12': { vocabulary: 'b0x-19lf3qb', grammar: '309-1cayika', exercises: 'uou-1g97364' },
  'y1-beginner-1-l13': { vocabulary: '743-5g2j48', grammar: '3ev-m8tith', exercises: 'ra7-3zxo61' },
  'y1-beginner-1-l14': { vocabulary: 'afp-pims5q', grammar: '48q-1kvjr6b', exercises: 'p3g-14loogs' },
  'y1-beginner-1-l15': { vocabulary: '50o-j3vupb', grammar: '2ao-1k58rqp', exercises: 'kto-107gui9' },
  'y1-beginner-1-l16': { vocabulary: 'bo7-1fnk2up', grammar: '4qv-ocrndw', exercises: 'xn1-17k6xy6' },
  'y1-beginner-1-l17': { vocabulary: '86u-3n0j8m', grammar: '3aw-nor993', exercises: 'miv-bqyetm' },
  'y1-beginner-1-l18': { vocabulary: '6e1-evpde8', grammar: '3uh-1qul69g', exercises: 'pgr-18a4aho' },
  'y1-beginner-1-l19': { vocabulary: '4zi-1tr14mv', grammar: '4ct-gurywq', exercises: 'kh9-1lbkngl' },
  'y1-beginner-1-l20': { vocabulary: '4jw-ydnk79', grammar: '3b7-1mciomq', exercises: 'hjd-1wnjnyd' },
  'y2-beginner-1-l21': { vocabulary: 'bx6-1dran8u', grammar: '2sd-1cyvzns', exercises: 'y1f-37ewlf' },
  'y2-beginner-1-l22': { vocabulary: '6u7-82dhw9', grammar: '2wg-19td2q3', exercises: 'liu-m64zaj' },
  'y2-beginner-1-l23': { vocabulary: '676-1qqllrn', grammar: '2kw-abo75z', exercises: 'o0k-1p68vkx' },
  'y2-beginner-1-l24': { vocabulary: '4hv-u67zct', grammar: '7fo-10koija', exercises: 'jr2-1jwiims' },
  'y2-beginner-1-l25': { vocabulary: '3og-rgnxx3', grammar: '30d-yba24v', exercises: 'ik8-1ms97l8' },
  'y2-beginner-2-l26': { vocabulary: 'axd-12wzz16', grammar: '5dz-ldzstk', exercises: 'uu8-1rs0k4x' },
  'y2-beginner-2-l27': { vocabulary: 'aaj-176tvun', grammar: '6fj-zj7qmk', exercises: 'y7d-76v0oq' },
  'y2-beginner-2-l28': { vocabulary: 'c5q-57wxmd', grammar: '397-cen50o', exercises: 'urg-i7wgg0' },
  'y2-beginner-2-l29': { vocabulary: 'c82-1bmfqzg', grammar: '41f-198xue5', exercises: 't61-lkwuu0' },
  'y2-beginner-2-l30': { vocabulary: 'bbb-s5v3op', grammar: '3za-29skpx', exercises: 'vu9-f1ikzr' },
  'y2-beginner-2-l31': { vocabulary: '985-b94c1', grammar: '4hq-809r5r', exercises: 'ozh-v2kist' },
  'y2-beginner-2-l32': { vocabulary: 'dc1-15bdqoj', grammar: '50x-stxde0', exercises: 'z6d-ml09x6' },
  'y2-beginner-2-l33': { vocabulary: 'by1-1bi9kfm', grammar: '58x-1a3scjl', exercises: '10gp-1mjxc5c' },
  'y2-beginner-2-l34': { vocabulary: 'bsb-1wipxx4', grammar: '3ul-10mbbco', exercises: 'vpd-1ql21nw' },
  'y2-beginner-2-l35': { vocabulary: 'bl4-1dbfxsa', grammar: '5w0-z33i06', exercises: 'sxz-11e25l3' },
  'y2-beginner-2-l36': { vocabulary: '9dr-1ysdjrs', grammar: '4m3-186jg64', exercises: 'sze-14m8dwj' },
  'y2-beginner-2-l37': { vocabulary: 'eip-zzbcaa', grammar: '49a-6nlxc1', exercises: 'xao-1tw67ta' },
  'y2-beginner-2-l38': { vocabulary: 'dv7-e9r9y8', grammar: '465-19q206', exercises: 'xxq-bt5g20' },
  'y2-beginner-2-l39': { vocabulary: 'bm1-1rpw35v', grammar: '3ei-1nyvtbh', exercises: 'uev-1lc9qya' },
  'y2-beginner-2-l40': { vocabulary: 'ejn-2l71no', grammar: '313-1jwmbed', exercises: 'zj1-1a2n9na' },
  'y3-beginner-2-l41': { vocabulary: 'c7g-7yubjm', grammar: '5xa-jkysgh', exercises: 'zuz-1lehsgo' },
  'y3-beginner-2-l42': { vocabulary: 'aug-vn3rct', grammar: '38v-1qya4e8', exercises: 'tuw-855cri' },
  'y3-beginner-2-l43': { vocabulary: '5wp-2ecvzn', grammar: '3hi-lnbdus', exercises: 'jop-719gu5' },
  'y3-beginner-2-l44': { vocabulary: '8x2-lejd0i', grammar: '21k-1r40r32', exercises: 'q2a-8uaqat' },
  'y3-beginner-2-l45': { vocabulary: '5rg-1ay8d84', grammar: '1mt-c1b9f6', exercises: 'jx6-1rv0omd' },
  'y3-beginner-2-l46': { vocabulary: '6vl-19iglek', grammar: '3ko-2i4zsb', exercises: 'ktr-n5k563' },
  'y3-beginner-2-l47': { vocabulary: '764-3yhclt', grammar: '3pv-1rrss0a', exercises: 'k2r-ul31j2' },
  'y3-beginner-2-l48': { vocabulary: '4lb-1a4t7i8', grammar: '497-1p4v2mj', exercises: 'kii-tn2d6i' },
  'y3-beginner-2-l49': { vocabulary: '7ar-1m7vrr1', grammar: '6fy-10ancly', exercises: 'pua-1jbsixr' },
  'y3-beginner-2-l50': { vocabulary: '74y-1bxneu8', grammar: '2q3-195r47m', exercises: 'nfj-420vk6' },
  'y3-intermediate-1-l01': { vocabulary: 'kgc-xqjfsu', grammar: '3ox-9i96g', exercises: 'na1-x92kxv' },
  'y3-intermediate-1-l02': { vocabulary: 'g23-g4ohws', grammar: '2oz-bbhktl', exercises: 'dt0-j7fwdz' },
  'y3-intermediate-1-l03': { vocabulary: 'gdc-xipca1', grammar: '3fy-1osi2bq', exercises: 'ldj-xph8zn' },
  'y3-intermediate-1-l04': { vocabulary: 'ju9-ohp1md', grammar: '48u-iqm7fr', exercises: 'ofy-1mzhb1s' },
  'y4-intermediate-1-l05': { vocabulary: 'f3q-1pduutn', grammar: '3zn-szfugf', exercises: 'mu2-ipxrj8' },
  'y4-intermediate-1-l06': { vocabulary: 'ht2-1w4hfnq', grammar: '3if-kvu55p', exercises: 'ljs-sh2a7d' },
  'y4-intermediate-1-l07': { vocabulary: 'fyh-6bcqji', grammar: '410-pr0t2s', exercises: 'k7p-digfgs' },
  'y4-intermediate-1-l08': { vocabulary: 'fs7-qdha7e', grammar: '31c-1iqgtju', exercises: 'd4l-16w0ui7' },
  'y4-intermediate-1-l09': { vocabulary: 'kyw-e5vca0', grammar: '3to-1qptfa2', exercises: 'h2k-19uvrxp' },
  'y4-intermediate-1-l10': { vocabulary: 'gdk-1p1j42c', grammar: '4pa-1toukb7', exercises: 'lje-m1aqvo' },
  'y4-intermediate-1-l11': { vocabulary: 'opv-d8s92f', grammar: '4bw-6xmd86', exercises: 'nmm-m4csxl' },
  'y4-intermediate-1-l12': { vocabulary: 'gqq-p35eyh', grammar: '4wm-198436q', exercises: 'qmo-10lmih' },
};

const scopes = {
  vocabulary: ['讀音及詞義已核對', '已對照學校生字表的假名、漢字及中文詞義。部分讀音按原詞補上。'],
  grammar: ['例句已核對', '已對照學校文法筆記的日文例句及所附中譯。補充解說及文法註釋不屬於原文核對範圍。'],
  exercises: ['答案已核對', '原創練習（AI 輔助）。已比對正確答案、出處及例句，未逐題審定所有干擾選項。']
};

// Detect stale checks after edits, including a mix of old and new offline data.
export function reviewSignature(records) {
  const text = JSON.stringify(records);
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
  return text.length.toString(36) + '-' + (hash >>> 0).toString(36);
}

export function courseReview(key, type, records) {
  const expected = checked[key]?.[type];
  if (!expected || !records?.length || reviewSignature(records) !== expected) return null;
  const [scopeLabel, evidence] = scopes[type];
  return { review: 'checked', scopeLabel, evidence };
}
