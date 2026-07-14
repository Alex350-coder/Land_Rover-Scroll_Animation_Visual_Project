export const FRAME_COUNT = 300;
export const FRAME_BASE_PATH = "/frames";
export const FRAME_NATURAL_WIDTH = 1280;
export const FRAME_NATURAL_HEIGHT = 720;

// Frames guaranteed to be decoded before the experience is revealed.
export const EAGER_FRAME_COUNT = 32;

// Scroll distance (in viewport heights) the pinned sequence plays across.
export const HERO_SCROLL_VH_DESKTOP = 600;
export const HERO_SCROLL_VH_MOBILE = 450;

export function getFramePath(index: number): string {
  const clamped = Math.min(Math.max(index, 0), FRAME_COUNT - 1);
  const frameNumber = String(clamped + 1).padStart(3, "0");
  return `${FRAME_BASE_PATH}/frame-${frameNumber}.jpg`;
}
