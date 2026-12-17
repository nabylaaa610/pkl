const cart = [
    {
        nama: "Mouse",
        price: 120000,
        qty: 2,
    }, 
    {
        nama: "Keyboard",
        price: 250000,
        qty: 1,
    },
    {
        nama: "Flashdisk",
        price: 90000,
        qty: 3,
    }
];

let totalBelanja = 0; 

for (let i = 0; i < cart.length; i++) {

    let subtotal = cart[i].price * cart[i].qty; 

    console.log(cart[i].nama); 
    console.log(
        cart[i].price + " x " +
        cart[i].qty + " = " + subtotal
    );
    
    console.log("")
    totalBelanja += subtotal; 
}

let diskon = 0; 

if (totalBelanja > 500000) {
    diskon = totalBelanja * 10 / 100;
} else {
    diskon = 0;
}

// Menghitung total bayar
let totalBayar = totalBelanja - diskon;

// Menampilkan hasil
console.log("====================");
console.log("Total Belanja : " + totalBelanja);
console.log("Diskon : " + diskon);
console.log("Total Bayar : " + totalBayar);