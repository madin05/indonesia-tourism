(function () {
  "use strict";

  const STORAGE_KEY = "indonesia_tourism_transactions_v1";

  function formatIDR(amount) {
    if (window.IndonesianTourismUtils) {
      return window.IndonesianTourismUtils.formatIDR(amount);
    }
    return "Rp " + Number(amount || 0).toLocaleString("id-ID");
  }

  function calculateTransactionBreakdown(payload) {
    const unitPrice = Number(payload.unitPrice || 0);
    const quantity = Math.max(1, Number(payload.quantity || 1));
    const guests = Math.max(1, Number(payload.guests || 1));

    const baseAmount =
      payload.serviceType === "hotel"
        ? unitPrice * quantity
        : unitPrice * guests;
    const airportTransferCost = payload.addTransfer ? 350000 : 0;
    const localGuideCost = payload.addGuide ? 450000 : 0;
    const subtotal = baseAmount + airportTransferCost + localGuideCost;
    const tax = Math.round(subtotal * 0.11);
    const grandTotal = subtotal + tax;

    return {
      baseAmount,
      airportTransferCost,
      localGuideCost,
      subtotal,
      tax,
      grandTotal,
    };
  }

  function processTransaction(formData) {
    const breakdown = calculateTransactionBreakdown(formData);
    const timestamp = new Date();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const bookingCode = `IDT-${timestamp.getFullYear()}${String(timestamp.getMonth() + 1).padStart(2, "0")}-${randomCode}`;

    return {
      bookingCode,
      createdAt: timestamp.toLocaleString("id-ID", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
      customerName: formData.customerName,
      customerEmail: formData.customerEmail,
      customerPhone: formData.customerPhone,
      serviceType: formData.serviceType,
      itemName: formData.itemName,
      travelDate: formData.travelDate,
      quantity: formData.quantity,
      guests: formData.guests,
      paymentMethod: formData.paymentMethod,
      notes: formData.notes,
      breakdown,
    };
  }

  function initTransactionPage() {
    const form = document.getElementById("transaction-form");
    if (!form || typeof TOURISM_DATA === "undefined") return;

    const typeSelect = document.getElementById("service-type");
    const itemSelect = document.getElementById("service-item");
    const quantityInput = document.getElementById("duration-qty");
    const quantityLabel = document.getElementById("duration-label");
    const guestsInput = document.getElementById("guest-count");
    const transferCheck = document.getElementById("addon-transfer");
    const guideCheck = document.getElementById("addon-guide");
    const errorBox = document.getElementById("form-error-summary");
    const receiptModal = document.getElementById("receipt-modal");
    const receiptContainer = document.getElementById("receipt-container");
    const historyContainer = document.getElementById("transaction-history");
    const clearHistoryBtn = document.getElementById("clear-history-btn");

    const sumItem = document.getElementById("sum-item");
    const sumBase = document.getElementById("sum-base");
    const sumAddon = document.getElementById("sum-addon");
    const sumTax = document.getElementById("sum-tax");
    const sumTotal = document.getElementById("sum-total");

    function getCurrentFormValues() {
      const selectedOption = itemSelect.options[itemSelect.selectedIndex];
      return {
        serviceType: typeSelect.value,
        itemId: itemSelect.value,
        itemName: selectedOption
          ? selectedOption.getAttribute("data-name")
          : "",
        unitPrice: selectedOption
          ? Number(selectedOption.getAttribute("data-price"))
          : 0,
        quantity: Number(quantityInput.value || 1),
        guests: Number(guestsInput.value || 1),
        addTransfer: transferCheck.checked,
        addGuide: guideCheck.checked,
        customerName: document.getElementById("customer-name").value.trim(),
        customerEmail: document.getElementById("customer-email").value.trim(),
        customerPhone: document.getElementById("customer-phone").value.trim(),
        travelDate: document.getElementById("travel-date").value,
        paymentMethod: document.getElementById("payment-method").value,
        notes: document.getElementById("customer-notes").value.trim(),
      };
    }

    function updateLiveSummary() {
      const vals = getCurrentFormValues();
      const b = calculateTransactionBreakdown(vals);
      sumItem.textContent = vals.itemName || "-";
      sumBase.textContent = formatIDR(b.baseAmount);
      sumAddon.textContent = formatIDR(
        b.airportTransferCost + b.localGuideCost,
      );
      sumTax.textContent = formatIDR(b.tax);
      sumTotal.textContent = formatIDR(b.grandTotal);
    }

    function populateItems(type, preselectId) {
      const source =
        type === "hotel" ? TOURISM_DATA.hotels : TOURISM_DATA.destinations;
      itemSelect.innerHTML = source
        .map((entry) => {
          const price = type === "hotel" ? entry.pricePerNight : entry.price;
          return `<option value="${entry.id}" data-price="${price}" data-name="${entry.name}">${entry.name} (${formatIDR(price)})</option>`;
        })
        .join("");

      if (preselectId) {
        const match = Array.from(itemSelect.options).find(
          (opt) => opt.value === preselectId,
        );
        if (match) itemSelect.value = preselectId;
      }

      if (quantityLabel) {
        quantityLabel.textContent =
          type === "hotel" ? "Jumlah Malam Menginap" : "Durasi Hari Wisata";
      }
      updateLiveSummary();
    }

    function saveToHistory(receipt) {
      try {
        const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        existing.unshift(receipt);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.slice(0, 8)));
      } catch (err) {
        // Ignore storage quota errors cleanly
      }
    }

    function renderHistory() {
      if (!historyContainer) return;
      let items = [];
      try {
        items = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      } catch (err) {
        items = [];
      }

      if (!items.length) {
        historyContainer.innerHTML =
          '<div class="state-panel state-panel--compact"><p style="margin-bottom: 0;">Belum ada riwayat transaksi.</p></div>';
        return;
      }

      historyContainer.innerHTML = `
        <div class="history-list">
          ${items
            .map(
              (tx) => `
            <div class="history-item">
              <div style="display:flex; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
                <strong>${tx.bookingCode}</strong>
                <span class="price-tag">${formatIDR(tx.breakdown.grandTotal)}</span>
              </div>
              <div style="font-size:0.9rem;">${tx.itemName} (${tx.customerName})</div>
              <div style="font-size:0.82rem; color:#4A5F65;">Tanggal: ${tx.travelDate} | Metode: ${tx.paymentMethod}</div>
            </div>
          `,
            )
            .join("")}
        </div>
      `;
    }

    function closeReceiptModal() {
      if (!receiptModal) return;
      receiptModal.classList.remove("is-open");
      receiptModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    if (receiptModal) {
      receiptModal.addEventListener("click", (event) => {
        if (event.target === receiptModal) closeReceiptModal();
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && receiptModal.classList.contains("is-open")) {
          closeReceiptModal();
        }
      });
    }

    function renderReceipt(tx) {
      receiptContainer.innerHTML = `
        <div class="receipt-box" style="margin-top: 0;" role="status" aria-live="polite">
          <div class="modal-dialog__head">
            <div>
              <div class="meta-line" style="color: #1C5440;">Reservasi Tercatat</div>
              <h3 id="receipt-modal-title" style="margin-bottom: 0;">Bukti Transaksi: ${tx.bookingCode}</h3>
            </div>
            <button type="button" class="btn btn-outline no-print" id="close-receipt-btn" aria-label="Tutup bukti transaksi">Tutup</button>
          </div>
          <p style="margin-bottom: 1rem;">Terima kasih, <strong>${tx.customerName}</strong>. Data reservasi Anda telah diproses pada ${tx.createdAt}.</p>
          <div class="summary-rows">
            <div class="summary-row"><span>Layanan</span><strong>${tx.itemName}</strong></div>
            <div class="summary-row"><span>Tanggal Kunjungan</span><span>${tx.travelDate}</span></div>
            <div class="summary-row"><span>Jumlah Tamu / Durasi</span><span>${tx.guests} orang / ${tx.quantity} ${tx.serviceType === "hotel" ? "malam" : "hari"}</span></div>
            <div class="summary-row"><span>Biaya Dasar</span><span>${formatIDR(tx.breakdown.baseAmount)}</span></div>
            <div class="summary-row"><span>Layanan Tambahan</span><span>${formatIDR(tx.breakdown.airportTransferCost + tx.breakdown.localGuideCost)}</span></div>
            <div class="summary-row"><span>Pajak (11%)</span><span>${formatIDR(tx.breakdown.tax)}</span></div>
            <div class="summary-row"><span>Metode Pembayaran</span><span>${tx.paymentMethod}</span></div>
          </div>
          <div class="summary-total">
            <span>Total Dibayar</span>
            <span>${formatIDR(tx.breakdown.grandTotal)}</span>
          </div>
          <div class="hero-actions no-print" style="margin-top: 1.25rem; justify-content: flex-start;">
            <button type="button" class="btn btn-secondary" id="print-receipt-btn">Cetak Bukti</button>
            <button type="button" class="btn btn-outline" id="new-transaction-btn">Buat Reservasi Baru</button>
          </div>
        </div>
      `;

      if (receiptModal) {
        receiptModal.classList.add("is-open");
        receiptModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      }

      const closeBtn = document.getElementById("close-receipt-btn");
      if (closeBtn) {
        closeBtn.addEventListener("click", closeReceiptModal);
        closeBtn.focus();
      }

      const printBtn = document.getElementById("print-receipt-btn");
      if (printBtn) printBtn.addEventListener("click", () => window.print());

      const resetTxBtn = document.getElementById("new-transaction-btn");
      if (resetTxBtn) {
        resetTxBtn.addEventListener("click", () => {
          form.reset();
          populateItems(typeSelect.value);
          closeReceiptModal();
        });
      }
    }

    const params = new URLSearchParams(window.location.search);
    const paramType = params.get("type") === "hotel" ? "hotel" : "wisata";
    const paramItem = params.get("item");
    typeSelect.value = paramType;
    populateItems(paramType, paramItem);

    const travelDateInput = document.getElementById("travel-date");
    if (travelDateInput) {
      const todayISO = new Date().toISOString().split("T")[0];
      travelDateInput.min = todayISO;
      if (!travelDateInput.value) travelDateInput.value = todayISO;
    }

    typeSelect.addEventListener("change", () =>
      populateItems(typeSelect.value),
    );
    [itemSelect, quantityInput, guestsInput, transferCheck, guideCheck].forEach(
      (el) => {
        el.addEventListener("change", updateLiveSummary);
        el.addEventListener("input", updateLiveSummary);
      },
    );

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      errorBox.style.display = "none";
      errorBox.innerHTML = "";

      const values = getCurrentFormValues();
      const errors = [];

      if (values.customerName.length < 3) {
        errors.push("Nama lengkap minimal terdiri dari 3 karakter.");
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.customerEmail)) {
        errors.push("Masukkan alamat email yang valid.");
      }
      if (values.customerPhone.length < 9) {
        errors.push(
          "Masukkan nomor telepon atau WhatsApp yang dapat dihubungi.",
        );
      }
      if (!values.travelDate) {
        errors.push("Pilih tanggal kedatangan atau wisata.");
      }
      if (values.quantity < 1 || values.guests < 1) {
        errors.push("Jumlah tamu dan durasi minimal 1.");
      }

      if (errors.length) {
        errorBox.style.display = "block";
        errorBox.innerHTML = `
          <strong>Periksa kembali data reservasi Anda:</strong>
          <ul style="margin: 0.4rem 0 0; padding-left: 1.2rem;">
            ${errors.map((e) => `<li>${e}</li>`).join("")}
          </ul>
        `;
        errorBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }

      const submitBtn = document.getElementById("submit-transaction-btn");
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Memproses data transaksi...";

      window.setTimeout(() => {
        const receipt = processTransaction(values);
        saveToHistory(receipt);
        renderReceipt(receipt);
        renderHistory();
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        receiptContainer.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }, 300);
    });

    if (clearHistoryBtn) {
      clearHistoryBtn.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEY);
        renderHistory();
      });
    }

    renderHistory();
  }

  document.addEventListener("DOMContentLoaded", initTransactionPage);

  window.IndonesianTourism = {
    calculateTransactionBreakdown,
    processTransaction,
  };
})();
