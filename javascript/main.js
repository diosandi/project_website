document .querySelectorAll('.btn-detail').forEach(item=>{
    item.addEventListener('click',(e)=>{
        let parent = e.target.parentNode.parentNode;
        let gambar = parent.querySelector('.card-img-top').src;
        let harga = parent.querySelector('.harga').innerHTML;
        let judul = parent.querySelector('.card-title').innerHTML;
        let deskripsi = parent.querySelector('.deskripsi') ? parent.querySelector
        ('.deskripsi').innerHTML:'<i>informasi tidak tersedia</i>';

        let tombolModal = document.querySelector('.btn-Modal');
         tombolModal.click();
         document.querySelector('.modal-Title').innerHTML = judul;
         let Image = document.createElement('img');
         Image.src = gambar;
         Image.classList.add ('w-100');
         document.querySelector('.modal-Image').innerHTML='';
         document.querySelector('.modal-Image').appendChild(Image);
         document.querySelector('.modal-Deskripsi').innerHTML = deskripsi;
         document.querySelector('.modal-Harga').innerHTML = harga;
         
         const nohp = '6281291778364';
         let pesan = `https://api.whatsapp.com/send?phone=${nohp}&text=Halo, Saya ingin memesan produk ini ${gambar}`;
         document.querySelector('.btn-Beli').href = pesan;
    });
})