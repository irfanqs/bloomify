// re.js

// Data for bouquets - 10 products for each category (lengkap)
const bouquetData = {
    'pernikahan': [
        {
            id: 1,
            name: 'Buket Mawar Merah Romantis',
            price: 350000,
            image: 'image/bkt merah.jpg',
            description: 'Buket mawar merah segar dengan tambahan baby breath dan daun hijau.',
            meaning: 'Mawar merah melambangkan cinta sejati dan gairah, sempurna untuk mengungkapkan perasaan mendalam pada hari pernikahan.',
            colors: ["Merah", "Pink", "Putih"],
            sizes: ["Kecil", "Sedang", "Besar"],
            stock: 15
        },
        {
            id: 2,
            name: 'Buket Lily putih',
            price: 420000,
            image: 'image/lily putih.jpg',
            description: 'Perpaduan lily putih dan mawar merah muda dengan aksen daun eucalyptus.',
            meaning: 'Lily melambangkan kemurnian dan komitmen, cocok untuk pasangan yang memulai kehidupan baru.',
            colors: ["Putih", "Krem"],
            sizes: ["Sedang", "Besar"],
            stock: 12
        },
        {
            id: 3,
            name: 'Buket Peony Mewah',
            price: 550000,
            image: 'image/peony mrh.jpg',
            description: 'Buket peony warna-warni dengan paduan mawar dan filler flowers.',
            meaning: 'Peony melambangkan kemakmuran dan kebahagiaan pernikahan, membawa keberuntungan untuk mempelai.',
            colors: ["Merah", "Pink", "Putih"],
            sizes: ["Besar"],
            stock: 8
        },
        {
            id: 4,
            name: 'Buket Orchid Premium',
            price: 680000,
            image: 'image/orchid.jpg',
            description: 'Anggrek ungu elegan dengan daun hijau segar dan pita sutra.',
            meaning: 'Anggrek melambangkan keanggunan, kemewahan, dan cinta yang langka.',
            colors: ["Ungu", "Putih"],
            sizes: ["Sedang", "Besar"],
            stock: 10
        },
        {
            id: 5,
            name: 'Buket Ranunculus',
            price: 480000,
            image: 'image/ranuculus.jpg',
            description: 'Ranunculus warna pastel dengan baby breath dan greenery.',
            meaning: 'Ranunculus melambangkan pesona dan daya tarik yang memesona.',
            colors: ["Pink", "Kuning", "Putih"],
            sizes: ["Kecil", "Sedang"],
            stock: 18
        },
        {
            id: 6,
            name: 'Buket Hydrangea',
            price: 520000,
            image: 'image/Hydrangea.jpg',
            description: 'Hydrangea biru dan putih dengan aksen mawar kecil.',
            meaning: 'Hydrangea melambangkan pengertian dan emosi yang tulus.',
            colors: ["Biru", "Ungu", "Putih"],
            sizes: ["Sedang", "Besar"],
            stock: 14
        },
        {
            id: 7,
            name: 'Buket Tulip Romance',
            price: 380000,
            image: 'image/tulip mrh.jpg',
            description: 'Tulip merah dan pink dengan daun hijau segar.',
            meaning: 'Tulip melambangkan cinta sempurna dan kehidupan baru.',
            colors: ["Merah", "Pink", "Kuning"],
            sizes: ["Kecil", "Sedang"],
            stock: 20
        },
        {
            id: 8,
            name: 'Buket Gardenia Classic',
            price: 450000,
            image: 'image/gardenia.jpg',
            description: 'Gardenia putih dengan aroma harum dan daun hijau.',
            meaning: 'Gardenia melambangkan kemurnian, keindahan, dan kebahagiaan rahasia.',
            colors: ["Putih"],
            sizes: ["Kecil", "Sedang"],
            stock: 9
        },
        {
            id: 9,
            name: 'Buket Calla Lily Modern',
            price: 510000,
            image: 'image/calla lily.jpg',
            description: 'Calla lily putih elegan dengan tangkai panjang.',
            meaning: 'Calla lily melambangkan keindahan yang megah dan kemurnian.',
            colors: ["Putih", "Kuning"],
            sizes: ["Sedang", "Besar"],
            stock: 11
        },
        {
            id: 10,
            name: 'Buket Mixed Luxury',
            price: 750000,
            image: 'image/mixed blue.jpg',
            description: 'Kombinasi premium mawar, lily, peony, dan anggrek.',
            meaning: 'Buket mewah yang melambangkan kemakmuran dan kebahagiaan abadi.',
            colors: ["Campuran"],
            sizes: ["Besar"],
            stock: 6
        }
    ],
    'ulang-tahun': [
        {
            id: 11,
            name: 'Buket Bunga Cerah',
            price: 250000,
            image: 'image/mix crh.jpg',
            description: 'Kombinasi bunga berwarna cerah untuk menyemarakkan hari spesial.',
            meaning: 'Bunga berwarna cerah melambangkan sukacita dan energi positif, sempurna untuk merayakan kehidupan.',
            colors: ["Campuran", "Merah & Kuning", "Pink & Ungu"],
            sizes: ["Kecil", "Sedang", "Besar"],
            stock: 20
        },
        {
            id: 12,
            name: 'Buket Gerbera Ceria',
            price: 280000,
            image: 'image/gerbera.jpg',
            description: 'Gerbera dalam berbagai warna dengan tambahan bunga kecil.',
            meaning: 'Gerbera melambangkan kepolosan dan kebahagiaan, mencerminkan semangat muda dan keceriaan.',
            colors: ["Merah", "Kuning", "Oranye", "Pink"],
            sizes: ["Kecil", "Sedang"],
            stock: 25
        },
        {
            id: 13,
            name: 'Buket Sunflower Happy',
            price: 320000,
            image: 'image/sunflower.jpg',
            description: 'Sunflower segar dengan paduan bunga musim panas.',
            meaning: 'Sunflower melambangkan ketulusan dan pengabdian, serta membawa energi positif dan kehangatan.',
            colors: ["Kuning"],
            sizes: ["Sedang", "Besar"],
            stock: 15
        },
        {
            id: 14,
            name: 'Buket Daisy Fresh',
            price: 220000,
            image: 'image/daisy.jpg',
            description: 'Daisy putih dan kuning dengan greenery segar.',
            meaning: 'Daisy melambangkan kepolosan, kesetiaan, dan awal yang baru.',
            colors: ["Putih", "Kuning"],
            sizes: ["Kecil", "Sedang"],
            stock: 30
        },
        {
            id: 15,
            name: 'Buket Carnation Colorful',
            price: 260000,
            image: 'image/Carnation.jpg',
            description: 'Anyelir warna-warni dengan baby breath.',
            meaning: 'Anyelir melambangkan kebahagiaan, pesona, dan cinta yang tulus.',
            colors: ["Merah", "Pink", "Putih", "Campuran"],
            sizes: ["Kecil", "Sedang"],
            stock: 22
        },
        {
            id: 16,
            name: 'Buket Mawar Pink',
            price: 240000,
            image: 'image/mwr pink.jpg',
            description: 'Mawar pink segar dengan daun hijau.',
            meaning: 'Mawar pink melambangkan kasih sayang dan kebahagiaan.',
            colors: ["Pink", "Merah Muda"],
            sizes: ["Kecil", "Sedang"],
            stock: 18
        },
        {
            id: 17,
            name: 'Buket Marigold Gold',
            price: 270000,
            image: 'image/marigold.jpg',
            description: 'Marigold oranye dan kuning dengan daun hijau.',
            meaning: 'Marigold melambangkan kreativitas, semangat, dan keberanian.',
            colors: ["Oranye", "Kuning"],
            sizes: ["Kecil", "Sedang"],
            stock: 20
        },
        {
            id: 18,
            name: 'Buket Freesia Sweet',
            price: 290000,
            image: 'image/freesia.jpg',
            description: 'Freesia wangi dengan warna pastel yang lembut.',
            meaning: 'Freesia melambangkan kepolosan, kepercayaan, dan persahabatan.',
            colors: ["Putih", "Kuning", "Ungu"],
            sizes: ["Kecil", "Sedang"],
            stock: 16
        },
        {
            id: 19,
            name: 'Buket Alstroemeria Friendship',
            price: 310000,
            image: 'image/Alstroemeria.jpg',
            description: 'Alstroemeria warna-warni dengan kelopak yang unik.',
            meaning: 'Alstroemeria melambangkan persahabatan, kemakmuran, dan kekayaan.',
            colors: ["Pink", "Oranye", "Putih", "Ungu"],
            sizes: ["Sedang"],
            stock: 14
        },
        {
            id: 20,
            name: 'Buket Mixed Birthday',
            price: 350000,
            image: 'image/mix birthday.jpg',
            description: 'Kombinasi spesial bunga ulang tahun dengan pita dekorasi.',
            meaning: 'Buket spesial yang melambangkan sukacita dan harapan untuk tahun baru kehidupan.',
            colors: ["Campuran"],
            sizes: ["Sedang", "Besar"],
            stock: 12
        }
    ],
    'wisuda': [
        {
            id: 21,
            name: 'Buket Krisan Elegan',
            price: 300000,
            image: 'image/krisan.jpg',
            description: 'Krisan putih dengan aksen pita emas dan perak.',
            meaning: 'Krisan melambangkan kesuksesan dan pencapaian, cocok untuk merayakan kelulusan.',
            colors: ["Putih", "Kuning"],
            sizes: ["Sedang", "Besar"],
            stock: 15
        },
        {
            id: 22,
            name: 'Buket Sunflower',
            price: 450000,
            image: 'image/sun gradu.jpg',
            description: 'Sunflower bersinar terang bersama boneka wisuda sebagai simbol keberhasilan dan awal perjalanan baru, dipercantik filler dan daun hias.',
            meaning: 'Sunflower mencerminkan pencapaian yang membanggakan, optimisme, dan perjalanan baru yang penuh harapan.',
            colors: ["Kuning"],
            sizes: ["Besar"],
            stock: 10
        },
        {
            id: 23,
            name: 'Buket Lily Success',
            price: 380000,
            image: 'image/lily putih.jpg',
            description: 'Lily putih dengan sentuhan hijau segar.',
            meaning: 'Lily melambangkan kemurnian, komitmen, dan pencapaian yang gemilang.',
            colors: ["Putih"],
            sizes: ["Sedang", "Besar"],
            stock: 12
        },
        {
            id: 24,
            name: 'Buket Rose Graduation',
            price: 420000,
            image: 'image/mwr gradu.jpg',
            description: 'Mawar merah dan putih dengan pita wisuda.',
            meaning: 'Mawar melambangkan penghargaan dan kebanggaan atas prestasi yang dicapai.',
            colors: ["Merah", "Putih"],
            sizes: ["Sedang", "Besar"],
            stock: 14
        },
        {
            id: 25,
            name: 'Buket Gladiolus',
            price: 350000,
            image: 'image/Gladiolus.jpg',
            description: 'Gladiolus tinggi dengan warna yang anggun.',
            meaning: 'Gladiolus melambangkan kekuatan karakter, integritas, dan kehormatan.',
            colors: ["Merah", "Pink", "Putih"],
            sizes: ["Besar"],
            stock: 8
        },
        {
            id: 26,
            name: 'Buket Delphinium Blue',
            price: 390000,
            image: 'image/Delphinium.jpg',
            description: 'Delphinium biru dengan tangkai yang menjulang.',
            meaning: 'Delphinium melambangkan pencapaian tinggi dan aspirasi yang besar.',
            colors: ["Biru", "Ungu"],
            sizes: ["Besar"],
            stock: 9
        },
        {
            id: 27,
            name: 'Buket Iris Wisdom',
            price: 330000,
            image: 'image/iris.jpg',
            description: 'Iris ungu dengan bentuk yang elegan.',
            meaning: 'Iris melambangkan kebijaksanaan, kepercayaan, dan pengetahuan.',
            colors: ["Ungu", "Biru", "Putih"],
            sizes: ["Sedang"],
            stock: 11
        },
        {
            id: 28,
            name: 'Buket Statice Memory',
            price: 280000,
            image: 'image/Statice.jpg',
            description: 'Statice warna-warni dengan tekstur unik.',
            meaning: 'Statice melambangkan kenangan indah dan keberhasilan yang tak terlupakan.',
            colors: ["Ungu", "Pink", "Kuning"],
            sizes: ["Kecil", "Sedang"],
            stock: 20
        },
        {
            id: 29,
            name: 'Buket Mixed Graduate',
            price: 480000,
            image: 'image/gradu.jpg',
            description: 'Kombinasi bunga premium untuk wisudawan.',
            meaning: 'Buket spesial yang melambangkan keberhasilan dan awal perjalanan baru.',
            colors: ["Campuran"],
            sizes: ["Besar"],
            stock: 7
        },
        {
            id: 30,
            name: 'Buket Premium Success',
            price: 550000,
            image: 'image/fancy.jpg',
            description: 'Buket mewah dengan bunga-bunga pilihan terbaik.',
            meaning: 'Melambangkan pencapaian tertinggi dan kesuksesan yang gemilang.',
            colors: ["Campuran Premium"],
            sizes: ["Besar"],
            stock: 5
        }
    ],
    'hari-ibu': [
        {
            id: 31,
            name: 'Buket Anyelir Kasih',
            price: 280000,
            image: 'image/anyelir.jpg',
            description: 'Anyelir merah muda dengan sentuhan lembut.',
            meaning: 'Anyelir melambangkan kasih sayang ibu yang tulus dan tanpa syarat.',
            colors: ["Pink", "Merah", "Putih"],
            sizes: ["Kecil", "Sedang"],
            stock: 18
        },
        {
            id: 32,
            name: 'Buket Mawar Pink Ibu',
            price: 350000,
            image: 'image/mwr pink.jpg',
            description: 'Mawar merah muda dengan baby breath dan wrapping khusus.',
            meaning: 'Mawar merah muda melambangkan rasa terima kasih dan apresiasi kepada ibu tercinta.',
            colors: ["Pink", "Merah Muda"],
            sizes: ["Sedang", "Besar"],
            stock: 15
        },
        {
            id: 33,
            name: 'Buket Lily White Mother',
            price: 420000,
            image: 'image/lily putih.jpg',
            description: 'Lily putih dengan sentuhan elegan dan harum.',
            meaning: 'Lily putih melambangkan kemurnian kasih ibu dan pengorbanan tanpa pamrih.',
            colors: ["Putih"],
            sizes: ["Sedang", "Besar"],
            stock: 12
        },
        {
            id: 34,
            name: 'Buket Peony Love',
            price: 480000,
            image: 'image/peony pink.jpg',
            description: 'Peony merah muda dengan kelopak yang indah.',
            meaning: 'Peony melambangkan kemakmuran dan kebahagiaan keluarga berkat kasih ibu.',
            colors: ["Pink", "Putih"],
            sizes: ["Besar"],
            stock: 10
        },
        {
            id: 35,
            name: 'Buket Freesia Sweet Mom',
            price: 320000,
            image: 'image/freesia.jpg',
            description: 'Freesia wangi dengan warna-warna lembut.',
            meaning: 'Freesia melambangkan kelembutan dan perhatian ibu yang tak terhingga.',
            colors: ["Putih", "Kuning", "Ungu"],
            sizes: ["Kecil", "Sedang"],
            stock: 16
        },
        {
            id: 36,
            name: 'Buket Ranunculus Tender',
            price: 380000,
            image: 'image/ranuculus.jpg',
            description: 'Ranunculus pastel dengan tekstur yang lembut.',
            meaning: 'Ranunculus melambangkan pesona dan keanggunan seorang ibu.',
            colors: ["Pink", "Putih", "Kuning"],
            sizes: ["Sedang"],
            stock: 14
        },
        {
            id: 37,
            name: 'Buket Alstroemeria Family',
            price: 290000,
            image: 'image/Alstroemeria.jpg',
            description: 'Alstroemeria warna-warni yang cerah.',
            meaning: 'Alstroemeria melambangkan ikatan keluarga yang kuat dan kasih sayang.',
            colors: ["Pink", "Oranye", "Kuning", "Putih"],
            sizes: ["Kecil", "Sedang"],
            stock: 20
        },
        {
            id: 38,
            name: 'Buket Gerbera Happy Mom',
            price: 310000,
            image: 'image/gerbera.jpg',
            description: 'Gerbera cerah dengan berbagai warna.',
            meaning: 'Gerbera melambangkan kebahagiaan dan keceriaan yang dibawa ibu.',
            colors: ["Merah", "Kuning", "Oranye", "Pink"],
            sizes: ["Sedang"],
            stock: 17
        },
        {
            id: 39,
            name: 'Buket Mixed Mother Love',
            price: 450000,
            image: 'image/mix ibu.jpg',
            description: 'Kombinasi bunga spesial untuk hari ibu.',
            meaning: 'Melambangkan segala bentuk kasih sayang dan pengorbanan ibu.',
            colors: ["Campuran"],
            sizes: ["Besar"],
            stock: 9
        },
        {
            id: 40,
            name: 'Buket Premium Mother',
            price: 520000,
            image: 'image/prem.jpg',
            description: 'Buket mewah dengan bunga-bunga pilihan.',
            meaning: 'Melambangkan penghargaan tertinggi untuk ibu tercinta.',
            colors: ["Campuran Premium"],
            sizes: ["Besar"],
            stock: 6
        }
    ],
    'hari-guru': [
        {
            id: 41,
            name: 'Buket Bunga Campuran',
            price: 220000,
            image: 'image/mix crh.jpg',
            description: 'Beragam bunga dengan warna harmonis untuk penghargaan.',
            meaning: 'Bunga campuran melambangkan berbagai kualitas baik seorang guru: kesabaran, kebijaksanaan, dan dedikasi.',
            colors: ["Campuran"],
            sizes: ["Kecil", "Sedang"],
            stock: 25
        },
        {
            id: 42,
            name: 'Buket Anyelir Kuning',
            price: 260000,
            image: 'image/anyelir kng.jpg',
            description: 'Anyelir kuning cerah dengan daun hijau segar.',
            meaning: 'Anyelir kuning melambangkan rasa terima kasih dan penghargaan yang mendalam.',
            colors: ["Kuning"],
            sizes: ["Kecil", "Sedang"],
            stock: 20
        },
        {
            id: 43,
            name: 'Buket Krisan Guru',
            price: 280000,
            image: 'image/krisan.jpg',
            description: 'Krisan putih dengan sentuhan elegan.',
            meaning: 'Krisan melambangkan kesetiaan, kejujuran, dan dedikasi seorang guru.',
            colors: ["Putih", "Kuning"],
            sizes: ["Sedang"],
            stock: 18
        },
        {
            id: 44,
            name: 'Buket Lily Wisdom',
            price: 350000,
            image: 'image/lily putih.jpg',
            description: 'Lily putih dengan bentuk yang anggun.',
            meaning: 'Lily melambangkan kebijaksanaan dan kemurnian niat dalam mendidik.',
            colors: ["Putih"],
            sizes: ["Sedang", "Besar"],
            stock: 15
        },
        {
            id: 45,
            name: 'Buket Orchid Respect',
            price: 420000,
            image: 'image/orchid.jpg',
            description: 'Anggrek ungu dengan keanggunan khas.',
            meaning: 'Anggrek melambangkan penghormatan dan kekaguman pada seorang guru.',
            colors: ["Ungu", "Putih"],
            sizes: ["Sedang", "Besar"],
            stock: 12
        },
        {
            id: 46,
            name: 'Buket Rose Appreciation',
            price: 380000,
            image: 'image/mwr kng.jpg',
            description: 'Mawar kuning dan putih yang elegan.',
            meaning: 'Mawar kuning melambangkan persahabatan dan apresiasi yang tulus.',
            colors: ["Kuning", "Putih"],
            sizes: ["Sedang"],
            stock: 16
        },
        {
            id: 47,
            name: 'Buket Iris Knowledge',
            price: 320000,
            image: 'image/iris.jpg',
            description: 'Iris ungu dengan bentuk yang unik.',
            meaning: 'Iris melambangkan kebijaksanaan, kepercayaan, dan pengetahuan.',
            colors: ["Ungu", "Biru"],
            sizes: ["Kecil", "Sedang"],
            stock: 14
        },
        {
            id: 48,
            name: 'Buket Sunflower Guidance',
            price: 290000,
            image: 'image/sunflower.jpg',
            description: 'Sunflower cerah dengan energi positif.',
            meaning: 'Sunflower melambangkan bimbingan dan arahan yang diberikan guru.',
            colors: ["Kuning"],
            sizes: ["Sedang", "Besar"],
            stock: 17
        },
        {
            id: 49,
            name: 'Buket Mixed Teacher',
            price: 450000,
            image: 'image/mix te.jpg',
            description: 'Kombinasi bunga spesial untuk guru.',
            meaning: 'Melambangkan penghargaan atas semua pengorbanan dan dedikasi guru.',
            colors: ["Campuran"],
            sizes: ["Besar"],
            stock: 10
        },
        {
            id: 50,
            name: 'Buket Premium Educator',
            price: 520000,
            image: 'image/prem te.jpg',
            description: 'Buket mewah dengan bunga pilihan terbaik.',
            meaning: 'Melambangkan penghormatan tertinggi untuk pendidik yang inspiratif.',
            colors: ["Campuran Premium"],
            sizes: ["Besar"],
            stock: 8
        }
    ],
    'valentine': [
        {
            id: 51,
            name: 'Buket Mawar Merah Passion',
            price: 400000,
            image: 'image/mwr mrh.jpg',
            description: 'Mawar merah segar dengan bentuk love.',
            meaning: 'Mawar merah adalah simbol cinta dan gairah abadi, sempurna untuk mengungkapkan perasaan terdalam.',
            colors: ["Merah"],
            sizes: ["Kecil", "Sedang", "Besar"],
            stock: 20
        },
        {
            id: 52,
            name: 'Buket Romance Mix',
            price: 380000,
            image: 'image/mix val.jpg',
            description: 'Perpaduan mawar merah, lily, dan bunga romantis lainnya.',
            meaning: 'Kombinasi bunga romantis melambangkan kompleksitas dan keindahan cinta yang terus berkembang.',
            colors: ["Merah", "Pink", "Putih"],
            sizes: ["Sedang", "Besar"],
            stock: 15
        },
        {
            id: 53,
            name: 'Buket Peony Love Story',
            price: 450000,
            image: 'image/peony pink.jpg',
            description: 'Peony merah muda dengan kelopak yang indah.',
            meaning: 'Peony melambangkan cinta pada pandangan pertama dan kebahagiaan pernikahan.',
            colors: ["Pink", "Merah Muda"],
            sizes: ["Besar"],
            stock: 12
        },
        {
            id: 54,
            name: 'Buket Tulip Eternal Love',
            price: 350000,
            image: 'image/tulip mrh.jpg',
            description: 'Tulip merah dengan bentuk yang elegan.',
            meaning: 'Tulip merah melambangkan cinta yang sempurna dan deklarasi cinta.',
            colors: ["Merah", "Pink"],
            sizes: ["Kecil", "Sedang"],
            stock: 18
        },
        {
            id: 55,
            name: 'Buket Orchid Desire',
            price: 520000,
            image: 'image/orchid purple.jpg',
            description: 'Anggrek ungu dengan keanggunan misterius.',
            meaning: 'Anggrek melambangkan gairah, keindahan, dan cinta yang langka.',
            colors: ["Ungu", "Putih"],
            sizes: ["Sedang", "Besar"],
            stock: 10
        },
        {
            id: 56,
            name: 'Buket Lily Pure Love',
            price: 420000,
            image: 'image/lily putih.jpg',
            description: 'Lily putih dengan kemurnian yang memesona.',
            meaning: 'Lily melambangkan kemurnian cinta dan komitmen yang tulus.',
            colors: ["Putih"],
            sizes: ["Sedang", "Besar"],
            stock: 14
        },
        {
            id: 57,
            name: 'Buket Ranunculus Charm',
            price: 380000,
            image: 'image/ranuculus.jpg',
            description: 'Ranunculus warna pastel yang romantis.',
            meaning: 'Ranunculus melambangkan pesona dan daya tarik yang memikat.',
            colors: ["Pink", "Putih", "Krem"],
            sizes: ["Sedang"],
            stock: 16
        },
        {
            id: 58,
            name: 'Buket Freesia Sweetheart',
            price: 320000,
            image: 'image/freesia.jpg',
            description: 'Freesia wangi dengan aroma yang lembut.',
            meaning: 'Freesia melambangkan kepercayaan dan persahabatan dalam cinta.',
            colors: ["Putih", "Kuning", "Ungu"],
            sizes: ["Kecil", "Sedang"],
            stock: 19
        },
        {
            id: 59,
            name: 'Buket Mixed Valentine',
            price: 480000,
            image: 'image/mix val.jpg',
            description: 'Kombinasi spesial bunga valentine.',
            meaning: 'Melambangkan segala bentuk ekspresi cinta dan kasih sayang.',
            colors: ["Campuran"],
            sizes: ["Besar"],
            stock: 11
        },
        {
            id: 60,
            name: 'Buket Premium Valentine',
            price: 650000,
            image: 'image/prem val.jpg',
            description: 'Buket mewah dengan bunga-bunga terbaik.',
            meaning: 'Melambangkan cinta yang tak ternilai dan komitmen abadi.',
            colors: ["Campuran Premium"],
            sizes: ["Besar"],
            stock: 7
        }
    ],
    'pemakaman': [
        {
            id: 61,
            name: 'Karangan Bunga Lily Putih',
            price: 350000,
            image: 'image/lily putih.jpg',
            description: 'Lily putih dengan sentuhan hijau yang menenangkan.',
            meaning: 'Lily putih melambangkan kedamaian dan kemurnian jiwa yang telah pergi.',
            colors: ["Putih"],
            sizes: ["Sedang", "Besar"],
            stock: 12
        },
        {
            id: 62,
            name: 'Karangan Bunga Krisan Putih',
            price: 320000,
            image: 'image/krisan.jpg',
            description: 'Krisan putih dengan rangkaian yang elegan.',
            meaning: 'Krisan putih melambangkan kesetiaan dan kejujuran dalam mengenang almarhum.',
            colors: ["Putih"],
            sizes: ["Sedang", "Besar"],
            stock: 15
        },
        {
            id: 63,
            name: 'Karangan Bunga Mawar Putih',
            price: 380000,
            image: 'image/mwr putih.jpg',
            description: 'Mawar putih dengan baby breath yang lembut.',
            meaning: 'Mawar putih melambangkan penghormatan terakhir dan kedamaian abadi.',
            colors: ["Putih"],
            sizes: ["Sedang", "Besar"],
            stock: 10
        },
        {
            id: 64,
            name: 'Karangan Bunga Gladiolus',
            price: 300000,
            image: 'image/Gladiolus.jpg',
            description: 'Gladiolus dengan tangkai yang menjulang tinggi.',
            meaning: 'Gladiolus melambangkan kekuatan karakter dan integritas almarhum.',
            colors: ["Putih", "Merah Muda"],
            sizes: ["Besar"],
            stock: 8
        },
        {
            id: 65,
            name: 'Karangan Bunga Orchid Putih',
            price: 450000,
            image: 'image/orchid.jpg',
            description: 'Anggrek putih dengan keanggunan yang tenang.',
            meaning: 'Anggrek putih melambangkan keanggunan dan kedamaian jiwa.',
            colors: ["Putih"],
            sizes: ["Sedang", "Besar"],
            stock: 9
        },
        {
            id: 66,
            name: 'Karangan Bunga Campuran Putih',
            price: 280000,
            image: 'image/mix putih.jpg',
            description: 'Beragam bunga putih dalam satu karangan.',
            meaning: 'Bunga putih melambangkan kesucian dan kedamaian abadi.',
            colors: ["Putih"],
            sizes: ["Kecil", "Sedang"],
            stock: 20
        },
        {
            id: 67,
            name: 'Karangan Bunga Carnation Putih',
            price: 260000,
            image: 'image/Carnation.jpg',
            description: 'Anyelir putih dengan kesan yang lembut.',
            meaning: 'Anyelir putih melambangkan cinta dan penghormatan yang tulus.',
            colors: ["Putih"],
            sizes: ["Kecil", "Sedang"],
            stock: 18
        },
        {
            id: 68,
            name: 'Karangan Bunga Freesia',
            price: 290000,
            image: 'image/freesia.jpg',
            description: 'Freesia putih dengan aroma yang menenangkan.',
            meaning: 'Freesia melambangkan kepolosan dan ketulusan dalam berduka.',
            colors: ["Putih"],
            sizes: ["Sedang"],
            stock: 14
        },
        {
            id: 69,
            name: 'Karangan Bunga Mixed Memorial',
            price: 380000,
            image: 'image/kar prem.jpg',
            description: 'Kombinasi bunga putih untuk penghormatan.',
            meaning: 'Melambangkan penghormatan terakhir dan doa untuk kedamaian.',
            colors: ["Putih", "Krem"],
            sizes: ["Besar"],
            stock: 7
        },
        {
            id: 70,
            name: 'Karangan Bunga Premium Tribute',
            price: 500000,
            image: 'image/kar.jpg',
            description: 'Karangan bunga mewah dengan bunga pilihan.',
            meaning: 'Melambangkan penghormatan tertinggi dan kenangan yang tak terlupakan.',
            colors: ["Putih"],
            sizes: ["Besar"],
            stock: 5
        }
    ],
    'keagamaan': [
        {
            id: 71,
            name: 'Buket Bunga Suci',
            price: 280000,
            image: 'image/mix putih.jpg',
            description: 'Bunga-bunga putih untuk upacara keagamaan.',
            meaning: 'Bunga putih melambangkan kesucian dan ketulusan dalam beribadah.',
            colors: ["Putih"],
            sizes: ["Kecil", "Sedang"],
            stock: 20
        },
        {
            id: 72,
            name: 'Rangkaian Bunga Altar',
            price: 350000,
            image: 'image/al.jpg',
            description: 'Rangkaian bunga khusus untuk tempat ibadah.',
            meaning: 'Bunga dalam rangkaian khusus melambangkan pengabdian dan rasa syukur kepada Yang Maha Kuasa.',
            colors: ["Putih", "Kuning"],
            sizes: ["Sedang", "Besar"],
            stock: 15
        },
        {
            id: 73,
            name: 'Lotus Sacred',
            price: 280000,
            image: 'image/lotus.jpg',
            description: 'Lotus dengan makna spiritual yang dalam.',
            meaning: 'Lotus melambangkan kemurnian, pencerahan, dan kebangkitan spiritual.',
            colors: ["Putih", "Pink"],
            sizes: ["Kecil", "Sedang"],
            stock: 12
        },
        {
            id: 74,
            name: 'Buket Bunga Meditasi',
            price: 320000,
            image: 'image/mix meditasi.jpg',
            description: 'Bunga-bunga yang menenangkan untuk meditasi.',
            meaning: 'Melambangkan ketenangan jiwa dan kedamaian batin dalam spiritualitas.',
            colors: ["Putih", "Ungu"],
            sizes: ["Sedang"],
            stock: 14
        },
        {
            id: 75,
            name: 'Buket Marigold Prayer',
            price: 240000,
            image: 'image/mar.jpg',
            description: 'Marigold oranye dengan makna tradisional.',
            meaning: 'Marigold melambangkan cahaya spiritual dan doa yang tulus.',
            colors: ["Oranye", "Kuning"],
            sizes: ["Kecil", "Sedang"],
            stock: 25
        },
        {
            id: 76,
            name: 'Buket Bunga Puja',
            price: 380000,
            image: 'image/puja.jpg',
            description: 'Bunga-bunga khusus untuk persembahan.',
            meaning: 'Melambangkan pengabdian dan rasa syukur dalam ritual keagamaan.',
            colors: ["Putih", "Kuning", "Merah"],
            sizes: ["Sedang", "Besar"],
            stock: 10
        },
        {
            id: 77,
            name: 'Buket Spiritual Harmony',
            price: 420000,
            image: 'image/harmony.jpg',
            description: 'Harmoni bunga-bunga spiritual.',
            meaning: 'Melambangkan keseimbangan dan harmoni dalam kehidupan spiritual.',
            colors: ["Putih", "Ungu", "Biru"],
            sizes: ["Besar"],
            stock: 8
        },
        {
            id: 78,
            name: 'Buket Bunga Doa',
            price: 290000,
            image: 'image/doa.jpg',
            description: 'Bunga-bunga untuk momen berdoa.',
            meaning: 'Melambangkan ketulusan dan kekhusyukan dalam berdoa.',
            colors: ["Putih"],
            sizes: ["Kecil", "Sedang"],
            stock: 18
        },
        {
            id: 79,
            name: 'Buket Sanctity',
            price: 460000,
            image: 'image/sanctity.jpg',
            description: 'Buket bunga suci dan anggun.',
            meaning: 'Melambangkan kesucian dan keanggunan dalam beribadah.',
            colors: ["Putih"],
            sizes: ["Besar"],
            stock: 9
        },
        {
            id: 80,
            name: 'Buket Divine Blessing',
            price: 520000,
            image: 'image/blessing.jpg',
            description: 'Buket khusus untuk berkat ilahi.',
            meaning: 'Melambangkan harapan untuk berkat dan perlindungan ilahi.',
            colors: ["Putih", "Emas"],
            sizes: ["Besar"],
            stock: 6
        }
    ],
    'nasional': [
        {
            id: 81,
            name: 'Buket Merah Putih',
            price: 320000,
            image: 'image/buket mrh pth.jpg',
            description: 'Kombinasi bunga merah dan putih dengan sentuhan hijau.',
            meaning: 'Warna merah dan putih melambangkan semangat patriotisme dan cinta tanah air.',
            colors: ["Merah & Putih"],
            sizes: ["Sedang", "Besar"],
            stock: 20
        },
        {
            id: 82,
            name: 'Buket Bunga Nasional',
            price: 280000,
            image: 'image/nasional.jpg',
            description: 'Bunga-bunga dengan tema kebangsaan.',
            meaning: 'Melambangkan keberagaman dan persatuan bangsa Indonesia.',
            colors: ["Merah", "Putih"],
            sizes: ["Kecil", "Sedang"],
            stock: 25
        },
        {
            id: 83,
            name: 'Buket Patriotik',
            price: 350000,
            image: 'image/patriotik.jpg',
            description: 'Buket dengan sentuhan semangat nasionalisme.',
            meaning: 'Melambangkan semangat perjuangan dan cinta tanah air.',
            colors: ["Merah", "Putih", "Kuning"],
            sizes: ["Sedang", "Besar"],
            stock: 15
        },
        {
            id: 84,
            name: 'Buket Kemerdekaan',
            price: 380000,
            image: 'image/kemerdekaan.jpg',
            description: 'Buket spesial untuk hari kemerdekaan.',
            meaning: 'Melambangkan kebebasan dan kemerdekaan bangsa.',
            colors: ["Merah", "Putih"],
            sizes: ["Besar"],
            stock: 12
        },
        {
            id: 85,
            name: 'Buket Bhinneka Tunggal Ika',
            price: 420000,
            image: 'image/bhinneka.jpg',
            description: 'Beragam bunga dalam satu kesatuan.',
            meaning: 'Melambangkan keberagaman dalam persatuan Indonesia.',
            colors: ["Campuran"],
            sizes: ["Besar"],
            stock: 10
        },
        {
            id: 86,
            name: 'Buket Garuda',
            price: 450000,
            image: 'image/garuda.jpg',
            description: 'Buket dengan sentuhan elemen Garuda.',
            meaning: 'Melambangkan kekuatan dan kedaulatan bangsa Indonesia.',
            colors: ["Merah", "Putih", "Emas"],
            sizes: ["Besar"],
            stock: 8
        },
        {
            id: 87,
            name: 'Buket Nusantara',
            price: 290000,
            image: 'image/nusantara.jpg',
            description: 'Buket dengan bunga-bunga khas Indonesia.',
            meaning: 'Melambangkan kekayaan flora dan budaya Indonesia.',
            colors: ["Campuran"],
            sizes: ["Sedang"],
            stock: 18
        },
        {
            id: 88,
            name: 'Buket Persatuan',
            price: 320000,
            image: 'image/persatuan.jpg',
            description: 'Buket simbol persatuan bangsa.',
            meaning: 'Melambangkan persatuan dan kesatuan Indonesia.',
            colors: ["Merah", "Putih"],
            sizes: ["Sedang", "Besar"],
            stock: 16
        },
        {
            id: 89,
            name: 'Buket Kebanggaan Nasional',
            price: 480000,
            image: 'image/kebanggaan.jpg',
            description: 'Buket mewah untuk hari nasional.',
            meaning: 'Melambangkan kebanggaan sebagai bangsa Indonesia.',
            colors: ["Merah", "Putih"],
            sizes: ["Besar"],
            stock: 9
        },
        {
            id: 90,
            name: 'Buket Cinta Tanah Air',
            price: 520000,
            image: 'image/cinta tanah air.jpg',
            description: 'Buket premium untuk ekspresi cinta tanah air.',
            meaning: 'Melambangkan kecintaan yang mendalam terhadap Indonesia.',
            colors: ["Merah", "Putih", "Emas"],
            sizes: ["Besar"],
            stock: 7
        }
    ]
};

// Inisialisasi keranjang dan wishlist dari localStorage
let cart = JSON.parse(localStorage.getItem('bloomifyCart')) || {};
let wishlist = JSON.parse(localStorage.getItem('bloomifyWishlist')) || {};

// Variabel untuk modal
let currentProductId = null;
let selectedColor = null;
let selectedSize = null;
let modalQuantity = 1;

// DOM Elements
const categoriesSection = document.getElementById('categoriesSection');
const recommendationsSection = document.getElementById('recommendationsSection');
const recommendationTitle = document.getElementById('recommendationTitle');
const bouquetsGrid = document.getElementById('bouquetsGrid');
const backBtn = document.getElementById('backBtn');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const notification = document.getElementById('notification');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');

// Event Listeners for Navigation
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', function() {
            mainNav.classList.toggle('active');
        });
    }
    
    // Update cart counters
    updateNavCounters();
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (mainNav && mobileMenuBtn && mainNav.classList.contains('active')) {
            if (!mainNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                mainNav.classList.remove('active');
            }
        }
    });

    // Event Listeners untuk tombol di navbar
    const cartNav = document.getElementById('cart-nav');
    const wishlistNav = document.getElementById('wishlist-nav');
    const profileNav = document.getElementById('profile-nav');

    if (cartNav) {
        cartNav.addEventListener('click', function(e) {
            e.preventDefault();
            cartModal.classList.add('active');
            updateCartModal();
        });
    }

    if (wishlistNav) {
        wishlistNav.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Fitur wishlist akan segera tersedia di halaman ini');
        });
    }

    if (profileNav) {
        profileNav.addEventListener('click', function(e) {
            e.preventDefault();
            showAuthModal();
        });
    }

    // Event Listeners untuk modal
    const closeModalBtn = document.getElementById('closeModal');
    const closeAuthModalBtn = document.getElementById('closeAuthModal');
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }
    
    if (closeAuthModalBtn) {
        closeAuthModalBtn.addEventListener('click', closeAuthModal);
    }
    
    if (closeCart) {
        closeCart.addEventListener('click', () => {
            cartModal.classList.remove('active');
        });
    }

    // Event Listeners untuk quantity di modal
    const minusModal = document.querySelector('.minus-modal');
    const plusModal = document.querySelector('.plus-modal');
    
    if (minusModal) {
        minusModal.addEventListener('click', function() {
            if (modalQuantity > 1) {
                modalQuantity--;
                document.getElementById('modalQuantity').textContent = modalQuantity;
            }
        });
    }
    
    if (plusModal) {
        plusModal.addEventListener('click', function() {
            const product = getProductById(currentProductId);
            if (product && modalQuantity < product.stock) {
                modalQuantity++;
                document.getElementById('modalQuantity').textContent = modalQuantity;
            }
        });
    }

    // Event listener untuk tombol tambah ke keranjang di modal
    const confirmAddToCart = document.getElementById('confirmAddToCart');
    if (confirmAddToCart) {
        confirmAddToCart.addEventListener('click', addToCartFromModal);
    }

    // Event listener untuk tombol wishlist di modal
    const addToWishlistModal = document.getElementById('addToWishlistModal');
    if (addToWishlistModal) {
        addToWishlistModal.addEventListener('click', function() {
            if (currentProductId) {
                toggleWishlist(currentProductId);
                closeModal();
            }
        });
    }

    // Event Listeners untuk auth modal
    const switchToRegister = document.getElementById('switchToRegister');
    const switchToLogin = document.getElementById('switchToLogin');
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    
    if (switchToRegister) {
        switchToRegister.addEventListener('click', function(e) {
            e.preventDefault();
            showRegisterForm();
        });
    }
    
    if (switchToLogin) {
        switchToLogin.addEventListener('click', function(e) {
            e.preventDefault();
            showLoginForm();
        });
    }
    
    if (loginTab) {
        loginTab.addEventListener('click', function() {
            showLoginForm();
        });
    }
    
    if (registerTab) {
        registerTab.addEventListener('click', function() {
            showRegisterForm();
        });
    }

    // Event Listeners untuk form login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Login berhasil! (simulasi)');
            closeAuthModal();
        });
    }

    // Event Listeners untuk form register
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Pendaftaran berhasil! (simulasi)');
            closeAuthModal();
        });
    }

    // Event listener untuk tombol checkout
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (Object.keys(cart).length === 0) {
                alert('Keranjang belanja Anda kosong!');
                return;
            }
            alert('Terima kasih! Pesanan Anda sedang diproses.');
            cart = {};
            localStorage.setItem('bloomifyCart', JSON.stringify(cart));
            updateCartModal();
            updateNavCounters();
            cartModal.classList.remove('active');
        });
    }

    // Event listener untuk tutup notifikasi wishlist
    const closeWishlistNotificationBtn = document.getElementById('closeWishlistNotification');
    if (closeWishlistNotificationBtn) {
        closeWishlistNotificationBtn.addEventListener('click', closeWishlistNotification);
    }
});

// Event Listeners for Recommendation Features
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.getAttribute('data-category');
        showRecommendations(category);
    });
});

if (backBtn) {
    backBtn.addEventListener('click', () => {
        showCategories();
    });
}

// Functions for Navigation
function updateNavCounters() {
    const cartCount = Object.keys(cart).length;
    const wishlistCount = Object.keys(wishlist).length;
    
    const cartCounter = document.querySelector('.cart-counter');
    const wishlistCounter = document.querySelector('.wishlist-counter');
    
    if (cartCounter) cartCounter.textContent = cartCount;
    if (wishlistCounter) wishlistCounter.textContent = wishlistCount;
}

// Functions for Recommendation Features
function showRecommendations(category) {
    if (categoriesSection) categoriesSection.style.display = 'none';
    if (recommendationsSection) recommendationsSection.classList.add('active');
    
    // Set title based on category
    const categoryTitles = {
        'pernikahan': 'Rekomendasi Buket Pernikahan',
        'ulang-tahun': 'Rekomendasi Buket Ulang Tahun',
        'wisuda': 'Rekomendasi Buket Wisuda',
        'hari-ibu': 'Rekomendasi Buket Hari Ibu',
        'hari-guru': 'Rekomendasi Buket Hari Guru',
        'valentine': 'Rekomendasi Buket Valentine',
        'pemakaman': 'Rekomendasi Karangan Bunga Pemakaman',
        'keagamaan': 'Rekomendasi Bunga untuk Acara Keagamaan',
        'nasional': 'Rekomendasi Buket Hari Nasional'
    };
    
    if (recommendationTitle) {
        recommendationTitle.textContent = categoryTitles[category] || 'Rekomendasi Buket';
    }
    
    // Clear previous bouquets
    if (bouquetsGrid) bouquetsGrid.innerHTML = '';
    
    // Add bouquets for the selected category
    if (bouquetData[category] && bouquetsGrid) {
        bouquetData[category].forEach(bouquet => {
            const isInWishlist = wishlist[bouquet.id] ? 'active' : '';
            const wishlistIcon = wishlist[bouquet.id] ? 'fas fa-heart' : 'far fa-heart';
            
            const bouquetCard = document.createElement('div');
            bouquetCard.className = 'bouquet-card';
            bouquetCard.innerHTML = `
                <div class="bouquet-image">
                    <img src="${bouquet.image}" alt="${bouquet.name}" onerror="this.src='https://via.placeholder.com/300x200?text=Gambar+Tidak+Tersedia'">
                </div>
                <div class="bouquet-info">
                    <h3>${bouquet.name}</h3>
                    <div class="bouquet-price">Rp ${bouquet.price.toLocaleString('id-ID')}</div>
                    <p class="bouquet-description">${bouquet.description}</p>
                    <div class="meaning-section">
                        <h4>Makna:</h4>
                        <p>${bouquet.meaning}</p>
                    </div>
                    <div class="product-actions">
                        <button class="btn-add-to-cart" data-product-id="${bouquet.id}">Tambah ke Keranjang</button>
                        <button class="btn-buy-now" data-product-id="${bouquet.id}">Beli Sekarang</button>
                        <button class="wishlist-btn ${isInWishlist}" data-product-id="${bouquet.id}">
                            <i class="${wishlistIcon}"></i>
                        </button>
                    </div>
                </div>
            `;
            bouquetsGrid.appendChild(bouquetCard);
        });
        
        // Add event listeners to the buttons
        document.querySelectorAll('.btn-add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = e.target.getAttribute('data-product-id');
                showAddToCartModal(productId);
            });
        });

        document.querySelectorAll('.btn-buy-now').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = e.target.getAttribute('data-product-id');
                handleBuyNow(productId);
            });
        });

        document.querySelectorAll('.wishlist-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = e.target.closest('.wishlist-btn').getAttribute('data-product-id');
                toggleWishlist(productId);
            });
        });
    }
}

function showCategories() {
    if (recommendationsSection) recommendationsSection.classList.remove('active');
    if (categoriesSection) categoriesSection.style.display = 'block';
}

// Fungsi untuk mendapatkan produk berdasarkan ID
function getProductById(productId) {
    for (const category in bouquetData) {
        const product = bouquetData[category].find(item => item.id == productId);
        if (product) return product;
    }
    return null;
}

// Fungsi untuk menampilkan modal tambah ke keranjang
function showAddToCartModal(productId) {
    const product = getProductById(productId);
    if (!product) return;
    
    currentProductId = productId;
    selectedColor = product.colors ? product.colors[0] : 'Default';
    selectedSize = product.sizes ? product.sizes[0] : 'Standard';
    modalQuantity = 1;
    
    // Update konten modal
    const modalImage = document.getElementById('modalImage');
    const modalProductName = document.getElementById('modalProductName');
    const modalProductPrice = document.getElementById('modalProductPrice');
    const modalQuantityElement = document.getElementById('modalQuantity');
    
    if (modalImage) {
        modalImage.innerHTML = `<img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x200?text=Gambar+Tidak+Tersedia'">`;
    }
    
    if (modalProductName) {
        modalProductName.textContent = product.name;
    }
    
    if (modalProductPrice) {
        let priceText = `Rp ${product.price.toLocaleString()}`;
        modalProductPrice.innerHTML = priceText;
    }
    
    // Update opsi warna jika ada
    const colorOptions = document.getElementById('colorOptions');
    if (colorOptions) {
        colorOptions.innerHTML = '';
        if (product.colors) {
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
        } else {
            colorOptions.innerHTML = '<p>Tidak ada pilihan warna</p>';
        }
    }
    
    // Update opsi ukuran jika ada
    const sizeOptions = document.getElementById('sizeOptions');
    if (sizeOptions) {
        sizeOptions.innerHTML = '';
        if (product.sizes) {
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
        } else {
            sizeOptions.innerHTML = '<p>Tidak ada pilihan ukuran</p>';
        }
    }
    
    // Update info stok
    const stockInfo = document.getElementById('stockInfo');
    if (stockInfo) {
        stockInfo.textContent = `Stok: ${product.stock || 10} tersedia`;
    }
    
    // Update quantity
    if (modalQuantityElement) {
        modalQuantityElement.textContent = modalQuantity;
    }
    
    // Tampilkan modal
    const addToCartModal = document.getElementById('addToCartModal');
    if (addToCartModal) {
        addToCartModal.style.display = 'flex';
    }
}

// Fungsi untuk menutup modal
function closeModal() {
    const addToCartModal = document.getElementById('addToCartModal');
    if (addToCartModal) {
        addToCartModal.style.display = 'none';
    }
}

// Fungsi untuk menutup modal auth
function closeAuthModal() {
    const authModal = document.getElementById('authModal');
    if (authModal) {
        authModal.style.display = 'none';
    }
}

// Fungsi untuk menampilkan modal auth
function showAuthModal() {
    const authModal = document.getElementById('authModal');
    if (authModal) {
        authModal.style.display = 'flex';
        showLoginForm();
    }
}

// Fungsi untuk menampilkan form login
function showLoginForm() {
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const authModalTitle = document.getElementById('authModalTitle');
    
    if (loginTab) loginTab.classList.add('active');
    if (registerTab) registerTab.classList.remove('active');
    if (loginForm) loginForm.classList.add('active');
    if (registerForm) registerForm.classList.remove('active');
    if (authModalTitle) authModalTitle.textContent = 'Masuk ke Akun Bloomify';
}

// Fungsi untuk menampilkan form register
function showRegisterForm() {
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const authModalTitle = document.getElementById('authModalTitle');
    
    if (registerTab) registerTab.classList.add('active');
    if (loginTab) loginTab.classList.remove('active');
    if (registerForm) registerForm.classList.add('active');
    if (loginForm) loginForm.classList.remove('active');
    if (authModalTitle) authModalTitle.textContent = 'Daftar Akun Bloomify';
}

// Fungsi untuk menambah item ke keranjang dari modal
function addToCartFromModal() {
    if (!currentProductId) return;
    
    const product = getProductById(currentProductId);
    const cartId = `${currentProductId}-${selectedColor}-${selectedSize}`;
    
    if (!cart[cartId]) {
        cart[cartId] = {
            ...product,
            quantity: modalQuantity,
            selectedColor: selectedColor,
            selectedSize: selectedSize,
            cartId: cartId
        };
    } else {
        cart[cartId].quantity += modalQuantity;
    }
    
    // Simpan ke localStorage
    localStorage.setItem('bloomifyCart', JSON.stringify(cart));
    
    // Update counter
    updateNavCounters();
    
    // Tampilkan notifikasi
    showNotification('Produk berhasil ditambahkan ke keranjang!');
    
    // Tutup modal
    closeModal();
}

// Fungsi untuk tombol Beli Sekarang
function handleBuyNow(productId) {
    const product = getProductById(productId);
    if (!product) return;
    
    // Tentukan opsi default
    const selectedColor = product.colors ? product.colors[0] : 'Default';
    const selectedSize = product.sizes ? product.sizes[0] : 'Standard';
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
    
    // Tampilkan modal keranjang
    setTimeout(() => {
        if (cartModal) {
            cartModal.classList.add('active');
            updateCartModal();
        }
    }, 1000);
}

// Fungsi untuk menambah/ menghapus item dari wishlist
function toggleWishlist(productId) {
    const product = getProductById(productId);
    
    if (wishlist[productId]) {
        delete wishlist[productId];
        document.querySelectorAll(`.wishlist-btn[data-product-id="${productId}"]`).forEach(btn => {
            btn.innerHTML = '<i class="far fa-heart"></i>';
            btn.classList.remove('active');
        });
        // Tampilkan notifikasi menghapus dari wishlist
        showWishlistNotification(product.name, false);
    } else {
        wishlist[productId] = getProductById(productId);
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

// Fungsi untuk menampilkan notifikasi wishlist
function showWishlistNotification(productName, isAdded) {
    const notification = document.getElementById('wishlistNotification');
    const title = document.getElementById('wishlistNotificationTitle');
    const message = document.getElementById('wishlistNotificationMessage');
    
    if (notification && title && message) {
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
}

// Fungsi untuk menutup notifikasi wishlist
function closeWishlistNotification() {
    const notification = document.getElementById('wishlistNotification');
    if (notification) {
        notification.classList.remove('show');
    }
}

// Fungsi untuk update modal keranjang
function updateCartModal() {
    if (!cartItems) return;
    
    cartItems.innerHTML = '';
    
    if (Object.keys(cart).length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Keranjang belanja kosong</div>';
        if (cartTotal) cartTotal.textContent = 'Rp 0';
        return;
    }
    
    let total = 0;
    Object.keys(cart).forEach(cartId => {
        const item = cart[cartId];
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/80x80?text=Gambar'">
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <div class="cart-item-price">Rp ${item.price.toLocaleString('id-ID')} x ${item.quantity}</div>
                <div class="cart-item-variants">
                    <small>${item.selectedColor} | ${item.selectedSize}</small>
                </div>
                <button class="cart-item-remove" data-cart-id="${cartId}">Hapus</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.cart-item-remove').forEach(button => {
        button.addEventListener('click', (e) => {
            const cartId = e.target.getAttribute('data-cart-id');
            removeFromCart(cartId);
        });
    });
    
    if (cartTotal) {
        cartTotal.textContent = `Rp ${total.toLocaleString('id-ID')}`;
    }
}

function removeFromCart(cartId) {
    delete cart[cartId];
    localStorage.setItem('bloomifyCart', JSON.stringify(cart));
    updateCartModal();
    updateNavCounters();
}

function showNotification(message = 'Produk berhasil ditambahkan ke keranjang!') {
    if (!notification) return;
    
    notification.textContent = message;
    notification.classList.add('active');
    setTimeout(() => {
        notification.classList.remove('active');
    }, 3000);
}

// Initialize
updateCartModal();

// Tambahkan error handling untuk gambar
document.addEventListener('DOMContentLoaded', function() {
    // Handle broken images
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'https://via.placeholder.com/300x200?text=Gambar+Tidak+Tersedia';
        });
    });
});