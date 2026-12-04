// MediaPipe runtime files. Keep the version equal to @mediapipe/tasks-vision in package.json.
export const MEDIAPIPE_WASM_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3/wasm'
export const POSE_MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task'

// Pose landmarks 0–24 are the upper body (face, shoulders, arms, hands, hips); 25–32 are the legs.
export const UPPER_BODY_LANDMARK_COUNT = 25

export const TRANSLATE_SOCKET_PATH = '/translate/ws'
