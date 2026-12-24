class Solution {
    /**
     * @param {string[]} words
     * @return {string[]}
     */
    stringMatching(words) {
        let result = [];
        for(const a of words){
            for(const b of words) {
                console.log(a, b, b.includes(a));
                if(a == b){
                    continue;
                }
                if(b.includes(a)){
                    result.push(a);
                    break;
                }
            }
        }
        return result;
    }
}
