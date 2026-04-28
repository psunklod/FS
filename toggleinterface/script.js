const plans = [];
let isYearly = false;

function createPricingCard(planName, monthlyPrice, yearlyPrice, index) {
    const card = document.createElement('div');
    card.className = 'pricing-card';
    card.dataset.index = index;
    const price = isYearly ? yearlyPrice : monthlyPrice;
    const period = isYearly ? 'year' : 'month';
    
    card.innerHTML = `
        <div class="plan-name">${planName}</div>
        <div class="price">$${price}</div>
        <div class="billing-period">per ${period}</div>
        <button class="delete-btn" data-index="${index}">Delete</button>
    `;
    
    return card;
}

function renderPricing() {
    const container = document.getElementById('pricing-container');
    container.innerHTML = '';
    
    plans.forEach((plan, index) => {
        container.appendChild(createPricingCard(plan.name, plan.monthly, plan.yearly, index));
    });
    
    attachDeleteListeners();
}

function attachDeleteListeners() {
    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.dataset.index);
            deletePlan(index);
        });
    });
}

function deletePlan(index) {
    plans.splice(index, 1);
    renderPricing();
}

function updatePrices() {
    const container = document.getElementById('pricing-container');
    const cards = container.querySelectorAll('.pricing-card');
    
    cards.forEach((card, index) => {
        const plan = plans[index];
        const price = isYearly ? plan.yearly : plan.monthly;
        const period = isYearly ? 'year' : 'month';
        
        card.querySelector('.price').textContent = `$${price}`;
        card.querySelector('.billing-period').textContent = `per ${period}`;
    });
}

function calculateYearly() {
    const monthlyInput = document.getElementById('monthlyPrice');
    const yearlyInput = document.getElementById('yearlyPrice');
    const monthly = parseInt(monthlyInput.value);
    
    if (!isNaN(monthly) && monthly > 0) {
        yearlyInput.value = monthly * 12;
    }
}

function calculateMonthly() {
    const monthlyInput = document.getElementById('monthlyPrice');
    const yearlyInput = document.getElementById('yearlyPrice');
    const yearly = parseInt(yearlyInput.value);
    
    if (!isNaN(yearly) && yearly > 0) {
        monthlyInput.value = Math.round(yearly / 12);
    }
}

function addPlan() {
    const nameInput = document.getElementById('planName');
    const monthlyInput = document.getElementById('monthlyPrice');
    const yearlyInput = document.getElementById('yearlyPrice');
    
    const name = nameInput.value.trim();
    const monthly = parseInt(monthlyInput.value);
    const yearly = parseInt(yearlyInput.value);
    
    if (name === '' || isNaN(monthly) || isNaN(yearly) || monthly < 0 || yearly < 0) {
        alert('Please enter valid plan details');
        return;
    }
    
    plans.push({ name: name, monthly: monthly, yearly: yearly });
    renderPricing();
    
    nameInput.value = '';
    monthlyInput.value = '';
    yearlyInput.value = '';
    nameInput.focus();
}

document.addEventListener('DOMContentLoaded', function() {
    const toggle = document.getElementById('billingToggle');
    const addBtn = document.getElementById('addBtn');
    const monthlyInput = document.getElementById('monthlyPrice');
    const yearlyInput = document.getElementById('yearlyPrice');
    
    toggle.addEventListener('change', function() {
        isYearly = this.checked;
        updatePrices();
    });
    
    addBtn.addEventListener('click', addPlan);
    
    monthlyInput.addEventListener('input', calculateYearly);
    yearlyInput.addEventListener('input', calculateMonthly);
    
    document.getElementById('yearlyPrice').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') addPlan();
    });
    
    attachDeleteListeners();
});
