const marketPrices = [
    { crop: "Tomato", mandi: "Kurnool", price: "₹18/kg" },
    { crop: "Onion", mandi: "Guntur", price: "₹25/kg" },
    { crop: "Paddy", mandi: "Nellore", price: "₹1500/quintal" }
  ];
  
  const marketContainer = document.getElementById("market");
  marketContainer.innerHTML = `
    <ul>
      ${marketPrices.map(item => `
        <li><strong>${item.crop}</strong> - ${item.price} (${item.mandi})</li>
      `).join('')}
    </ul>
  `;
  