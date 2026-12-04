import { createLogger } from '@/core/utils/logger'
import { MEDIAPIPE_WASM_URL, POSE_MODEL_URL, UPPER_BODY_LANDMARK_COUNT } from '../constants/translation'

const log = createLogger('mediapipe')

/** One [x, y, z, visibility] per landmark, x and y normalised to the frame. */
export type PoseLandmarks = number[][]

export interface PoseDetector {
  /** The upper-body pose in the frame, or null when nobody is in it. Timestamps must increase. */
  detect(image: HTMLCanvasElement, timestamp: number): PoseLandmarks | null
  close(): void
}

export async function createPoseDetector(): Promise<PoseDetector> {
  const loadStart = performance.now()
  log.info('loading runtime', MEDIAPIPE_WASM_URL)
  // Loaded on demand, so MediaPipe is only downloaded once the camera starts.
  const { FilesetResolver, PoseLandmarker } = await import('@mediapipe/tasks-vision')
  const fileset = await FilesetResolver.forVisionTasks(MEDIAPIPE_WASM_URL)
  log.info('loading pose model', POSE_MODEL_URL)
  const landmarker = await PoseLandmarker.createFromOptions(fileset, {
    baseOptions: { modelAssetPath: POSE_MODEL_URL, delegate: 'GPU' },
    runningMode: 'VIDEO',
    numPoses: 1,
  })
  log.info(`pose model ready in ${Math.round(performance.now() - loadStart)} ms`)

  let frame = 0
  let personInFrame = false

  return {
    detect(image, timestamp) {
      let pose = null as PoseLandmarks | null
      // The result is only valid inside the callback, so copy it out.
      landmarker.detectForVideo(image, timestamp, ({ landmarks }) => {
        pose =
          landmarks[0]?.slice(0, UPPER_BODY_LANDMARK_COUNT).map(({ x, y, z, visibility }) => [x, y, z, visibility]) ??
          null
      })

      frame++
      if (personInFrame !== (pose !== null)) {
        personInFrame = pose !== null
        log.info(personInFrame ? 'person in frame' : 'no person in frame')
      }
      // Exactly what is sent to the backend: one [x, y, z, visibility] per landmark.
      if (pose) log.info(`frame ${frame}`, pose)
      return pose
    },
    close() {
      log.info('closed')
      landmarker.close()
    },
  }
}
