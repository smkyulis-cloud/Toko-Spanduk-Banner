const button = document.createElement('button');
button.textContent = 'Pesan Sekarang';
button.id = 'pesanBtn';
document.body.appendChild(button);

document.getElementById('pesanBtn').onclick = function() {
  window.location.href = 'pesan hack/pesan hack.html';
};