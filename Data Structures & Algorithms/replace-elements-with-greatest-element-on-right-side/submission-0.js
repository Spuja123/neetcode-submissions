class Solution {
    /**
     * @param {number[]} arr
     * @return {number[]}
     */
    replaceElements(arr) {
        let max= -1;
        let i = arr.length - 1;
        while(i >= 0) {
            let current = arr[i];
            arr[i] = max;
            max = max > current ? max : current;
            i--;
        }

        return arr;
    }
}
