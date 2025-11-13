// === Ambil semua elemen slide ===
const slide1 = document.getElementById('slide1');
const slide2 = document.getElementById('slide2');
const slide3 = document.getElementById('slide3');
const slide4 = document.getElementById('slide4');
const slide5 = document.getElementById('slide5');
const slide6 = document.getElementById('slide6');
const slide7 = document.getElementById('slide7');
const slide8 = document.getElementById('slide8');
const slide9 = document.getElementById('slide9'); // 🟣 Pendidikan
const slide10 = document.getElementById('slide10'); // 🟣 Contact Me

// === Tombol navigasi utama ===
const toSlide2 = document.getElementById('toSlide2');
const toSlide1 = document.getElementById('toSlide1');
const aboutBtn = document.getElementById('toAboutMe');
const skillBtn = document.getElementById('toSkill');
const toPendidikan = document.getElementById('toPendidikan');
const toContact = document.getElementById('toContact'); // 🟣 Contact Me button

const backBtn = document.getElementById('backToMenu');
const backToMenu2 = document.getElementById('backToMenu2');
const backToSkill = document.getElementById('backToSkill');
const backToMenu3 = document.getElementById('backToMenu3');
const backToMenu4 = document.getElementById('backToMenu4'); // 🟣 Kembali dari Contact

// === Tombol CERTIFICATE di slide 4 ===
const certNetworking = document.getElementById('certNetworking');
const certSysadmin = document.getElementById('certSysadmin');

// === Tombol di slide 5 (menu sertifikat) ===
const toAguna = document.getElementById('toAguna');
const toFortinet = document.getElementById('toFortinet');
const toLinkedin = document.getElementById('toLinkedin');

// === Tombol kembali dari masing-masing sertifikat ===
const backToCertificate1 = document.getElementById('backToCertificate1');
const backToCertificate2 = document.getElementById('backToCertificate2');
const backToCertificate3 = document.getElementById('backToCertificate3');

// === Navigasi antar slide utama ===
toSlide2?.addEventListener('click', () => {
  slide1.classList.remove('active');
  slide2.classList.add('active');
});

toSlide1?.addEventListener('click', () => {
  slide2.classList.remove('active');
  slide1.classList.add('active');
});

aboutBtn?.addEventListener('click', () => {
  slide2.classList.remove('active');
  slide3.classList.add('active');
});

backBtn?.addEventListener('click', () => {
  slide3.classList.remove('active');
  slide2.classList.add('active');
});

skillBtn?.addEventListener('click', () => {
  slide2.classList.remove('active');
  slide4.classList.add('active');
});

backToMenu2?.addEventListener('click', () => {
  slide4.classList.remove('active');
  slide2.classList.add('active');
});

// === Navigasi ke Pendidikan ===
toPendidikan?.addEventListener('click', () => {
  slide2.classList.remove('active');
  slide9.classList.add('active');
});

// === Kembali dari Pendidikan ke Menu ===
backToMenu3?.addEventListener('click', () => {
  slide9.classList.remove('active');
  slide2.classList.add('active');
});

// === Navigasi ke Contact ===
toContact?.addEventListener('click', () => {
  slide2.classList.remove('active');
  slide10.classList.add('active');
});

// === Kembali dari Contact ke Menu ===
backToMenu4?.addEventListener('click', () => {
  slide10.classList.remove('active');
  slide2.classList.add('active');
});

// === Navigasi ke slide sertifikat utama (slide5) ===
certNetworking?.addEventListener('click', (e) => {
  e.preventDefault();
  slide4.classList.remove('active');
  slide5.classList.add('active');
});

certSysadmin?.addEventListener('click', (e) => {
  e.preventDefault();
  slide4.classList.remove('active');
  slide5.classList.add('active');
});

backToSkill?.addEventListener('click', () => {
  slide5.classList.remove('active');
  slide4.classList.add('active');
});

// === Navigasi ke sertifikat individual ===
toAguna?.addEventListener('click', () => {
  slide5.classList.remove('active');
  slide6.classList.add('active');
});

toFortinet?.addEventListener('click', () => {
  slide5.classList.remove('active');
  slide7.classList.add('active');
});

toLinkedin?.addEventListener('click', () => {
  slide5.classList.remove('active');
  slide8.classList.add('active');
});

// === Navigasi kembali ke slide5 ===
backToCertificate1?.addEventListener('click', () => {
  slide6.classList.remove('active');
  slide5.classList.add('active');
});

backToCertificate2?.addEventListener('click', () => {
  slide7.classList.remove('active');
  slide5.classList.add('active');
});

backToCertificate3?.addEventListener('click', () => {
  slide8.classList.remove('active');
  slide5.classList.add('active');
});
