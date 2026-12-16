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
            console.log('s[i]',s[i],'arr', arr);
            if (s[i] === ")" || s[i] === "}" || s[i] === "]") {
                if (arr.length === 0) return false;
                const c = arr[arr.length - 1];
                console.log('s[i]',s[i],'c', c);
                if (
                    (s[i] === ")" && c !== "(") ||
                    (s[i] === "}" && c !== "{") ||
                    (s[i] === "]" && c !== "[")
                ) {
                    return false;
                }
                arr.pop();
                console.log('arr', arr);
            }
            i++;
        }
        return (arr.length === 0);
    }
}
