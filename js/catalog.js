(function () {
  'use strict';

  function initCulturePage() {
    const container = document.getElementById('culture-list');
    if (!container || typeof TOURISM_DATA === 'undefined') return;

    const utils = window.IndonesianTourismUtils;
    const modal = utils ? utils.createModalController() : null;
    const filterButtons = document.querySelectorAll('[data-culture-filter]');
    let activeCategory = 'Semua';

    function render() {
      const items =
        activeCategory === 'Semua'
          ? TOURISM_DATA.cultures
          : TOURISM_DATA.cultures.filter((item) => item.category === activeCategory);

      if (!items.length) {
        container.innerHTML =
          '<div class="state-panel"><p>Belum ada data budaya untuk kategori ini.</p></div>';
        return;
      }

      container.innerHTML = items
        .map(
          (item, index) => `
          <article class="editorial-row ${index % 2 === 1 ? 'editorial-row--reverse' : ''}">
            <div class="editorial-row__media">
              <img src="${item.image}" alt="${item.alt}" loading="lazy">
            </div>
            <div class="editorial-row__content">
              <div>
                <div class="meta-line">${item.category} | ${item.region}</div>
                <h3>${item.title}</h3>
                <p>${item.summary}</p>
                <p><strong>Keistimewaan Etnik:</strong> ${item.ethnicNote}</p>
              </div>
              <div class="hero-actions">
                <button type="button" class="btn btn-outline" data-culture-detail="${item.id}">
                  Baca Selengkapnya
                </button>
                <a class="btn btn-primary" href="transaksi.html?type=wisata">
                  Rencanakan Kunjungan
                </a>
              </div>
            </div>
          </article>
        `
        )
        .join('');

      container.querySelectorAll('[data-culture-detail]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-culture-detail');
          const found = TOURISM_DATA.cultures.find((c) => c.id === id);
          if (found && modal) {
            modal.open(
              {
                title: found.title,
                meta: `${found.category} | ${found.region}`,
                image: found.image,
                alt: found.alt,
                body: found.detail,
                extra: found.ethnicNote,
                ctaText: 'Pesan Paket Wisata Budaya',
                ctaHref: 'transaksi.html?type=wisata'
              },
              btn
            );
          }
        });
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        activeCategory = btn.getAttribute('data-culture-filter');
        render();
      });
    });

    render();
  }

  function initDestinationPage() {
    const container = document.getElementById('destination-grid');
    if (!container || typeof TOURISM_DATA === 'undefined') return;

    const filterButtons = document.querySelectorAll('[data-region-filter]');
    const searchInput = document.getElementById('destination-search');
    const resetBtn = document.getElementById('destination-reset');
    let activeRegion = 'Semua';

    function resetFilters() {
      activeRegion = 'Semua';
      if (searchInput) searchInput.value = '';
      filterButtons.forEach((b) => {
        b.classList.toggle('is-active', b.getAttribute('data-region-filter') === 'Semua');
      });
      render();
    }

    function render() {
      const keyword = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const filtered = TOURISM_DATA.destinations.filter((dest) => {
        const matchRegion = activeRegion === 'Semua' || dest.region === activeRegion;
        const matchQuery =
          !keyword ||
          dest.name.toLowerCase().includes(keyword) ||
          dest.location.toLowerCase().includes(keyword) ||
          dest.summary.toLowerCase().includes(keyword);
        return matchRegion && matchQuery;
      });

      if (!filtered.length) {
        container.innerHTML = `
          <div class="state-panel" style="grid-column: 1 / -1;">
            <h3>Destinasi tidak ditemukan</h3>
            <p>Tidak ada destinasi yang cocok dengan pencarian "${keyword || activeRegion}". Ubah kata kunci atau tampilkan semua wilayah.</p>
            <button type="button" class="btn btn-outline" id="inline-reset-dest">Tampilkan Semua Destinasi</button>
          </div>
        `;
        const inlineReset = document.getElementById('inline-reset-dest');
        if (inlineReset) {
          inlineReset.addEventListener('click', resetFilters);
        }
        return;
      }

      container.innerHTML = filtered
        .map(
          (dest) => `
          <article class="place-card">
            <div class="place-card__media">
              <img src="${dest.image}" alt="${dest.alt}" loading="lazy">
            </div>
            <div class="place-card__body">
              <div class="meta-line">${dest.location}</div>
              <h3>${dest.name}</h3>
              <p>${dest.summary}</p>
              <p style="font-size: 0.88rem; margin-bottom: 0.5rem;">
                <strong>Waktu terbaik:</strong> ${dest.bestTime}
              </p>
              <ul style="margin: 0 0 1rem; padding-left: 1.1rem; color: #4A5F65; font-size: 0.9rem;">
                ${dest.highlights.map((h) => `<li>${h}</li>`).join('')}
              </ul>
              <div class="place-card__footer">
                <span class="price-tag">${dest.priceLabel}</span>
                <a class="btn btn-primary" href="transaksi.html?type=wisata&item=${encodeURIComponent(dest.id)}">
                  Pesan Paket
                </a>
              </div>
            </div>
          </article>
        `
        )
        .join('');
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        activeRegion = btn.getAttribute('data-region-filter');
        render();
      });
    });

    if (searchInput) searchInput.addEventListener('input', render);
    if (resetBtn) resetBtn.addEventListener('click', resetFilters);

    render();
  }

  function initHotelPage() {
    const container = document.getElementById('hotel-list');
    if (!container || typeof TOURISM_DATA === 'undefined') return;

    const citySelect = document.getElementById('hotel-city-filter');
    const sortSelect = document.getElementById('hotel-sort');

    function render() {
      const cityFilter = citySelect ? citySelect.value : 'Semua';
      const sortMode = sortSelect ? sortSelect.value : 'default';

      let list = TOURISM_DATA.hotels.filter(
        (h) => cityFilter === 'Semua' || h.city.includes(cityFilter)
      );

      if (sortMode === 'price-asc') {
        list = [...list].sort((a, b) => a.pricePerNight - b.pricePerNight);
      } else if (sortMode === 'price-desc') {
        list = [...list].sort((a, b) => b.pricePerNight - a.pricePerNight);
      }

      if (!list.length) {
        container.innerHTML =
          '<div class="state-panel"><p>Tidak ada hotel yang tersedia untuk pilihan wilayah tersebut.</p></div>';
        return;
      }

      container.innerHTML = list
        .map(
          (hotel) => `
          <article class="hotel-item">
            <div class="hotel-item__media">
              <img src="${hotel.image}" alt="${hotel.alt}" loading="lazy">
            </div>
            <div class="hotel-item__body">
              <div class="hotel-item__top">
                <div>
                  <div class="meta-line">${hotel.city}</div>
                  <h3>${hotel.name}</h3>
                  <p style="margin-bottom: 0.4rem; font-size: 0.92rem;">
                    <strong>Alamat:</strong> ${hotel.address}
                  </p>
                </div>
                <div class="price-tag" style="white-space: nowrap;">${hotel.priceLabel}</div>
              </div>

              <div>
                <strong style="font-size: 0.9rem; display: block; margin-bottom: 0.45rem;">Fasilitas Lengkap:</strong>
                <ul class="facility-list">
                  ${hotel.facilities.map((f) => `<li>${f}</li>`).join('')}
                </ul>
              </div>

              <div class="hotel-info-box">
                <div><strong>Jam Layanan:</strong> ${hotel.checkInfo}</div>
                <div style="margin-top: 0.3rem;"><strong>Informasi Penting:</strong> ${hotel.importantInfo}</div>
              </div>

              <div class="hotel-item__actions">
                <span style="font-size: 0.88rem; color: #4A5F65;">Harga belum termasuk pajak 11%</span>
                <a class="btn btn-primary" href="transaksi.html?type=hotel&item=${encodeURIComponent(hotel.id)}">
                  Pesan Kamar
                </a>
              </div>
            </div>
          </article>
        `
        )
        .join('');
    }

    if (citySelect) citySelect.addEventListener('change', render);
    if (sortSelect) sortSelect.addEventListener('change', render);

    render();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initCulturePage();
    initDestinationPage();
    initHotelPage();
  });
})();
