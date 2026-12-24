<script setup lang="ts">
import {
  computed,
  nextTick,
  onMounted,
  onUnmounted,
  ref,
  shallowReactive,
  useTemplateRef,
} from 'vue'
import type { Language } from '@/data/blog'
import { createPainter, ploughCaptionMs, plowedPercent, routeLength, type Scene } from './mouseArt'
import { mouseText } from './mouseText'

const props = defineProps<{ language: Language }>()
const text = computed(() => mouseText[props.language])
const canvas = useTemplateRef('canvas')
const actions = useTemplateRef('actions')
const continuation = useTemplateRef('continuation')
const active = ref(false)
const played = ref(false)
const scene = shallowReactive<Scene>({
  stage: 'cover',
  choices: [],
  progress: 0,
  side: 1,
  cutElapsed: 0,
  travel: 0.03,
  moving: false,
})
const month = computed(() => scene.choices.length)
const percent = computed(() => plowedPercent(scene.travel))
const inField = computed(() => scene.stage === 'tractor' || scene.stage === 'end')
const status = computed(() => {
  if (!inField.value) return text.value.months[month.value] ?? text.value.november
  return props.language === 'en' ? percent.value + '% plowed' : 'Вспахано ' + percent.value + '%'
})
const hint = computed(() => {
  if (scene.stage === 'choose') return text.value.questions[month.value]
  if (scene.stage === 'run') return text.value.replies[month.value]
  return text.value[scene.stage]
})
const canvasLabel = computed(() => {
  if (scene.stage === 'cover') return text.value.canvas
  if (scene.stage === 'cut') return text.value.cutLabel
  if (scene.stage === 'tractor') return text.value.tractorLabel
  if (scene.stage === 'end') return text.value.endLabel
  return text.value.nestLabel
})

let elapsed = 0
let keyboardFocus = false
const replayPressed = ref(false)
const held = new Set<number | string>()
function focusAction() {
  if (keyboardFocus)
    nextTick(() => actions.value?.querySelector('button')?.focus({ preventScroll: true }))
}

function start() {
  keyboardFocus = !!actions.value?.querySelector(':focus-visible')
  scene.choices = []
  scene.side = 1
  scene.progress = 0
  scene.cutElapsed = 0
  scene.travel = 0.03
  scene.stage = 'choose'
  focusAction()
}

function take(side: number) {
  if (scene.stage !== 'choose') return
  keyboardFocus = !!actions.value?.querySelector(':focus-visible')
  elapsed = 0
  scene.side = side
  scene.stage = 'run'
}

function pick(event: MouseEvent) {
  if (scene.stage === 'cover') start()
  else take(event.offsetX < (event.currentTarget as HTMLCanvasElement).clientWidth / 2 ? 0 : 1)
}

function release(id?: number | string) {
  if (id === undefined) held.clear()
  else held.delete(id)
  scene.moving = held.size > 0
}

function advance(distance: number) {
  if (scene.stage !== 'tractor') return
  scene.travel = Math.min(routeLength, scene.travel + distance)
  if (scene.travel >= routeLength) {
    release()
    replayPressed.value = false
    scene.stage = 'end'
    played.value = true
    focusAction()
  }
}

function press(id: number | string) {
  if (scene.stage !== 'tractor' || held.has(id)) return
  held.add(id)
  scene.moving = true
  advance(0.025)
}

function drive(event: PointerEvent) {
  if (event.button !== 0 || !event.isPrimary) return
  const button = event.currentTarget as HTMLButtonElement
  button.setPointerCapture(event.pointerId)
  press(event.pointerId)
}

// Releasing a long touch on Plow can send a delayed click to the button replacing it.
function replay(event: MouseEvent) {
  if (replayPressed.value || event.detail === 0) start()
}

function tick(dt: number, reduced: boolean) {
  elapsed += dt
  if (scene.stage === 'run') {
    scene.progress = Math.min(1, elapsed / (reduced ? 250 : 1200))
    if (scene.progress === 1) {
      scene.choices = [...scene.choices, month.value * 2 + scene.side]
      scene.progress = elapsed = 0
      scene.stage = month.value === 4 ? 'home' : 'choose'
      if (scene.stage === 'choose') focusAction()
    }
  } else if (scene.stage === 'home' && elapsed >= 1500) {
    scene.stage = 'cut'
  } else if (scene.stage === 'cut') {
    scene.cutElapsed += dt
    if (scene.cutElapsed >= ploughCaptionMs) {
      scene.stage = 'tractor'
      focusAction()
    }
  } else if (scene.moving) advance(dt / 1650)
}

let stop: (() => void) | undefined
onMounted(() => {
  const target = canvas.value
  const ctx = target?.getContext('2d')
  if (!target || !ctx) return
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const paint = createPainter(ctx, scene, reduced)
  paint(0)
  active.value = true

  const controller = new AbortController()
  const { signal } = controller
  let visible = !('IntersectionObserver' in window)
  let frame = 0
  let previous = 0
  function animate(now: number) {
    const dt = now - previous
    const busy = scene.stage === 'run' || scene.stage === 'cut' || scene.moving
    if (dt >= 1000 / (busy ? 60 : 24)) {
      previous = now
      tick(Math.min(dt, 80), reduced)
      paint(now)
    }
    frame = requestAnimationFrame(animate)
  }
  function syncVisibility() {
    cancelAnimationFrame(frame)
    if (!visible || document.hidden || !active.value) {
      release()
      return
    }
    previous = performance.now()
    frame = requestAnimationFrame(animate)
  }
  const observer = visible
    ? null
    : new IntersectionObserver(
        ([entry]) => {
          visible = !!entry && entry.intersectionRatio >= 0.12
          syncVisibility()
        },
        { threshold: 0.12 },
      )
  observer?.observe(target)
  syncVisibility()
  document.addEventListener('visibilitychange', syncVisibility, { signal })
  window.addEventListener('blur', () => release(), { signal })
  document.addEventListener(
    'keydown',
    (event) => {
      if (!visible || scene.stage !== 'tractor' || event.altKey || event.ctrlKey || event.metaKey)
        return
      const onButton = actions.value?.contains(document.activeElement)
      if (
        event.code === 'KeyW' ||
        event.code === 'ArrowUp' ||
        (onButton && ['Space', 'Enter'].includes(event.code))
      ) {
        event.preventDefault()
        if (!event.repeat) press(event.code)
      }
    },
    { signal },
  )
  document.addEventListener('keyup', (event) => release(event.code), { signal })
  stop = () => {
    controller.abort()
    observer?.disconnect()
    cancelAnimationFrame(frame)
    release()
  }
})
onUnmounted(() => stop?.())

async function readOn() {
  if (!played.value) {
    active.value = false
    stop?.()
    await nextTick()
  }
  continuation.value?.focus({ preventScroll: true })
  continuation.value?.scrollIntoView()
}
</script>

<template>
  <section v-show="active" class="scene" :aria-label="text.label">
    <div class="game">
      <div class="bar">
        <span>{{ text.title }}</span
        ><span>{{ status }}</span>
      </div>
      <canvas
        ref="canvas"
        width="400"
        height="200"
        role="img"
        :aria-label="canvasLabel"
        @click="pick"
      />
      <div
        v-if="inField"
        role="progressbar"
        :aria-label="text.field"
        :aria-valuenow="percent"
        class="meter"
      >
        <i :style="{ width: percent + '%' }"></i>
      </div>
      <div class="controls">
        <div class="hint" role="status" aria-atomic="true">{{ hint }}</div>
        <div class="actions" ref="actions">
          <button v-if="scene.stage === 'cover'" type="button" @click="start">
            {{ text.play }}
          </button>
          <template v-else-if="scene.stage === 'choose' || scene.stage === 'run'">
            <button
              v-for="side in [0, 1]"
              :key="month * 2 + side"
              type="button"
              :disabled="scene.stage === 'run'"
              @click="take(side)"
            >
              {{ text.items[month * 2 + side] }}
            </button>
          </template>
          <button
            v-else-if="scene.stage === 'tractor'"
            type="button"
            class="plow"
            :aria-pressed="scene.moving"
            @pointerdown="drive"
            @pointerup="release($event.pointerId)"
            @pointercancel="release($event.pointerId)"
            @lostpointercapture="release($event.pointerId)"
            @contextmenu.prevent
            @touchstart.prevent
            @click="$event.detail === 0 && advance(0.25)"
          >
            {{ text.plow }}
          </button>
          <button
            v-else-if="scene.stage === 'end'"
            type="button"
            class="replay"
            @pointerdown="replayPressed = true"
            @pointercancel="replayPressed = false"
            @click="replay"
          >
            {{ text.replay }}
          </button>
        </div>
      </div>
    </div>
    <div v-if="!played" class="notice">{{ text.note }}</div>
    <div class="below">
      <span>{{ text.credit }}</span>
      <button type="button" @click="readOn">{{ played ? text.continue : text.skip }}</button>
    </div>
  </section>

  <!-- Static HTML, printing and browsers without canvas get the full prose version. -->
  <div ref="continuation" class="continuation" v-show="!active || played" tabindex="-1">
    <div class="paper" v-show="!played"><slot name="paper" /></div>
    <slot :played="played" />
  </div>
</template>

<style scoped>
.scene {
  margin-block: var(--space-8);
}
.game {
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-lg);
  background: #20322e;
  color: #faf6eb;
  overflow: hidden;
  box-shadow: var(--shadow-card);
}
.bar,
.below {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}
.bar {
  padding: 12px 18px;
  font: 0.8125rem/1.4 var(--font-mono);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.bar span:last-child {
  color: #f2cd80;
}
canvas {
  display: block;
  width: 100%;
  height: auto;
  image-rendering: pixelated;
}
.meter {
  height: 5px;
  background: #40554a;
}
.meter i {
  display: block;
  height: 100%;
  background: #f2cd80;
}
.controls {
  padding: var(--space-4);
  text-align: center;
}
.hint {
  line-height: 1.4;
  text-wrap: balance;
  margin-bottom: var(--space-3);
}
.actions {
  display: flex;
  justify-content: center;
  min-height: 48px;
  gap: var(--space-2);
}
.actions button {
  flex: 1;
  max-width: 365px;
  padding: var(--space-2);
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.25;
  border-radius: var(--radius-md);
  background: #f4d699;
  color: #202b20;
  touch-action: manipulation;
}
.actions button + button {
  background: #fff3d3;
}
.actions button:disabled {
  opacity: 0.52;
  cursor: default;
}
.actions .replay {
  color: #faf6eb;
  background: #31443c;
  border: 1px solid #fff6df66;
}
.actions .plow {
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}
.actions .plow[aria-pressed='true'] {
  background: #ecb458;
  box-shadow: inset 0 3px #ba8032;
}
.notice {
  text-align: center;
  text-wrap: balance;
  font-size: 1rem;
  font-weight: 600;
  margin-top: var(--space-4);
  line-height: 1.45;
}
.below {
  color: var(--text-muted);
  font-size: var(--text-sm);
  line-height: 1.4;
  margin-top: var(--space-2);
}
.below button {
  padding-block: var(--space-2);
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 3px;
  flex-shrink: 0;
}
.continuation:focus {
  outline: none;
}
@media (max-width: 32rem) {
  .scene {
    margin-inline: -12px;
  }
  .bar {
    padding: 10px 12px;
    font-size: 0.75rem;
  }
  .controls {
    padding: 12px;
  }
  .actions button {
    font-size: var(--text-base);
    padding: 4px;
  }
  .below {
    padding-inline: 8px;
  }
}
@media print {
  .scene {
    display: none;
  }
  .paper,
  .continuation {
    display: block !important;
  }
}
</style>
