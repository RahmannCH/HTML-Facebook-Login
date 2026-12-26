// Arsip latihan layout. Autentikasi sengaja dinonaktifkan.
// Script ini tidak menyimpan, membandingkan, atau mengirim kredensial.

function nonaktifkanForm(formId, pesanId) {
  var form = document.getElementById(formId);
  if (!form) {
    return;
  }
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    form.querySelectorAll('input[type="password"]').forEach(function (input) {
      input.value = '';
    });
    var pesan = document.getElementById(pesanId);
    if (pesan) {
      pesan.innerText = 'Form latihan ini nonaktif. Jangan masukkan email atau kata sandi asli.';
    }
  });
}

nonaktifkanForm('login-form', 'login-error-msg');
nonaktifkanForm('signup-form', 'signup-error-msg');

var tombolContoh = document.getElementById('login-fb-btn');
if (tombolContoh) {
  tombolContoh.addEventListener('click', function (event) {
    event.preventDefault();
    var pesan = document.getElementById('login-error-msg');
    if (pesan) {
      pesan.innerText = 'Tombol contoh ini nonaktif dan tidak terhubung ke layanan apa pun.';
    }
  });
}

var tautanSignup = document.getElementById('signup-link');
if (tautanSignup) {
  tautanSignup.addEventListener('click', function (event) {
    event.preventDefault();
    document.querySelector('.login-container').style.display = 'none';
    document.querySelector('.signup-container').style.display = 'block';
  });
}
