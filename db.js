// Mahsulotlar ro'yxati
const products = [
    // Lavash
    { id: 1, name: "Lavash Classic", category: "lavash", price: 25000, img: "https://png.klev.club/uploads/posts/2024-03/png-klev-club-p-shaurma-png-30.png", desc: "Mol go‘shti va sabzavot bilan tayyorlangan an’anaviy lavash." },
    { id: 2, name: "Lavash Chicken", category: "lavash", price: 23000, img: "https://avatars.mds.yandex.net/i?id=1097071568d6456abb3e9b96183235df_l-5258229-images-thumbs&ref=rim&n=13&w=880&h=720", desc: "Tovuq go‘shti va maxsus sous bilan." },
    { id: 3, name: "Lavash Cheese", category: "lavash", price: 27000, img: "https://avatars.mds.yandex.net/i?id=9cbd586487558e6859363303a565fbe4cdaa6120-5288552-images-thumbs&n=13", desc: "Pishloqli va juda mazali lavash." },
    { id: 13, name: "Lavash Veggie", category: "lavash", price: 21000, img: "https://telegra.ph/file/7442e31df18e6f65f080b.png", desc: "Sabzavotli, engil va foydali — vegetarian uchun ideal." },

    // Hot Dog
    { id: 4, name: "Hot Dog Special", category: "hotdog", price: 15000, img: "https://povarmag.ru/upload/iblock/e07/e072af3950e006b8b7786a7ffeddad1e.png", desc: "Sosiskali va maxsus sousli hot dog." },
    { id: 5, name: "Hot Dog Cheese", category: "hotdog", price: 17000, img: "https://zefirka.club/wallpapers/uploads/posts/2023-03/1679205188_zefirka-club-p-khot-dog-na-belom-fone-62.png", desc: "Pishloqli hot dog." },
    { id: 6, name: "Hot Dog BBQ", category: "hotdog", price: 18000, img: "https://static.vecteezy.com/system/resources/thumbnails/027/144/976/small_2x/tasty-bbq-hot-dog-isolated-on-transparent-background-png.png", desc: "Barbekyu sousli hot dog." },
    { id: 14, name: "Hot Dog Spicy", category: "hotdog", price: 17500, img: "https://avatars.mds.yandex.net/i?id=7570ea6d81c3fd37bf905fcca32fde9370f81e97-9848644-images-thumbs&n=13", desc: "Achchiq sous va jalapeno bilan — qizg‘in ta’m." },

    // Burger
    { id: 7, name: "Cheeseburger", category: "burger", price: 28000, img: "https://avatars.mds.yandex.net/i?id=224184857f250327f92951ab89b5d12d_l-5270397-images-thumbs&ref=rim&n=13&w=330&h=330", desc: "Pishloqli, mol go‘shtli burger." },
    { id: 8, name: "Double Burger", category: "burger", price: 35000, img: "https://eda.yandex/images/3514991/661868267de356a7f4b0db3bbc2319ce-450x300.jpeg", desc: "Ikki qavatli go‘shtli burger." },
    { id: 9, name: "Chicken Burger", category: "burger", price: 26000, img: "https://avatars.mds.yandex.net/i?id=44c5a1444e389ac910e9669c719acdf69a73f0a2-12994680-images-thumbs&n=13", desc: "Tovuq go‘shti bilan tayyorlangan burger." },
    { id: 15, name: "Veggie Burger", category: "burger", price: 24000, img: "https://yandex-images.clstorage.net/5YSz2c150/5c3c53LTb_yx/sEqLPIwrJAPbrfbXxJx-amlUPO0STZcF0bdbJHIIUp1tJwsmPxJmXTsBBO3Qf2mgcHlxGIu8_taL0RsWN6-NwfR-T1idXvHX6ji2V_TMX7-9ZS0osghGofSH2wTBrqDqP0GM4BgQNK_qpGFo1Wu4MTE_x2nNueolLIYJRuffrMOCGOk8iks1AM88tFaGHI6_GxXMKoJKJwUX4OzAc95A2E-QXKI4wAcfOFbzG9VpnsNy7xZtbqqJxj0neCSGDr8BgXnKnYoK5TBOXLb11e-tzjnmPImTSzQVVzBMYSM9Y3seUN0QqMEEXZmmMVjn6PxBEzxXjQy7e-b8NRhGh6zcorArii3KO8bAj741xHf-bo_opc9LY4jHtfUCfwKQT_OLDCN_EErgd73olmHqZSjP4QK_F-z_2rt1joU7x6fsvaHj-_hcumpkkEzsJfdX3r-8OaasuzIrdqe3wuxgUf1z2N8iPGOJgnVsWJTDWOY7f0Gx7LWMbKiq5-y2Cad23r1xkYhZXZn6lmL8LIZkpd59bLqUPVqwKzakxVJ_kNH805r_cd0x-ODXPAlGMMjWeL_xsp6ln355KLSupRo3p30N87AbO4z4WHZjnW4HR5d-z68Zllwp8En1RWfBXgBzPdLoriC8gkjQxqyKFUO71rlOYpIOZa9vmctWXvdJpxev_JEQSCtcmbtlEA5-pYelf32fCzX9K7LLxpUVcn9Dw82hWV0ADuILwAT_uhdAuGQLr_ECHgTc_akqh4wUeFVFHQ-CoKjKf9nZtOOP3hYnl92OvEq1zSmD2IXEtrEcIRLf8thdUw4B6CJWvUv1c_gVi65g4RwVrQ_rOXSMFbsUNTy-sIFous6oq7SgTF4khjT879-LVE9qwigXt_YALtNRbTJqjiK8wZrSpRwpxyE5x9t-IFHstK69mQilP9R7RAXdHvDwW8qcyGh2kg_OBoZ0_z8dCJbPymNYlfd00H9xE", desc: "Sabzavotli, pishloqsiz burger — yengil va mazali." },

    // Ichimliklar
    { id: 10, name: "Coca-Cola 1L", category: "ichimlik", price: 8000, img: "https://yandex-images.clstorage.net/MlLK97418/c4310e42s/liQ3lWY0LT-REFNaiELWMjEQIv0Aj_8PjrCuuOSOgThjF642-rS4pxdsSwSS4ci4JZhUFqvRZ9-Fw5DYzy-8tZsEdukTEWQ7mCUaX6An3paACFLdJL-7kkoMPmEkLl3Ny6cGV8PJ5fIjNVINMyGcGAxk7TduIB_O6ZpkQWJzFZzWLD6kQ5jN66GQbwoR5k62ZPju5TRbQ_6yxJ5dHK7RwcfDYqcDvS362qHSEf_oBOS41CVrkjj3cv1u3J3aq7GcosxmXL_oca81VIuiSVJmFrAserF0i-NymjR-yQgOMTHP24J3gzFt2tIxysXT8PjMXEz1z96EbxLtSiSJRu-9IC5EKqwfLEH_IQw_lsGaiv7g9A7pICcvenIk2sEUcgGNa5dWq5exyYb27QJ5F3AoSNg0eS_yrItmfU7cya4jCXCmwO6Y-9zlw92Ac47JzvZqJBTq3fRP72amtF5hgDJ9zYe_BjdbRSXGBhm-CXOQDCBg6FH7fvwbcuXeyJkuTwFspkDiXENE8aPJWEdW5d76NtS0gmkIu8v6vgR61eg6dd2Hs6ofi6m9LsaZhonTdNQkaGQFG05cg4JJEmh5Wked2IIMrtRvxMHrkVz_hmnKdg5s-PpJrJuPYqLYFg0IiiH5b6cqfxO1lbp2nUJt-ww4ODSwXRP-VOsekZaI5SLzbdj61D6cf9iR9_2EW3olOjJqYKASHZwHY3Yq2JoJ6PKl0U_frq_rQZFyfhlCXW-UQDxgAKHnYtD7-v26TJVi95HsYlgavFMEEY8ZDI-2pV5Wmlj0nllgm8emMjgSXWgamU2HBzpjw8V9AgqtgomLGIh87OQh2w6EP2JF6mD9Ngvx8JqsztR3sEk32dz_Du1-rorYEGopaDMPUr6Alu28PtWhH6-G55PJKbpmsYp1HxBcJHR0dZseTA_yGeooEZ4_dbAe9FIUn2C1R0Vgw_ZJrqrKdPwWzQDfZ9auvPK1CFo4", desc: "Sovuq kola." },
    { id: 11, name: "Fanta 1L", category: "ichimlik", price: 8000, img: "https://www.myfiesta.kz/wp-content/uploads/2024/11/fanta-1L-1.png", desc: "Shirin va sovuq fanta." },
    { id: 16, name: "Mineral Water 1L", category: "ichimlik", price: 5000, img: "https://cdn.pnggallery.com/wp-content/uploads/vittel-bottle-03.png", desc: "Toza mineralli suv — sog‘lom tanlov." },
    { id: 12, name: "Sprite 1L", category: "ichimlik", price: 8000, img: "https://wallpapers.com/images/featured-full/sprite-png-153y79tdva0ckmkw.png", desc: "Yengil gazli ichimlik." }
];

// Izohlar localStorage-da saqlanadi
