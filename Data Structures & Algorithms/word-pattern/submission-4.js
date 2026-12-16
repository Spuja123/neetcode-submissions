class Solution {
    /**
     * @param {string} pattern
     * @param {string} s
     * @return {boolean}
     */
    wordPattern(pattern, s) {
        const words = s.split(" ");
        let patt = new Map();
        let obj = new Map();
        let i = 0;
        if (pattern.length !== words.length) return false;
        while (i < pattern.length) {
            console.log(words[i], patt, !patt.has(words[i]));
            if (!patt.has(words[i])) {
                patt.set(words[i], pattern[i]);
            }
            if (!obj.has(pattern[i])) {
                obj.set(pattern[i],words[i]);
            }
            console.log(i, patt, obj, pattern[i], words[i]);
            if (obj.get(pattern[i]) !== words[i]) {
            console.log('obj',obj, pattern[i], words[i]);
                return false;
            }
            if (patt.get(words[i]) !== pattern[i]) {
            console.log('patt',patt, words[i], pattern[i]);
                return false;
            }
            i++;
        }
        return true;
    }
}
