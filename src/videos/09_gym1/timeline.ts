// 09_gym1 10s sample: Hinglish voice, Roman captions, segment timings from silence detect.
export const FPS = 30;
export const OLD_TOTAL = 303;
export const WORDS: [string, number, number][] = [["Day", 0.0, 0.286], ["1!", 0.286, 0.5], ["Sirf", 0.8, 1.038], ["dus", 1.038, 1.229], ["push-ups", 1.229, 1.658], ["ka", 1.658, 1.801], ["target", 1.801, 2.134], ["hai", 2.134, 2.325], ["aur", 2.325, 2.515], ["haath", 2.515, 2.801], ["pehle", 2.801, 3.087], ["se", 3.087, 3.23], ["kaanp", 3.23, 3.516], ["rahe", 3.516, 3.754], ["hain!", 3.754, 4.04], ["Ek...", 4.56, 5.0], ["Do...", 5.05, 5.56], ["Teen...", 5.7, 6.06], ["Form", 6.43, 6.68], ["bigad", 6.68, 6.98], ["raha", 6.98, 7.23], ["hai,", 7.23, 7.48], ["par", 7.6, 7.738], ["rukna", 7.738, 7.945], ["nahi", 7.945, 8.117], ["hai!", 8.117, 8.29], ["Day", 8.71, 8.95], ["30", 8.95, 9.13], ["tak", 9.13, 9.37], ["kya", 9.37, 9.61], ["hoga?", 9.61, 9.97]];
export const CAPS: [number, number][] = [[0, 1], [2, 4], [5, 7], [8, 10], [11, 14], [15, 15], [16, 16], [17, 17], [18, 21], [22, 25], [26, 28], [29, 30]];
export const SHOT_START: Record<string, number> = {"hook": 0, "hook2": 12, "struggle": 24, "struggle2": 66, "reps": 137, "form": 193, "tease": 261};
export const SHOT_REAL: Record<string, number> = {"hook": 0.0, "hook2": 0.4, "struggle": 0.8, "struggle2": 2.2, "reps": 4.56, "form": 6.43, "tease": 8.71};
export const WORDS_REAL = WORDS;
export const END_REAL = 10.1;
export const VOICE_END = 10.1;
export const WARP: [number, number][] = [[0, 0], [10.1, 10.1]];
export const warp = (t: number) => t;
