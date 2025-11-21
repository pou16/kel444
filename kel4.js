// 1. Array of object
    let daftarFilm = [
        { judul: "KOMENG", harga: 45000 },
        { judul: "MARVEL", harga: 45000 },
        { judul: "AVATAR", harga: 45000 },
        { judul: "AWAYDAYS", harga: 45000 },
        { judul: "JANJI PALSU", harga: 100000 }
    ];

    // 2. Menampilkan film menggunakan loop ke dalam <select>
    let selectFilm = document.getElementById("pilihFilm");

    for (let i = 0; i < daftarFilm.length; i++) {
        let option = document.createElement("option");
        option.value = i;
        option.textContent = daftarFilm[i].judul + " - Rp" + daftarFilm[i].harga;
        selectFilm.appendChild(option);
    }

    // Fungsi proses pesanan
    function pesanTiket() {
        let indexFilm = selectFilm.value;
        let jumlah = parseInt(document.getElementById("jumlahTiket").value);

        // 4. Percabangan: cek jumlah tiket
        if (jumlah <= 0 || isNaN(jumlah)) {
            document.getElementById("output").innerHTML = "Jumlah tiket tidak valid!";
            return;
        }

        let filmDipilih = daftarFilm[indexFilm];
        let total = filmDipilih.harga * jumlah;

        // Output
        document.getElementById("output").innerHTML = `
            <b>Film Dipilih:</b> ${filmDipilih.judul}<br>
            <b>Harga per Tiket:</b> Rp${filmDipilih.harga}<br>
            <b>Jumlah Tiket:</b> ${jumlah}<br>
            <b>Total Harga:</b> Rp${total}
        `;
    }