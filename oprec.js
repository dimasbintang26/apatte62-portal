(function () {
  'use strict';

  function initBanner() {
    const banner = document.querySelector('.oprec-banner');
    const slides = banner.querySelectorAll('.oprec-slide');
    const controls = banner.querySelectorAll('[aria-pressed]');
    const play = banner.querySelector('.oprec-play');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let paused = motion.matches;
    let visible = false;
    let current = 0;
    let timer;

    function schedule() {
      clearTimeout(timer);
      if (visible && !document.hidden && !paused) {
        timer = setTimeout(() => show(current + 1), 5000);
      }
    }

    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.setAttribute('aria-hidden', i !== current);
        controls[i].setAttribute('aria-pressed', i === current);
      });
      schedule();
    }

    function setPaused(value) {
      paused = value;
      play.setAttribute('aria-label', paused ? 'Putar gambar otomatis' : 'Jeda pergantian gambar');
      play.querySelector('path').setAttribute('d', paused ? 'M6 4l9 6-9 6z' : 'M7 4v12m6-12v12');
      schedule();
    }

    controls.forEach((button, i) => button.addEventListener('click', () => show(i)));
    play.addEventListener('click', () => setPaused(!paused));
    motion.addEventListener('change', () => setPaused(motion.matches));
    document.addEventListener('visibilitychange', schedule);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }).observe(banner);

    let start;
    banner.addEventListener('pointerdown', event => {
      if (event.isPrimary && !event.target.closest('button')) start = event;
    });
    banner.addEventListener('pointercancel', () => { start = null; });
    banner.addEventListener('pointerup', event => {
      if (!start || event.pointerId !== start.pointerId) return;
      const dx = event.clientX - start.clientX;
      const dy = event.clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > Math.max(40, Math.abs(dy))) show(current + (dx < 0 ? 1 : -1));
    });
    setPaused(paused);
  }

  initBanner();

  const form = document.getElementById('oprec-form');
  const picker = document.getElementById('oprec-picker');
  const drop = picker.closest('label');
  const list = document.getElementById('oprec-list');
  const count = document.getElementById('oprec-count');
  const error = document.getElementById('oprec-error');
  const review = document.querySelector('.oprec-review');
  const summary = document.getElementById('oprec-summary');
  const status = document.getElementById('oprec-status');
  const send = document.getElementById('oprec-send');
  const back = review.querySelector('.oprec-back');
  const files = [];
  const maxFiles = 5;
  const maxBytes = 5 * 1024 * 1024;

  function fileSize(bytes) {
    return bytes < 1024 * 1024
      ? Math.ceil(bytes / 1024) + ' KB'
      : (bytes / 1024 / 1024).toFixed(1) + ' MB';
  }

  function fileRow(file) {
    const row = document.createElement('li');
    const name = document.createElement('span');
    const size = document.createElement('small');
    name.textContent = file.name;
    size.textContent = fileSize(file.size);
    row.append(name, size);
    return row;
  }

  function renderFiles() {
    count.value = files.length + ' / ' + maxFiles + ' berkas';
    if (files.length) count.value += ' · ' + fileSize(files.reduce((sum, file) => sum + file.size, 0));
    list.replaceChildren();
    files.forEach(function (file, index) {
      const row = fileRow(file);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = '×';
      remove.setAttribute('aria-label', 'Hapus ' + file.name);
      remove.addEventListener('click', function () {
        files.splice(index, 1);
        error.textContent = '';
        renderFiles();
        const buttons = list.querySelectorAll('button');
        (buttons[index] || buttons[index - 1] || picker).focus();
      });
      row.append(remove);
      list.append(row);
    });
  }

  function addFiles(selected) {
    const issues = [];
    for (const file of selected) {
      if (files.length >= maxFiles) {
        issues.push('Maksimal 5 berkas. Hapus salah satu untuk menambah berkas lain.');
        break;
      }
      if (!/\.(pdf|jpe?g|png)$/i.test(file.name)) {
        issues.push(file.name + ' harus berformat PDF, JPG, atau PNG.');
      } else if (!file.size || file.size > maxBytes) {
        issues.push(file.name + (file.size ? ' melebihi 5 MB.' : ' kosong.'));
      } else if (files.some(f => f.name === file.name && f.size === file.size && f.lastModified === file.lastModified)) {
        issues.push(file.name + ' sudah dipilih.');
      } else {
        files.push(file);
      }
    }
    error.textContent = issues.join('\n');
    renderFiles();
  }

  picker.addEventListener('change', function () {
    addFiles(picker.files);
    picker.value = '';
  });
  drop.addEventListener('dragover', function (event) {
    event.preventDefault();
    drop.classList.add('dragging');
  });
  drop.addEventListener('dragleave', () => drop.classList.remove('dragging'));
  drop.addEventListener('drop', function (event) {
    event.preventDefault();
    drop.classList.remove('dragging');
    addFiles(event.dataTransfer.files);
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!files.length) {
      error.textContent = 'Pilih minimal satu berkas pendaftaran.';
      picker.focus();
      return;
    }
    const data = new FormData(form);
    const fields = ['fullName', 'nim', 'email'];
    summary.querySelectorAll('dd').forEach(function (value, index) {
      value.textContent = data.get(fields[index]).trim();
    });
    summary.querySelector('ul').replaceChildren(...files.map(fileRow));
    summary.hidden = false;
    review.querySelector('h2').textContent = 'Tinjau pendaftaran';
    back.textContent = 'Kembali';
    send.hidden = !form.dataset.upload;
    status.classList.remove('failed');
    status.textContent = send.hidden
      ? 'Mode pratinjau. Berkas belum dikirim karena halaman ini belum terhubung ke server unggah.'
      : ['127.0.0.1', 'localhost'].includes(location.hostname)
        ? 'Pendaftaran ini akan disimpan di server lokal untuk uji coba.'
        : 'Pastikan semua berkas sudah sesuai sebelum mengirim pendaftaran.';
    review.showModal();
  });

  back.addEventListener('click', () => review.close());
  review.addEventListener('cancel', function (event) {
    if (send.disabled) event.preventDefault();
  });
  send.addEventListener('click', async function () {
    const body = new FormData(form);
    files.forEach(file => body.append('files', file));
    send.disabled = back.disabled = true;
    status.classList.remove('failed');
    status.textContent = 'Mengunggah berkas…';
    try {
      const response = await fetch(form.dataset.upload, {
        method: 'POST', headers: { 'X-Oprec': '1' }, body
      });
      const result = await response.json();
      if (!response.ok || !result.id) {
        status.classList.add('failed');
        status.textContent = result.error || 'Pengiriman gagal. Silakan coba lagi.';
        return;
      }
      review.querySelector('h2').textContent = 'Pendaftaran tersimpan';
      status.textContent = 'Berkas tersimpan dengan kode ' + result.id + '.';
      summary.hidden = send.hidden = true;
      back.textContent = 'Selesai';
      form.reset();
      files.length = 0;
      error.textContent = '';
      renderFiles();
    } catch {
      status.classList.add('failed');
      status.textContent = 'Pengiriman belum dapat dikonfirmasi. Periksa koneksi ke server.';
    } finally {
      send.disabled = back.disabled = false;
      if (send.hidden) back.focus();
    }
  });
})();
