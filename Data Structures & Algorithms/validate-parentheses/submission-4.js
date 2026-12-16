class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let arr = [];
        let i = 0;
        while (i < s.length) {
            if (s[i] === "(" || s[i] === "{" || s[i] === "[") {
                arr.push(s[i]);
            }
            if (s[i] === ")" || s[i] === "}" || s[i] === "]") {
                if (arr.length === 0) return false;
                const c = arr[arr.length - 1];
                if (
                    (s[i] === ")" && c !== "(") ||
                    (s[i] === "}" && c !== "{") ||
                    (s[i] === "]" && c !== "[")
                ) {
                    return false;
                }
                arr.pop();
            }
            i++;
        }
        return (arr.length === 0);
    }
}
