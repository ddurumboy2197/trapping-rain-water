function suvToPlanishini(balandliklar) {
    let n = balandliklar.length;
    let sol = new Array(n).fill(0);
    let o'ng = new Array(n).fill(0);

    sol[0] = balandliklar[0];
    o'ng[n - 1] = balandliklar[n - 1];

    for (let i = 1; i < n; i++) {
        sol[i] = Math.max(sol[i - 1], balandliklar[i]);
    }

    for (let i = n - 2; i >= 0; i--) {
        o'ng[i] = Math.max(o'ng[i + 1], balandliklar[i]);
    }

    let suvToPlanishini = 0;
    for (let i = 0; i < n; i++) {
        suvToPlanishini += Math.min(sol[i], o'ng[i]) - balandliklar[i];
    }

    return suvToPlanishini;
}

let balandliklar = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1];
console.log(suvToPlanishini(balandliklar));
