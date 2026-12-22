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
  
  document.getElementById('priceToggle').addEventListener('change', updatePrices);
  updatePrices();