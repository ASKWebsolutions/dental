export interface VideoStory {
  id: string;
  src: string;
  label: string;
}

const videoFiles = [
  'WhatsApp Video 2026-12-11 at 2.15.16 PM.mp4',
  'WhatsApp Video 2026-12-11 at 2.15.09 PM.mp4',
  'WhatsApp Video 2026-12-11 at 2.15.07 PM.mp4',
  'WhatsApp Video 2026-12-11 at 2.15.07 PM (1).mp4',
  'WhatsApp Video 2026-12-11 at 2.15.06 PM.mp4',
  'WhatsApp Video 2026-12-11 at 2.15.01 PM.mp4',
  'WhatsApp Video 2026-12-11 at 2.15.01 PM (1).mp4',
  'WhatsApp Video 2026-12-11 at 2.14.50 PM.mp4',
];

export const videoStories: VideoStory[] = videoFiles.map((file, index) => ({
  id: `patient-video-${index + 1}`,
  src: `/videos/${encodeURIComponent(file)}`,
  label: `Patient video ${String(index + 1).padStart(2, '0')}`,
}));
