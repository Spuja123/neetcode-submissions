class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let str = "";
        let newS = s.toLowerCase();
        for(let i = 0; i<newS.length; i++){
            const code = newS.charCodeAt(i);
            if(code >= 48 && code <= 57) {
                str += newS[i]
            }
            else if(code >= 97 && code <= 122) {
                str += newS[i];
            }
        }
        let start = 0; let end = str.length-1;
        while(start <= end){
            if(str[start] !== str[end]) return false;
            start++;
            end --;
        }
        return true;
    }
}
