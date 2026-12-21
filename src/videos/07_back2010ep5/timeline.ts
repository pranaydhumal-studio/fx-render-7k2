// 07_back2010ep5 StickVerse sample 15s: dialogue hook, Roman Hinglish ALL-CAPS captions.
export const FPS = 30;
export const OLD_TOTAL = 450;
export const WORDS: [string, number, number][] = [["ARJUN!", 0.0, 0.486], ["YE", 0.486, 0.971], ["2026", 0.971, 1.457], ["WALI", 1.457, 1.943], ["NOTEBOOK", 1.943, 2.429], ["KYA", 2.429, 2.914], ["HAI?", 2.914, 3.4], ["PAPA", 3.4, 4.051], ["JEB", 4.051, 4.703], ["MEIN", 4.703, 5.354], ["SIRF", 5.354, 6.006], ["₹330", 6.006, 6.657], ["KARZA", 6.657, 7.309], ["₹17,500!", 7.309, 7.96], ["SACH", 7.96, 8.336], ["BATA", 8.336, 8.712], ["TU", 8.712, 9.088], ["HAI", 9.088, 9.464], ["KAUN?", 9.464, 9.84], ["MAIN", 9.84, 10.257], ["FUTURE", 10.257, 10.674], ["SE", 10.674, 11.091], ["AAYA", 11.091, 11.509], ["HU", 11.509, 11.926], ["DUKAAN", 11.926, 12.343], ["BACHAUNGA!", 12.343, 12.76], ["A", 12.76, 13.133], ["SACH", 13.133, 13.507], ["B", 13.507, 13.88], ["JHOOTH", 13.88, 14.253], ["C", 14.253, 14.627], ["BHAAG", 14.627, 15.0]];
export const CAPS: [number, number][] = [[0, 2], [3, 5], [6, 6], [7, 9], [10, 12], [13, 13], [14, 16], [17, 18], [19, 21], [22, 24], [25, 25], [26, 28], [29, 31]];
export const SHOT_START: Record<string, number> = {"hook": 0, "paisa": 102, "sach": 238, "future": 295, "vote": 382};
export const SHOT_REAL: Record<string, number> = {"hook": 0.0, "paisa": 3.4, "sach": 7.96, "future": 9.84, "vote": 12.76};
export const WORDS_REAL = WORDS;
export const END_REAL = 15.0;
export const VOICE_END = 12.8;
export const WARP: [number, number][] = [[0, 0], [15.0, 15.0]];
export const warp = (t: number) => t;
