$("#order").addEventListener("submit",e=>{e.preventDefault();
  const f=new FormData(e.target),line=(a,b)=>a+": "+b;
  const msg=["Halo admin ByLaw Nails, saya mau order custom:","",line("Nama",f.get("nama")),line("Kota/Negara",f.get("kota")||"-"),line("Bentuk",f.get("bentuk")),line("Panjang",f.get("panjang")),
    line("Kode warna",picked.size?[...picked].join(", "):"(belum memilih)"),line("Cat Eye",f.get("cateye")?"Ya":"Tidak"),line("Catatan",f.get("catatan")||"-"),"",
    "Saya akan kirim foto desain referensi dan foto ukuran kuku (kedua tangan, dengan koin). Saya sudah membaca syarat & ketentuan."].join("\n");
  window.open("https://wa.me/"+WA_ADMIN+"?text="+encodeURIComponent(msg),"_blank")});
$("#jobwa").href="https://wa.me/"+WA_ADMIN+"?text="+encodeURIComponent("Halo, saya tertarik melamar sebagai Admin / Nail Artist di ByLaw Nails.");
