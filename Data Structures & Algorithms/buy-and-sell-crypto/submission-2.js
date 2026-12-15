class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let buy = 0;
        let sell = 1;
        let max = 0;

        while (sell < prices.length) {
            const profit = prices[sell] - prices[buy];
            if (prices[sell] < prices[buy]) {
                buy = sell;
            }
            if (profit > max) {
                max = profit;
            }
            sell++;
        }
        return max;
    }
}
