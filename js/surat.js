// Fungsi untuk inisialisasi navbar
function initNavbar() {
    
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    
    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', function() {
            mainNav.classList.toggle('active');
        });
    }
    
    // Fungsi untuk update counter di navbar
    function updateNavCounters() {
        const cart = JSON.parse(localStorage.getItem('bloomifyCart')) || {};
        const wishlist = JSON.parse(localStorage.getItem('bloomifyWishlist')) || {};
        
        const cartCount = Object.keys(cart).length;
        const wishlistCount = Object.keys(wishlist).length;
        
        const cartCounter = document.querySelector('.cart-counter');
        const wishlistCounter = document.querySelector('.wishlist-counter');
        
        if (cartCounter) cartCounter.textContent = cartCount;
        if (wishlistCounter) wishlistCounter.textContent = wishlistCount;
    }
    
    // Update counter saat halaman dimuat
    updateNavCounters();
    
    // Event listener untuk navigasi - DIPERBAIKI
    document.querySelectorAll('.nav-home').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // Navigasi ke halaman home yang benar
            window.location.href = 'home_page.html';
        });
    });
    
    // Untuk navigasi lainnya, arahkan ke homepage dulu
    document.querySelectorAll('.nav-all-products, .nav-categories, .nav-education').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // Arahkan ke homepage, nanti bisa navigasi dari sana
            window.location.href = 'home_page.html';
        });
    });
    
    // Event listener untuk navigasi keranjang
    const cartNav = document.getElementById('cart-nav');
    if (cartNav) {
        cartNav.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Fitur keranjang sedang dalam pengembangan.');
        });
    }
    
    // Event listener untuk navigasi wishlist
    const wishlistNav = document.getElementById('wishlist-nav');
    if (wishlistNav) {
        wishlistNav.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Fitur wishlist sedang dalam pengembangan.');
        });
    }
    
    // Event listener untuk navigasi profil
    const profileNav = document.getElementById('profile-nav');
    if (profileNav) {
        profileNav.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Fitur profil sedang dalam pengembangan.');
        });
    }
    
    // Event listener untuk navigasi pencarian
    const searchNav = document.getElementById('search-nav');
    if (searchNav) {
        searchNav.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Fitur pencarian sedang dalam pengembangan.');
        });
    }
    
    // Tambahkan event listener untuk menutup menu mobile saat link diklik (pada tampilan mobile)
    if (mainNav) {
        mainNav.addEventListener('click', function(e) {
            if (e.target.tagName === 'A' && window.innerWidth <= 768) {
                mainNav.classList.remove('active');
            }
        });
    }

    // Event listener untuk navigasi footer - DIPERBAIKI
    document.querySelectorAll('.nav-category').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // Arahkan ke homepage dulu
            window.location.href = 'home_page.html';
        });
    });

    document.querySelectorAll('.nav-all-products').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // Arahkan ke homepage dulu
            window.location.href = 'home_page.html';
        });
    });

    document.querySelectorAll('.nav-voucher').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // Arahkan ke homepage dulu
            window.location.href = 'home_page.html';
        });
    });
}

// Panggil fungsi inisialisasi saat DOM selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    
    // Language data
    const languageData = {
        indonesia: {
            senderName: "Nama Pengirim",
            recipientName: "Nama Penerima",
            message: "Pesan Ucapan",
            birthday: "Ulang Tahun",
            anniversary: "Hari Jadi",
            condolence: "Duka Cita",
            getwell: "Cepat Sembuh",
            baliScript: "Tampilkan dalam Aksara Bali",
            preview: "Lihat Pratinjau",
            save: "Simpan & Lanjut Checkout",
            previewTitle: "Pratinjau Pesan",
            previewPlaceholder: "Pratinjau pesan Anda akan muncul di sini",
            birthdayTemplate: "Selamat ulang tahun! Semoga panjang umur, sehat selalu, dan dilimpahkan kebahagiaan.",
            anniversaryTemplate: "Selamat hari jadi! Semoga hubungan kalian semakin harmonis dan penuh kasih sayang.",
            condolenceTemplate: "Turut berduka cita. Semoga almarhum/almarhumah diterima di sisi-Nya dan keluarga yang ditinggalkan diberi ketabahan.",
            getwellTemplate: "Semoga lekas sembuh. Tetap semangat dan jaga kesehatan selalu."
        },
        bali: {
            senderName: "Adan Pengirim",
            recipientName: "Adan Penerima",
            message: "Pesen Ucapan",
            birthday: "Rahinan Otonan",
            anniversary: "Rahinan Pawiwahan",
            condolence: "Sesangkan",
            getwell: "Maju Sembuh",
            baliScript: "Tampilang ring Aksara Bali",
            preview: "Pratinjau Pesen",
            save: "Simpen & Lanturang Checkout",
            previewTitle: "Pratinjau Pesen",
            previewPlaceholder: "Pratinjau pesen ragane pacang kacingak ring riki",
            birthdayTemplate: "Rahajeng rahina otonan! Moga daging ayu, sehat salanturan, tur kapicaang karahayuan.",
            anniversaryTemplate: "Rahajeng rahina pawiwahan! Moga paiketan ragane luwih harmonis tur pinih sayang.",
            condolenceTemplate: "Turut sesangkan. Moga almarhum/almarhumah katampi ring sisi Ida Sang Hyang Widhi tur kulawarga sane katunyang kapicaang katabahan.",
            getwellTemplate: "Moga maju sembuh. Tetep semangat tur jaga kesehatan salanturan."
        },
        english: {
            senderName: "Sender Name",
            recipientName: "Recipient Name",
            message: "Greeting Message",
            birthday: "Birthday",
            anniversary: "Anniversary",
            condolence: "Condolence",
            getwell: "Get Well Soon",
            baliScript: "Show in Balinese Script",
            preview: "Preview Message",
            save: "Save & Continue to Checkout",
            previewTitle: "Preview Message",
            previewPlaceholder: "Your message preview will appear here",
            birthdayTemplate: "Happy birthday! Wishing you a long life, good health, and abundant happiness.",
            anniversaryTemplate: "Happy anniversary! May your relationship grow more harmonious and full of love.",
            condolenceTemplate: "Our deepest condolences. May the deceased be accepted by His side and the family left behind be given strength.",
            getwellTemplate: "Get well soon. Stay positive and take care of your health always."
        }
    };

    // Current language
    let currentLanguage = 'indonesia';
    let selectedTemplate = null;

    // DOM Elements
    const btnIndonesia = document.getElementById('btn-indonesia');
    const btnBali = document.getElementById('btn-bali');
    const btnInggris = document.getElementById('btn-inggris');
    const senderNameLabel = document.querySelector('label[for="senderName"]');
    const recipientNameLabel = document.querySelector('label[for="recipientName"]');
    const messageLabel = document.querySelector('label[for="message"]');
    const templateLabel = document.querySelector('.form-label.fw-semibold');
    const baliScriptLabel = document.querySelector('label[for="baliScript"]');
    const previewBtn = document.getElementById('previewBtn');
    const saveBtn = document.getElementById('saveBtn');
    const previewContent = document.getElementById('previewContent');
    const senderNameInput = document.getElementById('senderName');
    const recipientNameInput = document.getElementById('recipientName');
    const messageInput = document.getElementById('message');
    const baliScriptCheckbox = document.getElementById('baliScript');
    const templateOptions = document.querySelectorAll('.template-option');

    // Initialize the page with Indonesian language
    updateLanguage('indonesia');
    
    // Add event listeners for template selection
    templateOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove selected class from all options
            templateOptions.forEach(opt => opt.classList.remove('selected'));
            
            // Add selected class to clicked option
            this.classList.add('selected');
            
            // Store the selected template
            selectedTemplate = this.getAttribute('data-template');
            
            // If there's a message in the textarea, append the template
            if (messageInput.value.trim() === '') {
                messageInput.value = languageData[currentLanguage][selectedTemplate + 'Template'];
            }
        });
    });
    
    // Add event listener for preview button
    previewBtn.addEventListener('click', generatePreview);
    
    // Add event listeners for language buttons
    btnIndonesia.addEventListener('click', function() {
        updateLanguage('indonesia');
        setActiveLanguageButton(this);
    });
    
    btnBali.addEventListener('click', function() {
        updateLanguage('bali');
        setActiveLanguageButton(this);
    });
    
    btnInggris.addEventListener('click', function() {
        updateLanguage('english');
        setActiveLanguageButton(this);
    });
    
    // Add event listener for save button
    saveBtn.addEventListener('click', function() {
        if (senderNameInput.value.trim() && recipientNameInput.value.trim() && messageInput.value.trim()) {
            alert('Pesan berhasil disimpan! Anda akan diarahkan ke halaman checkout.');
            // In a real application, you would save the data and redirect to checkout
            // window.location.href = 'checkout.html';
        } else {
            alert('Harap lengkapi semua field sebelum menyimpan.');
        }
    });

    // Function to update the language of the page
    function updateLanguage(lang) {
        currentLanguage = lang;
        const data = languageData[lang];
        
        // Update form labels
        senderNameLabel.textContent = data.senderName;
        recipientNameLabel.textContent = data.recipientName;
        messageLabel.textContent = data.message;
        
        // Update template labels
        document.querySelector('[data-template="birthday"] h6').textContent = data.birthday;
        document.querySelector('[data-template="anniversary"] h6').textContent = data.anniversary;
        document.querySelector('[data-template="condolence"] h6').textContent = data.condolence;
        document.querySelector('[data-template="getwell"] h6').textContent = data.getwell;
        
        // Update template subtitles
        document.querySelector('[data-template="birthday"] small').textContent = 
            lang === 'indonesia' ? 'Selamat ulang tahun' : 
            lang === 'bali' ? 'Rahajeng otonan' : 'Happy birthday';
            
        document.querySelector('[data-template="anniversary"] small').textContent = 
            lang === 'indonesia' ? 'Selamat hari jadi' : 
            lang === 'bali' ? 'Rahajeng pawiwahan' : 'Happy anniversary';
            
        document.querySelector('[data-template="condolence"] small').textContent = 
            lang === 'indonesia' ? 'Turut berduka cita' : 
            lang === 'bali' ? 'Turut sesangkan' : 'Condolences';
            
        document.querySelector('[data-template="getwell"] small').textContent = 
            lang === 'indonesia' ? 'Semoga lekas sembuh' : 
            lang === 'bali' ? 'Moga maju sembuh' : 'Get well soon';
        
        // Update other labels
        templateLabel.textContent = data.message + ' (Opsional)';
        baliScriptLabel.textContent = data.baliScript;
        previewBtn.innerHTML = `<i class="fas fa-eye me-2"></i>${data.preview}`;
        saveBtn.innerHTML = `<i class="fas fa-save me-2"></i>${data.save}`;
        document.querySelector('.card-header i.fa-pen-fancy').nextSibling.textContent = data.previewTitle;
        document.querySelector('.preview-container p').textContent = data.previewPlaceholder;
        
        // Update placeholders
        senderNameInput.placeholder = `Masukkan ${data.senderName.toLowerCase()}`;
        recipientNameInput.placeholder = `Masukkan ${data.recipientName.toLowerCase()}`;
        messageInput.placeholder = `Tulis ${data.message.toLowerCase()} di sini`;
        
        // Update template content if a template is selected
        if (selectedTemplate) {
            const templateText = data[selectedTemplate + 'Template'];
            if (messageInput.value.trim() === '' || messageInput.value === languageData[getPreviousLanguage()][selectedTemplate + 'Template']) {
                messageInput.value = templateText;
            }
        }
    }

    // Function to set active language button
    function setActiveLanguageButton(activeButton) {
        document.querySelectorAll('.language-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        activeButton.classList.add('active');
    }

    // Function to get the previous language (for template updates)
    function getPreviousLanguage() {
        const activeBtn = document.querySelector('.language-btn.active');
        if (activeBtn.id === 'btn-indonesia') return 'indonesia';
        if (activeBtn.id === 'btn-bali') return 'bali';
        if (activeBtn.id === 'btn-inggris') return 'english';
        return 'indonesia';
    }

    // Function to generate preview
    function generatePreview() {
        const sender = senderNameInput.value.trim();
        const recipient = recipientNameInput.value.trim();
        const message = messageInput.value.trim();
        
        if (!sender || !recipient || !message) {
            previewContent.innerHTML = `<p class="text-danger">Harap lengkapi semua field untuk melihat pratinjau.</p>`;
            saveBtn.disabled = true;
            return;
        }
        
        let previewHTML = '';
        
        if (baliScriptCheckbox.checked) {
            previewHTML = `
                <div class="bali-script">
                    <p>Ongkara,</p>
                    <p class="my-4">${recipient},</p>
                    <p class="my-4">${message}</p>
                    <p class="mt-4">Sampunang,</p>
                    <p>${sender}</p>
                </div>
            `;
        } else {
            previewHTML = `
                <p>Kepada Yth,</p>
                <p class="my-4"><strong>${recipient}</strong>,</p>
                <p class="my-4">${message}</p>
                <p class="mt-4">Hormat kami,</p>
                <p><strong>${sender}</strong></p>
            `;
        }
        
        previewContent.innerHTML = previewHTML;
        saveBtn.disabled = false;
    }
});