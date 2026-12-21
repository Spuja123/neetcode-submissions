class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let count = 0; let max = 0;
        let i = 0;
        while(i < nums.length) {
            if(nums[i]) {
                count++;
            }
            else {
                count = 0;
                }
            if(count > max) {
                max = count;
            }
            i++;
        }
        return max;
    }
}
