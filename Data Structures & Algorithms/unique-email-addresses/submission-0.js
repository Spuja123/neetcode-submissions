class Solution {
    /**
     * @param {string[]} emails
     * @return {number}
     */
    numUniqueEmails(emails) {
        let unique = new Set();
        for(const email of emails) {
            let local = email.split('@')[0];
            let domain = email.split('@')[1];
            let i = 0; let uniqueLocal = '';
            while(i < local.length && local[i] !== '+') {
                if(local[i] !== '.' ) {
                    uniqueLocal += local[i]
                }
                i++;
            }
            unique.add(`${uniqueLocal}@${domain}`);
        }
        return unique.size;
    }
}
