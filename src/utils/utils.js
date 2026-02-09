module.exports = {
    format: (number, type = 1) => {
        if(type == 1) {
            if (number >= 1e12) {
                return (number / 1e12).toFixed(1) + 'tr';
            } else if (number >= 1e9) {
                return (number / 1e9).toFixed(1) + 'mr';
            } else if (number >= 1e6) {
                return (number / 1e6).toFixed(1) + 'm';
            } else if (number >= 1e3) {
                return (number / 1e3).toFixed(1) + 'k';
            } else {
                return Number(number).toString();
            }
        } else if (type == 2) {
            return Number(number).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        } else if (type == 3) {
            const format = (num, suffix) => {
                const rounded = (num).toFixed(1);
                return (rounded.endsWith(".0") ? parseInt(rounded) : rounded) + suffix;
            };

            if (number >= 1e12) {
                return format(number / 1e12, "tr");
            } else if (number >= 1e9) {
                return format(number / 1e9, "mr");
            } else if (number >= 1e6) {
                return format(number / 1e6, "m");
            } else if (number >= 1e3) {
                return format(number / 1e3, "k");
            } else {
                return Number(number).toString();
            }
        }
    },
    waitForState: async(getter, expected, dnt = false) => {
        return new Promise(resolve => {
            var interval = setInterval(() => {
                if(dnt) {
                    if (getter() != expected) {
                        clearInterval(interval);
                        resolve();
                    }
                } else {
                    if (getter() == expected) {
                        clearInterval(interval);
                        resolve();
                    }
                }
            }, 2000);
        });
    },
    timeAgo: (timestamp) => {
        const now = Date.now();
        const diff = Math.floor((now - timestamp) / 1000);

        if (diff < 60) return "şimdi";
        if (diff < 3600) return `${Math.floor(diff / 60)} dakika önce`;
        if (diff < 86400) return `${Math.floor(diff / 3600)} saat önce`;
        if (diff < 172800) return "dün";

        return `${Math.floor(diff / 86400)} gün önce`;
    },
    randomViews: (index) => {
        const BASE = 1200;
        const DECAY = 3;
        const RANDOM_SPREAD = 30;

        return Math.max(
            50,
            Math.floor(BASE - index * DECAY + Math.random() * RANDOM_SPREAD)
        );
    }

}