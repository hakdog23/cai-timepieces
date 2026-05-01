// Master Luxury Database
const luxuryBrands = [
    { name: "Rolex", models: ["Daytona", "Submariner", "Datejust", "GMT-Master"], base: 800000 },
    { name: "Patek Philippe", models: ["Nautilus", "Aquanaut", "Calatrava"], base: 5500000 },
    { name: "Omega", models: ["Speedmaster", "Seamaster", "Aqua Terra"], base: 450000 },
    { name: "Rado", models: ["Captain Cook", "HyperChrome", "Centrix"], base: 140000 },
    { name: "Gucci", models: ["G-Timeless", "Dive", "Grip"], base: 75000 }
];

const watchInventory = [];
luxuryBrands.forEach(b => {
    for (let i = 1; i <= 200; i++) {
        watchInventory.push({
            brand: b.name,
            model: `${b.models[i % b.models.length]} Ref.${5000 + i}`,
            basePrice: b.base + (i * 2500),
            isVintage: i % 4 === 0 // Logic for Vintage rarity
        });
    }
});

const selectEl = document.getElementById('watchModel');
const searchEl = document.getElementById('watchSearch');
let filteredList = watchInventory.slice(0, 50);

function populateDropdown(list) {
    selectEl.innerHTML = "";
    if (list.length === 0) {
        selectEl.innerHTML = `<option value="">No reference found...</option>`;
        return;
    }
    list.forEach((watch, index) => {
        let option = document.createElement('option');
        option.value = index; 
        const prefix = watch.isVintage ? "[VINTAGE] " : "";
        option.text = `${prefix}${watch.brand} ${watch.model}`;
        selectEl.appendChild(option);
    });
}

// Fixed Instant Search Logic
function filterWatches() {
    const term = searchEl.value.toLowerCase();
    filteredList = watchInventory.filter(w => 
        w.brand.toLowerCase().includes(term) || 
        w.model.toLowerCase().includes(term)
    );
    populateDropdown(filteredList.slice(0, 50)); 
}

populateDropdown(filteredList);

function calculateValue() {
    const idx = selectEl.value;
    if (idx === "" || filteredList.length === 0) return;

    const watch = filteredList[idx];
    const isNOS = document.getElementById('isNOS').checked;
    const isAftermarket = document.getElementById('isAftermarket').checked;
    
    let total = watch.basePrice;

    if (watch.isVintage) total *= 1.85; // 85% Rarity Premium
    if (isNOS) total *= 1.45; // 45% Condition Premium

    if (isAftermarket) {
        total *= 0.5; // 50% Penalty
        document.getElementById('statusOutput').innerText = "⚠️ AFTERMARKET DETECTED";
        document.getElementById('statusOutput').style.color = "#ff4d4d";
    } else {
        const text = watch.isVintage ? "✅ VINTAGE AUTHENTIC" : "✅ VERIFIED GENUINE";
        document.getElementById('statusOutput').innerText = text;
        document.getElementById('statusOutput').style.color = "#4dff4d";
    }

    document.getElementById('priceOutput').innerText = "₱" + Math.round(total).toLocaleString();
}

document.getElementById('appraiseBtn').addEventListener('click', calculateValue);