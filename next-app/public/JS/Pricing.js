function updatePrices() {
    const toggle = document.getElementById('priceToggle').checked;
  
    const prices = document.querySelectorAll('.price');
    prices.forEach(price => {
      const monthly = parseFloat(price.getAttribute('data-monthly'));
      const yearly = parseFloat(price.getAttribute('data-yearly'));
  
      let finalPrice = toggle ? yearly : monthly;
      price.textContent = `$${finalPrice}`;
    });
  }
  
  // The monthly/yearly switch is not on the current pricing page.
  if (document.getElementById('priceToggle')) {
    document.getElementById('priceToggle').addEventListener('change', updatePrices);
    updatePrices();
  }