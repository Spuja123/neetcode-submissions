class Solution {
    /**
     * @param {string} pattern
     * @param {string} s
     * @return {boolean}
     */
    wordPattern(pattern, s) {
        const words = s.split(" ");
        if (pattern.length !== words.length) return false;
        let patt = new Map();
        let obj = new Map();
        let i = 0;
        while (i < pattern.length) {
            const w = words[i];
            const p = pattern[i];
            if (obj.has(p) && obj.get(p) !== w) {
                return false;
            }
            if (patt.has(w) && patt.get(w) !== p) {
                return false;
            }
            obj.set(p, w);
            patt.set(w, p);
            i++;
        }
        return true;
    }
}
