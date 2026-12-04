import { openSocket } from '@/core/api/socket'
import { TRANSLATE_SOCKET_PATH } from '../constants/translation'
import type { PoseLandmarks } from './poseDetector'

// Wire format, matching the backend's PoseFrame and SentenceOut schemas.
interface PoseFrame {
  landmarks: PoseLandmarks
}
interface Sentence {
  text: string
}

interface Handlers {
  onSentence(text: string): void
  onConnectedChange(connected: boolean): void
}

export interface TranslationSocket {
  sendPose(landmarks: PoseLandmarks): void
  close(): void
}

export async function connectTranslationSocket({ onSentence, onConnectedChange }: Handlers): Promise<TranslationSocket> {
  const socket = await openSocket(TRANSLATE_SOCKET_PATH)
  socket.onopen = () => onConnectedChange(true)
  socket.onclose = () => onConnectedChange(false)
  socket.onmessage = (event: MessageEvent<string>) => onSentence((JSON.parse(event.data) as Sentence).text)

  return {
    sendPose(landmarks) {
      if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify({ landmarks } satisfies PoseFrame))
    },
    close: () => socket.close(),
  }
}
