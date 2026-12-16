type KeyStoreValue = [string, string]; // [timestamp, value]

class TimeMap {
    keyStore: Map<string, KeyStoreValue[]>;

    constructor() {
        this.keyStore = new Map<string, KeyStoreValue[]>();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key: string, value: string, timestamp: number): void {
        if (this.keyStore[key]) {
            this.keyStore[key].push([timestamp, value])
        } else {
            this.keyStore[key] = [[timestamp, value]];
        }
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key: string, timestamp: number): string {
        const values = this.keyStore[key];

        if (!values) {
            return '';
        }

        let l = 0;
        let r = values.length - 1;

        let res = '';

        while (l <= r) {
            const m = l + Math.floor((r - l) / 2);
            const currentTs = values[m][0];

            if (currentTs > timestamp) {
                r = m - 1;
            } else {
                l = m + 1;
                res = values[m][1]
            }
        }

        return res;
    }
}
