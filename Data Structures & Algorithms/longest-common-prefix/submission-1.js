class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        let prefix = strs[0];
        let i = 1;
        while(i < strs.length) {
            let j = 0;
            while(j < strs[i].length){
                if(prefix[j] !== strs[i][j]){
                    break;
                }
                j++;
            }
            prefix = prefix.slice(0,j);
            i++;
        } 
        return prefix;
    }
}
