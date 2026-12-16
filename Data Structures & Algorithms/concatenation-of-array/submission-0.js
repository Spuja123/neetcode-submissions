class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        let i = 0;
        const l = nums.length;
        while(i < l){
            nums.push(nums[i]);
            i++;
        }      
        return nums;
    }
}
