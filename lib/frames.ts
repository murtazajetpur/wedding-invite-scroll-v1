export const TOTAL_FRAMES = 160;

export const getFrameUrl = (index: number): string => {
    const paddedIndex = Math.max(1, Math.min(index, TOTAL_FRAMES))
        .toString()
        .padStart(3, "0");
    return `/video-frames/ezgif-frame-${paddedIndex}.png`;
};
