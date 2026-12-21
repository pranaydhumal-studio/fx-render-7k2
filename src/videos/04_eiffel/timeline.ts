// 04_eiffel 15s sample: Hinglish voice, Roman Hindi captions, proportional word timings.
export const FPS = 30;
export const OLD_TOTAL = 447;
export const WORDS: [string, number, number][] = [["Ek", 0.0, 0.224], ["aadmi", 0.224, 0.671], ["ne", 0.671, 0.894], ["Eiffel", 0.894, 1.416], ["Tower", 1.416, 1.863], ["bech", 1.863, 2.236], ["diya!", 2.236, 2.608], ["1925", 2.728, 3.151], ["mein", 3.151, 3.574], ["dealer", 3.574, 4.166], ["ne", 4.166, 4.42], ["70,000", 4.42, 5.012], ["francs", 5.012, 5.604], ["de", 5.604, 5.858], ["diye!", 5.858, 6.28], ["Jhootha", 6.4, 6.843], ["order", 6.843, 7.175], ["dikhaya", 7.175, 7.618], ["\u2014", 7.618, 7.673], ["tower", 7.673, 8.005], ["scrap", 8.005, 8.337], ["mein", 8.337, 8.613], ["jayega!", 8.613, 9.001], ["Kharidar", 9.121, 9.598], ["police", 9.598, 9.969], ["gaya", 9.969, 10.234], ["hi", 10.234, 10.393], ["nahi,", 10.393, 10.658], ["sharm", 10.658, 10.976], ["ke", 10.976, 11.135], ["maare!", 11.135, 11.454], ["Phir", 11.604, 11.923], ["thag", 11.923, 12.243], ["wapas", 12.243, 12.627], ["aaya,", 12.627, 12.947], ["tower", 12.947, 13.33], ["dobara", 13.33, 13.778], ["bechne!", 13.778, 14.226]];
export const CAPS: [number, number][] = [[0, 2], [3, 5], [6, 6], [7, 9], [10, 12], [13, 14], [15, 17], [18, 20], [21, 22], [23, 25], [26, 28], [29, 30], [31, 33], [34, 36], [37, 37]];
export const SHOT_START: Record<string, number> = {"hook": 0, "deal": 82, "lie": 192, "shame": 274, "tease": 348};
export const SHOT_REAL: Record<string, number> = {"hook": 0.0, "deal": 2.728, "lie": 6.4, "shame": 9.121, "tease": 11.604};
export const WORDS_REAL = WORDS;
export const END_REAL = 14.9;
export const VOICE_END = 14.9;
export const WARP: [number, number][] = [[0, 0], [14.9, 14.9]];
export const warp = (t: number) => t;
