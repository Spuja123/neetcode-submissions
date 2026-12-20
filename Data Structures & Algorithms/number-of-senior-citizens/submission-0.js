class Solution {
    /**
     * @param {string[]} details
     * @return {number}
     */
    countSeniors(details) {
        let i = 0; let count = 0;
        while(i < details.length){
            const age = details[i][11] + details[i][12];
            if(age > 60) count ++;
            i++;
        }
        return count;
    }
}
