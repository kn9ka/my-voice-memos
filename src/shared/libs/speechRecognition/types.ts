import { ListeningOptions } from "react-speech-recognition";

export type SpeechRecognition = {
  transcript: string;
  isListening: boolean;
  start: () => Promise<void>;
  stop: () => Promise<void>;
  reset: () => void;
};

export type SpeechRecognitionParams = ListeningOptions | undefined;
