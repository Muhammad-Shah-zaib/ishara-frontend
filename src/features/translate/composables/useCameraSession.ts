import { computed, onBeforeUnmount, onMounted, ref, shallowRef, type Ref } from 'vue'
import { createLogger } from '@/core/utils/logger'

export const CAPTURE_FPS = 30

const log = createLogger('camera')

/** Called once per captured frame. The canvas is reused, so copy what you need before returning. */
export type FrameHandler = (frame: HTMLCanvasElement, index: number) => void

type FacingMode = 'user' | 'environment'

const BACK_CAMERA_LABEL = /back|rear|environment/i

/**
 * True when the device has a rear-facing camera (phones/tablets). Device labels are only
 * filled in once camera permission is granted, so this is false before that.
 */
async function detectBackCamera(): Promise<boolean> {
  if (!navigator.mediaDevices?.enumerateDevices) return false
  try {
    const devices = await navigator.mediaDevices.enumerateDevices()
    return devices.some((d) => d.kind === 'videoinput' && BACK_CAMERA_LABEL.test(d.label))
  } catch {
    return false
  }
}

function describeError(err: unknown): string {
  const name = err instanceof DOMException ? err.name : ''
  if (name === 'NotAllowedError') return 'Camera permission was denied. Allow it in your browser and try again.'
  if (name === 'NotFoundError' || name === 'OverconstrainedError') return 'No camera was found on this device.'
  if (name === 'NotReadableError') return 'The camera is in use by another app.'
  return 'Could not start the camera.'
}

/**
 * Opens the camera (getUserMedia, capped at 30 fps) and captures frames from the
 * <video> into a canvas at CAPTURE_FPS, handing each one to `onFrame`.
 */
export function useCameraSession(video: Ref<HTMLVideoElement | null>, onFrame?: FrameHandler) {
  const stream = shallowRef<MediaStream | null>(null)
  const isRunning = computed(() => stream.value !== null)
  const isStarting = ref(false)
  const error = ref<string | null>(null)
  const facingMode = ref<FacingMode>('user')
  /** Only devices with a back camera get the switch-camera button. */
  const hasBackCamera = ref(false)
  const frameCount = ref(0)
  /** Frames actually captured over the last second. */
  const fps = ref(0)

  const canvas = document.createElement('canvas')
  let ctx: CanvasRenderingContext2D | null = null
  let loopId = 0
  let lastCapture = 0
  let windowStart = 0
  let windowFrames = 0
  const interval = 1000 / CAPTURE_FPS

  function capture(now: number) {
    const el = video.value
    if (!el || el.videoWidth === 0) return
    // Small tolerance so display-refresh jitter doesn't drop us to every other frame.
    if (now - lastCapture < interval - 2) return
    lastCapture = now

    if (canvas.width !== el.videoWidth || canvas.height !== el.videoHeight) {
      canvas.width = el.videoWidth
      canvas.height = el.videoHeight
    }
    ctx ??= canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return
    ctx.drawImage(el, 0, 0, canvas.width, canvas.height)

    frameCount.value++
    onFrame?.(canvas, frameCount.value)

    windowFrames++
    if (now - windowStart >= 1000) {
      fps.value = Math.round((windowFrames * 1000) / (now - windowStart))
      windowStart = now
      windowFrames = 0
    }
  }

  function tick(now: number) {
    capture(now)
    loopId = requestAnimationFrame(tick)
  }

  function startLoop() {
    lastCapture = 0
    windowStart = performance.now()
    windowFrames = 0
    loopId = requestAnimationFrame(tick)
  }

  function stopLoop() {
    cancelAnimationFrame(loopId)
    fps.value = 0
  }

  async function start() {
    if (isRunning.value || isStarting.value) return
    error.value = null
    if (!navigator.mediaDevices?.getUserMedia) {
      error.value = 'Camera access needs a secure page (HTTPS or localhost).'
      return
    }
    isStarting.value = true
    try {
      stream.value = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: facingMode.value,
          width: { ideal: 1280 },
          height: { ideal: 720 },
          frameRate: { ideal: CAPTURE_FPS, max: CAPTURE_FPS },
        },
      })
      frameCount.value = 0
      startLoop()
      log.info('started', stream.value.getVideoTracks()[0]?.getSettings())
      hasBackCamera.value = await detectBackCamera()
    } catch (err) {
      log.error('could not start', err)
      error.value = describeError(err)
    } finally {
      isStarting.value = false
    }
  }

  function stop() {
    stopLoop()
    stream.value?.getTracks().forEach((track) => track.stop())
    stream.value = null
  }

  async function switchCamera() {
    if (!hasBackCamera.value) return
    facingMode.value = facingMode.value === 'user' ? 'environment' : 'user'
    if (isRunning.value) {
      stop()
      await start()
    }
  }

  // If permission was granted on an earlier visit, labels are already available.
  onMounted(async () => {
    hasBackCamera.value = await detectBackCamera()
  })
  onBeforeUnmount(stop)

  return {
    stream,
    isRunning,
    isStarting,
    error,
    facingMode,
    hasBackCamera,
    frameCount,
    fps,
    start,
    stop,
    switchCamera,
  }
}
