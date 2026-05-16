// ===== NAVBAR HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===== HEADER SCROLL EFFECT =====
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.boxShadow = 'none';
    }
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== ORDER MODAL =====
let selectedProduct = '';
let selectedPrice = 0;

function orderProduct(productName, price) {
    selectedProduct = productName;
    selectedPrice = price;

    document.getElementById('modalProduct').textContent = productName;
    document.getElementById('modalPrice').textContent = formatRupiah(price);

    const modal = document.getElementById('orderModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('orderModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    document.getElementById('orderForm').reset();
}

function closePaymentModal() {
    const modal = document.getElementById('paymentModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = 'auto';
    }
});

// ===== SUBMIT ORDER =====
function submitOrder(e) {
    e.preventDefault();

    const nama = document.getElementById('nama').value.trim();
    const whatsapp = document.getElementById('whatsapp').value.trim();
    const email = document.getElementById('email').value.trim();
    const jumlah = parseInt(document.getElementById('jumlah').value);

    // Validation
    if (!nama || !whatsapp || !email) {
        showNotification('Mohon lengkapi semua data!', 'error');
        return;
    }

    if (!isValidWhatsApp(whatsapp)) {
        showNotification('Nomor WhatsApp tidak valid!', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showNotification('Email tidak valid!', 'error');
        return;
    }

    const totalPrice = selectedPrice * jumlah;

    // Close order modal and open payment modal
    closeModal();

    // Show payment modal
    document.getElementById('totalPayment').textContent = formatRupiah(totalPrice);
    const paymentModal = document.getElementById('paymentModal');
    paymentModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Update WhatsApp link with order details
    const waMessage = encodeURIComponent(
        `Halo, saya ingin order:\n\n` +
        `Produk: ${selectedProduct}\n` +
        `Jumlah: ${jumlah}\n` +
        `Total: ${formatRupiah(totalPrice)}\n\n` +
        `Nama: ${nama}\n` +
        `Email: ${email}\n` +
        `WhatsApp: ${whatsapp}\n\n` +
        `Saya sudah melakukan pembayaran.`
    );

    const waBtn = paymentModal.querySelector('.btn-wa');
    waBtn.href = `https://wa.me/6281234567890?text=${waMessage}`;

    showNotification('Order berhasil! Silakan lakukan pembayaran.', 'success');
}

// ===== HELPER FUNCTIONS =====
function formatRupiah(amount) {
    return 'Rp ' + amount.toLocaleString('id-ID');
}

function isValidWhatsApp(phone) {
    const phoneRegex = /^(08|628|\+628)[0-9]{8,12}$/;
    return phoneRegex.test(phone.replace(/[\s-]/g, ''));
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;

    // Styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 25px',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        zIndex: '3000',
        fontSize: '0.9rem',
        fontFamily: "'Poppins', sans-serif",
        fontWeight: '500',
        animation: 'slideIn 0.3s ease',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
    });

    if (type === 'success') {
        notification.style.background = 'linear-gradient(135deg, #00b894, #00cec9)';
        notification.style.color = '#fff';
    } else if (type === 'error') {
        notification.style.background = 'linear-gradient(135deg, #ff6b6b, #ee5a24)';
        notification.style.color = '#fff';
    } else {
        notification.style.background = 'linear-gradient(135deg, #6c63ff, #5a52d5)';
        notification.style.color = '#fff';
    }

    document.body.appendChild(notification);

    // Auto remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ===== SCROLL ANIMATIONS (Intersection Observer) =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.product-card, .step-card, .contact-card');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
});

// ===== COUNTER ANIMATION FOR HERO STATS =====
function animateCounters() {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const text = stat.textContent;
        if (text.includes('+')) {
            const target = parseInt(text);
            animateNumber(stat, 0, target, 2000, '+');
        } else if (text.includes('%')) {
            const target = parseInt(text);
            animateNumber(stat, 0, target, 2000, '%');
        }
    });
}

function animateNumber(element, start, end, duration, suffix = '') {
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (end - start) * easeOut);

        element.textContent = current + suffix;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// Trigger counter animation when hero section is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroSection = document.querySelector('.hero');
if (heroSection) {
    heroObserver.observe(heroSection);
}
