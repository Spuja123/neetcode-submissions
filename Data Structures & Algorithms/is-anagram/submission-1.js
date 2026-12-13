class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const obj = {};
        for(let i=0; i<s.length; i++) {
            if(s[i] in obj){
                obj[s[i]]++;
            }
            else {
                obj[s[i]] = 1;
            }
        }
        for(let j=0; j<t.length; j++){
            if(t[j] in obj){
                obj[t[j]]--;
            }
            else{
                return false;
            }
        }
        for(const key in obj){
            if(obj[key] !== 0) return false
        }
        return true;
    }
}
