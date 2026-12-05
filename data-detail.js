
/* =====================================================
   DATA DETAIL BRIDELINK
   Data berdasarkan ID dari data-pelaminan.js

   description : Deskripsi vendor
   facilities  : Fasilitas vendor
   packages    : Paket pelaminan
   addons      : Tambahan layanan
===================================================== */

const DETAIL_PELAMINAN = {

    // ==================== ID 1 ====================
    1: {
        description: "Sylphina Wedding Organizer menghadirkan dekorasi pelaminan elegan dengan perpaduan warna lembut, bunga premium, dan detail dekorasi yang mewah. Cocok untuk pasangan yang menginginkan suasana pernikahan romantis dan berkelas.",

        facilities: [
            "Dekorasi pelaminan utama",
            "Backdrop custom",
            "Standing flower",
            "Fresh flower arrangement",
            "Karpet aisle",
            "Meja akad nikah",
            "Kursi pengantin",
            "Lighting dekorasi",
            "Area penerima tamu"
        ],

        packages: [
            {
                name: "Silver Elegance",
                price: 15000000,
                description: "Dekorasi elegan dengan konsep sederhana dan minimalis.",
                features: [
                    "Pelaminan ukuran 6 meter",
                    "Backdrop dekorasi",
                    "Artificial flower",
                    "Karpet pelaminan"
                ]
            },
            {
                name: "Gold Elegance",
                price: 20000000,
                description: "Dekorasi elegan dengan perpaduan bunga dan ornamen premium.",
                features: [
                    "Pelaminan ukuran 8 meter",
                    "Backdrop custom",
                    "Mixed fresh flower",
                    "Standing flower",
                    "Lighting dekorasi"
                ]
            },
            {
                name: "Platinum Elegance",
                price: 28000000,
                description: "Konsep dekorasi mewah dengan detail eksklusif.",
                features: [
                    "Pelaminan ukuran 10 meter",
                    "Backdrop premium",
                    "Full fresh flower",
                    "Custom lighting",
                    "Dekorasi area tamu",
                    "Meja akad eksklusif"
                ]
            }
        ],

      addons: [
    {
        name: "Catering",
        price: 45000,
        satuan: "porsi",
        min: 0,
        max: 2000,
        kelipatan: 50
    },
    {
        name: "Kursi Tamu",
        price: 15000,
        satuan: "unit",
        min: 0,
        max: 1000,
        kelipatan: 50
    },
    {
        name: "Photobooth",
        price: 1500000,
        satuan: "paket",
        min: 0,
        max: 5,
        kelipatan: 1
    }
], 
    },

    // ==================== ID 2 ====================
    2: {
        description: "Dara Decor menghadirkan konsep modern garden wedding dengan perpaduan bunga segar, dekorasi kekinian, dan warna yang harmonis. Memberikan suasana pernikahan yang cantik dan Instagramable.",

        facilities: [
            "Dekorasi pelaminan utama",
            "Garden backdrop",
            "Artificial flower",
            "Standing flower",
            "Karpet pelaminan",
            "Kursi pengantin",
            "Lighting dekorasi",
            "Dekorasi meja tamu"
        ],

        packages: [
            {
                name: "Garden Basic",
                price: 10000000,
                description: "Dekorasi modern dengan sentuhan garden sederhana.",
                features: [
                    "Pelaminan ukuran 6 meter",
                    "Garden backdrop",
                    "Artificial flower",
                    "Karpet pelaminan"
                ]
            },
            {
                name: "Garden Premium",
                price: 15000000,
                description: "Dekorasi garden modern dengan bunga yang lebih lengkap.",
                features: [
                    "Pelaminan ukuran 8 meter",
                    "Backdrop custom",
                    "Mixed flower",
                    "Standing flower",
                    "Lighting dekorasi"
                ]
            },
            {
                name: "Garden Luxury",
                price: 22000000,
                description: "Dekorasi garden mewah dengan detail premium.",
                features: [
                    "Pelaminan ukuran 10 meter",
                    "Backdrop eksklusif",
                    "Fresh flower",
                    "Custom lighting",
                    "Dekorasi meja tamu"
                ]
            }
        ],

       addons: [
    {
        name: "Catering",
        price: 45000,
        satuan: "porsi",
        min: 0,
        max: 2000,
        kelipatan: 50
    },
    {
        name: "Kursi Tamu",
        price: 15000,
        satuan: "unit",
        min: 0,
        max: 1000,
        kelipatan: 50
    },
    {
        name: "Photobooth",
        price: 1500000,
        satuan: "paket",
        min: 0,
        max: 5,
        kelipatan: 1
    }
],
    },
    // ==================== ID 3 ====================
    3: {
        description: "Griya Bunda menawarkan dekorasi pernikahan tradisional Palembang dengan sentuhan budaya lokal. Menghadirkan nuansa adat yang kental melalui ornamen khas dan perpaduan warna yang klasik.",

        facilities: [
            "Dekorasi pelaminan adat",
            "Ornamen khas Palembang",
            "Backdrop adat",
            "Kursi pengantin",
            "Karpet pelaminan",
            "Meja akad",
            "Standing flower",
            "Lighting dekorasi"
        ],

        packages: [
            {
                name: "Adat Classic",
                price: 9000000,
                description: "Dekorasi adat Palembang dengan konsep klasik.",
                features: [
                    "Pelaminan adat ukuran 6 meter",
                    "Ornamen adat",
                    "Backdrop klasik",
                    "Karpet pelaminan"
                ]
            },
            {
                name: "Adat Premium",
                price: 12500000,
                description: "Dekorasi adat dengan ornamen lebih lengkap.",
                features: [
                    "Pelaminan adat ukuran 8 meter",
                    "Ornamen ukiran",
                    "Standing flower",
                    "Lighting dekorasi",
                    "Meja akad"
                ]
            },
            {
                name: "Adat Royal",
                price: 18000000,
                description: "Dekorasi adat Palembang dengan tampilan megah.",
                features: [
                    "Pelaminan adat ukuran 10 meter",
                    "Ornamen premium",
                    "Backdrop custom",
                    "Full decoration",
                    "Lighting eksklusif"
                ]
            }
        ],

      addons: [
    {
        name: "Catering",
        price: 45000,
        satuan: "porsi",
        min: 0,
        max: 2000,
        kelipatan: 50
    },
    {
        name: "Kursi Tamu",
        price: 15000,
        satuan: "unit",
        min: 0,
        max: 1000,
        kelipatan: 50
    },
    {
        name: "Photobooth",
        price: 1500000,
        satuan: "paket",
        min: 0,
        max: 5,
        kelipatan: 1
    }
],
    },

    // ==================== ID 4 ====================
    4: {
        description: "Aurora Wedding Decor menghadirkan dekorasi minimalis dengan dominasi warna putih dan sentuhan modern. Cocok untuk pasangan yang menyukai konsep pernikahan bersih, simpel, dan elegan.",

        facilities: [
            "Backdrop minimalis",
            "Dekorasi pelaminan",
            "Artificial flower",
            "Kursi pengantin",
            "Karpet pelaminan",
            "Lighting dekorasi",
            "Meja akad"
        ],

        packages: [
            {
                name: "Simple White",
                price: 7000000,
                description: "Dekorasi putih sederhana dengan tampilan bersih.",
                features: [
                    "Pelaminan ukuran 5 meter",
                    "Backdrop putih",
                    "Artificial flower",
                    "Karpet pelaminan"
                ]
            },
            {
                name: "Pure Minimalist",
                price: 9500000,
                description: "Dekorasi minimalis dengan detail lebih lengkap.",
                features: [
                    "Pelaminan ukuran 7 meter",
                    "Backdrop custom",
                    "Mixed flower",
                    "Lighting dekorasi"
                ]
            },
            {
                name: "White Luxury",
                price: 14000000,
                description: "Dekorasi minimalis premium dengan sentuhan mewah.",
                features: [
                    "Pelaminan ukuran 9 meter",
                    "Backdrop premium",
                    "Fresh flower",
                    "Custom lighting",
                    "Meja akad eksklusif"
                ]
            }
        ],

      addons: [
    {
        name: "Catering",
        price: 45000,
        satuan: "porsi",
        min: 0,
        max: 2000,
        kelipatan: 50
    },
    {
        name: "Kursi Tamu",
        price: 15000,
        satuan: "unit",
        min: 0,
        max: 1000,
        kelipatan: 50
    },
    {
        name: "Photobooth",
        price: 1500000,
        satuan: "paket",
        min: 0,
        max: 5,
        kelipatan: 1
    }
],
    },

    // ==================== ID 5 ====================
    5: {
        description: "Rumah Kembang menawarkan dekorasi rustic dengan perpaduan unsur kayu, dedaunan, dan bunga natural. Menghadirkan suasana hangat, intim, dan romantis.",

        facilities: [
            "Backdrop rustic",
            "Dekorasi kayu",
            "Artificial greenery",
            "Standing flower",
            "Kursi pengantin",
            "Karpet pelaminan",
            "Lighting warm",
            "Meja akad"
        ],

        packages: [
            {
                name: "Rustic Basic",
                price: 12000000,
                description: "Konsep rustic sederhana dengan dekorasi kayu.",
                features: [
                    "Pelaminan ukuran 6 meter",
                    "Backdrop kayu",
                    "Artificial greenery",
                    "Karpet pelaminan"
                ]
            },
            {
                name: "Rustic Meadow",
                price: 18000000,
                description: "Konsep rustic dengan bunga dan dedaunan lebih lengkap.",
                features: [
                    "Pelaminan ukuran 8 meter",
                    "Backdrop rustic custom",
                    "Mixed flower",
                    "Standing flower",
                    "Warm lighting"
                ]
            },
            {
                name: "Rustic Royal",
                price: 25000000,
                description: "Dekorasi rustic premium dengan detail natural eksklusif.",
                features: [
                    "Pelaminan ukuran 10 meter",
                    "Backdrop premium",
                    "Fresh flower",
                    "Dekorasi kayu custom",
                    "Lighting eksklusif"
                ]
            }
        ],

        addons: [
    {
        name: "Catering",
        price: 45000,
        satuan: "porsi",
        min: 0,
        max: 2000,
        kelipatan: 50
    },
    {
        name: "Kursi Tamu",
        price: 15000,
        satuan: "unit",
        min: 0,
        max: 1000,
        kelipatan: 50
    },
    {
        name: "Photobooth",
        price: 1500000,
        satuan: "paket",
        min: 0,
        max: 5,
        kelipatan: 1
    }
],
    },

    // ==================== ID 6 ====================
    6: {
        description: "Emerald Hall Decoration menghadirkan dekorasi pernikahan mewah dengan perpaduan warna emerald, emas, dan ornamen eksklusif. Dirancang untuk menciptakan suasana pernikahan yang megah.",

        facilities: [
            "Backdrop royal premium",
            "Dekorasi bunga premium",
            "Ornamen gold",
            "Kursi pengantin eksklusif",
            "Karpet premium",
            "Lighting chandelier",
            "Dekorasi meja akad",
            "Dekorasi area tamu",
            "Welcome gate"
        ],

        packages: [
            {
                name: "Royal Silver",
                price: 25000000,
                description: "Dekorasi mewah dengan ornamen elegan.",
                features: [
                    "Pelaminan ukuran 8 meter",
                    "Backdrop premium",
                    "Artificial flower",
                    "Lighting dekorasi"
                ]
            },
            {
                name: "Royal Emerald",
                price: 35000000,
                description: "Dekorasi emerald dengan detail mewah.",
                features: [
                    "Pelaminan ukuran 10 meter",
                    "Backdrop custom",
                    "Fresh flower",
                    "Ornamen gold",
                    "Chandelier"
                ]
            },
            {
                name: "Royal Platinum",
                price: 45000000,
                description: "Konsep royal eksklusif dengan dekorasi megah.",
                features: [
                    "Pelaminan ukuran 12 meter",
                    "Backdrop luxury",
                    "Full fresh flower",
                    "Chandelier premium",
                    "Welcome gate",
                    "Dekorasi area tamu"
                ]
            }
        ],

       addons: [
    {
        name: "Catering",
        price: 45000,
        satuan: "porsi",
        min: 0,
        max: 2000,
        kelipatan: 50
    },
    {
        name: "Kursi Tamu",
        price: 15000,
        satuan: "unit",
        min: 0,
        max: 1000,
        kelipatan: 50
    },
    {
        name: "Photobooth",
        price: 1500000,
        satuan: "paket",
        min: 0,
        max: 5,
        kelipatan: 1
    }
],
    },

    // ==================== ID 7 ====================
    7: {
        description: "Lestari Adat Palembang menyediakan dekorasi tradisional dengan sentuhan songket lepus dan ornamen khas budaya Palembang. Cocok untuk pernikahan adat yang mengutamakan nilai tradisi.",

        facilities: [
            "Pelaminan adat Palembang",
            "Ornamen songket",
            "Backdrop adat",
            "Kursi pengantin",
            "Karpet pelaminan",
            "Meja akad",
            "Lighting dekorasi"
        ],

        packages: [
            {
                name: "Lestari Basic",
                price: 6000000,
                description: "Dekorasi adat sederhana dengan ornamen tradisional.",
                features: [
                    "Pelaminan ukuran 5 meter",
                    "Backdrop adat",
                    "Ornamen songket",
                    "Karpet pelaminan"
                ]
            },
            {
                name: "Lestari Gold",
                price: 8000000,
                description: "Dekorasi adat dengan perpaduan ornamen keemasan.",
                features: [
                    "Pelaminan ukuran 7 meter",
                    "Ornamen songket premium",
                    "Standing flower",
                    "Lighting dekorasi"
                ]
            },
            {
                name: "Lestari Royal",
                price: 12000000,
                description: "Dekorasi adat lengkap dengan ornamen eksklusif.",
                features: [
                    "Pelaminan ukuran 9 meter",
                    "Backdrop custom",
                    "Ornamen adat lengkap",
                    "Meja akad",
                    "Lighting premium"
                ]
            }
        ],

       addons: [
    {
        name: "Catering",
        price: 45000,
        satuan: "porsi",
        min: 0,
        max: 2000,
        kelipatan: 50
    },
    {
        name: "Kursi Tamu",
        price: 15000,
        satuan: "unit",
        min: 0,
        max: 1000,
        kelipatan: 50
    },
    {
        name: "Photobooth",
        price: 1500000,
        satuan: "paket",
        min: 0,
        max: 5,
        kelipatan: 1
    }
],
    },

    // ==================== ID 8 ====================
    8: {
        description: "Soft Bloom Studio menghadirkan dekorasi modern dengan perpaduan bunga lembut dan warna pastel. Konsep ini memberikan kesan romantis, segar, dan modern.",

        facilities: [
            "Backdrop modern",
            "Dekorasi bunga pastel",
            "Standing flower",
            "Kursi pengantin",
            "Karpet pelaminan",
            "Lighting dekorasi",
            "Meja akad",
            "Dekorasi area tamu"
        ],

        packages: [
            {
                name: "Bloom Basic",
                price: 18000000,
                description: "Dekorasi modern dengan warna pastel.",
                features: [
                    "Pelaminan ukuran 6 meter",
                    "Backdrop modern",
                    "Artificial flower",
                    "Karpet pelaminan"
                ]
            },
            {
                name: "Soft Bloom",
                price: 24000000,
                description: "Dekorasi bunga pastel dengan tampilan romantis.",
                features: [
                    "Pelaminan ukuran 8 meter",
                    "Backdrop custom",
                    "Mixed flower",
                    "Standing flower",
                    "Lighting dekorasi"
                ]
            },
            {
                name: "Bloom Luxury",
                price: 32000000,
                description: "Dekorasi modern premium dengan bunga eksklusif.",
                features: [
                    "Pelaminan ukuran 10 meter",
                    "Backdrop premium",
                    "Full fresh flower",
                    "Dekorasi meja akad",
                    "Lighting eksklusif"
                ]
            }
        ],

         addons: [
    {
        name: "Catering",
        price: 45000,
        satuan: "porsi",
        min: 0,
        max: 2000,
        kelipatan: 50
    },
    {
        name: "Kursi Tamu",
        price: 15000,
        satuan: "unit",
        min: 0,
        max: 1000,
        kelipatan: 50
    },
    {
        name: "Photobooth",
        price: 1500000,
        satuan: "paket",
        min: 0,
        max: 5,
        kelipatan: 1
    }
],
    },

    // ==================== ID 9 ====================
    9: {
        description: "Sylphina Ivory Dream menawarkan dekorasi elegan bernuansa ivory dengan detail bunga dan ornamen yang memberikan kesan mewah, lembut, dan romantis.",

        facilities: [
            "Backdrop ivory premium",
            "Dekorasi fresh flower",
            "Standing flower",
            "Kursi pengantin",
            "Karpet premium",
            "Lighting warm",
            "Meja akad",
            "Dekorasi area tamu"
        ],

        packages: [
            {
                name: "Ivory Classic",
                price: 20000000,
                description: "Dekorasi ivory dengan konsep klasik elegan.",
                features: [
                    "Pelaminan ukuran 7 meter",
                    "Backdrop ivory",
                    "Artificial flower",
                    "Karpet premium"
                ]
            },
            {
                name: "Ivory Dream",
                price: 27000000,
                description: "Dekorasi ivory dengan bunga premium.",
                features: [
                    "Pelaminan ukuran 9 meter",
                    "Backdrop custom",
                    "Mixed fresh flower",
                    "Standing flower",
                    "Lighting warm"
                ]
            },
            {
                name: "Ivory Signature",
                price: 35000000,
                description: "Dekorasi eksklusif dengan detail mewah.",
                features: [
                    "Pelaminan ukuran 11 meter",
                    "Backdrop luxury",
                    "Full fresh flower",
                    "Meja akad eksklusif",
                    "Lighting premium"
                ]
            }
        ],

       addons: [
    {
        name: "Catering",
        price: 45000,
        satuan: "porsi",
        min: 0,
        max: 2000,
        kelipatan: 50
    },
    {
        name: "Kursi Tamu",
        price: 15000,
        satuan: "unit",
        min: 0,
        max: 1000,
        kelipatan: 50
    },
    {
        name: "Photobooth",
        price: 1500000,
        satuan: "paket",
        min: 0,
        max: 5,
        kelipatan: 1
    }
],
    },

    // ==================== ID 10 ====================
    10: {
        description: "Dara Minimal Arch menawarkan dekorasi dengan bentuk lengkungan modern dan tampilan minimalis. Cocok untuk pasangan yang menyukai dekorasi sederhana tetapi tetap menarik.",

        facilities: [
            "Backdrop arch",
            "Dekorasi minimalis",
            "Artificial flower",
            "Kursi pengantin",
            "Karpet pelaminan",
            "Lighting dekorasi",
            "Meja akad"
        ],

        packages: [
            {
                name: "Minimal Basic",
                price: 5500000,
                description: "Dekorasi minimalis dengan bentuk arch sederhana.",
                features: [
                    "Pelaminan ukuran 5 meter",
                    "Backdrop arch",
                    "Artificial flower",
                    "Karpet pelaminan"
                ]
            },
            {
                name: "Minimal Modern",
                price: 7500000,
                description: "Dekorasi modern dengan detail lebih lengkap.",
                features: [
                    "Pelaminan ukuran 7 meter",
                    "Backdrop custom arch",
                    "Mixed flower",
                    "Lighting dekorasi"
                ]
            },
            {
                name: "Minimal Luxury",
                price: 11000000,
                description: "Dekorasi minimalis premium dengan bunga segar.",
                features: [
                    "Pelaminan ukuran 9 meter",
                    "Backdrop premium",
                    "Fresh flower",
                    "Standing flower",
                    "Meja akad"
                ]
            }
        ],

       addons: [
    {
        name: "Catering",
        price: 45000,
        satuan: "porsi",
        min: 0,
        max: 2000,
        kelipatan: 50
    },
    {
        name: "Kursi Tamu",
        price: 15000,
        satuan: "unit",
        min: 0,
        max: 1000,
        kelipatan: 50
    },
    {
        name: "Photobooth",
        price: 1500000,
        satuan: "paket",
        min: 0,
        max: 5,
        kelipatan: 1
    }
],
    },
    // ==================== ID 11 ====================
    11: {
        description: "Pesona Nusantara menghadirkan pelaminan adat Aesan Paksangko dengan ornamen khas Palembang dan sentuhan kemewahan budaya lokal.",

        facilities: [
            "Pelaminan Aesan Paksangko",
            "Ornamen adat Palembang",
            "Backdrop premium",
            "Dekorasi bunga",
            "Kursi pengantin",
            "Karpet pelaminan",
            "Meja akad",
            "Lighting dekorasi"
        ],

        packages: [
            {
                name: "Pesona Classic",
                price: 16000000,
                description: "Dekorasi adat dengan konsep klasik.",
                features: [
                    "Pelaminan ukuran 7 meter",
                    "Backdrop adat",
                    "Ornamen tradisional",
                    "Karpet pelaminan"
                ]
            },
            {
                name: "Pesona Paksangko",
                price: 22000000,
                description: "Dekorasi adat lengkap dengan ornamen premium.",
                features: [
                    "Pelaminan ukuran 9 meter",
                    "Ornamen Paksangko",
                    "Standing flower",
                    "Lighting dekorasi",
                    "Meja akad"
                ]
            },
            {
                name: "Pesona Royal",
                price: 30000000,
                description: "Dekorasi adat mewah dengan detail eksklusif.",
                features: [
                    "Pelaminan ukuran 11 meter",
                    "Backdrop luxury",
                    "Ornamen adat premium",
                    "Fresh flower",
                    "Lighting eksklusif"
                ]
            }
        ],

        addons: [
    {
        name: "Catering",
        price: 45000,
        satuan: "porsi",
        min: 0,
        max: 2000,
        kelipatan: 50
    },
    {
        name: "Kursi Tamu",
        price: 15000,
        satuan: "unit",
        min: 0,
        max: 1000,
        kelipatan: 50
    },
    {
        name: "Photobooth",
        price: 1500000,
        satuan: "paket",
        min: 0,
        max: 5,
        kelipatan: 1
    }
],
    },

    // ==================== ID 12 ====================
    12: {
        description: "Rumah Kembang menghadirkan konsep Wildflower Terrace dengan dekorasi bunga beragam, dedaunan natural, dan nuansa rustic yang hangat.",

        facilities: [
            "Backdrop wildflower",
            "Dekorasi bunga",
            "Greenery decoration",
            "Standing flower",
            "Kursi pengantin",
            "Karpet pelaminan",
            "Lighting warm",
            "Meja akad"
        ],

        packages: [
            {
                name: "Wildflower Basic",
                price: 10000000,
                description: "Dekorasi rustic sederhana dengan bunga natural.",
                features: [
                    "Pelaminan ukuran 6 meter",
                    "Backdrop rustic",
                    "Artificial greenery",
                    "Karpet pelaminan"
                ]
            },
            {
                name: "Wildflower Terrace",
                price: 13500000,
                description: "Dekorasi bunga dengan tampilan natural.",
                features: [
                    "Pelaminan ukuran 8 meter",
                    "Backdrop wildflower",
                    "Mixed flower",
                    "Standing flower",
                    "Warm lighting"
                ]
            },
            {
                name: "Wildflower Premium",
                price: 19000000,
                description: "Dekorasi rustic premium dengan bunga segar.",
                features: [
                    "Pelaminan ukuran 10 meter",
                    "Backdrop custom",
                    "Fresh flower",
                    "Greenery premium",
                    "Lighting eksklusif"
                ]
            }
        ],

       addons: [
    {
        name: "Catering",
        price: 45000,
        satuan: "porsi",
        min: 0,
        max: 2000,
        kelipatan: 50
    },
    {
        name: "Kursi Tamu",
        price: 15000,
        satuan: "unit",
        min: 0,
        max: 1000,
        kelipatan: 50
    },
    {
        name: "Photobooth",
        price: 1500000,
        satuan: "paket",
        min: 0,
        max: 5,
        kelipatan: 1
    }
],
    },

    // ==================== ID 13 ====================
    13: {
        description: "Golden Aisle menghadirkan dekorasi mewah dengan dominasi warna emas dan ornamen megah. Memberikan kesan eksklusif untuk pernikahan dengan konsep royal wedding.",

        facilities: [
            "Backdrop gold luxury",
            "Dekorasi bunga premium",
            "Ornamen gold",
            "Kursi pengantin royal",
            "Karpet premium",
            "Chandelier",
            "Lighting dekorasi",
            "Welcome gate",
            "Dekorasi meja akad"
        ],

        packages: [
            {
                name: "Golden Silver",
                price: 30000000,
                description: "Dekorasi mewah dengan sentuhan emas.",
                features: [
                    "Pelaminan ukuran 8 meter",
                    "Backdrop gold",
                    "Artificial flower",
                    "Lighting dekorasi"
                ]
            },
            {
                name: "Golden Palace",
                price: 42000000,
                description: "Dekorasi royal dengan ornamen eksklusif.",
                features: [
                    "Pelaminan ukuran 10 meter",
                    "Backdrop luxury",
                    "Fresh flower",
                    "Chandelier",
                    "Karpet premium"
                ]
            },
            {
                name: "Golden Imperial",
                price: 55000000,
                description: "Dekorasi royal paling eksklusif dengan detail megah.",
                features: [
                    "Pelaminan ukuran 12 meter",
                    "Backdrop custom luxury",
                    "Full fresh flower",
                    "Chandelier premium",
                    "Welcome gate luxury",
                    "Dekorasi area tamu"
                ]
            }
        ],

       addons: [
    {
        name: "Catering",
        price: 45000,
        satuan: "porsi",
        min: 0,
        max: 2000,
        kelipatan: 50
    },
    {
        name: "Kursi Tamu",
        price: 15000,
        satuan: "unit",
        min: 0,
        max: 1000,
        kelipatan: 50
    },
    {
        name: "Photobooth",
        price: 1500000,
        satuan: "paket",
        min: 0,
        max: 5,
        kelipatan: 1
    }
],
    },

    // ==================== ID 14 ====================
    14: {
        description: "Aurora Wedding Decor menghadirkan konsep modern dengan perpaduan warna sage green dan dekorasi bunga yang natural. Memberikan kesan segar, tenang, dan elegan.",

        facilities: [
            "Backdrop sage green",
            "Dekorasi bunga",
            "Greenery decoration",
            "Kursi pengantin",
            "Karpet pelaminan",
            "Lighting dekorasi",
            "Meja akad",
            "Standing flower"
        ],

        packages: [
            {
                name: "Sage Basic",
                price: 12000000,
                description: "Dekorasi sage green sederhana dan modern.",
                features: [
                    "Pelaminan ukuran 6 meter",
                    "Backdrop sage green",
                    "Artificial flower",
                    "Karpet pelaminan"
                ]
            },
            {
                name: "Sage Modern",
                price: 16500000,
                description: "Dekorasi modern dengan bunga dan greenery.",
                features: [
                    "Pelaminan ukuran 8 meter",
                    "Backdrop custom",
                    "Mixed flower",
                    "Standing flower",
                    "Lighting dekorasi"
                ]
            },
            {
                name: "Sage Luxury",
                price: 23000000,
                description: "Dekorasi sage green premium dengan bunga segar.",
                features: [
                    "Pelaminan ukuran 10 meter",
                    "Backdrop premium",
                    "Fresh flower",
                    "Greenery premium",
                    "Meja akad eksklusif"
                ]
            }
        ],

      addons: [
    {
        name: "Catering",
        price: 45000,
        satuan: "porsi",
        min: 0,
        max: 2000,
        kelipatan: 50
    },
    {
        name: "Kursi Tamu",
        price: 15000,
        satuan: "unit",
        min: 0,
        max: 1000,
        kelipatan: 50
    },
    {
        name: "Photobooth",
        price: 1500000,
        satuan: "paket",
        min: 0,
        max: 5,
        kelipatan: 1
    }
],
    },

    // ==================== ID 15 ====================
    15: {
        description: "Soft Bloom Studio menghadirkan Peony Whisper, dekorasi elegan dengan dominasi bunga peony dan warna lembut. Cocok untuk pernikahan romantis dengan konsep eksklusif.",

        facilities: [
            "Backdrop peony premium",
            "Fresh flower arrangement",
            "Standing flower",
            "Kursi pengantin",
            "Karpet premium",
            "Lighting warm",
            "Meja akad",
            "Dekorasi area tamu"
        ],

        packages: [
            {
                name: "Peony Classic",
                price: 22000000,
                description: "Dekorasi elegan dengan sentuhan bunga peony.",
                features: [
                    "Pelaminan ukuran 7 meter",
                    "Backdrop peony",
                    "Artificial flower",
                    "Karpet premium"
                ]
            },
            {
                name: "Peony Whisper",
                price: 30000000,
                description: "Dekorasi romantis dengan bunga premium.",
                features: [
                    "Pelaminan ukuran 9 meter",
                    "Backdrop custom",
                    "Mixed fresh flower",
                    "Standing flower",
                    "Lighting warm"
                ]
            },
            {
                name: "Peony Signature",
                price: 38000000,
                description: "Dekorasi eksklusif dengan full flower arrangement.",
                features: [
                    "Pelaminan ukuran 11 meter",
                    "Backdrop luxury",
                    "Full fresh flower",
                    "Meja akad premium",
                    "Lighting eksklusif"
                ]
            }
        ],

        addons: [
    {
        name: "Catering",
        price: 45000,
        satuan: "porsi",
        min: 0,
        max: 2000,
        kelipatan: 50
    },
    {
        name: "Kursi Tamu",
        price: 15000,
        satuan: "unit",
        min: 0,
        max: 1000,
        kelipatan: 50
    },
    {
        name: "Photobooth",
        price: 1500000,
        satuan: "paket",
        min: 0,
        max: 5,
        kelipatan: 1
    }
],
    },

    // ==================== ID 16 ====================
    16: {
        description: "Pesona Nusantara menawarkan dekorasi adat minimalis dengan perpaduan ornamen tradisional dan desain modern. Pilihan tepat bagi pasangan yang menginginkan nuansa adat yang sederhana.",

        facilities: [
            "Backdrop adat minimalis",
            "Ornamen tradisional",
            "Dekorasi bunga",
            "Kursi pengantin",
            "Karpet pelaminan",
            "Lighting dekorasi",
            "Meja akad"
        ],

        packages: [
            {
                name: "Simple Adat",
                price: 4500000,
                description: "Dekorasi adat sederhana dengan ornamen dasar.",
                features: [
                    "Pelaminan ukuran 5 meter",
                    "Backdrop adat",
                    "Ornamen tradisional",
                    "Karpet pelaminan"
                ]
            },
            {
                name: "Simple Adat Premium",
                price: 6500000,
                description: "Dekorasi adat minimalis dengan detail tambahan.",
                features: [
                    "Pelaminan ukuran 7 meter",
                    "Backdrop custom",
                    "Ornamen adat",
                    "Standing flower",
                    "Lighting dekorasi"
                ]
            },
            {
                name: "Simple Adat Luxury",
                price: 10000000,
                description: "Dekorasi adat modern dengan tampilan lebih lengkap.",
                features: [
                    "Pelaminan ukuran 9 meter",
                    "Backdrop premium",
                    "Ornamen adat lengkap",
                    "Fresh flower",
                    "Meja akad"
                ]
            }
        ],

       addons: [
    {
        name: "Catering",
        price: 45000,
        satuan: "porsi",
        min: 0,
        max: 2000,
        kelipatan: 50
    },
    {
        name: "Kursi Tamu",
        price: 15000,
        satuan: "unit",
        min: 0,
        max: 1000,
        kelipatan: 50
    },
    {
        name: "Photobooth",
        price: 1500000,
        satuan: "paket",
        min: 0,
        max: 5,
        kelipatan: 1
    }
]
    }
};
