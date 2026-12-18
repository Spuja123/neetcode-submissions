class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    scoreOfString(s) {
        let score = 0; let i = 0;
        while(i < s.length - 1) {
            score += Math.abs(s.charCodeAt(i) - s.charCodeAt(i+1));
            i++;
        }
        return score;
    }
}
