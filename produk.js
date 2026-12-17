const produk = [
    {
        nama: "Indomie",
        price: 3500,
        stok: 10,
    },
    {
        nama: "Susu",
        price: 18000,
        stok: 0
    },
    {
        nama: "Roti",
        price: 12000,
        stok: 5, 
    }
];

for (let i = 0; i < produk.length; i++) {
     
    console.log(produk[i]. nama);
    console.log("Harga : " + produk[i].price); 

    if (produk[i].stok > 0) {
        console.log("Status : Tersedia");
    
    } else {
        console.log("Status : Habis");
    }
    console.log("----------------")
}
    
