const students = [
    {
        nama: "Andi",
        score: "90"
    },
    {
        nama: "Budi",
        score: "65"
    },
    {
        nama: "Caca",
        score: "55"
    }
]; 

let jumlahLulus = 0;
let jumlahTidakLulus = 0;
let totalNilai = 0;

for (let i = 0; i < students.length; i++) {

    let grade;
    if (students[i].score >= 90) {
        grade = "A";
    } else if (students[i].score >=80) {
        grade = "B";
    } else if (students[i].score >=70) {
        grade = "C";
    } else {
        grade = "D";
    }

    console.log("Nama : " + students[i].nama);
    console.log("Nilai : " + students[i].score);
    console.log("Grade : " + grade);
    console.log("");

    totalNilai += students[i].score;

    if (students[i].score >=70) {
        jumlahLulus++;
    } else {
          jumlahTidakLulus++; 
    }  
}

// let rataRata = totalNilai / students.length;

console.log("====================");
console.log("Jumlah Siswa : " + students.length);
console.log("Lulus : " +  jumlahLulus);
console.log("Tidak Lulus : " + jumlahTidakLulus);
