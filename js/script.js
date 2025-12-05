 // Data produk lengkap
        const products = {
            1: { 
                name: "Buket Mawar Romantis", 
                price: 250000, 
                originalPrice: 300000,
                category: "buket",
                image: "image/buket-mawar-romantis (bloomify).jpg",
                colors: ["Merah", "Pink", "Putih"],
                sizes: ["Kecil", "Sedang", "Besar"],
                stock: 15
            },
            2: { 
                name: "Bunga Lili Elegan", 
                price: 180000, 
                originalPrice: null,
                category: "potong",
                image: "image/bunga-lili-elegan (bloomify).jpg",
                colors: ["Putih", "Kuning"],
                sizes: ["Tangkai Tunggal", "Setengah Lusin", "Satu Lusin"],
                stock: 20
            },
            3: { 
                name: "Bunga Anggrek Bulan", 
                price: 320000, 
                originalPrice: 350000,
                category: "hias",
                image: "image/bunga-anggrek-bulan-ungu (bloomify).jpg",
                colors: ["Ungu", "Putih", "Kuning"],
                sizes: ["Kecil", "Sedang"],
                stock: 8
            },
            4: { 
                name: "Rangkaian Bunga Segar", 
                price: 420000, 
                originalPrice: null,
                category: "rangkaian",
                image: "image/rangkaian-bunga-segar (bloomify).jpg",
                colors: ["Campuran", "Merah & Putih", "Pink & Ungu"],
                sizes: ["Kecil", "Sedang", "Besar"],
                stock: 12
            },
            5: { 
                name: "Buket Lembut Elegan", 
                price: 280000, 
                originalPrice: 320000,
                category: "buket",
                image: "image/buket-bunga-cute-pink (bloomify).jpg",
                colors: ["Pink", "Putih"],
                sizes: ["Kecil", "Sedang"],
                stock: 10
            },
            6: { 
                name: "Bunga Matahari", 
                price: 150000, 
                originalPrice: null,
                category: "potong",
                image: "image/bunga-matahari (bloomify).jpg",
                colors: ["Kuning"],
                sizes: ["Tangkai Tunggal", "Setengah Lusin"],
                stock: 25
            }
        };

        // Data produk edukasi
        const educationProducts = {
            "mental-chamomile": { 
                name: "Chamomile", 
                price: 150000, 
                category: "Kesehatan Mental",
                image: "image/buket-bunga-cute-pink (bloomify).jpg"
            },
            "mental-lavender": { 
                name: "Lavender", 
                price: 120000, 
                category: "Kesehatan Mental",
                image: "image/buket-lily-pink (bloomify).jpg"
            },
            "mental-jasmine": { 
                name: "Jasmine", 
                price: 180000, 
                category: "Kesehatan Mental",
                image: "image/buket-anggrek-bulan-pink (bloomify).jpg"
            },
            "mental-sunflower": { 
                name: "Sunflower", 
                price: 100000, 
                category: "Kesehatan Mental",
                image: "image/buket-mawar-merah-romantis (bloomify).jpg"
            },
            "mental-bouquet": { 
                name: "Buket Kesehatan Mental", 
                price: 400000, 
                category: "Kesehatan Mental",
                image: "image/rangkaian-bunga-segar (bloomify).jpg"
            }
        };

        // Data produk kesehatan yang diperluas
        const healthProducts = {
            // Produk Kesehatan Mental
            "mental-chamomile": { 
                name: "Bunga Chamomile", 
                price: 150000, 
                category: "Kesehatan Mental",
                image: "image/bunga-chamomile (bloomify).jpg",
                description: "Bunga chamomile dikenal dapat menenangkan saraf dan mengurangi kecemasan.",
                benefits: ["Mengurangi stres", "Meningkatkan kualitas tidur", "Menurunkan kecemasan"]
            },
            "mental-lavender": { 
                name: "Bunga Lavender", 
                price: 120000, 
                category: "Kesehatan Mental",
                image: "image/bunga-lavender (bloomify).jpg",
                description: "Aroma lavender yang menenangkan dapat membantu mengatasi insomnia dan stres.",
                benefits: ["Mengatasi insomnia", "Meredakan stres", "Meningkatkan relaksasi"]
            },
            "mental-jasmine": { 
                name: "Bunga Jasmine", 
                price: 180000, 
                category: "Kesehatan Mental",
                image: "image/bunga-jasmine (bloomify).jpg",
                description: "Bunga melati dengan aroma yang dapat meningkatkan mood dan mengurangi depresi.",
                benefits: ["Meningkatkan mood", "Mengurangi gejala depresi", "Meningkatkan energi"]
            },
            "mental-sunflower": { 
                name: "Bunga Sunflower", 
                price: 100000, 
                category: "Kesehatan Mental",
                image: "image/bunga-matahari (bloomify).jpg",
                description: "Bunga matahari yang cerah dapat meningkatkan optimisme dan energi positif.",
                benefits: ["Meningkatkan optimisme", "Memberikan energi positif", "Meredakan ketegangan"]
            },
            "mental-bouquet": { 
                name: "Buket Teman Pulih", 
                price: 400000, 
                category: "Kesehatan Mental",
                image: "image/buket-teman-pulih (bloomify).jpg",
                description: "Rangkaian bunga khusus untuk meningkatkan kesehatan mental dan kesejahteraan emosional.",
                benefits: ["Kombinasi manfaat berbagai bunga", "Menciptakan lingkungan positif", "Meningkatkan kesejahteraan emosional"]
            },

            // Produk Aromaterapi
            "aroma-lavender": { 
                name: "Lavender Essential", 
                price: 95000, 
                category: "Aromaterapi",
                image: "image/lavender-essential (bloomify).jpg",
                description: "Minyak esensial lavender murni untuk aromaterapi dan relaksasi.",
                benefits: ["Relaksasi mendalam", "Meningkatkan kualitas tidur", "Meredakan sakit kepala"]
            },
            "aroma-chamomile": { 
                name: "Chamomile Oil", 
                price: 110000, 
                category: "Aromaterapi",
                image: "image/chamomile-oil (bloomify).jpg",
                description: "Minyak chamomile untuk menenangkan pikiran dan mengurangi ketegangan.",
                benefits: ["Menurunkan ketegangan", "Meredakan kecemasan", "Menenangkan sistem saraf"]
            },
            "aroma-jasmine": { 
                name: "Jasmine Essence", 
                price: 135000, 
                category: "Aromaterapi",
                image: "image/jasmine-essence (bloomify).jpg",
                description: "Ekstrak melati murni untuk meningkatkan mood dan energi positif.",
                benefits: ["Meningkatkan energi positif", "Mengurangi depresi", "Meningkatkan kepercayaan diri"]
            },
            "aroma-rose": { 
                name: "Rose Therapy", 
                price: 125000, 
                category: "Aromaterapi",
                image: "image/rose-therapy (bloomify).jpg",
                description: "Terapi bunga mawar untuk menciptakan suasana romantis dan menenangkan.",
                benefits: ["Menciptakan suasana romantis", "Meredakan stres emosional", "Meningkatkan perasaan bahagia"]
            },
            "aroma-eucalyptus": { 
                name: "Eucalyptus Fresh", 
                price: 88000, 
                category: "Aromaterapi",
                image: "image/eucalyptus-fresh (bloomify).jpg",
                description: "Aroma eucalyptus yang menyegarkan untuk membersihkan udara dan pernapasan.",
                benefits: ["Membersihkan udara", "Meningkatkan pernapasan", "Menyegarkan ruangan"]
            },

            // Produk Kesehatan Fisik
            "physical-calendula": { 
                name: "Calendula Cream", 
                price: 75000, 
                category: "Kesehatan Fisik",
                image: "image/calendula-cream (bloomify).jpg",
                description: "Krim calendula untuk penyembuhan luka dan perawatan kulit.",
                benefits: ["Menyembuhkan luka", "Melembapkan kulit", "Mengurangi peradangan"]
            },
            "physical-echinacea": { 
                name: "Echinacea Tea", 
                price: 65000, 
                category: "Kesehatan Fisik",
                image: "image/echinacea-tea (bloomify).jpg",
                description: "Teh echinacea untuk meningkatkan sistem kekebalan tubuh.",
                benefits: ["Meningkatkan imunitas", "Melawan infeksi", "Mencegah pilek dan flu"]
            },
            "physical-aloe": { 
                name: "Aloe Vera Plant", 
                price: 55000, 
                category: "Kesehatan Fisik",
                image: "image/aloe-vera-plant (bloomify).jpg",
                description: "Tanaman lidah buaya untuk perawatan kulit dan penyembuhan luka bakar.",
                benefits: ["Menyembuhkan luka bakar", "Melembapkan kulit", "Mengatasi iritasi"]
            },
            "physical-peace-lily": { 
                name: "Peace Lily", 
                price: 145000, 
                category: "Kesehatan Fisik",
                image: "image/peace-lily (bloomify).jpg",
                description: "Tanaman peace lily untuk membersihkan udara dalam ruangan.",
                benefits: ["Membersihkan udara", "Menyerap polutan", "Meningkatkan kualitas udara"]
            },
            "physical-gerbera": { 
                name: "Gerbera Daisy", 
                price: 95000, 
                category: "Kesehatan Fisik",
                image: "image/gerbera-daisy (bloomify).jpg",
                description: "Bunga gerbera untuk meningkatkan kualitas udara dan oksigen.",
                benefits: ["Meningkatkan oksigen", "Menyerap racun udara", "Memperbaiki kualitas tidur"]
            },

            // Produk Pengobatan Tradisional
            "traditional-ginseng": { 
                name: "Ginseng Flower", 
                price: 185000, 
                category: "Pengobatan Tradisional",
                image: "image/ginseng-flower (bloomify).jpg",
                description: "Bunga ginseng untuk meningkatkan energi dan vitalitas.",
                benefits: ["Meningkatkan energi", "Meningkatkan vitalitas", "Mengurangi kelelahan"]
            },
            "traditional-turmeric": { 
                name: "Turmeric Flower", 
                price: 68000, 
                category: "Pengobatan Tradisional",
                image: "image/turmeric-flower (bloomify).jpg",
                description: "Bunga kunyit untuk anti-inflamasi dan antioksidan alami.",
                benefits: ["Anti-inflamasi alami", "Antioksidan kuat", "Meningkatkan pencernaan"]
            },
            "traditional-garlic": { 
                name: "Garlic Flower", 
                price: 45000, 
                category: "Pengobatan Tradisional",
                image: "image/garlic-flower (bloomify).jpg",
                description: "Bunga bawang putih untuk meningkatkan sistem kekebalan tubuh.",
                benefits: ["Meningkatkan imunitas", "Melawan infeksi", "Menurunkan tekanan darah"]
            },
            "traditional-cinnamon": { 
                name: "Cinnamon Flower", 
                price: 78000, 
                category: "Pengobatan Tradisional",
                image: "image/cinnamon-flower (bloomify).jpg",
                description: "Bunga kayu manis untuk mengatur gula darah dan meningkatkan metabolisme.",
                benefits: ["Mengatur gula darah", "Meningkatkan metabolisme", "Anti-inflamasi"]
            },
            "traditional-honey": { 
                name: "Honey Flower", 
                price: 125000, 
                category: "Pengobatan Tradisional",
                image: "image/honey-flower   (bloomify).jpg",
                description: "Bunga madu untuk antibakteri alami dan penyembuhan.",
                benefits: ["Antibakteri alami", "Menyembuhkan luka", "Meningkatkan energi"]
            }
        };

        // Data event/hari penting - EMOJI DIGANTI DENGAN FLAT ICONS
        const events = [
            {
                name: "Hari Kemerdekaan Indonesia",
                date: "2023-08-17",
                icon: "<i class='fas fa-flag'></i>",
                message: "Hari Kemerdekaan Indonesia - Diskon 17% untuk semua produk!",
                promo: "DISKON 17%"
            },
            {
                name: "Hari Natal",
                date: "2023-12-25",
                icon: "<i class='fas fa-tree'></i>",
                message: "Selamat Hari Natal! Dapatkan diskon spesial 25% untuk rangkaian bunga Natal.",
                promo: "DISKON 25%"
            },
            {
                name: "Tahun Baru",
                date: "2024-01-01",
                icon: "<i class='fas fa-glass-cheers'></i>",
                message: "Selamat Tahun Baru! Diskon 20% untuk semua buket bunga.",
                promo: "DISKON 20%"
            },
            {
                name: "Hari Valentine",
                date: "2024-02-14",
                icon: "<i class='fas fa-heart'></i>",
                message: "Hari Valentine! Dapatkan buket mawar romantis dengan diskon 30%.",
                promo: "DISKON 30%"
            },
            {
                name: "Hari Ibu",
                date: "2023-12-22",
                icon: "<i class='fas fa-female'></i>",
                message: "Rayakan Hari Ibu dengan bunga spesial. Diskon 15% untuk semua produk.",
                promo: "DISKON 15%"
            }
        ];

        // Data pesanan untuk lacak pesanan
        const orderTrackingData = {
            "#BLM-20230817-001": {
                orderNumber: "#BLM-20230817-001",
                orderDate: "2023-08-17",
                status: "dikirim",
                estimatedDelivery: "2023-08-20",
                customerName: "Sari Dewi",
                customerPhone: "081234567890",
                shippingAddress: "Jl. Merdeka No. 123, Jakarta Pusat",
                paymentMethod: "Transfer Bank",
                items: [
                    {
                        name: "Buket Mawar Romantis",
                        price: 250000,
                        quantity: 1,
                        image: "image/buket-mawar-romantis (bloomify).jpg"
                    }
                ],
                subtotal: 250000,
                shippingCost: 15000,
                total: 265000,
                trackingHistory: [
                    {
                        status: "pesanan_dibuat",
                        date: "2023-08-17 10:30",
                        description: "Pesanan telah diterima dan sedang diproses"
                    },
                    {
                        status: "diproses",
                        date: "2023-08-17 14:15",
                        description: "Pesanan sedang dipersiapkan oleh florist"
                    },
                    {
                        status: "dikirim",
                        date: "2023-08-18 09:45",
                        description: "Pesanan telah dikirim melalui kurir"
                    },
                    {
                        status: "dalam_perjalanan",
                        date: "2023-08-19 11:20",
                        description: "Pesanan sedang dalam perjalanan ke alamat Anda"
                    }
                ]
            },
            "#BLM-20230815-002": {
                orderNumber: "#BLM-20230815-002",
                orderDate: "2023-08-15",
                status: "selesai",
                estimatedDelivery: "2023-08-18",
                customerName: "Andi Rahman",
                customerPhone: "081298765432",
                shippingAddress: "Jl. Sudirman No. 456, Bandung",
                paymentMethod: "E-Wallet",
                items: [
                    {
                        name: "Bunga Lili Elegan",
                        price: 180000,
                        quantity: 1,
                        image: "image/bunga-lili-elegan (bloomify).jpg"
                    },
                    {
                        name: "Bunga Matahari",
                        price: 150000,
                        quantity: 1,
                        image: "image/bunga-matahari (bloomify).jpg"
                    }
                ],
                subtotal: 330000,
                shippingCost: 15000,
                total: 345000,
                trackingHistory: [
                    {
                        status: "pesanan_dibuat",
                        date: "2023-08-15 11:20",
                        description: "Pesanan telah diterima dan sedang diproses"
                    },
                    {
                        status: "diproses",
                        date: "2023-08-15 15:45",
                        description: "Pesanan sedang dipersiapkan oleh florist"
                    },
                    {
                        status: "dikirim",
                        date: "2023-08-16 10:30",
                        description: "Pesanan telah dikirim melalui kurir"
                    },
                    {
                        status: "dalam_perjalanan",
                        date: "2023-08-17 13:15",
                        description: "Pesanan sedang dalam perjalanan ke alamat Anda"
                    },
                    {
                        status: "selesai",
                        date: "2023-08-18 09:20",
                        description: "Pesanan telah diterima oleh pelanggan"
                    }
                ]
            },
            "#BLM-20230810-003": {
                orderNumber: "#BLM-20230810-003",
                orderDate: "2023-08-10",
                status: "diproses",
                estimatedDelivery: "2023-08-14",
                customerName: "Lia Maharani",
                customerPhone: "081312345678",
                shippingAddress: "Jl. Pemuda No. 789, Surabaya",
                paymentMethod: "Kartu Kredit",
                items: [
                    {
                        name: "Rangkaian Bunga Segar",
                        price: 420000,
                        quantity: 1,
                        image: "image/rangkaian-bunga-segar (bloomify).jpg"
                    }
                ],
                subtotal: 420000,
                shippingCost: 20000,
                total: 440000,
                trackingHistory: [
                    {
                        status: "pesanan_dibuat",
                        date: "2023-08-10 14:50",
                        description: "Pesanan telah diterima dan sedang diproses"
                    },
                    {
                        status: "diproses",
                        date: "2023-08-11 10:15",
                        description: "Pesanan sedang dipersiapkan oleh florist"
                    }
                ]
            }
        };

        // Inisialisasi keranjang dan wishlist
        let cart = JSON.parse(localStorage.getItem('bloomifyCart')) || {};
        let wishlist = JSON.parse(localStorage.getItem('bloomifyWishlist')) || {};

        // Data riwayat pembelian simulasi
        let purchaseHistory = JSON.parse(localStorage.getItem('bloomifyPurchaseHistory')) || [
            {
                id: 1,
                productName: 'Buket Mawar Merah Romantis',
                date: '2023-08-15',
                status: 'Selesai',
                price: 250000,
                image: 'image/buket-mawar-merah-romantis (bloomify).jpg'
            },
            {
                id: 2,
                productName: 'Lili Putih Elegan',
                date: '2023-07-20',
                status: 'Selesai',
                price: 180000,
                image: 'image/buket-lily-pink (bloomify).jpg'
            }
        ];

        // Variabel untuk modal
        let currentProductId = null;
        let selectedColor = null;
        let selectedSize = null;
        let modalQuantity = 1;

        // Variabel untuk proses pemesanan
        let currentOrderItems = [];
        let selectedPaymentMethod = null;

        // Data dan fungsi untuk sistem login/register
        const authSystem = {
            // Dapatkan data users dari localStorage
            getUsers: function() {
                return JSON.parse(localStorage.getItem('bloomifyUsers')) || [];
            },
            
            // Simpan data users ke localStorage
            saveUsers: function(users) {
                localStorage.setItem('bloomifyUsers', JSON.stringify(users));
            },
            
            // Dapatkan user yang sedang login
            getCurrentUser: function() {
                return JSON.parse(localStorage.getItem('bloomifyCurrentUser')) || null;
            },
            
            // Set user yang sedang login
            setCurrentUser: function(user) {
                localStorage.setItem('bloomifyCurrentUser', JSON.stringify(user));
            },
            
            // Logout user
            logout: function() {
                localStorage.removeItem('bloomifyCurrentUser');
                return true;
            },
            
            // Cek apakah user sudah login
            isLoggedIn: function() {
                return this.getCurrentUser() !== null;
            },
            
            // Login user
            login: function(email, password) {
                const users = this.getUsers();
                const user = users.find(u => u.email === email && u.password === password);
                
                if (user) {
                    // Jangan simpan password di currentUser untuk keamanan
                    const { password, ...userWithoutPassword } = user;
                    this.setCurrentUser(userWithoutPassword);
                    return { success: true, user: userWithoutPassword };
                } else {
                    return { success: false, message: 'Email atau password salah' };
                }
            },
            
            // Register user baru
            register: function(name, email, password, confirmPassword) {
                // Validasi
                if (password !== confirmPassword) {
                    return { success: false, message: 'Konfirmasi password tidak sesuai' };
                }
                
                if (password.length < 6) {
                    return { success: false, message: 'Password harus minimal 6 karakter' };
                }
                
                const users = this.getUsers();
                
                // Cek apakah email sudah terdaftar
                if (users.find(u => u.email === email)) {
                    return { success: false, message: 'Email sudah terdaftar' };
                }
                
                // Buat user baru
                const newUser = {
                    id: Date.now().toString(),
                    name: name,
                    email: email,
                    password: password, // Dalam aplikasi nyata, password harus di-hash
                    profile: {
                        phone: '',
                        address: '',
                        birthdate: '',
                        gender: ''
                    },
                    settings: {
                        emailNotifications: true,
                        smsNotifications: false
                    },
                    createdAt: new Date().toISOString()
                };
                
                // Tambahkan user baru
                users.push(newUser);
                this.saveUsers(users);
                
                // Login otomatis setelah register
                const { password: pwd, ...userWithoutPassword } = newUser;
                this.setCurrentUser(userWithoutPassword);
                
                return { success: true, user: userWithoutPassword };
            },
            
            // Update profil user
            updateProfile: function(profileData) {
                const currentUser = this.getCurrentUser();
                if (!currentUser) return { success: false, message: 'User belum login' };
                
                const users = this.getUsers();
                const userIndex = users.findIndex(u => u.id === currentUser.id);
                
                if (userIndex === -1) return { success: false, message: 'User tidak ditemukan' };
                
                // Update data profil
                users[userIndex].profile = { ...users[userIndex].profile, ...profileData };
                this.saveUsers(users);
                
                // Update current user
                const updatedUser = { ...currentUser, profile: users[userIndex].profile };
                this.setCurrentUser(updatedUser);
                
                return { success: true, user: updatedUser };
            },
            
            // Update pengaturan user
            updateSettings: function(settingsData) {
                const currentUser = this.getCurrentUser();
                if (!currentUser) return { success: false, message: 'User belum login' };
                
                const users = this.getUsers();
                const userIndex = users.findIndex(u => u.id === currentUser.id);
                
                if (userIndex === -1) return { success: false, message: 'User tidak ditemukan' };
                
                // Update pengaturan
                users[userIndex].settings = { ...users[userIndex].settings, ...settingsData };
                this.saveUsers(users);
                
                // Update current user
                const updatedUser = { ...currentUser, settings: users[userIndex].settings };
                this.setCurrentUser(updatedUser);
                
                return { success: true, user: updatedUser };
            },
            
            // Hitung persentase kelengkapan profil
            getProfileCompletion: function() {
                const currentUser = this.getCurrentUser();
                if (!currentUser) return 0;
                
                const profile = currentUser.profile || {};
                let completedFields = 0;
                const totalFields = 4; // phone, address, birthdate, gender
                
                if (profile.phone && profile.phone.trim() !== '') completedFields++;
                if (profile.address && profile.address.trim() !== '') completedFields++;
                if (profile.birthdate && profile.birthdate.trim() !== '') completedFields++;
                if (profile.gender && profile.gender.trim() !== '') completedFields++;
                
                return Math.round((completedFields / totalFields) * 100);
            }
        };

        // Fungsi untuk menampilkan modal auth
        function showAuthModal() {
            document.getElementById('authModal').style.display = 'flex';
            showLoginForm(); // Tampilkan form login secara default
        }

        // Fungsi untuk menutup modal auth
        function closeAuthModal() {
            document.getElementById('authModal').style.display = 'none';
            // Reset form
            document.getElementById('loginForm').reset();
            document.getElementById('registerForm').reset();
        }

        // Fungsi untuk menampilkan form login
        function showLoginForm() {
            document.getElementById('loginTab').classList.add('active');
            document.getElementById('registerTab').classList.remove('active');
            document.getElementById('loginForm').classList.add('active');
            document.getElementById('registerForm').classList.remove('active');
            document.getElementById('authModalTitle').textContent = 'Masuk ke Akun Bloomify';
        }

        // Fungsi untuk menampilkan form register
        function showRegisterForm() {
            document.getElementById('registerTab').classList.add('active');
            document.getElementById('loginTab').classList.remove('active');
            document.getElementById('registerForm').classList.add('active');
            document.getElementById('loginForm').classList.remove('active');
            document.getElementById('authModalTitle').textContent = 'Daftar Akun Bloomify';
        }

        // Fungsi untuk memuat data profil ke form
        function loadProfileData() {
            const currentUser = authSystem.getCurrentUser();
            
            if (currentUser) {
                // Tampilkan data user
                document.getElementById('profileName').value = currentUser.name || '';
                document.getElementById('profileEmail').value = currentUser.email || '';
                
                // Tampilkan data profil
                const profile = currentUser.profile || {};
                document.getElementById('profilePhone').value = profile.phone || '';
                document.getElementById('profileAddress').value = profile.address || '';
                document.getElementById('profileBirthdate').value = profile.birthdate || '';
                document.getElementById('profileGender').value = profile.gender || '';
                
                // Tampilkan pengaturan
                const settings = currentUser.settings || {};
                document.getElementById('emailNotifications').checked = settings.emailNotifications || false;
                document.getElementById('smsNotifications').checked = settings.smsNotifications || false;
                
                // Update UI berdasarkan status login
                updateProfileUI(currentUser);
            }
        }

        // Fungsi untuk memperbarui UI profil berdasarkan status login
        function updateProfileUI(user) {
            const profileCompletion = authSystem.getProfileCompletion();
            
            // Update header profil
            const profileHeader = document.querySelector('.profile-header');
            if (profileHeader) {
                profileHeader.innerHTML = `
                    <div style="display: flex; align-items: center;">
                        <div class="profile-avatar">
                            <i class="fas fa-user"></i>
                        </div>
                        <div class="profile-info">
                            <h3>${user.name}</h3>
                            <p>${user.email}</p>
                        </div>
                    </div>
                    <button class="btn btn-secondary" id="logoutBtn">Keluar</button>
                `;
            }
            
            // Update status kelengkapan profil
            const profileStatus = document.querySelector('.profile-status');
            if (profileStatus) {
                profileStatus.innerHTML = `
                    <div class="profile-status-icon">
                        <i class="fas fa-user-check"></i>
                    </div>
                    <div class="profile-status-text">
                        <h4>Kelengkapan Profil</h4>
                        <p>Lengkapi profil Anda untuk pengalaman berbelanja yang lebih baik</p>
                        <div class="profile-completion">
                            <div class="completion-bar">
                                <div class="completion-progress" style="width: ${profileCompletion}%"></div>
                            </div>
                            <div class="completion-text">${profileCompletion}% lengkap</div>
                        </div>
                    </div>
                `;
            }
        }

        // Mobile Menu Toggle
        document.getElementById('mobileMenuBtn').addEventListener('click', function() {
            document.getElementById('mainNav').classList.toggle('active');
        });

        // Testimonial Slider
        const testimonialTrack = document.getElementById('testimonialTrack');
        const testimonialDots = document.querySelectorAll('.testimonial-dot');
        let currentSlide = 0;

        function showSlide(slideIndex) {
            testimonialTrack.style.transform = `translateX(-${slideIndex * 100}%)`;
            
            // Update active dot
            testimonialDots.forEach(dot => dot.classList.remove('active'));
            testimonialDots[slideIndex].classList.add('active');
            
            currentSlide = slideIndex;
        }

        // Add click event to dots
        testimonialDots.forEach(dot => {
            dot.addEventListener('click', function() {
                const slideIndex = parseInt(this.getAttribute('data-slide'));
                showSlide(slideIndex);
            });
        });

        // Auto slide every 5 seconds
        setInterval(() => {
            currentSlide = (currentSlide + 1) % testimonialDots.length;
            showSlide(currentSlide);
        }, 5000);

       // DRAG AND DROP FUNCTIONALITY FOR MASCOT - YANG SUDAH DIPERBAIKI
        const mascot = document.getElementById('bloomifyMascot');
        let isDraggingMascot = false; // Ganti nama variabel untuk menghindari konflik
        let dragStartX, dragStartY;
        let initialX = 0, initialY = 0;
        let xOffset = 0, yOffset = 0;
        const DRAG_THRESHOLD = 5;

        // Load saved position
        function loadMascotPosition() {
            const savedPosition = localStorage.getItem('mascotPosition');
            if (savedPosition) {
                const position = JSON.parse(savedPosition);
                xOffset = position.x;
                yOffset = position.y;
                setTranslate(position.x, position.y, mascot);
            } else {
                // Posisi default jika tidak ada yang tersimpan
                setTranslate(0, 0, mascot);
            }
        }

        // Save position to localStorage
        function saveMascotPosition() {
            const position = {
                x: xOffset,
                y: yOffset
            };
            localStorage.setItem('mascotPosition', JSON.stringify(position));
        }

        // Set position
        function setTranslate(xPos, yPos, el) {
            el.style.transform = `translate(${xPos}px, ${yPos}px)`;
        }

        // Drag start function
        function dragStart(e) {
            if (e.type === "touchstart") {
                dragStartX = e.touches[0].clientX;
                dragStartY = e.touches[0].clientY;
                initialX = dragStartX - xOffset;
                initialY = dragStartY - yOffset;
            } else {
                dragStartX = e.clientX;
                dragStartY = e.clientY;
                initialX = dragStartX - xOffset;
                initialY = dragStartY - yOffset;
            }

            isDraggingMascot = true; // Gunakan variabel yang baru
            mascot.classList.add('dragging');
            
            e.preventDefault();
        }

        // Drag end function - YANG SUDAH DIUBAH
        function dragEnd(e) {
            if (!isDraggingMascot) return;
            
            isDraggingMascot = false;
            mascot.classList.remove('dragging');
            
            saveMascotPosition();
            
            let dragEndX, dragEndY;
            
            if (e.type === "touchend") {
                dragEndX = e.changedTouches[0].clientX;
                dragEndY = e.changedTouches[0].clientY;
            } else {
                dragEndX = e.clientX;
                dragEndY = e.clientY;
            }
            
            const dragDistance = Math.sqrt(
                Math.pow(dragEndX - dragStartX, 2) + 
                Math.pow(dragEndY - dragStartY, 2)
            );
            
            // DIUBAH: dari showEducationPage() ke showVoucherPage()
            if (dragDistance < DRAG_THRESHOLD) {
                showVoucherPage();
            }
        }

        // Drag function
        function drag(e) {
            if (!isDraggingMascot) return;
            
            e.preventDefault();
            
            let currentX, currentY;
            
            if (e.type === "touchmove") {
                currentX = e.touches[0].clientX - initialX;
                currentY = e.touches[0].clientY - initialY;
            } else {
                currentX = e.clientX - initialX;
                currentY = e.clientY - initialY;
            }

            xOffset = currentX;
            yOffset = currentY;
            
            setTranslate(currentX, currentY, mascot);
        }

        // Add event listeners for mascot
        mascot.addEventListener("mousedown", dragStart);
        document.addEventListener("mouseup", dragEnd);
        document.addEventListener("mousemove", drag);

        mascot.addEventListener("touchstart", dragStart, { passive: false });
        document.addEventListener("touchend", dragEnd);
        document.addEventListener("touchmove", drag, { passive: false });

        // Load saved position on page load
        window.addEventListener('DOMContentLoaded', loadMascotPosition);

        // TAMBAHKAN: Event listener untuk klik langsung pada maskot
        mascot.addEventListener("click", function(e) {
            // Hanya trigger jika bukan bagian dari drag operation
            if (!isDraggingMascot) {
                showVoucherPage();
            }
        });

        // Fungsi untuk update counter di navbar
        function updateNavCounters() {
            const cartCount = Object.keys(cart).length;
            const wishlistCount = Object.keys(wishlist).length;
            
            document.querySelector('.cart-counter').textContent = cartCount;
            document.querySelector('.wishlist-counter').textContent = wishlistCount;
        }

        // Fungsi untuk menampilkan notifikasi wishlist
        function showWishlistNotification(productName, isAdded) {
            const notification = document.getElementById('wishlistNotification');
            const title = document.getElementById('wishlistNotificationTitle');
            const message = document.getElementById('wishlistNotificationMessage');
            
            if (isAdded) {
                title.textContent = 'Produk Ditambahkan ke Wishlist';
                message.textContent = `${productName} telah berhasil ditambahkan ke wishlist Anda`;
            } else {
                title.textContent = 'Produk Dihapus dari Wishlist';
                message.textContent = `${productName} telah dihapus dari wishlist Anda`;
            }
            
            notification.classList.add('show');
            
            // Auto hide setelah 3 detik
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }

        // Fungsi untuk menutup notifikasi wishlist
        function closeWishlistNotification() {
            document.getElementById('wishlistNotification').classList.remove('show');
        }

        // Fungsi untuk menampilkan modal tambah ke keranjang
        function showAddToCartModal(productId) {
            const product = products[productId];
            if (!product) return;
            
            currentProductId = productId;
            selectedColor = product.colors[0];
            selectedSize = product.sizes[0];
            modalQuantity = 1;
            
            // Update konten modal
            document.getElementById('modalImage').innerHTML = `<img src="${product.image}" alt="${product.name}">`;
            document.getElementById('modalProductName').textContent = product.name;
            
            let priceText = `Rp ${product.price.toLocaleString()}`;
            if (product.originalPrice) {
                priceText += ` <span style="text-decoration: line-through; color: #999; font-size: 1rem; margin-left: 10px;">Rp ${product.originalPrice.toLocaleString()}</span>`;
            }
            document.getElementById('modalProductPrice').innerHTML = priceText;
            
            // Update opsi warna
            const colorOptions = document.getElementById('colorOptions');
            colorOptions.innerHTML = '';
            product.colors.forEach(color => {
                const button = document.createElement('button');
                button.className = 'option-btn';
                if (color === selectedColor) button.classList.add('selected');
                button.textContent = color;
                button.addEventListener('click', () => {
                    document.querySelectorAll('#colorOptions .option-btn').forEach(btn => btn.classList.remove('selected'));
                    button.classList.add('selected');
                    selectedColor = color;
                });
                colorOptions.appendChild(button);
            });
            
            // Update opsi ukuran
            const sizeOptions = document.getElementById('sizeOptions');
            sizeOptions.innerHTML = '';
            product.sizes.forEach(size => {
                const button = document.createElement('button');
                button.className = 'option-btn';
                if (size === selectedSize) button.classList.add('selected');
                button.textContent = size;
                button.addEventListener('click', () => {
                    document.querySelectorAll('#sizeOptions .option-btn').forEach(btn => btn.classList.remove('selected'));
                    button.classList.add('selected');
                    selectedSize = size;
                });
                sizeOptions.appendChild(button);
            });
            
            // Update info stok
            document.getElementById('stockInfo').textContent = `Stok: ${product.stock} tersedia`;
            
            // Update quantity
            document.getElementById('modalQuantity').textContent = modalQuantity;
            
            // Tampilkan modal
            document.getElementById('addToCartModal').style.display = 'flex';
        }

        // Fungsi untuk menutup modal
        function closeModal() {
            document.getElementById('addToCartModal').style.display = 'none';
        }

        // Fungsi untuk menambah item ke keranjang dari modal
        function addToCartFromModal() {
            if (!currentProductId) return;
            
            const product = products[currentProductId];
            const cartId = `${currentProductId}-${selectedColor}-${selectedSize}`;
            
            if (!cart[cartId]) {
                cart[cartId] = {
                    ...product,
                    quantity: modalQuantity,
                    selectedColor: selectedColor,
                    selectedSize: selectedSize,
                    cartId: cartId
                };
                
                // Simpan ke localStorage
                localStorage.setItem('bloomifyCart', JSON.stringify(cart));
                
                // Update counter
                updateNavCounters();
                
                // Tampilkan notifikasi
                showNotification('Produk berhasil ditambahkan ke keranjang!');
                
                // Tutup modal
                closeModal();
            }
        }

        // Fungsi untuk menambah/ menghapus item dari wishlist
        function toggleWishlist(productId) {
            const product = products[productId];
            
            if (wishlist[productId]) {
                delete wishlist[productId];
                document.querySelectorAll(`.wishlist-btn[data-product-id="${productId}"]`).forEach(btn => {
                    btn.innerHTML = '<i class="far fa-heart"></i>';
                    btn.classList.remove('active');
                });
                // Tampilkan notifikasi menghapus dari wishlist
                showWishlistNotification(product.name, false);
            } else {
                wishlist[productId] = products[productId];
                document.querySelectorAll(`.wishlist-btn[data-product-id="${productId}"]`).forEach(btn => {
                    btn.innerHTML = '<i class="fas fa-heart"></i>';
                    btn.classList.add('active');
                });
                // Tampilkan notifikasi menambah ke wishlist
                showWishlistNotification(product.name, true);
            }
            
            // Simpan ke localStorage
            localStorage.setItem('bloomifyWishlist', JSON.stringify(wishlist));
            
            // Update counter
            updateNavCounters();
        }

        // Fungsi untuk menambah/ menghapus item edukasi dari wishlist
        function toggleEducationWishlist(productId) {
            const product = educationProducts[productId];
            
            if (wishlist[productId]) {
                delete wishlist[productId];
                document.querySelectorAll(`.btn-wishlist-edu[data-id="${productId}"]`).forEach(btn => {
                    btn.innerHTML = '<i class="far fa-heart"></i>';
                    btn.classList.remove('active');
                });
                // Tampilkan notifikasi menghapus dari wishlist
                showWishlistNotification(product.name, false);
            } else {
                wishlist[productId] = educationProducts[productId];
                document.querySelectorAll(`.btn-wishlist-edu[data-id="${productId}"]`).forEach(btn => {
                    btn.innerHTML = '<i class="fas fa-heart"></i>';
                    btn.classList.add('active');
                });
                // Tampilkan notifikasi menambah ke wishlist
                showWishlistNotification(product.name, true);
            }
            
            // Simpan ke localStorage
            localStorage.setItem('bloomifyWishlist', JSON.stringify(wishlist));
            
            // Update counter
            updateNavCounters();
        }

        // Fungsi untuk menampilkan notifikasi
        function showNotification(message) {
            // Buat elemen notifikasi
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 30px;
                background: var(--pink-deep);
                color: white;
                padding: 15px 20px;
                border-radius: 10px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 1002;
                font-weight: 500;
                transform: translateX(100%) scale(0.9);
                transition: all 0.5s cubic-bezier(0.68, -0.55, 0.27, 1.55);
                opacity: 0;
            `;
            notification.textContent = message;
            
            document.body.appendChild(notification);
            
            // Animasi masuk
            setTimeout(() => {
                notification.style.transform = 'translateX(0) scale(1)';
                notification.style.opacity = '1';
            }, 100);
            
            // Animasi keluar setelah 3 detik
            setTimeout(() => {
                notification.style.transform = 'translateX(100%) scale(0.9)';
                notification.style.opacity = '0';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 500);
            }, 3000);
        }

        // Fungsi untuk menampilkan event banner
        function showEventBanner() {
            const today = new Date().toISOString().split('T')[0];
            const event = events.find(e => e.date === today);
            
            if (event) {
                const banner = document.getElementById('eventBanner');
                banner.querySelector('.event-banner-icon').innerHTML = event.icon;
                banner.querySelector('.event-banner-text').textContent = event.message;
                banner.querySelector('.event-banner-promo').textContent = event.promo;
                banner.style.display = 'block';
            }
        }

        // Fungsi untuk menampilkan halaman keranjang
        function showCartPage() {
            document.getElementById('cartPage').style.display = 'block';
            renderCartItems();
        }

        // Fungsi untuk menampilkan halaman wishlist
        function showWishlistPage() {
            document.getElementById('wishlistPage').style.display = 'block';
            renderWishlistItems();
        }

        function showVoucherPage() {
        closeAllPages();
        document.getElementById('voucherPage').style.display = 'block';
        renderVouchers();
        }

        // Fungsi untuk menampilkan halaman edukasi
        function showEducationPage() {
            document.getElementById('educationPage').style.display = 'block';
        }

        // Fungsi untuk menampilkan halaman semua produk
        function showAllProductsPage() {
            document.getElementById('productsPage').style.display = 'block';
            renderAllProducts();
        }

        // FUNGSI BARU: Menampilkan halaman kategori berdasarkan kode kategori
        function showCategoryPage(categoryCode) {
            closeAllPages();
            
            switch(categoryCode) {
                case 'buket':
                    document.getElementById('categoryBuketPage').style.display = 'block';
                    renderCategoryProducts(categoryCode, 'buketProductsGrid');
                    break;
                case 'potong':
                    document.getElementById('categoryPotongPage').style.display = 'block';
                    renderCategoryProducts(categoryCode, 'potongProductsGrid');
                    break;
                case 'rangkaian':
                    document.getElementById('categoryRangkaianPage').style.display = 'block';
                    renderCategoryProducts(categoryCode, 'rangkaianProductsGrid');
                    break;
                case 'hias':
                    document.getElementById('categoryHiasPage').style.display = 'block';
                    renderCategoryProducts(categoryCode, 'hiasProductsGrid');
                    break;
            }
        }

        // FUNGSI BARU: Merender produk berdasarkan kategori
        function renderCategoryProducts(categoryCode, gridId) {
            const productsGrid = document.getElementById(gridId);
            productsGrid.innerHTML = '';
            
            // Filter produk berdasarkan kategori
            const categoryProducts = Object.keys(products)
                .filter(key => products[key].category === categoryCode)
                .map(key => ({ ...products[key], id: key }));
            
            categoryProducts.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="product-info">
                        <div class="product-category">${getCategoryName(product.category)}</div>
                        <h3 class="product-name">${product.name}</h3>
                        <div class="product-price">
                            <span class="current-price">Rp ${product.price.toLocaleString()}</span>
                            ${product.originalPrice ? `<span class="original-price">Rp ${product.originalPrice.toLocaleString()}</span>` : ''}
                        </div>
                        <div class="product-actions">
                            <button class="btn btn-primary btn-add-to-cart" data-product-id="${product.id}">Tambah ke Keranjang</button>
                            <button class="btn btn-buy-now" data-product-id="${product.id}">Beli Sekarang</button>
                            <button class="wishlist-btn ${wishlist[product.id] ? 'active' : ''}" data-product-id="${product.id}">${wishlist[product.id] ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>'}</button>
                        </div>
                    </div>
                `;
                productsGrid.appendChild(productCard);
            });
            
            // Update jumlah produk
            const countElementId = gridId.replace('ProductsGrid', 'ProductsCount');
            document.getElementById(countElementId).textContent = `Menampilkan ${categoryProducts.length} produk`;
        }

        // FUNGSI BARU: Scroll ke bagian hero (beranda) dengan efek smooth
        function scrollToHome() {
            // Tutup semua halaman jika terbuka
            closeAllPages();
            
            // Tutup mobile menu jika terbuka
            document.getElementById('mainNav').classList.remove('active');
            
            // Dapatkan elemen hero
            const heroSection = document.getElementById('heroSection');
            if (heroSection) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const elementPosition = heroSection.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - headerHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }

        // FUNGSI BARU: Scroll ke bagian kategori di halaman home
        function scrollToCategories() {
            const categoriesSection = document.getElementById('categoriesSection');
            if (categoriesSection) {
                // Tutup semua halaman jika terbuka
                closeAllPages();
                
                // Tutup mobile menu jika terbuka
                document.getElementById('mainNav').classList.remove('active');
                
                // Scroll ke bagian kategori dengan offset untuk header
                const headerHeight = document.querySelector('header').offsetHeight;
                const elementPosition = categoriesSection.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - headerHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }

        // FUNGSI BARU: Menutup semua halaman
        function closeAllPages() {
            document.querySelectorAll('.page').forEach(page => {
                page.style.display = 'none';
            });
        }

        // FUNGSI BARU: Filter dan sorting produk
        function applyFiltersAndSort() {
            const sortBy = document.getElementById('sortBy').value;
            const filterCategory = document.getElementById('filterCategory').value;
            
            // Ambil semua produk
            let filteredProducts = Object.keys(products).map(key => {
                return { ...products[key], id: key };
            });
            
            // Filter berdasarkan kategori
            if (filterCategory !== 'all') {
                filteredProducts = filteredProducts.filter(product => product.category === filterCategory);
            }
            
            // Sortir produk
            switch(sortBy) {
                case 'price-low':
                    filteredProducts.sort((a, b) => a.price - b.price);
                    break;
                case 'price-high':
                    filteredProducts.sort((a, b) => b.price - a.price);
                    break;
                case 'name':
                    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                    break;
                default:
                    // Default: urutan asli (id produk)
                    filteredProducts.sort((a, b) => parseInt(a.id) - parseInt(b.id));
            }
            
            // Perbarui tampilan produk
            renderFilteredProducts(filteredProducts);
        }

        // FUNGSI BARU: Merender produk yang sudah difilter dan diurutkan
        function renderFilteredProducts(productsArray) {
            const productsGrid = document.getElementById('allProductsGrid');
            productsGrid.innerHTML = '';
            
            productsArray.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="product-info">
                        <div class="product-category">${getCategoryName(product.category)}</div>
                        <h3 class="product-name">${product.name}</h3>
                        <div class="product-price">
                            <span class="current-price">Rp ${product.price.toLocaleString()}</span>
                            ${product.originalPrice ? `<span class="original-price">Rp ${product.originalPrice.toLocaleString()}</span>` : ''}
                        </div>
                        <div class="product-actions">
                            <button class="btn btn-primary btn-add-to-cart" data-product-id="${product.id}">Tambah ke Keranjang</button>
                            <button class="btn btn-buy-now" data-product-id="${product.id}">Beli Sekarang</button>
                            <button class="wishlist-btn ${wishlist[product.id] ? 'active' : ''}" data-product-id="${product.id}">${wishlist[product.id] ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>'}</button>
                        </div>
                    </div>
                `;
                productsGrid.appendChild(productCard);
            });
            
            // Update jumlah produk
            document.getElementById('productsCount').textContent = `Menampilkan ${productsArray.length} produk`;
        }

        // Fungsi untuk merender item keranjang dengan seleksi
function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    cartItemsContainer.innerHTML = '';
    
    if (Object.keys(cart).length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-state">
                <div class="sad-mascot">
                    <div class="sad-mascot-body">
                        <div class="sad-mascot-face">
                            <div class="sad-mascot-eyes">
                                <div class="sad-mascot-eye"></div>
                                <div class="sad-mascot-eye"></div>
                            </div>
                            <div class="sad-mascot-mouth"></div>
                        </div>
                        <div class="sad-mascot-tear"></div>
                    </div>
                </div>
                <h3>Keranjang belanja Anda masih kosong</h3>
                <p>Yuk, isi keranjang belanja Anda dengan bunga-bunga cantik untuk momen spesial!</p>
                <a href="#" class="btn btn-primary nav-all-products">Mulai Belanja</a>
            </div>
        `;
        
        // Sembunyikan header seleksi dan tombol checkout jika keranjang kosong
        document.getElementById('cartHeader').style.display = 'none';
        document.getElementById('cartCheckoutBtn').innerHTML = '';
        return;
    }
    
    // Tampilkan header seleksi
    document.getElementById('cartHeader').style.display = 'flex';
    
    // Hitung total dan item terpilih
    let totalSelected = 0;
    let totalPrice = 0;
    
    Object.keys(cart).forEach(cartId => {
        const item = cart[cartId];
        const itemTotal = item.price * item.quantity;
        const isSelected = item.selected || false;
        
        if (isSelected) {
            totalSelected++;
            totalPrice += itemTotal;
        }
        
        const itemElement = document.createElement('div');
        itemElement.className = `cart-item ${isSelected ? 'selected' : ''}`;
        itemElement.innerHTML = `
            <div class="cart-item-select">
                <div class="cart-select-checkbox ${isSelected ? 'checked' : ''}" data-cart-id="${cartId}"></div>
            </div>
            <div class="item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="item-details">
                <div class="item-name">${item.name}</div>
                <div class="item-price">Rp ${item.price.toLocaleString()}</div>
                <div class="item-variants">
                    <small>Warna: ${item.selectedColor} | Ukuran: ${item.selectedSize}</small>
                </div>
            </div>
            <div class="item-actions">
                <div class="quantity-control">
                    <button class="quantity-btn minus" data-cart-id="${cartId}">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn plus" data-cart-id="${cartId}">+</button>
                </div>
                <button class="remove-btn" data-cart-id="${cartId}">✕</button>
            </div>
        `;
        cartItemsContainer.appendChild(itemElement);
    });
    
    // Update summary dan tombol checkout
    updateCartSummary(totalSelected, totalPrice);
}

// Fungsi untuk update summary keranjang
function updateCartSummary(selectedCount, totalPrice) {
    const summaryElement = document.getElementById('cartTotalSummary');
    const checkoutBtn = document.getElementById('cartCheckoutBtn');
    
    if (selectedCount > 0) {
        const shippingCost = 15000;
        const finalTotal = totalPrice + shippingCost;
        
        summaryElement.innerHTML = `
            <div class="cart-summary-row">
                <span>Item Terpilih:</span>
                <span>${selectedCount} produk</span>
            </div>
            <div class="cart-summary-row">
                <span>Subtotal:</span>
                <span>Rp ${totalPrice.toLocaleString()}</span>
            </div>
            <div class="cart-summary-row">
                <span>Biaya Pengiriman:</span>
                <span>Rp ${shippingCost.toLocaleString()}</span>
            </div>
            <div class="cart-summary-row final">
                <span>Total:</span>
                <span>Rp ${finalTotal.toLocaleString()}</span>
            </div>
        `;
        summaryElement.classList.add('active');
        
        checkoutBtn.innerHTML = `
            <button class="btn btn-primary" id="checkoutSelectedItems">Checkout ${selectedCount} Item</button>
        `;
    } else {
        summaryElement.classList.remove('active');
        checkoutBtn.innerHTML = `
            <button class="btn btn-primary" disabled>Pilih Item untuk Checkout</button>
        `;
    }
}

// Fungsi untuk toggle seleksi item
function toggleCartItemSelection(cartId) {
    if (cart[cartId]) {
        cart[cartId].selected = !cart[cartId].selected;
        localStorage.setItem('bloomifyCart', JSON.stringify(cart));
        renderCartItems();
    }
}

// Fungsi untuk seleksi semua item
function selectAllCartItems() {
    Object.keys(cart).forEach(cartId => {
        cart[cartId].selected = true;
    });
    localStorage.setItem('bloomifyCart', JSON.stringify(cart));
    renderCartItems();
}

// Fungsi untuk batal seleksi semua item
function unselectAllCartItems() {
    Object.keys(cart).forEach(cartId => {
        cart[cartId].selected = false;
    });
    localStorage.setItem('bloomifyCart', JSON.stringify(cart));
    renderCartItems();
}

        // Fungsi untuk merender item wishlist
        function renderWishlistItems() {
            const wishlistItemsContainer = document.getElementById('wishlistItems');
            wishlistItemsContainer.innerHTML = '';
            
            if (Object.keys(wishlist).length === 0) {
                wishlistItemsContainer.innerHTML = `
                    <div class="empty-state">
                        <div class="sad-mascot">
                            <div class="sad-mascot-body">
                                <div class="sad-mascot-face">
                                    <div class="sad-mascot-eyes">
                                        <div class="sad-mascot-eye"></div>
                                        <div class="sad-mascot-eye"></div>
                                    </div>
                                    <div class="sad-mascot-mouth"></div>
                                </div>
                                <div class="sad-mascot-tear"></div>
                            </div>
                        </div>
                        <h3>Wishlist Anda masih kosong</h3>
                        <p>Tambahkan bunga favorit Anda ke wishlist untuk menyimpannya nanti!</p>
                        <a href="#" class="btn btn-primary nav-all-products">Jelajahi Produk</a>
                    </div>
                `;
                return;
            }
            
            Object.keys(wishlist).forEach(productId => {
                const item = wishlist[productId];
                const itemElement = document.createElement('div');
                itemElement.className = 'wishlist-item';
                itemElement.innerHTML = `
                    <div class="item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="item-details">
                        <div class="item-name">${item.name}</div>
                        <div class="item-price">Rp ${item.price.toLocaleString()}</div>
                    </div>
                    <div class="item-actions">
                        <button class="btn btn-primary add-to-cart-from-wishlist" data-product-id="${productId}">Tambah ke Keranjang</button>
                        <button class="remove-btn" data-product-id="${productId}">✕</button>
                    </div>
                `;
                wishlistItemsContainer.appendChild(itemElement);
            });
        }

        // Fungsi untuk mendapatkan nama kategori dari kode
        function getCategoryName(categoryCode) {
            const categoryNames = {
                'buket': 'Buket Bunga',
                'potong': 'Bunga Potong',
                'rangkaian': 'Rangkaian Bunga',
                'hias': 'Tanaman Hias'
            };
            return categoryNames[categoryCode] || 'Kategori';
        }

        // Fungsi untuk merender semua produk
        function renderAllProducts() {
            // Panggil fungsi filter dan sortir untuk menampilkan produk dengan filter default
            applyFiltersAndSort();
        }

        // Fungsi untuk memuat data profil ke form
        function loadProfileData() {
            const currentUser = authSystem.getCurrentUser();
            
            if (currentUser) {
                // Tampilkan data user
                document.getElementById('profileName').value = currentUser.name || '';
                document.getElementById('profileEmail').value = currentUser.email || '';
                
                // Tampilkan data profil
                const profile = currentUser.profile || {};
                document.getElementById('profilePhone').value = profile.phone || '';
                document.getElementById('profileAddress').value = profile.address || '';
                document.getElementById('profileBirthdate').value = profile.birthdate || '';
                document.getElementById('profileGender').value = profile.gender || '';
                
                // Tampilkan pengaturan
                const settings = currentUser.settings || {};
                document.getElementById('emailNotifications').checked = settings.emailNotifications || false;
                document.getElementById('smsNotifications').checked = settings.smsNotifications || false;
                
                // Update UI berdasarkan status login
                updateProfileUI(currentUser);
            }
        }

        // Fungsi untuk menyimpan data profil
        function saveProfileData() {
            const currentUser = authSystem.getCurrentUser();
            if (!currentUser) {
                showNotification('Silakan login terlebih dahulu');
                return;
            }
            
            const profileData = {
                phone: document.getElementById('profilePhone').value,
                address: document.getElementById('profileAddress').value,
                birthdate: document.getElementById('profileBirthdate').value,
                gender: document.getElementById('profileGender').value
            };
            
            const result = authSystem.updateProfile(profileData);
            
            if (result.success) {
                showNotification('Profil berhasil disimpan!');
                loadProfileData(); // Refresh data
            } else {
                showNotification(result.message);
            }
        }

        // Fungsi untuk merender riwayat pembelian
        function renderPurchaseHistory() {
            const historyContainer = document.getElementById('purchaseHistory');
            historyContainer.innerHTML = '';
            
            if (purchaseHistory.length === 0) {
                historyContainer.innerHTML = `
                    <div class="empty-state" style="padding: 40px 20px; text-align: center;">
                        <div class="sad-mascot" style="width: 80px; height: 80px; margin: 0 auto 20px;">
                            <div class="sad-mascot-body">
                                <div class="sad-mascot-face">
                                    <div class="sad-mascot-eyes">
                                        <div class="sad-mascot-eye"></div>
                                        <div class="sad-mascot-eye"></div>
                                    </div>
                                    <div class="sad-mascot-mouth"></div>
                                </div>
                                <div class="sad-mascot-tear"></div>
                            </div>
                        </div>
                        <h4 style="color: #666; margin-bottom: 10px;">Belum ada riwayat pembelian</h4>
                        <p style="color: #888;">Mulai berbelanja untuk melihat riwayat pembelian Anda di sini.</p>
                        <a href="#" class="btn btn-primary nav-all-products" style="margin-top: 15px;">Mulai Belanja</a>
                    </div>
                `;
                return;
            }
            
            purchaseHistory.forEach(purchase => {
                const purchaseElement = document.createElement('div');
                purchaseElement.className = 'purchase-item';
                purchaseElement.innerHTML = `
                    <div class="purchase-image">
                        <img src="${purchase.image}" alt="${purchase.productName}">
                    </div>
                    <div class="purchase-details">
                        <div class="purchase-name">${purchase.productName}</div>
                        <div class="purchase-date">Dibeli pada: ${formatDate(purchase.date)}</div>
                        <div class="purchase-status">Status: ${purchase.status}</div>
                    </div>
                    <div class="purchase-price">Rp ${purchase.price.toLocaleString()}</div>
                `;
                historyContainer.appendChild(purchaseElement);
            });
        }

        // Fungsi untuk memformat tanggal
        function formatDate(dateString) {
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            return new Date(dateString).toLocaleDateString('id-ID', options);
        }

        // Fungsi untuk menampilkan halaman profil
        function showProfilePage() {
            if (!authSystem.isLoggedIn()) {
                showAuthModal();
                return;
            }
            
            document.getElementById('profilePage').style.display = 'block';
            loadProfileData();
            renderPurchaseHistory();
        }

        // FUNGSI UNTUK TOMBOL BELI SEKARANG - DIPERBARUI
        function handleBuyNow(productId) {
            const product = products[productId];
            if (!product) return;
            
            // Tentukan opsi default
            const selectedColor = product.colors[0];
            const selectedSize = product.sizes[0];
            const quantity = 1;
            
            const cartId = `${productId}-${selectedColor}-${selectedSize}`;
            
            // Tambahkan produk ke keranjang
            if (!cart[cartId]) {
                cart[cartId] = {
                    ...product,
                    quantity: quantity,
                    selectedColor: selectedColor,
                    selectedSize: selectedSize,
                    cartId: cartId
                };
            } else {
                cart[cartId].quantity += quantity;
            }
            
            // Simpan ke localStorage
            localStorage.setItem('bloomifyCart', JSON.stringify(cart));
            
            // Update counter
            updateNavCounters();
            
            // Tampilkan notifikasi
            showNotification('Produk berhasil ditambahkan ke keranjang!');
            
            // Tampilkan halaman konfirmasi pesanan
            setTimeout(() => {
                showOrderConfirmationPage([cartId]);
            }, 1000);
        }

        // FUNGSI BARU: Menampilkan halaman produk kesehatan berdasarkan kategori
        function showHealthCategoryPage(category) {
            closeAllPages();
            
            switch(category) {
                case 'mental':
                    document.getElementById('healthMentalPage').style.display = 'block';
                    renderHealthProducts(category, 'mentalProductsGrid');
                    break;
                case 'aromatherapy':
                    document.getElementById('healthAromatherapyPage').style.display = 'block';
                    renderHealthProducts(category, 'aromatherapyProductsGrid');
                    break;
                case 'physical':
                    document.getElementById('healthPhysicalPage').style.display = 'block';
                    renderHealthProducts(category, 'physicalProductsGrid');
                    break;
                case 'traditional':
                    document.getElementById('healthTraditionalPage').style.display = 'block';
                    renderHealthProducts(category, 'traditionalProductsGrid');
                    break;
            }
        }

        // FUNGSI BARU: Merender produk kesehatan berdasarkan kategori
        function renderHealthProducts(category, gridId) {
            const productsGrid = document.getElementById(gridId);
            productsGrid.innerHTML = '';
            
            // Filter produk berdasarkan kategori kesehatan
            const categoryProducts = Object.keys(healthProducts)
                .filter(key => healthProducts[key].category === getHealthCategoryName(category))
                .map(key => ({ ...healthProducts[key], id: key }));
            
            categoryProducts.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="product-info">
                        <div class="product-category">${product.category}</div>
                        <h3 class="product-name">${product.name}</h3>
                        <p style="font-size: 0.9rem; color: #666; margin-bottom: 10px;">${product.description}</p>
                        <div class="product-price">
                            <span class="current-price">Rp ${product.price.toLocaleString()}</span>
                        </div>
                        <div class="product-benefits" style="margin-bottom: 15px;">
                            ${product.benefits.map(benefit => `<span style="display: inline-block; background: var(--pink-light); color: var(--pink-deep); padding: 3px 8px; border-radius: 12px; font-size: 0.7rem; margin: 2px;">${benefit}</span>`).join('')}
                        </div>
                        <div class="product-actions">
                            <button class="btn btn-primary btn-add-to-cart-health" data-product-id="${product.id}" data-category="health">Tambah ke Keranjang</button>
                            <button class="btn btn-buy-now btn-buy-now-health" data-product-id="${product.id}" data-category="health">Beli Sekarang</button>
                            <button class="wishlist-btn ${wishlist[product.id] ? 'active' : ''}" data-product-id="${product.id}" data-category="health">
                                ${wishlist[product.id] ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>'}
                            </button>
                        </div>
                    </div>
                `;
                productsGrid.appendChild(productCard);
            });
            
            // Update jumlah produk
            const countElementId = gridId.replace('ProductsGrid', 'ProductsCount');
            document.getElementById(countElementId).textContent = `Menampilkan ${categoryProducts.length} produk`;
        }

        // FUNGSI BARU: Mendapatkan nama kategori kesehatan
        function getHealthCategoryName(categoryCode) {
            const categoryNames = {
                'mental': 'Kesehatan Mental',
                'aromatherapy': 'Aromaterapi',
                'physical': 'Kesehatan Fisik',
                'traditional': 'Pengobatan Tradisional'
            };
            return categoryNames[categoryCode] || 'Kategori Kesehatan';
        }

        // FUNGSI PENCARIAN BARU: Menggunakan overlay
        function showSearchOverlay() {
            document.getElementById('searchOverlay').classList.add('active');
            document.getElementById('searchModalInput').focus();
        }

        function closeSearchOverlay() {
            document.getElementById('searchOverlay').classList.remove('active');
            document.getElementById('searchModalInput').value = '';
            document.getElementById('searchModalResults').innerHTML = `
                <div class="search-modal-empty">
                    <i class="fas fa-search"></i>
                    <p>Ketik di atas untuk mencari produk</p>
                </div>
            `;
        }

        function performSearch(query) {
            if (!query || query.trim() === '') {
                return [];
            }
            
            const searchTerm = query.toLowerCase().trim();
            const allProducts = { ...products, ...healthProducts };
            
            const results = Object.keys(allProducts)
                .filter(key => {
                    const product = allProducts[key];
                    const productName = product.name.toLowerCase();
                    const productCategory = product.category ? product.category.toLowerCase() : '';
                    
                    return productName.includes(searchTerm) || 
                           productCategory.includes(searchTerm) ||
                           (product.description && product.description.toLowerCase().includes(searchTerm));
                })
                .map(key => ({ ...allProducts[key], id: key }));
            
            return results;
        }

        function displaySearchResultsInOverlay(results) {
            const searchResults = document.getElementById('searchModalResults');
            searchResults.innerHTML = '';
            
            if (results.length === 0) {
                searchResults.innerHTML = `
                    <div class="search-modal-empty">
                        <i class="fas fa-search"></i>
                        <p>Tidak ada produk yang ditemukan</p>
                    </div>
                `;
            } else {
                results.slice(0, 8).forEach(product => {
                    const resultItem = document.createElement('div');
                    resultItem.className = 'search-modal-result-item';
                    resultItem.innerHTML = `
                        <div class="search-modal-result-image">
                            <img src="${product.image}" alt="${product.name}">
                        </div>
                        <div class="search-modal-result-info">
                            <div class="search-modal-result-name">${product.name}</div>
                            <div class="search-modal-result-price">Rp ${product.price.toLocaleString()}</div>
                            <div class="search-modal-result-category">${product.category}</div>
                        </div>
                    `;
                    resultItem.addEventListener('click', () => {
                        if (products[product.id]) {
                            // Produk utama
                            showAddToCartModal(product.id);
                        } else {
                            // Produk kesehatan
                            showHealthProductDetails(product.id);
                        }
                        closeSearchOverlay();
                    });
                    searchResults.appendChild(resultItem);
                });
            }
        }

        // Fungsi untuk menampilkan detail produk kesehatan
        function showHealthProductDetails(productId) {
            const product = healthProducts[productId];
            if (!product) return;
            
            // Untuk produk kesehatan, kita langsung tambahkan ke keranjang tanpa modal
            if (!cart[productId]) {
                cart[productId] = {
                    ...product,
                    quantity: 1,
                    selectedColor: 'Default',
                    selectedSize: 'Standard',
                    cartId: productId
                };
                
                // Simpan ke localStorage
                localStorage.setItem('bloomifyCart', JSON.stringify(cart));
                
                // Update counter
                updateNavCounters();
                
                // Tampilkan notifikasi
                showNotification('Produk berhasil ditambahkan ke keranjang!');
            }
        }

        // FUNGSI BARU: Menampilkan halaman konfirmasi pesanan
        function showOrderConfirmationPage(cartIds) {
            closeAllPages();
            document.getElementById('orderConfirmationPage').style.display = 'block';
            
            // Simpan item yang akan dipesan
            currentOrderItems = cartIds.map(id => cart[id]);
            
            // Render item pesanan
            renderOrderConfirmationItems();
        }

        // FUNGSI BARU: Merender item di halaman konfirmasi pesanan
        function renderOrderConfirmationItems() {
            const orderItemsContainer = document.getElementById('confirmationOrderItems');
            orderItemsContainer.innerHTML = '';
            
            let subtotal = 0;
            
            currentOrderItems.forEach(item => {
                const itemTotal = item.price * item.quantity;
                subtotal += itemTotal;
                
                const orderItem = document.createElement('div');
                orderItem.className = 'order-item';
                orderItem.innerHTML = `
                    <div class="order-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="order-item-details">
                        <div class="order-item-name">${item.name}</div>
                        <div class="order-item-variants">${item.selectedColor} | ${item.selectedSize}</div>
                        <div class="order-item-price">Rp ${item.price.toLocaleString()}</div>
                    </div>
                    <div class="order-item-quantity">x${item.quantity}</div>
                `;
                orderItemsContainer.appendChild(orderItem);
            });
            
            // Hitung total
            const shippingCost = 15000; // Biaya pengiriman tetap
            const total = subtotal + shippingCost;
            
            // Render total
            const orderTotalsContainer = document.getElementById('confirmationOrderTotals');
            orderTotalsContainer.innerHTML = `
                <div class="order-total-row">
                    <span>Subtotal:</span>
                    <span>Rp ${subtotal.toLocaleString()}</span>
                </div>
                <div class="order-total-row">
                    <span>Biaya Pengiriman:</span>
                    <span>Rp ${shippingCost.toLocaleString()}</span>
                </div>
                <div class="order-total-row final">
                    <span>Total:</span>
                    <span>Rp ${total.toLocaleString()}</span>
                </div>
            `;
        }

        // FUNGSI BARU: Menampilkan halaman checkout
        function showCheckoutPage() {
            closeAllPages();
            document.getElementById('checkoutPage').style.display = 'block';
            
            // Isi form dengan data profil jika tersedia
            const currentUser = authSystem.getCurrentUser();
            if (currentUser && currentUser.profile) {
                document.getElementById('shippingName').value = currentUser.name || '';
                document.getElementById('shippingPhone').value = currentUser.profile.phone || '';
                document.getElementById('shippingAddress').value = currentUser.profile.address || '';
            }
            
            // Render item pesanan di checkout
            renderCheckoutItems();
        }

        // FUNGSI BARU: Merender item di halaman checkout
        function renderCheckoutItems() {
            const orderItemsContainer = document.getElementById('checkoutOrderItems');
            orderItemsContainer.innerHTML = '';
            
            let subtotal = 0;
            
            currentOrderItems.forEach(item => {
                const itemTotal = item.price * item.quantity;
                subtotal += itemTotal;
                
                const orderItem = document.createElement('div');
                orderItem.className = 'order-item';
                orderItem.innerHTML = `
                    <div class="order-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="order-item-details">
                        <div class="order-item-name">${item.name}</div>
                        <div class="order-item-variants">${item.selectedColor} | ${item.selectedSize}</div>
                        <div class="order-item-price">Rp ${item.price.toLocaleString()}</div>
                    </div>
                    <div class="order-item-quantity">x${item.quantity}</div>
                `;
                orderItemsContainer.appendChild(orderItem);
            });
            
            // Hitung total
            const shippingCost = 15000; // Biaya pengiriman tetap
            const total = subtotal + shippingCost;
            
            // Render total
            const orderTotalsContainer = document.getElementById('checkoutOrderTotals');
            orderTotalsContainer.innerHTML = `
                <div class="order-total-row">
                    <span>Subtotal:</span>
                    <span>Rp ${subtotal.toLocaleString()}</span>
                </div>
                <div class="order-total-row">
                    <span>Biaya Pengiriman:</span>
                    <span>Rp ${shippingCost.toLocaleString()}</span>
                </div>
                <div class="order-total-row final">
                    <span>Total:</span>
                    <span>Rp ${total.toLocaleString()}</span>
                </div>
            `;
        }

        // FUNGSI BARU: Menampilkan halaman sukses pesanan
        function showOrderSuccessPage() {
            closeAllPages();
            document.getElementById('orderSuccessPage').style.display = 'block';
            
            // Generate nomor pesanan
            const orderNumber = `#BLM-${new Date().getFullYear()}${(new Date().getMonth()+1).toString().padStart(2, '0')}${new Date().getDate().toString().padStart(2, '0')}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
            
            // Hitung total
            let subtotal = 0;
            currentOrderItems.forEach(item => {
                subtotal += item.price * item.quantity;
            });
            const shippingCost = 15000;
            const total = subtotal + shippingCost;
            
            // Update informasi pesanan
            document.getElementById('successOrderNumber').textContent = orderNumber;
            document.getElementById('successOrderDate').textContent = formatDate(new Date().toISOString().split('T')[0]);
            document.getElementById('successOrderTotal').textContent = `Rp ${total.toLocaleString()}`;
            document.getElementById('successPaymentMethod').textContent = getPaymentMethodName(selectedPaymentMethod);
            document.getElementById('successOrderStatus').textContent = 'Menunggu Pembayaran';
            
            // Tambahkan ke riwayat pembelian
            const newPurchase = {
                id: purchaseHistory.length + 1,
                productName: currentOrderItems.length === 1 ? currentOrderItems[0].name : `${currentOrderItems[0].name} dan ${currentOrderItems.length - 1} produk lainnya`,
                date: new Date().toISOString().split('T')[0],
                status: 'Menunggu Pembayaran',
                price: total,
                image: currentOrderItems[0].image
            };
            
            purchaseHistory.unshift(newPurchase);
            localStorage.setItem('bloomifyPurchaseHistory', JSON.stringify(purchaseHistory));
            
            // Kosongkan keranjang untuk item yang sudah dipesan
            currentOrderItems.forEach(item => {
                if (cart[item.cartId]) {
                    delete cart[item.cartId];
                }
            });
            
            localStorage.setItem('bloomifyCart', JSON.stringify(cart));
            updateNavCounters();
        }

        // FUNGSI BARU: Mendapatkan nama metode pembayaran
        function getPaymentMethodName(methodCode) {
            const methodNames = {
                'transfer': 'Transfer Bank',
                'credit-card': 'Kartu Kredit',
                'ewallet': 'E-Wallet',
                'cod': 'Bayar di Tempat (COD)'
            };
            return methodNames[methodCode] || 'Metode Pembayaran';
        }

        // FUNGSI BARU: Menampilkan halaman lacak pesanan
        function showTrackingPage() {
            closeAllPages();
            document.getElementById('trackingPage').style.display = 'block';
        }

        // FUNGSI BARU: Melacak pesanan berdasarkan nomor pesanan
        function trackOrder(orderNumber) {
            const order = orderTrackingData[orderNumber];
            const trackingResult = document.getElementById('trackingResult');
            
            if (!order) {
                trackingResult.innerHTML = `
                    <div class="tracking-empty">
                        <i class="fas fa-exclamation-circle"></i>
                        <h3>Pesanan Tidak Ditemukan</h3>
                        <p>Nomor pesanan <strong>${orderNumber}</strong> tidak ditemukan. Silakan periksa kembali nomor pesanan Anda.</p>
                        <p>Contoh nomor pesanan: #BLM-20230817-001</p>
                    </div>
                `;
                return;
            }
            
            // Tentukan status pesanan dan progres
            const statusSteps = [
                { id: 'pesanan_dibuat', label: 'Pesanan Dibuat', icon: 'fas fa-shopping-bag' },
                { id: 'diproses', label: 'Diproses', icon: 'fas fa-cog' },
                { id: 'dikirim', label: 'Dikirim', icon: 'fas fa-shipping-fast' },
                { id: 'dalam_perjalanan', label: 'Dalam Perjalanan', icon: 'fas fa-truck' },
                { id: 'selesai', label: 'Selesai', icon: 'fas fa-check' }
            ];
            
            // Tentukan status saat ini berdasarkan status pesanan
            let currentStepIndex = 0;
            switch (order.status) {
                case 'pesanan_dibuat':
                    currentStepIndex = 0;
                    break;
                case 'diproses':
                    currentStepIndex = 1;
                    break;
                case 'dikirim':
                    currentStepIndex = 2;
                    break;
                case 'dalam_perjalanan':
                    currentStepIndex = 3;
                    break;
                case 'selesai':
                    currentStepIndex = 4;
                    break;
                default:
                    currentStepIndex = 0;
            }
            
            // Buat elemen status bar
            let statusBarHTML = `
                <div class="tracking-status-bar">
                    <div class="tracking-status-progress" style="width: ${(currentStepIndex / (statusSteps.length - 1)) * 100}%"></div>
            `;
            
            statusSteps.forEach((step, index) => {
                let stepClass = '';
                if (index < currentStepIndex) {
                    stepClass = 'completed';
                } else if (index === currentStepIndex) {
                    stepClass = 'active';
                }
                
                statusBarHTML += `
                    <div class="tracking-status-step ${stepClass}">
                        <div class="tracking-status-icon">
                            <i class="${step.icon}"></i>
                        </div>
                        <div class="tracking-status-label">${step.label}</div>
                    </div>
                `;
            });
            
            statusBarHTML += `</div>`;
            
            // Format tanggal
            const orderDate = formatDate(order.orderDate);
            const estimatedDelivery = formatDate(order.estimatedDelivery);
            
            // Buat riwayat pelacakan
            let trackingHistoryHTML = '';
            order.trackingHistory.forEach(history => {
                const historyDate = new Date(history.date);
                const formattedDate = historyDate.toLocaleDateString('id-ID', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                });
                
                trackingHistoryHTML += `
                    <div class="tracking-history-item">
                        <div class="tracking-history-date">${formattedDate}</div>
                        <div class="tracking-history-description">${history.description}</div>
                    </div>
                `;
            });
            
            // Tampilkan hasil
            trackingResult.innerHTML = `
                <div class="tracking-order-info">
                    <h4>Informasi Pesanan</h4>
                    <div class="tracking-order-details">
                        <div class="tracking-detail-item">
                            <div class="tracking-detail-label">Nomor Pesanan</div>
                            <div class="tracking-detail-value">${order.orderNumber}</div>
                        </div>
                        <div class="tracking-detail-item">
                            <div class="tracking-detail-label">Tanggal Pesanan</div>
                            <div class="tracking-detail-value">${orderDate}</div>
                        </div>
                        <div class="tracking-detail-item">
                            <div class="tracking-detail-label">Status</div>
                            <div class="tracking-detail-value">${getOrderStatusText(order.status)}</div>
                        </div>
                        <div class="tracking-detail-item">
                            <div class="tracking-detail-label">Estimasi Pengiriman</div>
                            <div class="tracking-detail-value">${estimatedDelivery}</div>
                        </div>
                        <div class="tracking-detail-item">
                            <div class="tracking-detail-label">Nama Penerima</div>
                            <div class="tracking-detail-value">${order.customerName}</div>
                        </div>
                        <div class="tracking-detail-item">
                            <div class="tracking-detail-label">Telepon</div>
                            <div class="tracking-detail-value">${order.customerPhone}</div>
                        </div>
                        <div class="tracking-detail-item">
                            <div class="tracking-detail-label">Alamat Pengiriman</div>
                            <div class="tracking-detail-value">${order.shippingAddress}</div>
                        </div>
                        <div class="tracking-detail-item">
                            <div class="tracking-detail-label">Metode Pembayaran</div>
                            <div class="tracking-detail-value">${order.paymentMethod}</div>
                        </div>
                    </div>
                </div>
                
                <div class="tracking-status">
                    <h4>Status Pengiriman</h4>
                    ${statusBarHTML}
                </div>
                
                <div class="tracking-items">
                    <h4>Detail Pesanan</h4>
                    ${order.items.map(item => `
                        <div class="tracking-item">
                            <div class="tracking-item-image">
                                <img src="${item.image}" alt="${item.name}">
                            </div>
                            <div class="tracking-item-details">
                                <div class="tracking-item-name">${item.name}</div>
                                <div class="tracking-item-price">Rp ${item.price.toLocaleString()}</div>
                            </div>
                            <div class="tracking-item-quantity">x${item.quantity}</div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="tracking-totals">
                    <div class="order-total-row">
                        <span>Subtotal:</span>
                        <span>Rp ${order.subtotal.toLocaleString()}</span>
                    </div>
                    <div class="order-total-row">
                        <span>Biaya Pengiriman:</span>
                        <span>Rp ${order.shippingCost.toLocaleString()}</span>
                    </div>
                    <div class="order-total-row final">
                        <span>Total:</span>
                        <span>Rp ${order.total.toLocaleString()}</span>
                    </div>
                </div>
                
                <div class="tracking-history">
                    <h4>Riwayat Pelacakan</h4>
                    <div class="tracking-history-list">
                        ${trackingHistoryHTML}
                    </div>
                </div>
            `;
        }

        // FUNGSI BARU: Mendapatkan teks status pesanan
        function getOrderStatusText(status) {
            const statusTexts = {
                'pesanan_dibuat': 'Pesanan Dibuat',
                'diproses': 'Sedang Diproses',
                'dikirim': 'Telah Dikirim',
                'dalam_perjalanan': 'Dalam Perjalanan',
                'selesai': 'Selesai'
            };
            return statusTexts[status] || status;
        }

        // Inisialisasi event listeners setelah DOM selesai dimuat
        document.addEventListener('DOMContentLoaded', function() {
            // Inisialisasi counter dan status wishlist saat halaman dimuat
            updateNavCounters();
            showEventBanner();
            
            // Set status tombol wishlist
            Object.keys(wishlist).forEach(productId => {
                document.querySelectorAll(`.wishlist-btn[data-product-id="${productId}"]`).forEach(btn => {
                    btn.innerHTML = '<i class="fas fa-heart"></i>';
                    btn.classList.add('active');
                });
                
                document.querySelectorAll(`.btn-wishlist-edu[data-id="${productId}"]`).forEach(btn => {
                    btn.innerHTML = '<i class="fas fa-heart"></i>';
                    btn.classList.add('active');
                });
            });
            
            // EVENT LISTENER BARU: Overlay pencarian
            document.getElementById('search-nav').addEventListener('click', function(e) {
                e.preventDefault();
                showSearchOverlay();
            });
            
            document.getElementById('closeSearchModal').addEventListener('click', function() {
                closeSearchOverlay();
            });
            
            // Tutup overlay pencarian saat klik di luar modal
            document.getElementById('searchOverlay').addEventListener('click', function(e) {
                if (e.target === this) {
                    closeSearchOverlay();
                }
            });
            
            // Tutup overlay pencarian dengan tombol ESC
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && document.getElementById('searchOverlay').classList.contains('active')) {
                    closeSearchOverlay();
                }
            });
            
            // Event listener untuk input pencarian di overlay
            document.getElementById('searchModalInput').addEventListener('input', function() {
                const query = this.value;
                if (query.length > 2) {
                    const results = performSearch(query);
                    displaySearchResultsInOverlay(results);
                } else {
                    document.getElementById('searchModalResults').innerHTML = `
                        <div class="search-modal-empty">
                            <i class="fas fa-search"></i>
                            <p>Ketik di atas untuk mencari produk</p>
                        </div>
                    `;
                }
            });

            // Event listener untuk tombol tambah ke keranjang
            document.addEventListener('click', function(e) {
                if (e.target.classList.contains('btn-add-to-cart')) {
                    e.preventDefault();
                    const productId = e.target.getAttribute('data-product-id');
                    showAddToCartModal(productId);
                }
            });

            // Event listener untuk tombol beli sekarang - DIPERBARUI
            document.addEventListener('click', function(e) {
                if (e.target.classList.contains('btn-buy-now')) {
                    e.preventDefault();
                    const productId = e.target.getAttribute('data-product-id');
                    handleBuyNow(productId);
                }
            });

            // Event listener untuk tombol wishlist
            document.querySelectorAll('.wishlist-btn').forEach(button => {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    const productId = this.getAttribute('data-product-id');
                    toggleWishlist(productId);
                });
            });

            // Event listener untuk navigasi beranda
            document.querySelectorAll('.nav-home').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    scrollToHome();
                });
            });

            // Event listener untuk navigasi keranjang
            document.getElementById('cart-nav').addEventListener('click', function(e) {
                e.preventDefault();
                showCartPage();
            });

            // Event listener untuk navigasi wishlist
            document.getElementById('wishlist-nav').addEventListener('click', function(e) {
                e.preventDefault();
                showWishlistPage();
            });

            // Event listener untuk navigasi edukasi
            document.querySelectorAll('.nav-education').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    showEducationPage();
                });
            });

            // Event listener untuk navigasi semua produk
            document.querySelectorAll('.nav-all-products').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    showAllProductsPage();
                });
            });

            // EVENT LISTENER BARU: Navigasi kategori di navbar
            document.querySelectorAll('.nav-categories').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    scrollToCategories();
                });
            });

            // EVENT LISTENER BARU: Navigasi lacak pesanan
            document.querySelectorAll('.nav-tracking').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    showTrackingPage();
                });
            });

            // Event listener untuk navigasi kategori di footer
            document.querySelectorAll('.nav-category').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const category = link.getAttribute('data-category');
                    showCategoryPage(category);
                });
            });

            // Event listener untuk kartu kategori di halaman utama
            document.querySelectorAll('.category-card').forEach(card => {
                card.addEventListener('click', function() {
                    const category = this.getAttribute('data-category');
                    showCategoryPage(category);
                });
            });

            // EVENT LISTENER BARU: Tombol "Lihat Produk" di halaman edukasi
            document.querySelectorAll('.btn-view-products').forEach(button => {
                button.addEventListener('click', function(e) {
                    e.preventDefault();
                    const category = this.getAttribute('data-category');
                    showHealthCategoryPage(category);
                });
            });

            // EVENT LISTENER BARU: Tombol tutup halaman kesehatan
            document.getElementById('closeHealthMental').addEventListener('click', function() {
                document.getElementById('healthMentalPage').style.display = 'none';
            });

            document.getElementById('closeHealthAromatherapy').addEventListener('click', function() {
                document.getElementById('healthAromatherapyPage').style.display = 'none';
            });

            document.getElementById('closeHealthPhysical').addEventListener('click', function() {
                document.getElementById('healthPhysicalPage').style.display = 'none';
            });

            document.getElementById('closeHealthTraditional').addEventListener('click', function() {
                document.getElementById('healthTraditionalPage').style.display = 'none';
            });

            // EVENT LISTENER BARU: Tombol untuk produk kesehatan
            document.addEventListener('click', function(e) {
                // Tombol tambah ke keranjang untuk produk kesehatan
                if (e.target.classList.contains('btn-add-to-cart-health')) {
                    const productId = e.target.getAttribute('data-product-id');
                    const product = healthProducts[productId];
                    
                    if (!cart[productId]) {
                        cart[productId] = {
                            ...product,
                            quantity: 1,
                            selectedColor: 'Default',
                            selectedSize: 'Standard',
                            cartId: productId
                        };
                        
                        // Simpan ke localStorage
                        localStorage.setItem('bloomifyCart', JSON.stringify(cart));
                        
                        // Update counter
                        updateNavCounters();
                        
                        // Tampilkan notifikasi
                        showNotification('Produk berhasil ditambahkan ke keranjang!');
                    }
                }

                // Tombol beli sekarang untuk produk kesehatan
                if (e.target.classList.contains('btn-buy-now-health')) {
                    const productId = e.target.getAttribute('data-product-id');
                    const product = healthProducts[productId];
                    
                    // Tambahkan ke keranjang
                    if (!cart[productId]) {
                        cart[productId] = {
                            ...product,
                            quantity: 1,
                            selectedColor: 'Default',
                            selectedSize: 'Standard',
                            cartId: productId
                        };
                        
                        // Simpan ke localStorage
                        localStorage.setItem('bloomifyCart', JSON.stringify(cart));
                        
                        // Update counter
                        updateNavCounters();
                    }
                    
                    // Tampilkan notifikasi
                    showNotification('Produk berhasil ditambahkan ke keranjang!');
                    
                    // Tampilkan halaman konfirmasi pesanan
                    setTimeout(() => {
                        showOrderConfirmationPage([productId]);
                    }, 1000);
                }

                // Tombol wishlist untuk produk kesehatan
                if (e.target.classList.contains('wishlist-btn') && e.target.getAttribute('data-category') === 'health') {
                    const productId = e.target.getAttribute('data-product-id');
                    const product = healthProducts[productId];
                    
                    if (wishlist[productId]) {
                        delete wishlist[productId];
                        document.querySelectorAll(`.wishlist-btn[data-product-id="${productId}"][data-category="health"]`).forEach(btn => {
                            btn.innerHTML = '<i class="far fa-heart"></i>';
                            btn.classList.remove('active');
                        });
                        // Tampilkan notifikasi menghapus dari wishlist
                        showWishlistNotification(product.name, false);
                    } else {
                        wishlist[productId] = healthProducts[productId];
                        document.querySelectorAll(`.wishlist-btn[data-product-id="${productId}"][data-category="health"]`).forEach(btn => {
                            btn.innerHTML = '<i class="fas fa-heart"></i>';
                            btn.classList.add('active');
                        });
                        // Tampilkan notifikasi menambah ke wishlist
                        showWishlistNotification(product.name, true);
                    }
                    
                    // Simpan ke localStorage
                    localStorage.setItem('bloomifyWishlist', JSON.stringify(wishlist));
                    
                    // Update counter
                    updateNavCounters();
                }
            });

            // EVENT LISTENER BARU: Tombol tutup halaman kategori
            document.getElementById('closeCategoryBuket').addEventListener('click', function() {
                document.getElementById('categoryBuketPage').style.display = 'none';
            });

            document.getElementById('closeCategoryPotong').addEventListener('click', function() {
                document.getElementById('categoryPotongPage').style.display = 'none';
            });

            document.getElementById('closeCategoryRangkaian').addEventListener('click', function() {
                document.getElementById('categoryRangkaianPage').style.display = 'none';
            });

            document.getElementById('closeCategoryHias').addEventListener('click', function() {
                document.getElementById('categoryHiasPage').style.display = 'none';
            });

            // EVENT LISTENER BARU: Filter dan sorting di halaman semua produk
            document.getElementById('sortBy').addEventListener('change', function() {
                applyFiltersAndSort();
            });

            document.getElementById('filterCategory').addEventListener('change', function() {
                applyFiltersAndSort();
            });

            // Event listener untuk tombol tutup halaman
            document.getElementById('closeCart').addEventListener('click', function() {
                document.getElementById('cartPage').style.display = 'none';
            });

            document.getElementById('closeWishlist').addEventListener('click', function() {
                document.getElementById('wishlistPage').style.display = 'none';
            });

            document.getElementById('closeEducation').addEventListener('click', function() {
                document.getElementById('educationPage').style.display = 'none';
            });

            document.getElementById('closeProducts').addEventListener('click', function() {
                document.getElementById('productsPage').style.display = 'none';
            });

            document.getElementById('closeProfile').addEventListener('click', function() {
                document.getElementById('profilePage').style.display = 'none';
            });

            // EVENT LISTENER BARU: Tombol tutup halaman lacak pesanan
            document.getElementById('closeTracking').addEventListener('click', function() {
                document.getElementById('trackingPage').style.display = 'none';
            });

            // EVENT LISTENER BARU: Tombol lacak pesanan di halaman lacak pesanan
            document.getElementById('trackOrderBtn').addEventListener('click', function() {
                const orderNumber = document.getElementById('trackingNumber').value.trim();
                if (orderNumber) {
                    trackOrder(orderNumber);
                } else {
                    showNotification('Harap masukkan nomor pesanan');
                }
            });

            // EVENT LISTENER BARU: Tombol lacak pesanan di halaman sukses pesanan
            document.getElementById('trackOrder').addEventListener('click', function() {
                const orderNumber = document.getElementById('successOrderNumber').textContent;
                showTrackingPage();
                document.getElementById('trackingNumber').value = orderNumber;
                trackOrder(orderNumber);
            });

            // Event listener untuk tombol tutup halaman pemesanan
            document.getElementById('closeOrderConfirmation').addEventListener('click', function() {
                document.getElementById('orderConfirmationPage').style.display = 'none';
            });

            document.getElementById('closeCheckout').addEventListener('click', function() {
                document.getElementById('checkoutPage').style.display = 'none';
            });

            document.getElementById('closeOrderSuccess').addEventListener('click', function() {
                document.getElementById('orderSuccessPage').style.display = 'none';
            });

            // Event listener untuk tombol tutup modal
            document.getElementById('closeModal').addEventListener('click', closeModal);

            // Event listener untuk tombol tutup notifikasi wishlist
            document.getElementById('closeWishlistNotification').addEventListener('click', closeWishlistNotification);

            // Event listener untuk quantity di modal
            document.querySelector('.minus-modal').addEventListener('click', function() {
                if (modalQuantity > 1) {
                    modalQuantity--;
                    document.getElementById('modalQuantity').textContent = modalQuantity;
                }
            });

            document.querySelector('.plus-modal').addEventListener('click', function() {
                const product = products[currentProductId];
                if (modalQuantity < product.stock) {
                    modalQuantity++;
                    document.getElementById('modalQuantity').textContent = modalQuantity;
                }
            });

            // Event listener untuk tombol tambah ke keranjang di modal
            document.getElementById('confirmAddToCart').addEventListener('click', addToCartFromModal);

            // Event listener untuk tombol wishlist di modal
            document.getElementById('addToWishlistModal').addEventListener('click', function() {
                if (currentProductId) {
                    toggleWishlist(currentProductId);
                    closeModal();
                }
            });

            // Event listener untuk tombol di halaman edukasi
            document.getElementById('educationPage').addEventListener('click', function(e) {
                // Tombol tambah ke keranjang di edukasi
                if (e.target.classList.contains('btn-add-to-cart-edu')) {
                    const productId = e.target.getAttribute('data-id');
                    const product = educationProducts[productId];
                    
                    // Untuk produk edukasi, kita langsung tambahkan tanpa modal
                    if (!cart[productId]) {
                        cart[productId] = {
                            ...product,
                            quantity: 1,
                            selectedColor: 'Default',
                            selectedSize: 'Standard',
                            cartId: productId
                        };
                        
                        // Simpan ke localStorage
                        localStorage.setItem('bloomifyCart', JSON.stringify(cart));
                        
                        // Update counter
                        updateNavCounters();
                        
                        // Tampilkan notifikasi
                        showNotification('Produk berhasil ditambahkan ke keranjang!');
                    }
                }
                
                // Tombol wishlist di edukasi
                if (e.target.classList.contains('btn-wishlist-edu')) {
                    const productId = e.target.getAttribute('data-id');
                    toggleEducationWishlist(productId);
                }
            });

            // Event delegation untuk keranjang
            document.getElementById('cartItems').addEventListener('click', function(e) {
                const target = e.target;
                
                // Tombol tambah quantity
                if (target.classList.contains('plus')) {
                    const cartId = target.getAttribute('data-cart-id');
                    cart[cartId].quantity += 1;
                    localStorage.setItem('bloomifyCart', JSON.stringify(cart));
                    renderCartItems();
                }
                
                // Tombol kurang quantity
                if (target.classList.contains('minus')) {
                    const cartId = target.getAttribute('data-cart-id');
                    if (cart[cartId].quantity > 1) {
                        cart[cartId].quantity -= 1;
                        localStorage.setItem('bloomifyCart', JSON.stringify(cart));
                        renderCartItems();
                    }
                }
                
                // Tombol hapus item
                if (target.classList.contains('remove-btn')) {
                    const cartId = target.getAttribute('data-cart-id');
                    delete cart[cartId];
                    localStorage.setItem('bloomifyCart', JSON.stringify(cart));
                    updateNavCounters();
                    renderCartItems();
                }
            });

            // Event delegation untuk wishlist
            document.getElementById('wishlistItems').addEventListener('click', function(e) {
                const target = e.target;
                
                // Tombol tambah ke keranjang dari wishlist
                if (target.classList.contains('add-to-cart-from-wishlist')) {
                    const productId = target.getAttribute('data-product-id');
                    showAddToCartModal(productId);
                }
                
                // Tombol hapus item dari wishlist
                if (target.classList.contains('remove-btn')) {
                    const productId = target.getAttribute('data-product-id');
                    delete wishlist[productId];
                    localStorage.setItem('bloomifyWishlist', JSON.stringify(wishlist));
                    updateNavCounters();
                    
                        // Update tombol wishlist di produk
                        document.querySelectorAll(`.wishlist-btn[data-product-id="${productId}"]`).forEach(btn => {
                            btn.innerHTML = '<i class="far fa-heart"></i>';
                            btn.classList.remove('active');
                        });
                        
                        renderWishlistItems();
                    }
            });

                        // EVENT LISTENER BARU: Seleksi item keranjang
            document.getElementById('cartItems').addEventListener('click', function(e) {
                const target = e.target;
                
                // Checkbox seleksi
                if (target.classList.contains('cart-select-checkbox')) {
                    const cartId = target.getAttribute('data-cart-id');
                    toggleCartItemSelection(cartId);
                }
            });

            // EVENT LISTENER BARU: Tombol pilih semua
            document.getElementById('selectAllItems').addEventListener('click', function() {
                selectAllCartItems();
            });

            // EVENT LISTENER BARU: Tombol batal pilih semua
            document.getElementById('unselectAllItems').addEventListener('click', function() {
                unselectAllCartItems();
            });

            // EVENT LISTENER BARU: Checkout item terpilih
            document.addEventListener('click', function(e) {
                if (e.target.id === 'checkoutSelectedItems') {
                    // Ambil hanya item yang terpilih
                    const selectedCartIds = Object.keys(cart).filter(cartId => cart[cartId].selected);
                    
                    if (selectedCartIds.length > 0) {
                        showOrderConfirmationPage(selectedCartIds);
                    }
                }
            });

            // EVENT LISTENER BARU: Sistem Auth
            // Event listener untuk tombol profil
            document.getElementById('profile-nav').addEventListener('click', function(e) {
                e.preventDefault();
                
                if (authSystem.isLoggedIn()) {
                    showProfilePage();
                } else {
                    showAuthModal();
                }
            });
            
            // Event listener untuk tutup modal auth
            document.getElementById('closeAuthModal').addEventListener('click', closeAuthModal);
            
            // Event listener untuk switch tab auth
            document.getElementById('switchToRegister').addEventListener('click', function(e) {
                e.preventDefault();
                showRegisterForm();
            });
            
            document.getElementById('switchToLogin').addEventListener('click', function(e) {
                e.preventDefault();
                showLoginForm();
            });
            
            document.getElementById('loginTab').addEventListener('click', function() {
                showLoginForm();
            });
            
            document.getElementById('registerTab').addEventListener('click', function() {
                showRegisterForm();
            });
            
            // Event listener untuk form login
            document.getElementById('loginForm').addEventListener('submit', function(e) {
                e.preventDefault();
                
                const email = document.getElementById('loginEmail').value;
                const password = document.getElementById('loginPassword').value;
                
                const result = authSystem.login(email, password);
                
                if (result.success) {
                    showNotification('Login berhasil!');
                    closeAuthModal();
                    showProfilePage();
                } else {
                    showNotification(result.message);
                }
            });
            
            // Event listener untuk form register
            document.getElementById('registerForm').addEventListener('submit', function(e) {
                e.preventDefault();
                
                const name = document.getElementById('registerName').value;
                const email = document.getElementById('registerEmail').value;
                const password = document.getElementById('registerPassword').value;
                const confirmPassword = document.getElementById('registerConfirmPassword').value;
                
                const result = authSystem.register(name, email, password, confirmPassword);
                
                if (result.success) {
                    showNotification('Pendaftaran berhasil!');
                    closeAuthModal();
                    showProfilePage();
                } else {
                    showNotification(result.message);
                }
            });
            
            // Event listener untuk form profil
            document.getElementById('profileForm').addEventListener('submit', function(e) {
                e.preventDefault();
                saveProfileData();
            });
            
            // Event listener untuk pengaturan notifikasi
            document.getElementById('emailNotifications').addEventListener('change', function() {
                if (authSystem.isLoggedIn()) {
                    authSystem.updateSettings({
                        emailNotifications: this.checked
                    });
                }
            });
            
            document.getElementById('smsNotifications').addEventListener('change', function() {
                if (authSystem.isLoggedIn()) {
                    authSystem.updateSettings({
                        smsNotifications: this.checked
                    });
                }
            });
            
            // Event listener untuk tombol logout (delegasi)
            document.addEventListener('click', function(e) {
                if (e.target.id === 'logoutBtn') {
                    if (confirm('Apakah Anda yakin ingin keluar?')) {
                        authSystem.logout();
                        showNotification('Anda telah berhasil keluar');
                        document.getElementById('profilePage').style.display = 'none';
                    }
                }
            });

            // Event listener untuk tombol privasi
            document.getElementById('privacySettings').addEventListener('click', function() {
                showNotification('Pengaturan privasi akan segera tersedia');
            });

            // Event listener untuk tombol tutup halaman pencarian
            document.getElementById('closeSearch').addEventListener('click', function() {
                document.getElementById('searchPage').style.display = 'none';
            });

            // Tombol lanjutkan ke checkout dari halaman konfirmasi
            document.getElementById('proceedToCheckout').addEventListener('click', function() {
                showCheckoutPage();
            });

            // Tombol kembali ke edit pesanan
            document.getElementById('backToEditOrder').addEventListener('click', function() {
                document.getElementById('orderConfirmationPage').style.display = 'none';
                showCartPage();
            });

            // Pilih metode pembayaran
            document.querySelectorAll('.payment-method').forEach(method => {
                method.addEventListener('click', function() {
                    document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('selected'));
                    this.classList.add('selected');
                    selectedPaymentMethod = this.getAttribute('data-method');
                });
            });

            // Tombol kembali dari checkout ke konfirmasi
            document.getElementById('backToConfirmation').addEventListener('click', function() {
                document.getElementById('checkoutPage').style.display = 'none';
                document.getElementById('orderConfirmationPage').style.display = 'block';
            });

            // Tombol buat pesanan
            document.getElementById('placeOrder').addEventListener('click', async function() {
                // Validasi form
                const shippingForm = document.getElementById('shippingForm');
                const formData = new FormData(shippingForm);
                
                let isValid = true;
                for (let [key, value] of formData) {
                    if (!value) {
                        isValid = false;
                        break;
                    }
                }
                
                if (!isValid) {
                    showNotification('Harap lengkapi semua informasi pengiriman');
                    return;
                }
                
                if (!selectedPaymentMethod) {
                    showNotification('Harap pilih metode pembayaran');
                    return;
                }
                
                // Generate order number
                const orderNumber = `BLM-${new Date().getFullYear()}${(new Date().getMonth()+1).toString().padStart(2, '0')}${new Date().getDate().toString().padStart(2, '0')}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
                
                // Hitung total
                let subtotal = 0;
                currentOrderItems.forEach(item => {
                    subtotal += item.price * item.quantity;
                });
                const shippingCost = 15000;
                const discount = 0; // Bisa disesuaikan jika ada voucher
                const total = subtotal + shippingCost - discount;
                
                // Prepare order data
                const orderData = {
                    orderNumber: orderNumber,
                    customerName: formData.get('shippingName'),
                    customerPhone: formData.get('shippingPhone'),
                    customerEmail: formData.get('shippingEmail') || '',
                    shippingAddress: formData.get('shippingAddress'),
                    shippingCity: formData.get('shippingCity'),
                    shippingPostalCode: formData.get('shippingPostalCode'),
                    paymentMethod: selectedPaymentMethod,
                    subtotal: subtotal,
                    shippingCost: shippingCost,
                    discount: discount,
                    totalAmount: total,
                    items: currentOrderItems.map(item => ({
                        name: item.name,
                        price: item.price,
                        quantity: item.quantity
                    })),
                    notes: formData.get('orderNotes') || ''
                };
                
                // Tampilkan loading
                showNotification('Memproses pesanan...', 'info');
                
                try {
                    // Kirim ke backend
                    const response = await fetch('save_order.php', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(orderData)
                    });
                    
                    const result = await response.json();
                    
                    if (result.success) {
                        // Simpan order number untuk ditampilkan di halaman sukses
                        localStorage.setItem('lastOrderNumber', result.data.orderNumber);
                        
                        // Hapus item dari cart
                        currentOrderItems.forEach(item => {
                            delete cart[item.id];
                        });
                        saveCart();
                        updateCartCounter();
                        
                        // Tampilkan halaman sukses
                        showOrderSuccessPage();
                        showNotification('Pesanan berhasil dibuat!', 'success');
                    } else {
                        showNotification('Gagal menyimpan pesanan: ' + result.message, 'error');
                    }
                } catch (error) {
                    console.error('Error:', error);
                    showNotification('Terjadi kesalahan saat memproses pesanan', 'error');
                }
            });

            // Tombol lanjutkan belanja dari halaman sukses
            document.getElementById('continueShopping').addEventListener('click', function() {
                document.getElementById('orderSuccessPage').style.display = 'none';
                scrollToHome();
            });
        });
        // Data voucher
const vouchers = {
    "BLOOMIFY30": {
        code: "BLOOMIFY30",
        discount: 30,
        type: "percentage",
        minPurchase: 300000,
        maxDiscount: 100000,
        category: "discount",
        description: "Diskon Spesial Hari Ibu",
        expiry: "2023-12-31",
        applicableProducts: ["all"]
    },
    "FREESHIPJKT": {
        code: "FREESHIPJKT",
        discount: 0,
        type: "free_shipping",
        minPurchase: 200000,
        category: "shipping",
        description: "Gratis Pengiriman Jakarta",
        expiry: "2023-09-15",
        applicableProducts: ["all"]
    },
    "ANNIV25": {
        code: "ANNIV25",
        discount: 25,
        type: "percentage",
        minPurchase: 250000,
        maxDiscount: 75000,
        category: "special",
        description: "Special Anniversary",
        expiry: "2023-09-30",
        applicableProducts: ["all"]
    },
    "WELCOME15": {
        code: "WELCOME15",
        discount: 15,
        type: "percentage",
        minPurchase: 0,
        maxDiscount: 50000,
        category: "new",
        description: "Welcome Discount",
        expiry: "2023-12-31",
        applicableProducts: ["all"]
    },
    "WEEKEND20": {
        code: "WEEKEND20",
        discount: 20,
        type: "percentage",
        minPurchase: 150000,
        maxDiscount: 60000,
        category: "discount",
        description: "Weekend Special",
        expiry: "2023-12-31",
        applicableProducts: ["all"]
    }
};

// Voucher yang sudah diklaim user
let userVouchers = JSON.parse(localStorage.getItem('bloomifyUserVouchers')) || [];

// Fungsi untuk menampilkan halaman voucher
function showVoucherPage() {
    closeAllPages();
    document.getElementById('voucherPage').style.display = 'block';
    renderVouchers();
}

// Fungsi untuk merender voucher
function renderVouchers() {
    const voucherGrid = document.getElementById('voucherGrid');
    const activeCategory = document.querySelector('.voucher-category.active').getAttribute('data-category');
    
    // Filter voucher berdasarkan kategori
    let filteredVouchers = Object.values(vouchers);
    if (activeCategory !== 'all') {
        filteredVouchers = filteredVouchers.filter(voucher => voucher.category === activeCategory);
    }
    
    if (filteredVouchers.length === 0) {
        voucherGrid.innerHTML = `
            <div class="voucher-empty">
                <i class="fas fa-ticket-alt"></i>
                <h3>Tidak ada voucher tersedia</h3>
                <p>Maaf, saat ini tidak ada voucher yang tersedia untuk kategori ini.</p>
                <button class="btn btn-primary" onclick="showAllVouchers()">Lihat Semua Voucher</button>
            </div>
        `;
        return;
    }
    
    voucherGrid.innerHTML = '';
    
    filteredVouchers.forEach(voucher => {
        const isClaimed = userVouchers.includes(voucher.code);
        const isExpired = new Date(voucher.expiry) < new Date();
        
        const voucherCard = document.createElement('div');
        voucherCard.className = `voucher-card ${voucher.category === 'discount' ? 'featured' : ''}`;
        voucherCard.setAttribute('data-category', voucher.category);
        
        let discountText = '';
        if (voucher.type === 'free_shipping') {
            discountText = 'GRATIS ONGKIR';
        } else {
            discountText = `${voucher.discount}% OFF`;
        }
        
        voucherCard.innerHTML = `
            <div class="voucher-card-header">
                <div class="voucher-discount">${discountText}</div>
                <div class="voucher-title">${voucher.description}</div>
                <div class="voucher-description">${getVoucherDescription(voucher)}</div>
            </div>
            <div class="voucher-card-body">
                <div class="voucher-code">
                    <div class="voucher-code-text">${voucher.code}</div>
                    <button class="copy-voucher-btn" data-code="${voucher.code}">
                        <i class="fas fa-copy"></i>
                    </button>
                </div>
                <div class="voucher-terms">
                    <ul>
                        ${getVoucherTerms(voucher)}
                    </ul>
                </div>
                <div class="voucher-expiry">
                    <span>Berlaku hingga:</span>
                    <span class="expiry-date ${isExpired ? 'text-danger' : ''}">${formatDate(voucher.expiry)}</span>
                </div>
                <div class="voucher-actions">
                    <button class="btn-copy-voucher" data-code="${voucher.code}">Salin Kode</button>
                    <button class="btn-use-voucher ${isClaimed ? 'claimed' : ''} ${isExpired ? 'expired' : ''}" 
                            data-code="${voucher.code}"
                            ${isExpired ? 'disabled' : ''}>
                        ${isClaimed ? 'Sudah Diklaim' : 'Gunakan'}
                    </button>
                </div>
            </div>
        `;
        
        voucherGrid.appendChild(voucherCard);
    });
}

// Fungsi untuk mendapatkan deskripsi voucher
function getVoucherDescription(voucher) {
    if (voucher.type === 'free_shipping') {
        return 'Untuk seluruh wilayah Jakarta dan sekitarnya';
    } else {
        return `Untuk semua produk bunga${voucher.minPurchase > 0 ? ` (min. pembelian Rp ${voucher.minPurchase.toLocaleString()})` : ''}`;
    }
}

// Fungsi untuk mendapatkan syarat voucher
function getVoucherTerms(voucher) {
    let terms = '';
    
    if (voucher.minPurchase > 0) {
        terms += `<li>Minimum pembelian Rp ${voucher.minPurchase.toLocaleString()}</li>`;
    }
    
    if (voucher.type === 'free_shipping') {
        terms += `<li>Berlaku untuk pengiriman di Jakarta, Bogor, Depok, Tangerang, Bekasi</li>`;
        terms += `<li>Hanya untuk pengiriman reguler</li>`;
    } else {
        terms += `<li>Berlaku untuk semua produk</li>`;
        if (voucher.maxDiscount) {
            terms += `<li>Maksimal diskon Rp ${voucher.maxDiscount.toLocaleString()}</li>`;
        }
    }
    
    terms += `<li>Tidak dapat digabung dengan promo lainnya</li>`;
    terms += `<li>Berlaku hingga ${formatDate(voucher.expiry)}</li>`;
    
    return terms;
}

// Fungsi untuk menampilkan semua voucher
function showAllVouchers() {
    document.querySelectorAll('.voucher-category').forEach(cat => cat.classList.remove('active'));
    document.querySelector('.voucher-category[data-category="all"]').classList.add('active');
    renderVouchers();
}

// Fungsi untuk menyalin kode voucher
function copyVoucherCode(code) {
    navigator.clipboard.writeText(code).then(() => {
        showNotification(`Kode voucher ${code} berhasil disalin!`);
    }).catch(() => {
        // Fallback untuk browser yang tidak support clipboard API
        const tempInput = document.createElement('input');
        tempInput.value = code;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showNotification(`Kode voucher ${code} berhasil disalin!`);
    });
}

// Fungsi untuk menggunakan voucher
function useVoucher(code) {
    if (!userVouchers.includes(code)) {
        userVouchers.push(code);
        localStorage.setItem('bloomifyUserVouchers', JSON.stringify(userVouchers));
        showNotification(`Voucher ${code} berhasil diklaim!`);
        renderVouchers();
    } else {
        showNotification(`Voucher ${code} sudah Anda klaim sebelumnya`);
    }
}

// Fungsi untuk mengklaim voucher dengan kode
function claimVoucherByCode(code) {
    const voucher = vouchers[code.toUpperCase()];
    
    if (!voucher) {
        showNotification('Kode voucher tidak valid');
        return;
    }
    
    if (userVouchers.includes(voucher.code)) {
        showNotification('Anda sudah mengklaim voucher ini sebelumnya');
        return;
    }
    
    const expiryDate = new Date(voucher.expiry);
    if (expiryDate < new Date()) {
        showNotification('Voucher sudah kadaluarsa');
        return;
    }
    
    useVoucher(voucher.code);
}

// Tambahkan event listener untuk voucher di bagian inisialisasi JavaScript:

// Di dalam DOMContentLoaded, tambahkan event listener berikut:

document.addEventListener('DOMContentLoaded', function() {
    // ... kode yang sudah ada ...
    
    // EVENT LISTENER BARU: Navigasi voucher
    document.querySelectorAll('.nav-voucher').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            showVoucherPage();
        });
    });

    // EVENT LISTENER BARU: Tombol tutup halaman voucher
    document.getElementById('closeVoucher').addEventListener('click', function() {
        document.getElementById('voucherPage').style.display = 'none';
    });

    // EVENT LISTENER BARU: Filter kategori voucher
    document.querySelectorAll('.voucher-category').forEach(category => {
        category.addEventListener('click', function() {
            document.querySelectorAll('.voucher-category').forEach(cat => cat.classList.remove('active'));
            this.classList.add('active');
            renderVouchers();
        });
    });

    // EVENT LISTENER BARU: Delegasi event untuk voucher
    document.getElementById('voucherGrid').addEventListener('click', function(e) {
        const target = e.target;
        const voucherCard = target.closest('.voucher-card');
        
        if (!voucherCard) return;
        
        // Tombol salin kode
        if (target.classList.contains('copy-voucher-btn') || target.classList.contains('btn-copy-voucher')) {
            const code = target.getAttribute('data-code') || target.closest('[data-code]').getAttribute('data-code');
            copyVoucherCode(code);
        }
        
        // Tombol gunakan voucher
        if (target.classList.contains('btn-use-voucher')) {
            const code = target.getAttribute('data-code');
            useVoucher(code);
        }
    });

    // EVENT LISTENER BARU: Klaim voucher dengan kode
    document.getElementById('claimVoucherBtn').addEventListener('click', function() {
        const code = document.getElementById('claimVoucherInput').value.trim();
        if (code) {
            claimVoucherByCode(code);
            document.getElementById('claimVoucherInput').value = '';
        } else {
            showNotification('Harap masukkan kode voucher');
        }
    });

    // EVENT LISTENER BARU: Enter untuk klaim voucher
    document.getElementById('claimVoucherInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            document.getElementById('claimVoucherBtn').click();
        }
    });
    
    // ... kode yang sudah ada ...
});