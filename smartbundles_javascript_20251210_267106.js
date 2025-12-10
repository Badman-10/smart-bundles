// Bundle data for each provider
const bundleData = {
    mtn: [
        { size: '100MB', price: 1.5, validity: '1 day', features: ['Social Media Access', '24/7 Support'], popular: false },
        { size: '500MB', price: 3.0, validity: '7 days', features: ['All Apps', 'Carry-over'], popular: false },
        { size: '1GB', price: 5.0, validity: '7 days', features: ['All Apps', 'Carry-over', 'Night Data'], popular: true },
        { size: '2GB', price: 8.0, validity: '30 days', features: ['All Apps', 'Carry-over', 'Night Data'], popular: false },
        { size: '5GB', price: 15.0, validity: '30 days', features: ['All Apps', 'Carry-over', 'Night Data', 'YouTube'], popular: false },
        { size: '10GB', price: 25.0, validity: '30 days', features: ['All Apps', 'Carry-over', 'Unlimited Night', 'YouTube Premium'], popular: false }
    ],
    telecel: [
        { size: '200MB', price: 2.0, validity: '1 day', features: ['Social Media', '24/7 Support'], popular: false },
        { size: '1GB', price: 6.0, validity: '7 days', features: ['All Apps', 'Carry-over'], popular: true },
        { size: '2GB', price: 10.0, validity: '14 days', features: ['All Apps', 'Carry-over', 'Night Data'], popular: false },
        { size: '5GB', price: 18.0, validity: '30 days', features: ['All Apps', 'Carry-over', 'Night Data'], popular: false },
        { size: '10GB', price: 30.0, validity: '30 days', features: ['All Apps', 'Carry-over', 'Unlimited Night'], popular: false }
    ],
    airteltigo: [
        { size: '150MB', price: 1.8, validity: '1 day', features: ['Social Media', '24/7 Support'], popular: false },
        { size: '750MB', price: 4.0, validity: '7 days', features: ['All Apps', 'Carry-over'], popular: false },
        { size: '1.5GB', price: 7.0, validity: '14 days', features: ['All Apps', 'Carry-over', 'Night Data'], popular: true },
        { size: '3GB', price: 12.0, validity: '30 days', features: ['All Apps', 'Carry-over', 'Night Data'], popular: false },
        { size: '6GB', price: 20.0, validity: '30 days', features: ['All Apps', 'Carry-over', 'Unlimited Night'], popular: false }
    ]
};

// State variables
let selectedProvider = 'mtn';
let selectedBundle = null;

// DOM Elements
const providerCards = document.querySelectorAll('.provider-card');
const bundlesContainer = document.getElementById('bundles-container');
const selectedBundleInput = document.getElementById('selectedBundle');
const bundlePriceElement = document.getElementById('bundlePrice');
const totalPriceElement = document.getElementById('totalPrice');
const phoneNumberInput = document.getElementById('phoneNumber');
const purchaseForm = document.getElementById('purchaseForm');
const successModal = document.getElementById('successModal');
const closeModalButtons = document.querySelectorAll('.close-modal, .btn-close');
const modalBundleElement = document.getElementById('modalBundle');
const modalPhoneElement = document.getElementById('modalPhone');
const modalTotalElement = document.getElementById('modalTotal');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadBundles(selectedProvider);
    setupEventListeners();
});

// Setup all event listeners
function setupEventListeners() {
    // Provider selection
    providerCards.forEach(card => {
        card.addEventListener('click', () => {
            providerCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            selectedProvider = card.dataset.provider;
            loadBundles(selectedProvider);
            selectedBundle = null;
            updateForm();
        });
    });

    // Form submission
    purchaseForm.addEventListener('submit', handlePurchase);

    // Modal close buttons
    closeModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            successModal.style.display = 'none';
        });
    });

    // Close modal when clicking outside
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.style.display = 'none';
        }
    });

    // Phone number validation
    phoneNumberInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^0-9]/g, '');
    });
}

// Load bundles for selected provider
function loadBundles(provider) {
    bundlesContainer.innerHTML = '';
    const bundles = bundleData[provider];
    
    bundles.forEach((bundle, index) => {
        const bundleCard = document.createElement('div');
        bundleCard.className = `bundle-card ${bundle.popular ? 'popular' : ''}`;
        bundleCard.dataset.index = index;
        
        bundleCard.innerHTML = `
            <div class="bundle-header">
                <div class="bundle-size">${bundle.size}</div>
                <div class="bundle-price">GHS ${bundle.price.toFixed(2)}</div>
            </div>
            <div class="bundle-validity">Valid for ${bundle.validity}</div>
            <ul class="bundle-features">
                ${bundle.features.map(feature => `
                    <li><i class="fas fa-check"></i> ${feature}</li>
                `).join('')}
            </ul>
        `;
        
        bundleCard.addEventListener('click', () => {
            document.querySelectorAll('.bundle-card').forEach(card => {
                card.classList.remove('selected');
            });
            bundleCard.classList.add('selected');
            selectedBundle = bundle;
            updateForm();
        });
        
        bundlesContainer.appendChild(bundleCard);
    });
}

// Update form with selected bundle
function updateForm() {
    if (selectedBundle) {
        selectedBundleInput.value = `${selectedBundle.size} - ${selectedBundle.validity}`;
        bundlePriceElement.textContent = `GHS ${selectedBundle.price.toFixed(2)}`;
        totalPriceElement.textContent = `GHS ${(selectedBundle.price + 0.5).toFixed(2)}`;
    } else {
        selectedBundleInput.value = '';
        bundlePriceElement.textContent = 'GHS 0.00';
        totalPriceElement.textContent = 'GHS 0.00';
    }
}

// Handle purchase submission
function handlePurchase(e) {
    e.preventDefault();
    
    // Validation
    if (!selectedBundle) {
        alert('Please select a bundle first!');
        return;
    }
    
    const phoneNumber = phoneNumberInput.value.trim();
    if (!phoneNumber || phoneNumber.length !== 10) {
        alert('Please enter a valid 10-digit phone number');
        return;
    }
    
    const paymentMethod = document.getElementById('paymentMethod').value;
    if (!paymentMethod) {
        alert('Please select a payment method');
        return;
    }
    
    // Generate random transaction ID
    const transactionId = 'TX-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    
    // Update modal content
    document.getElementById('transactionId').textContent = transactionId;
    modalBundleElement.textContent = `${selectedBundle.size} for ${selectedBundle.validity}`;
    modalPhoneElement.textContent = phoneNumber;
    modalTotalElement.textContent = `GHS ${(selectedBundle.price + 0.5).toFixed(2)}`;
    
    // Show success modal
    successModal.style.display = 'flex';
    
    // Simulate API call (in real app, this would be a fetch request)
    simulatePurchase({
        provider: selectedProvider,
        bundle: selectedBundle,
        phoneNumber: phoneNumber,
        paymentMethod: paymentMethod,
        transactionId: transactionId,
        total: selectedBundle.price + 0.5
    });
    
    // Reset form
    purchaseForm.reset();
    document.querySelectorAll('.bundle-card').forEach(card => {
        card.classList.remove('selected');
    });
    selectedBundle = null;
    updateForm();
    
    // Add to recent purchases (simulated)
    addRecentPurchase(selectedProvider, selectedBundle, phoneNumber);
}

// Simulate purchase (replace with actual API call)
function simulatePurchase(data) {
    console.log('Purchase initiated:', data);
    // Here you would typically make a fetch request to your backend
    // Example:
    // fetch('/api/purchase', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(data)
    // })
    // .then(response => response.json())
    // .then(result => console.log('Success:', result))
    // .catch(error => console.error('Error:', error));
}

// Add to recent purchases list (simulated)
function addRecentPurchase(provider, bundle, phone) {
    const purchasesList = document.querySelector('.purchases-list');
    const maskedPhone = phone.substr(0, 3) + '****' + phone.substr(-3);
    
    const purchaseItem = document.createElement('div');
    purchaseItem.className = 'purchase-item';
    purchaseItem.innerHTML = `
        <div class="purchase-info">
            <span class="provider-badge ${provider}">${provider.toUpperCase()}</span>
            <span>${bundle.size} for ${bundle.validity}</span>
        </div>
        <div class="purchase-details">
            <span>${maskedPhone}</span>
            <span>Just now</span>
        </div>
    `;
    
    // Add to top of list
    purchasesList.insertBefore(purchaseItem, purchasesList.firstChild);
    
    // Keep only last 5 purchases
    if (purchasesList.children.length > 5) {
        purchasesList.removeChild(purchasesList.lastChild);
    }
}

// Generate receipt (simulated)
document.querySelector('.btn-receipt')?.addEventListener('click', () => {
    alert('Receipt download started! In a real application, this would generate a PDF receipt.');
    successModal.style.display = 'none';
});

// Export for potential module usage
window.bundleApp = {
    bundleData,
    selectedProvider,
    selectedBundle,
    loadBundles,
    handlePurchase
};