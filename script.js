
const materiData = [
    {
        id: 1,
        judul: "Pengenalan Mikrotik",
        kategori: "Mikrotik",
        deskripsi: "Pelajari Pengertian , awal mula dan tujuan dari  Mikrotik",
        konten: `
            <h3>Apa itu Mikrotik?</h3>
            <p>Mikrotik adalah sistem operasi dan perangkat jaringan untuk mengatur, mengelola, dan membagi koneksi internet. Digunakan di sekolah, kantor, kosan, dan ISP kecil.</p>
            
            <h3>awal Mula</h3>
           <p> Didirikan di Latvia tahun 1996 oleh John Trully dan Arnis Riekstins. Awalnya membuat sistem untuk ISP wireless, kemudian mengembangkan RouterOS dan RouterBOARD</p>

            
            <h3>tujuan dari Mikrotik</h3>
            <p> Mengelola koneksi internet, mengontrol akses, membagi bandwidth, mengamankan jaringan, dan mengatur IP, routing, firewall, serta hotspot.

</p>
            <h3> fungsi dari menu Mikrotik</h3> :
            <P> <strong> DHCP Client </strong>
       : Menerima IP otomatis dari modem/ISP. <br>
        <strong>DHCP Server</strong>
       : Memberikan IP otomatis ke pengguna jaringan lokal.<br>
       <strong> Firewall</strong> 
       : Melindungi jaringan dari akses berbahaya.<br>
       <strong> NAT</strong>
       : Memungkinkan banyak perangkat memakai satu IP publik.<br>
       <strong> Hotspot</strong>
       : Mengatur login WiFi dengan username/password.<br>
       <strong> Queue</strong>
       : Membatasi kecepatan internet tiap pengguna.<br>
        <strong>Wireless</strong>
       : Mengatur mode AP, repeater, bridge, channel WiFi.<br>
       <strong> IP > Address</strong>
       : Mengatur IP yang dipakai Mikrotik<br>

        `
    },
    {
        id: 2,
        judul: "Jaringan lan ",
        kategori: "mendapatkan sumber internet ",
        deskripsi: "mendapatkan sumber internet dengan metode LAN",
        konten: `
            <h3>Pengenalan jaringan LAN</h3>
            <p>LAN merupakan singkatan dari Local Area Network (LAN) merupakan suatu jaringan komputer menggunakan kabel yang cakupannya wilayah lokal saja.</p>
            
            <h3>Cara Menggunakan metode LAN</h3>
            <p></p>
            <ol>
                <li>Pasang kabel sumber jaringan ( Router) ke ether 1dan pasang juga kabel Lan dari computer client ke ether 2 pada interface  yang tersedia pada perangkat mikrotik. </li>
                <li>Jika interface sudah menyala maka langkah selanjutnya adalah membuka aplikasi Winbox</li>
                <li>Pilih menu ip lalu setting DHCP Client – DNS – Firewall dan address untuk memasukan ip ether 2 </li>
                <li>Langkah selanjutnya adalah ke DHCP Server – DHCP Setup untuk megotomatiskan jaringan dengan  memberi alamat ip  </li>
                <li>Lalu ke New Terminal – ketik ping google.com . Jika running maka konfigurasi berhasil </li>
            </ol>
            
            <h3>Pada konfigurasi diatas jika ada beberapa macam menu yang tidak kalian ketahui, maka dari itu mari kita bahas</h3>
           
            <p> •   DHCP Client  : Menerima/Meminta sumber jaringan<br>
•   DNS             : Memberikan alamat domain<br>
•   Firewall        : mengatur keamanan lalu lintas jaringan<br>
•   DHCP Server : Memberikan sumber jaringan<br>
</p>
        `
    },
    {
        id: 3,
        judul: "Jaringan lan-Wlan",
        kategori: "mendapatkan sumber internet dan membagikan nya ",
        deskripsi: "mendapatkan sumber internet dengan metode LAN dan membagikan sumber internet dengan wlan(hospot)",
        konten: `
            <h3>Apa itu WLAN?</h3>
            <p>WLAN (Wireless Local Area Network) adalah jaringan komputer nirkabel yang menghubungkan perangkat dalam area terbatas (rumah, kantor, kampus) menggunakan teknologi radio (seperti Wi-Fi) untuk berbagi internet dan sumber daya tanpa kabel fisik, memberikan mobilitas tinggi</p>
            
            <h3>cara mengkonfigurasi wlan</h3>
           <p> 1.   Pasang kabel sumber jaringan ( Router) ke ether 1dan pasang juga kabel Lan dari computer client ke ether 2 pada interface  yang tersedia pada perangkat mikrotik.<br>
                2.  Jika interface sudah menyala maka langkah selanjutnya adalah membuka aplikasi Winbox.<br>
                3.  Pilih menu ip lalu setting DHCP Client – DNS – Firewall dan address untuk memasukan ip ether 2 .<br>
                4.  Lalu pilih menu Wirelles – pilih opsi interface lalu klik wlan  dan  aktifkan (  di centang ) lalu klik 2x . <br>
                5.  Pilih opsi wireless lalu isi Mode – Band-  dan SSID lalu apply . Setelahnya ke Security profile untuk  setting password dan apply.<br>
                6.  Pilih menu ip – dhcp server – dhcp setup . Masukan ether 2 dan juga Wlan untuk wireless.<br>
                7.  Setelah itu cek di new terminal dengan  cara mengetik ping youtube.com. Jika running maka konfigurasi berhasil<br>
                </p> 
            
            <h3>cara mengkonfigurasi hospot + merubah tampilan nya </h3>
           <P>  1.    Pasang kabel sumber jaringan ke ether 1dan pasang juga kabel Lan dari computer client ke ether 2 pada interface  yang tersedia pada perangkat mikrotik.<br>
                2.  Jika interface sudah menyala maka langkah selanjutnya adalah membuka aplikasi Winbox.<br>
                3.  Pilih menu ip lalu setting DHCP Client – DNS – Firewall dan address untuk memasukan ip ether 2 .<br>
                4.  Lalu pilih menu Wirelles – pilih opsi interface lalu klik wlan  dan  aktifkan (  di centang ) lalu klik 2x .<br>
                5.  Pilih opsi wireless lalu isi Mode – Band-  dan SSID lalu apply .<br>
                6.  Pilih menu ip – dhcp server – dhcp setup . Masukan ether 2 dan juga Wlan untuk wireless.<br>
                7.  Langkah selanjutnya adalah pilih menu  ip – hostpot – servers – hotspot setup  Setting  servers dengan cara pilih opsi  WLAN lalu next sampai ketemu username dan password, lalu isi password misalkan “admin” setelah itu next dan tulis misalkan “bepe.com” setelah itu next kembali sampai selesai <br>
                8.  Setelah itu setting user profile dan user lalu apply dan ok<br>
                9.  Buka google untuk mencari template tampilan mikrotik yang akan di download dan digunakan. <br>
                            10. Buka file manager , lalu cari gambar yang tadi di download dan di ekstrak here Sampai berupa folder setelah itu di copy<br>
                11. Kembali ke winbox  lalu cari menu file , masukan folder yang tadi baru di copy lalu di paste.<br>
                12. Setelah sudah di paste maka kembali lagi ke hotspot – user profile – klik hsprof lalu di bagian direktori html masukan folder yang susah di paste di file tadi lalu apply dan ok <br>
                13. Setelah nya tinggal dihubungkan ke handphone anda<br>

 </P>
        `
    },
    {
        id: 4,
        judul: "Web Proxy",
        kategori: "Memblokir Situs ",
        deskripsi: "cara memblokir situs yang anda inginkan menggunakan mikrotik",
        konten: `
            <h3>Apa itu Web Proxy?</h3>
            <p>Web Proxy di MikroTik adalah fitur yang berfungsi sebagai perantara antara pengguna (klien) dan internet, memungkinkan administrator jaringan untuk mengontrol, memfilter, memblokir situs web atau konten tertentu, dan mengoptimalkan kecepatan browsing melalui teknik caching.</p>
            
            <h3>cara mengkonfigurasi</h3>
           <P>  1.   Buka winbox lalu setting LAN ( dhcp client , dns , firewall dan address 192.nomor absen.20.1/24 ) <br>
                2.  Lalu setting Wlan ( wirelles dan address 192.nomor absen.10.3/24)<br>
                3.  Setelah itu setting dhcp server - dhcp setup untuk Ether 2 dan wlan <br>
                4.  Pilih ip lalu cari menu web proxy ( terletak di paling bawah) . lalu klik add <br>
                5.  Isi port dengan 3128 dan centang di bagian enable dan anonymous nya . setelah itu isi cache administrator nya dengan contoh <B> 22pakpanji@smkbp.sch.id.</b>Lalu apply<br>
                6.  Setelah apply , cari opsi access dan add , klik new dan isi dst hotsnya dengan jucciz.com, actionnya isi dengan “denny” lalu apply dan ok .<br>
                7.  Klik firewall – nat , chain nya diganti ke dstnat , protocol diaktifkan dengan 6 ( TCP ) dan dst port nya isi dengan 80 .<br>
                8.  Setelah itu ke bagian action lalu pilih redirect dan to-portnya nya di isi dengan 3128 lalu apply dan ok .<br>
                9.  Buka google dan tulis “jucciz.com” jika berhasil maka akan ada tulisan forbidden . <br>
</p>
        `
   
        
    }
];

// Fungsi untuk menampilkan daftar materi
function tampilkanDaftarMateri() {
    const materiList = document.getElementById('materi-list');
    materiList.innerHTML = '';
    
    materiData.forEach(materi => {
        const card = document.createElement('div');
        card.className = 'materi-card';
        card.innerHTML = `
            <div class="materi-card-header">
                <h3>${materi.judul}</h3>
                <span>${materi.kategori}</span>
            </div>
            <div class="materi-card-body">
                <p>${materi.deskripsi}</p>
                <button class="btn-buka" onclick="bukaMateri(${materi.id})">
                    Buka Materi <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        `;
        materiList.appendChild(card);
    });
}

// Fungsi untuk membuka detail materi
function bukaMateri(id) {
    // Sembunyikan daftar materi
    document.getElementById('materi').style.display = 'none';
    document.getElementById('tentang').style.display = 'none';
    
    // Tampilkan detail materi
    const detailSection = document.getElementById('materi-detail');
    detailSection.style.display = 'block';
    
    // Cari materi berdasarkan ID
    const materi = materiData.find(m => m.id === id);
    
    // Tampilkan detail materi
    document.getElementById('detail-judul').textContent = materi.judul;
    document.getElementById('detail-konten').innerHTML = materi.konten;
    
    // Scroll ke atas
    window.scrollTo({top: 0, behavior: 'smooth'});
}

// Fungsi untuk kembali ke daftar materi
function kembaliKeDaftar() {
    // Tampilkan daftar materi
    document.getElementById('materi').style.display = 'block';
    document.getElementById('tentang').style.display = 'block';
    
    // Sembunyikan detail materi
    document.getElementById('materi-detail').style.display = 'none';
    
    // Scroll ke bagian materi
    document.getElementById('materi').scrollIntoView({behavior: 'smooth'});
}

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    tampilkanDaftarMateri();
    
    // Smooth scroll untuk navigasi
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if(this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if(targetElement) {
                    targetElement.scrollIntoView({behavior: 'smooth'});
                    
                    // Update active nav
                    document.querySelectorAll('nav a').forEach(a => {
                        a.classList.remove('active');
                    });
                    this.classList.add('active');
                }
            }
        });
    });
});
