// Pixel art from the standalone essay. The canvas is always 400 × 200 logical pixels.
export interface Scene {
  stage: 'cover' | 'choose' | 'run' | 'home' | 'cut' | 'tractor' | 'end'
  choices: number[]
  side: number
  progress: number
  cutElapsed: number
  travel: number
  moving: boolean
}
const { PI, sin, cos, round, floor, max, min } = Math
const clamp = (x: number) => max(0, min(1, x))
const ease = (t: number) => (1 - cos(PI * clamp(t))) * 0.5
const rows = 3
const turnLength = 0.19
export const routeLength = rows + (rows - 1) * turnLength
export const ploughCaptionMs = 4000

function position(travel: number) {
  const row = min(rows - 1, floor(travel / (1 + turnLength)))
  const distance = travel - row * (1 + turnLength)
  return { row, frac: clamp(distance), turn: clamp((distance - 1) / turnLength) }
}

export function plowedPercent(travel: number) {
  const { row, frac } = position(travel)
  return travel >= routeLength ? 100 : min(99, floor((100 * (row + frac)) / rows))
}

export function createPainter(ctx: CanvasRenderingContext2D, scene: Scene, reduced: boolean) {
  ctx.imageSmoothingEnabled = false
  const box = (x: number, y: number, w: number, h: number, col: string) => {
    ctx.fillStyle = col
    ctx.fillRect(round(x), round(y), round(w), round(h))
  }
  function line(x: number, y: number, X: number, Y: number, col: string, w = 1) {
    const n = max(1, Math.ceil(max(Math.abs(X - x), Math.abs(Y - y))))
    for (let i = 0; i <= n; i++) box(x + ((X - x) * i) / n, y + ((Y - y) * i) / n, w, w, col)
  }
  function oval(x: number, y: number, a: number, b: number, col: string) {
    for (let j = -b; j <= b; j++) {
      const h = round(a * Math.sqrt(1 - (j * j) / ((b + 0.2) * (b + 0.2))))
      box(x - h, y + j, 2 * h + 1, 1, col)
    }
  }
  function seed(n: number) {
    return () => ((n = (Math.imul(1664525, n) + 1013904223) | 0) >>> 0) / 4294967296
  }
  function sprite(
    pal: Record<string, string>,
    rows: string[],
    x: number,
    y: number,
    size = 1,
    dir = 1,
  ) {
    rows.forEach((s, j) =>
      [...s].forEach((c, i) => {
        if (pal[c])
          box(x + dir * (i - (s.length - 1) / 2) * size, y + j * size, size, size, pal[c]!)
      }),
    )
  }
  const fur = {
    d: '#311e21',
    c: '#79402c',
    a: '#bf7241',
    b: '#e3a163',
    p: '#ec9580',
    w: '#fff0cc',
    e: '#251616',
  }
  const mouse = [
    '....ddd..ddd.......',
    '...dbbbddbbbd......',
    '...dbppbbppbd......',
    '...dappbapbad......',
    '..ddaaabbabbbdd....',
    '.dbaaaabbbbeabbd...',
    'dbaaaaabbbbeabwddd.',
    'daaaaaabbbwwwbbbbpd',
    'dcaaaaaawwwwwwwdd..',
    '.dcccaacwwwwwdd....',
    '..ddddddddddd......',
    '..dppd...dppd......',
  ]
  function drawMouse(x: number, y: number, d: number, t: number, walking: boolean) {
    const wobble = walking ? round(1.4 * sin(t * 21)) : 0
    for (let i = 0; i <= 24; i++)
      box(
        x - d * (14 + i),
        y - 8 + wobble + sin(i * 0.23 + t * 2) * 2 + i * 0.25,
        2,
        2,
        i < 10 ? '#994732' : '#f3a284',
      )
    sprite(fur, mouse, x, y - 23 + wobble, 2, d)
    if (!walking && sin(t * 2.3) > 0.986) box(x + 5 * d - 1, y - 13, 3, 4, fur.b)
    line(x + 12 * d, y - 8, x + 22 * d, y - 11, fur.w)
    line(x + 12 * d, y - 8, x + 21 * d, y - 6, fur.w)
  }

  function prop(i: number, x: number, y: number) {
    if (i === 0) {
      for (let s = 0; s < 5; s++)
        line(x - 10 + s, y + 3, x + 9, y - 7 + s * 2, s % 2 ? '#c88536' : '#ffdc72', 2)
    }
    if (i === 1) {
      for (let k = -1; k < 2; k++) {
        oval(x + k * 6, y, 5, 4, '#71803d')
        oval(x + k * 6, y - 2, 4, 3, '#b0c95b')
        box(x + k * 6, y - 5, 3, 2, '#e4dc82')
      }
    }
    if (i === 2) {
      line(x - 8, y + 5, x + 7, y - 8, '#e7a53b', 2)
      for (let j = 0; j < 4; j++) {
        oval(x - 4 + j * 3, y - 1 - j * 2, 1, 3, '#ffdd78')
        oval(x - 1 + j * 3, y + 2 - j * 2, 2, 1, '#efa942')
      }
    }
    if (i === 3) {
      oval(x, y, 7, 6, '#9d4420')
      oval(x, y - 1, 6, 5, '#dd843c')
      box(x - 3, y - 5, 4, 2, '#ffcc71')
      line(x - 3, y + 3, x + 3, y - 5, '#bd5e2e')
      box(x - 1, y - 7, 2, 2, '#693824')
    }
    if (i === 4) {
      line(x - 5, y + 6, x + 1, y - 3, '#93ac68', 2)
      for (let k = 0; k < 3; k++)
        oval(x - 4 + k * 4, y - (k === 1 ? 7 : 2), 3, 3, k === 0 ? '#65a459' : '#a1cc75')
      box(x, y - 4, 2, 2, '#faf18a')
    }
    if (i === 5) {
      for (let j = 0; j < 13; j++)
        line(x - 6 + j, y + 5 - j, x - 4 + j, y - j + (j % 4 ? 0 : 2), '#fff4d3', 2)
      line(x - 9, y + 8, x + 8, y - 9, '#bba48b')
    }
    if (i === 6) {
      line(x - 6, y + 3, x + 3, y - 7, '#868c40', 2)
      oval(x + 5, y - 6, 4, 2, '#9fae59')
      for (const k of [-4, 3]) {
        oval(x + k, y, 4, 4, '#cc3f2c')
        box(x + k - 2, y - 2, 3, 2, '#ff9663')
        box(x + k, y + 4, 2, 1, '#6f2c20')
      }
    }
    if (i === 7) {
      oval(x, y + 1, 6, 7, '#e49247')
      box(x - 4, y, 2, 4, '#ffce71')
      oval(x, y - 4, 7, 3, '#8d4a31')
      line(x, y - 5, x + 3, y - 10, '#b26c36', 2)
    }
  }
  function skies(autumn: boolean, t: number) {
    const r = seed(662),
      sky = autumn
        ? ['#8699a3', '#96a4a4', '#b3b3a6', '#cdc4a9', '#eccba1', '#f1cf99']
        : ['#72a6ac', '#87bcb7', '#a4cdc0', '#ced6b2', '#f3dc9c', '#ffda91']
    sky.forEach((c, k) => box(0, k * 13, 400, 14, c))
    const sx = 274,
      sy = autumn ? 56 : 40
    oval(sx, sy, 23, 23, '#ffdf95')
    oval(sx, sy, 20, 20, '#fff4c0')
    for (let i = 0; i < 10; i++) {
      const x = ((r() * 488 + t * 0.65) % 488) - 48,
        y = r() * 36 + 5,
        w = 14 + r() * 32
      for (let j = 0; j < 5; j++)
        box(x + r() * 18, y + j * 2, w * r(), 2, j === 4 ? '#fde1b1' : '#fff1cc')
    }
    for (let i = 0; i < 3; i++) {
      const bx = 178 + 14 * i,
        by = 24 + round(sin(i + t * 0.5) * 4)
      line(bx - 4, by - 2, bx, by, '#425c59')
      line(bx, by, bx + 4, by - 2, '#425c59')
    }
    for (let j = 0; j < 3; j++)
      for (let x = 0; x < 400; x++) {
        const h = round(
          50 + j * 12 + 6 * sin(x * 0.035 + j * 3) + 4 * cos(x * 0.011 + j * 0.23) + sin(x * 0.068),
        )
        box(
          x,
          h,
          1,
          97 - h,
          (autumn ? ['#907d76', '#937058', '#a36642'] : ['#779d91', '#687e62', '#889049'])[j]!,
        )
      }
    for (let j = 0; j < 62; j++) {
      const x = r() * 400,
        y = 70 + 5 * sin(x * 0.045),
        h = 4 + floor(11 * r())
      if (x > 175 && x < 321) continue
      box(x, y - h, 2, h + 1, '#44594b')
      oval(x, y - h, 2 + floor(r() * 3), 5 + floor(r() * 3), autumn ? '#694f44' : '#365948')
    }
    box(82, 52, 33, 17, '#ffe6ae')
    box(105, 52, 10, 17, '#d28654')
    box(89, 58, 7, 11, '#6e4931')
    box(99, 57, 4, 5, '#56736a')
    box(108, 38, 4, 12, '#704235')
    for (let i = 0; i <= 10; i++) box(78 + i, 52 - i, 41 - i * 2, 1, i % 3 ? '#ab422b' : '#bd5230')
    for (let i = 0; i <= 10; i++) box(77 + i, 52 - i, 22 - 2 * i, 1, '#f5d299')
    box(86, 47, 4, 4, '#825039')
  }
  function stalk(x: number, y: number, h: number, d: number, t: number, c: string) {
    const s = round(d + 2 * sin(t * 1.38 + x * 0.23))
    line(x, y, x + s, y - h, c)
    line(x + s, y - h, x + s * 1.5, y - h - 9, c)
    for (let k = 0; k < 4; k++) {
      box(x + s + (s * k) / 8 - 3, y - h - 2 * k, 3, 2, c)
      box(x + s + (s * k) / 8 + 1, y - h - 2 * k - 1, 3, 2, c)
    }
    line(x, y - 7, x - 5, y - 14, c)
  }
  function nest(t: number, cold: boolean) {
    const { stage, choices, side, progress } = scene
    const index = choices.length
    skies(cold, t)
    const r = seed(99),
      col = cold
        ? ['#9a5933', '#bc7b48', '#d29052', '#daac70', '#92603f']
        : ['#b7782f', '#e2a03c', '#efbd4c', '#fdda6d', '#fff19c']
    box(0, 78, 400, 36, col[0]!)
    for (let i = 0; i < 810; i++)
      box(r() * 400, 74 + 26 * r(), 1 + round(3 * r()), 2, col[floor(r() * 5)]!)
    for (let i = 0; i < 132; i++) {
      const x = r() * 400,
        y = 93 + r() * 14,
        h = 4 + r() * 15 + max(0, Math.abs(200 - x) - 112) * 0.51
      stalk(x, y, h, r() * 12 - 6, t, col[floor(r() * 5)]!)
    }
    box(0, 104, 400, 96, '#593120')
    box(0, 130, 400, 70, '#462728')
    box(0, 171, 400, 29, '#342129')
    for (let i = 0; i < 460; i++) {
      const x = r() * 400,
        y = 106 + r() * 94
      box(
        x,
        y,
        1 + floor(8 * r()),
        1 + floor(3 * r()),
        ['#9d543434', '#d4924c38', '#230f2450'][floor(r() * 3)]!,
      )
    }
    for (let x = 0; x < 400; x += 3) {
      box(x, 98, 4, 6 + floor(r() * 8), '#8a512a')
      box(x, 95 + r() * 5, 4, 5, '#c68036')
      box(x, 94 + r() * 5, 4, 3, col[3]!)
    }
    for (let j = 0; j < 17; j++) {
      let x = r() * 400,
        y = 102
      for (let k = 0; k < 12; k++) {
        const X = x + r() * 9 - 4
        line(x, y, X, y + 3, '#ac6840')
        x = X
        y += 3
      }
    }
    for (let i = 0; i < 23; i++) oval(294 - i * 2, 104 + i * 2, 13, 9, '#291924')
    oval(201, 155, 104, 41, '#743c2b')
    oval(201, 154, 101, 39, '#291924')
    oval(199, 158, 93, 34, '#3e2322')
    for (let i = 0; i < 56; i++)
      line(
        144 + r() * 98,
        177 + r() * 10,
        151 + r() * 108,
        168 + r() * 10,
        i % 2 ? '#b06736' : '#d79242',
        2,
      )
    choices.forEach((o, j) => prop(o, [171, 224, 148, 246][j]!, [168, 169, 176, 175][j]!))
    if (stage === 'choose' || stage === 'run') {
      const a = index * 2
      for (let j = 0; j < 2; j++) {
        const x = 116 + 168 * j
        if (stage === 'run' && j === side && progress > 0.5) continue
        prop(a + j, x, 155 + 2 * sin(t * 2 + j))
        if (stage === 'choose') {
          line(x - 3, 136, x, 139, '#ffe49b')
          line(x, 139, x + 3, 136, '#ffe49b')
        }
      }
    }
    const pos = stage === 'run' ? sin(PI * progress) : 0,
      dir = (side ? 1 : -1) * (progress > 0.5 ? -1 : 1)
    drawMouse(198 + (side ? 73 : -73) * pos, 174 - 9 * pos, dir, t, stage === 'run')
    if (stage === 'run' && progress > 0.5)
      prop(index * 2 + side, 198 + (side ? 73 : -73) * pos + dir * 17, 166 - 10 * pos)
    for (let j = 0; j < 16; j++) {
      const x = (j * 57 + t * 2) % 410,
        y = 34 + sin(j * 43 + t) * 14 + j * 3
      box(x, y, 1, 2, '#fff2cd')
    }
  }
  const tractor = [
    '.......rrrrrrrrrr............',
    '......Rrrrrrrrrrrr...........',
    '.......dyybacccd....d........',
    '.......dyabacccd....d........',
    '.......dbbaccccd....d........',
    '.......dtaaccccd...dd........',
    '.....rrddtddtdddrrrrrrrrr....',
    '...rrdkkkkkdrrrRrrrrrrrrry...',
    '....kkgggggkRRrRdddddddddd...',
    '...kggkkkkggkrrRrrrttkkkkd...',
    '...kgkgyygkgkddddddtkgttgk...',
    '...kgkgyygkgk.......kgyygk...',
    '...kggkkkkggk.......kgyygk...',
    '....kkgggggk........kgttgk...',
    '......kkkk...........kkkk....',
  ]
  const metal = {
    r: '#c64227',
    R: '#f27636',
    d: '#432d28',
    y: '#ffdb88',
    t: '#7b4332',
    k: '#261e22',
    g: '#534442',
    a: '#ffe0a3',
    b: '#aac9b6',
    c: '#77999a',
  }
  function field(t: number) {
    const { stage, travel, moving } = scene
    skies(true, t)
    const r = seed(71)
    box(0, 77, 400, 123, '#b37737')
    for (let i = 0; i < 33; i++) {
      const x = i * 14
      line(200 + (x - 200) * 0.54, 78, x, 200, i % 2 ? '#d69c56' : '#9b5e30', 4)
    }
    for (let i = 0; i < 1500; i++)
      box(
        400 * r(),
        77 + 126 * r(),
        1 + r() * 3,
        1 + r() * 2,
        ['#f1ba65', '#aa6932', '#84552e', '#e7ad55'][floor(r() * 4)]!,
      )
    for (let j = 0; j < 28; j++) {
      const x = round(r() * 420)
      stalk(x, 197 + r() * 6, 10 + r() * 16, 3, t, '#f2c46a')
    }
    const { row, frac, turn } = position(travel),
      left = 62,
      width = 276,
      top = 92,
      step = 28
    for (let i = 0; i <= rows; i++) {
      const y = top + i * step
      for (let x = left; x < left + width; x += 6) box(x, y, 4, 1, '#ffdfa0')
      for (const x of [left - 3, left + width + 2]) {
        box(x, y - 7, 2, 9, '#724127')
        box(x, y - 8, 2, 4, '#fff1be')
      }
    }
    // Each pass leaves a stationary strip of soil behind the moving plow.
    for (let i = 0; i <= row; i++) {
      const w = round(width * (i === row ? frac : 1)),
        y = top + step * i
      ctx.save()
      ctx.beginPath()
      ctx.rect(i % 2 ? left + width - w : left, y, w, step)
      ctx.clip()
      for (let j = 0; j < step; j += 4) {
        box(left, y + j, width, 4, '#63331f')
        box(left, y + j, width, 2, '#89462a')
        for (let k = 0; k < 72; k++)
          box(
            left + r() * width,
            y + j + floor(r() * 4),
            1 + r() * 5,
            1,
            k % 2 ? '#ae6236' : '#472524',
          )
      }
      ctx.restore()
    }
    const dir = row % 2 ? -1 : 1,
      d = turn > 0.5 ? -dir : dir
    const x =
      left +
      width * (dir === 1 ? frac : 1 - frac) +
      dir * (24 * cos(PI * turn) + 13 * sin(PI * turn))
    // The local baseline is the point where both tires touch the soil.
    const y = top + step * (row + ease(turn) + 1) - 6
    ctx.save()
    ctx.translate(round(x), round(y))
    ctx.scale(d, 1)
    oval(0, -1, 26, 3, '#40202077')
    oval(-12, 0, 10, 1, '#361d19da')
    oval(18, 0, 7, 1, '#361d19da')
    // The teeth still span the strip when the tractor changes direction.
    for (let j = 0; j < 8; j++) line(-24, -22 + j * 3.4, -31, -20 + j * 3.4, '#45302b', 2)
    line(-25, -22, -25, 2, '#a4351c', 3)
    line(-25, -22, -25, 2, '#ef8841')
    line(-24, -8, -9, -12, '#ea8c46', 2)
    if (moving && !reduced)
      for (let j = 0; j < 6; j++) {
        const p = (t * 27 + j * 3) % 18
        box(-28 - p, j * 4 - 19 - sin((p / 18) * PI) * 6, 2, 2, '#71382a')
      }
    sprite(metal, tractor, 0, -29, 2)
    if (!reduced) {
      // Roll the hub highlights with distance, keeping the wheels planted.
      const path = travel * width
      for (const [hubX, hubY, radius] of [
        [-12, -7, 9],
        [18, -5, 6],
      ] as const) {
        box(hubX - 1 + cos(path / radius), hubY - 1 + sin(path / radius), 2, 2, '#b15b2a')
      }
    }
    if (stage !== 'end')
      for (let i = 0; i < 7; i++) {
        const n = (t * 9 + i * 3) % 21
        oval(12 - n * 0.78, -25 - n, 2 + floor(n / 5), 2 + floor(n / 7), '#fff6de80')
      }
    ctx.restore()
  }
  function cut(t: number) {
    const { cutElapsed } = scene
    const d = reduced ? 1 : ease((cutElapsed / 1500 - 0.08) * 1.4),
      x = -35 + 530 * d
    nest(t, true)
    if (d > 0) {
      const r = seed(51)
      box(0, 100, x, 100, '#3d2522')
      for (let j = 0; j < 480; j++) {
        const px = 400 * r(),
          py = 100 + r() * 100,
          w = 3 + r() * 11,
          h = 1 + r() * 4
        if (px < x) box(px, py, min(w, x - px), h, ['#754023', '#ac6838', '#572e23'][j % 3]!)
      }
      for (let j = 0; j < 72; j++)
        box(
          x + (r() - 0.5) * 36,
          66 + r() * 124,
          2 + r() * 11,
          2 + r() * 7,
          ['#513126', '#8e4b31', '#ca8f45'][j % 3]!,
        )
      for (let j = 0; j < 19; j++) line(x - 18 - j, 47, x + 18 - j, 178, '#273237', 2)
      for (let j = 0; j < 14; j++) line(x - 17 - j, 47, x + 17 - j, 175, '#82837d', 2)
      line(x - 55, 180, x + 23, 180, '#373e3d', 6)
    }
    const fade = clamp((cutElapsed - ploughCaptionMs + 360) / 360)
    if (!reduced && fade > 0) box(0, 0, 400, 200, 'rgba(35,28,31,' + fade + ')')
  }

  return (now: number) => {
    const t = reduced ? 0 : now / 1000
    if (scene.stage === 'cut') cut(t)
    else if (scene.stage === 'tractor' || scene.stage === 'end') field(t)
    else nest(t, scene.stage === 'home')
  }
}
