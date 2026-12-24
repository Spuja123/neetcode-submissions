class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        let common = strs[0];
        let i = 1;
        while(i < strs.length) {
            let j = 0, prefix = '';
            while(j < strs[i].length){
                if(common[j] === strs[i][j]){
                    prefix += common[j];
                }
                else {
                    break;
                }
                j++;
            }
            common = prefix;
            i++;
        } 
        return common;
    }
}
