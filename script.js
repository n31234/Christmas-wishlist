
// CHRISTMAS WISHLIST — separate saved data for each person

const starterGiftsByPerson = {
    "me": [
        {
            "name": "Candy",
            "price": "10$",
            "image": "https://tint.creativemarket.com/vp8w9YMGRUjXwYoEN2PofwvBChsKmDXoE7vpFEY3gDk/width:1360/height:906/gravity:nowe/rt:fill-down/el:1/preset:cm_watermark_retina/czM6Ly9maWxlcy5jcmVhdGl2ZW1hcmtldC5jb20vaW1hZ2VzL3NjcmVlbnNob3RzL3Byb2R1Y3RzLzIyNi8yMjY0LzIyNjQ4MTYvZmd4cmc1aDZoaWVweXhpa3A0dTRubHJ6bnNiNGp6bXRmem96dmVzejVkOXpxdGhmdjdlMmk2cjc4ZWlzZ3A5ai1vLmpwZw",
            "link": "",
            "priority": "LOW",
            "note": ""
        },
        {
            "name": "GeIL ORION 32GB (2 x 16GB) DDR4 3200",
            "price": "299$",
            "image": "https://i5.walmartimages.ca/asr/abf1b10d-5451-4e52-be95-187469097f14.2db4b0ac007a58eab1938a09aee22440.jpeg?odnHeight=640&odnWidth=640&odnBg=FFFFFF",
            "link": "https://www.walmart.ca/en/ip/GeIL-ORION-32GB-2-x-16GB-DDR4-3200-PC4-25600-Desktop-Memory-Model-GAOG432GB3200C18ADC/18QK1ZL11WSN?utm_source=chatgpt.com",
            "priority": "HIGH",
            "note": "out of all the pc parts this is probably the most important because my current ram is like a decade behind"
        },
        {
            "name": "Apple airpod 5s",
            "price": "209",
            "image": "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airpods-5-wcc-select-202609_FV1?wid=976&hei=916&fmt=jpeg&qlt=90&.v=aFZUWmUrUDM2bFVzejhMU3AxSHJHendJQVRIbmUrVkgvaHR4ajlmK3pJN0hJa2hkRmxkTlJIMk9SdFNSaWFNODE1UUxLT2t0cW42N3FvQzVqaGhrVWRsZXJCWXk5YjBoSm5GZDdURmRwclorYWpGdS9XeFgvbS9ITnNYOEhYaG4",
            "link": "https://www.apple.com/ca/shop/buy-airpods/airpods-5/with-wireless-charging-case",
            "priority": "MEDIUM",
            "note": "this is on the higher end of medium would be very nice to have"
        },
        {
            "name": "JETech Magnetic Matte Case for iPhone 14 Pro, Gray",
            "price": "18$",
            "image": "https://m.media-amazon.com/images/I/61CAiSY11dL._AC_SL1500_.jpg",
            "link": "https://www.amazon.ca/JETech-Magnetic-Compatible-Translucent-Shockproof/dp/B0CFX89FB2/ref=asc_df_B0BX8NL9L1?tag=bingshopdesk-20&linkCode=df0&hvadid=80401999232986&hvnetw=o&hvqmt=e&hvbmt=be&hvdev=c&hvlocint=&hvlocphy=125533&hvtargid=pla-4584001486411447&msclkid=073c863084fa1770962decc711498d93&th=1",
            "priority": "MEDIUM",
            "note": "my current case is broken and the screen is vulnerable to me dropping it currently"
        },
        {
            "name": "Roblox Gift card",
            "price": "25$",
            "image": "https://m.media-amazon.com/images/I/71vylKGZi5L._AC_SY445_SX342_QL70_ML2_.jpg",
            "link": "https://www.amazon.ca/Roblox-Physical-Gift-Card-Virtual/dp/B0BMGZKFBC/ref=sr_1_1?crid=1QXQIJ05514HE&dib=eyJ2IjoiMSJ9.b-jJ2FAEGUdqzXBu2tM-g3oybZQPL-yrOicJ2MiDhhBR7iV760HzdTUb6FDsxJr5YoEC79-y0vtF-wyIfDzj_u2USp3Dyf2g9LzKJYNW4KW9sehJhyCfPwtgMxg2tao_bOzDAUsJ_3XqmMmMd2tRgPwQ-Fyz_QufR2xHFo7bEmtRmi4U0ST6_KxisHqObjH5qZ4JO8fwsQqwFHtwD8m1pt0Sl7qk-hLUrps6Ix__E__SK4aEbQ1PccyH_YKLQKzYdARVtlPIug0rvEYpTmlvbmeLuhTceCxzSvb6xH0Ts4s.lfnYJBIy86_ywDfisdTCCB08k-8paTCwEvreSzWAvdw&dib_tag=se&keywords=roblox%2Bgift%2Bcard&qid=1794611091&sprefix=roblox%2Caps%2C205&sr=8-1&th=1",
            "priority": "LOW",
            "note": ""
        },
        {
            "name": "SteelSeries QcK Pro Gaming Mouse Pad",
            "price": "15",
            "image": "https://m.media-amazon.com/images/I/317YExt7tZL._AC_SL1050_.jpg",
            "link": "https://www.bestbuy.ca/en-ca/product/steelseries-steelseries-qck-pro-gaming-mouse-pad-qck-gaming-mouse-pad/10133041?irclickid=X3rxN0V6CxyZT1JT6z3lb3iQUkryaJQsEwUvQ40&ref=affiliate&utm_content=221109&utm_source=IR&acmp=Future%20Publishing%20Limited&utm_term=898179&utm_medium=affiliate&utm_campaign=10221&utm_id=898179&cmp=aff&irgwc=1&afsrc=1",
            "priority": "MEDIUM",
            "note": ""
        },
        {
            "name": "Ryzen 5600X + 2 year warranty",
            "price": "200$",
            "image": "https://c1.neweggimages.com/productimage/nb1280/19-113-666-V01.jpg",
            "link": "https://www.newegg.ca/amd-ryzen-5-5000-series-ryzen-5-5600x-vermeer-socket-am4-desktop-cpu-processor/p/N82E16819113666",
            "priority": "HIGH",
            "note": "very good upgrade for budget so i have better stability with my frames  good paired with the ram"
        },
        {
            "name": "Razer DeathAdder V3",
            "price": "80",
            "image": "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/79217ae9-c230-4f9b-9efc-79ea16361dde.jpg",
            "link": "https://www.bestbuy.ca/en-ca/product/razer-deathadder-v3-30000-dpi-optical-gaming-mouse-black/16703320?irclickid=X3rxN0V6CxyZT1JT6z3lb3iQUkryaPycEwUvQ40&ref=affiliate&utm_content=2003851&utm_source=IR&acmp=Bing%20Rebates%20by%20Microsoft&utm_term=3736459&utm_medium=affiliate&utm_campaign=10221&utm_id=3736459&cmp=aff&irgwc=1&afsrc=1",
            "priority": "MEDIUM",
            "note": "i need a mouse upgrade but would be best paired with the mouse pad"
        },
        {
            "name": "Desk",
            "price": "110",
            "image": "https://m.media-amazon.com/images/I/51gRbfaJIzL._AC_SL1080_.jpg",
            "link": "https://www.amazon.ca/MotionGrey-Electric-Standing-Adjustable-Sit-Stand/dp/B0FKW26QJK/ref=sr_1_2_sspa?crid=R7WNATUE19UG&dib=eyJ2IjoiMSJ9.CvUYJmbxipsxuT5EYqAjKYG2dcpmQjPaKnn6C6Z01lOP6LmbVe9KVmMK3O-IyNd6ft35NtQc3EMfwF3fWK5k-Cl2d5eQjhceWRLnZH8vyFCoR8JRCuX7sVaIiIl1iCgvAAf_yG859XcHQKkgVcnFwK6vX2E9iUlbghmpTYwPRXg1GKSNjPUGZTSqVr-BPXTpbmFC885vOTAsZkF5eEgQ_Guy-1OGpQ-QpeTZTjjftYzz75WbqTaIiVAyC6POZeisHrd5QQBZ7CP5-JxauGU6IjkJaKBZKhaIzPIV-L8ij54.ZgdWSF8aQykOcqaXTo5QQip446WdDcoy8E7q1Ik5ERo&dib_tag=se&keywords=gaming%2Bdesk&qid=1794630226&sprefix=gaming%2Bdesk%2Caps%2C192&sr=8-2-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&th=1",
            "priority": "MEDIUM",
            "note": "would be nice for some more room on my desk"
        },
        {
            "name": "Under Monitor RGB Screen Bar",
            "price": "27",
            "image": "https://m.media-amazon.com/images/I/71nmuym8yQL._AC_SL1500_.jpg",
            "link": "https://www.amazon.ca/Monitor-Dimmable-Adjustable-Brightness-Room%EF%BC%882pc%EF%BC%89/dp/B0BL35N8QS/ref=pd_rhf_se_s_pd_sbs_rvi_d_sccl_2_8/147-2939905-6767653?pd_rd_w=2RKd4&content-id=amzn1.sym.50c0cfae-e0f5-4f79-aca4-fdd0311f8ac3&pf_rd_p=50c0cfae-e0f5-4f79-aca4-fdd0311f8ac3&pf_rd_r=0MRRQV868CHKD9R9ZBV2&pd_rd_wg=yNGDh&pd_rd_r=9cfbf40f-5ddf-4045-93bd-1acf8831bc80&pd_rd_i=B0BL35N8QS&th=1",
            "priority": "LOW",
            "note": ""
        },
        {
            "name": "ASUS Dual GeForce RTX™ 5060 Ti 8GB GDDR7 OC Edition",
            "price": "663.99",
            "image": "https://m.media-amazon.com/images/I/81-KEx-lGSL._AC_SX425_.jpg",
            "link": "https://www.amazon.ca/GeForce-DisplayPort-2-5-Slot-Axial-tech-Technology/dp/B0F7W1KVT3/ref=sr_1_2?crid=US6VJJWFAPZW&dib=eyJ2IjoiMSJ9.0qDjCwALeb0AY5bwP6VfYu5anNRDk5xg2LyohOGNwGKZ3Di3WpJXL4xcX46wLr-ee_vSkKz8Q5-wo9NR2ZUM56oXNi6J2FDDpUqgGwHfA.jMseC45hJwfPM0ivjV0RLtlT-M_fN0tfM75mQ27VVNI&dib_tag=se&keywords=rtx%2B3060&psr=EY17&qid=1796089519&s=cyber-monday&sprefix=rtx%2B306%2Ccyber-monday%2C194&sr=1-2&th=1",
            "priority": "HIGH",
            "note": ""
        },
        {
            "name": "MSI 650watt power supply",
            "price": "84",
            "image": "https://m.media-amazon.com/images/I/71jWtdpPXcL._AC_SX425_.jpg",
            "link": "https://www.amazon.ca/MSI-MAG-A650GL-Gaming-Supply/dp/B0CGFZVGF9?source=ps-sl-shoppingads-lpcontext&ref_=fplfs&smid=A3DWYIK6Y9EEQB&utm_source=chatgpt.com&th=1",
            "priority": "HIGH",
            "note": "my current power supply is questionable like most pre built pcs also needed for 5060 and it might be needed for ryzen 5600x"
        }
    ],
    "sybil": [
        {
            "name": "Airpod 5",
            "price": "209$",
            "image": "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airpods-5-wcc-select-202609_FV1?wid=976&hei=916&fmt=jpeg&qlt=90&.v=aFZUWmUrUDM2bFVzejhMU3AxSHJHendJQVRIbmUrVkgvaHR4ajlmK3pJN0hJa2hkRmxkTlJIMk9SdFNSaWFNODE1UUxLT2t0cW42N3FvQzVqaGhrVWRsZXJCWXk5YjBoSm5GZDdURmRwclorYWpGdS9XeFgvbS9ITnNYOEhYaG4",
            "link": "https://www.apple.com/ca/shop/buy-airpods/airpods-5/with-wireless-charging-case",
            "priority": "HIGH"
        },
        {
            "name": "Bedazzling kit",
            "price": "16$",
            "image": "https://m.media-amazon.com/images/I/819NXDmiY4L._AC_SX679_.jpg",
            "link": "https://www.amazon.ca/40000Pcs-Bedazzling-Rhinestones-Flatback-Clothing/dp/B0H6KDSJ4X/ref=sr_1_10?crid=1Q9CHIQ2EF4C1&dib=eyJ2IjoiMSJ9.S9Y1U_0dQjCNFK_DBT0JIBV0RayXDh0K4AD2Hc7Awyool6CmQRzyh4hkGA9TahwCeJPqeIN4or09b9_iv0iLCIC_p02361dTLv5e0XMfAhVFS9Ou2UjVR5u_GnkSLBV-z87_xkWSXmbIVBpGXHtOZIrkdn6xXWWrauI-Ze8W7Sv2hlh93Ka1B2uWAOmts6v8WJiW2Z_SpfS1GnKtv-pR086tx48YZEB4TitfK0k8N4yLw-Nlk6Fs9IrVluwhuie90w8_fMUSv3OjJuTbMK0_JqBCESKgb7WxaJBq5AOOYFc.5jALgLYRB8TRYL0sMQMm1gk5FHk7UF6lhFgIHCPGIzE&dib_tag=se&keywords=bedazzling%2Bkit&qid=1796083653&sprefix=bda%2Caps%2C189&sr=8-10&th=1",
            "priority": "MEDIUM"
        },
        {
            "name": "Slime maker",
            "price": "$30.00",
            "image": "https://m.media-amazon.com/images/I/91kHBeepKdL._AC_SX679_.jpg",
            "link": "https://www.amazon.ca/Funewest-Christmas-Making-Creative-Birthday/dp/B0HKM723WH/ref=sr_1_26?crid=15MLG2TLQB5U4&dib=eyJ2IjoiMSJ9.yvrkHFtLyP1pedF9vRSdmyXRAeQrZY1BD9Ot3nQvikp9lZg0Uk6aBqMFglUEJcTBt29vHQgE-JbjNlndwZPFsW6PSi5RGk2w7rPqFF2pMYzUY7ox55ViwhEO4viWRjk7z3FDDsH5l-hqdfsQVhRjOEGfIhFu5ZfApMDFNxHyHito-UCO5PQ9d0Uv94IsiaPoY-kYQ8QsbqJAPPABdBilrHuLY7V1a77zjlFcGYoAeHM3daNJB9aS4XsUZuPV1FsmbK1HzLc7NUq16inqB8K-ZqKRsS8yG4O3hDYdZAy9iCI.vsVsA_JOz_7_-NnFZN0ItN2-fPcCkxcmJZ0yWrw1c1g&dib_tag=se&keywords=things%2Bfor%2B10%2Byear%2Bold&qid=1796088592&s=toys&sprefix=things%2Bfor%2B10%2Byear%2Bolda%2Ctoys%2C195&sr=1-26&th=1",
            "priority": "MEDIUM"
        },
        {
            "name": "DIY Lip Balm Kit",
            "price": "23.99$",
            "image": "https://m.media-amazon.com/images/I/71-FxXWPxwL._AC_SX679_.jpg",
            "link": "https://www.amazon.ca/Purple-Ladybug-Making-Natural-Ingredients/dp/B0967XW5XX/ref=sr_1_7?crid=Z2KHN7CD7E6C&dib=eyJ2IjoiMSJ9.Tb4zVCHUjsahDoB-yJlmimZdu4RikjCw-PVORzHkghz36PIf1ep1lK_fKbFcO-CSGgGUjnundHmxG21Q8IZg6qAtd7g1YmfZLTOkj8BdfsEeztRIpZxIXBCmls77uWneXBQWAMUQSM1TbDPAG_F4_aZapym3_3B3tutYk-8kNHykOw5TfYluh0Qjb-3-5TNDxioorIt4pqgR_Da44BONr-arZJgcsHbRb5bCQU2GFBIT8izcIEvkQC5yelE1XpjkWASU_4kJDEB4zpTPUtLH5t13q7ngCEhcu7DXZfz7QPk.mC1XBEmeD33G82sal1HgIOcSm4VO90G0eknL1iKonoE&dib_tag=se&keywords=chap+stick+making+kit&psr=EY17&qid=1796089064&s=cyber-monday&sprefix=chap+stick+making+kit%2Ccyber-monday%2C174&sr=1-7-catcorr",
            "priority": "MEDIUM"
        },
        {
            "name": "Rechargeable Laser Tag Set",
            "price": "$110.69",
            "image": "https://m.media-amazon.com/images/I/71yxaBvKrAL._AC_SX679_.jpg",
            "link": "https://www.amazon.ca/Rechargeable-Laser-Teens-Adults-Sensors/dp/B09RS5C3LR?ref=dlx_cyber_dg_dcl_B09RS5C3LR_dt_sl7_dc&pf_rd_r=E56S9625ETM64SCDYXBY&pf_rd_p=2f6188c0-4578-4f5c-ac93-d55664ae4bdc&sbo=Tc8eqSFhUl4VwMzbE4fw%2Fw%3D%3D&th=1",
            "priority": "HIGH"
        }
    ],
    "navy": [
        {
            "name": "Samsung Galaxy Tab A11+",
            "price": "$269.00",
            "image": "https://m.media-amazon.com/images/I/51AeH+SdnFL._AC_SX425_.jpg",
            "link": "https://www.amazon.ca/Samsung-Galaxy-Tab-Version-Warranty/dp/B0FVCSD838?ref=dlx_cyber_dg_dcl_B0FVCDHR7B_dt_sl7_dc&pf_rd_r=QVS0G0DYYF7DNFG9VXM1&pf_rd_p=2f6188c0-4578-4f5c-ac93-d55664ae4bdc&sbo=RZvfv%2F%2FHxDF%2BO5021pAnSA%3D%3D&th=1",
            "priority": "HIGH",
            "note": "navy DEFINATLY needs a tablet upgrade and this runs better than sybils iPad which is 600 bucks so good deal"
        },
        {
            "name": "CoBak Case for Samsung Galaxy Tab A11+",
            "price": "$23.99",
            "image": "https://m.media-amazon.com/images/I/71XuhgTgnWL._AC_SX679_.jpg",
            "link": "https://www.amazon.ca/CoBak-Samsung-Multi-Viewing-Leather-Feature/dp/B0H15267TY/ref=cs_sr_dp_n?crid=MSIX626A6VLX&dib=eyJ2IjoiMSJ9.9AYQyXpracqvmsarZE8rAmSyPUwaK9SSL2CqlRNhjRkwjWuUzI8TdC-ryy-_B3EzckfRqHEAhOeX1zA7myR5NR8Ffq2LNgQ4skY0VCNLuCHH3LeCKLoB_60BTzMUZybjcGuisflCHBwSyTZZSwqlnBZQgitSdNWLgZKvIJ31eodq7tKtgOA7xO9nN2BxVI-AvdJnEPlQy-KWJMo8x9tL41ZSAJeNCSIzx2lZLT-zO5QaPbzUI3Io8Y0xdRfCL-7ZXsMHGiOcUzaFTOWa9TQHGEmKnoYeaI612pErfGbnZfc.ppgt0a7JSjdFifj9dYyLEN6znXmUwqtgisdlH86ybKU&dib_tag=se&keywords=samsung%2Bgalaxy%2Btab%2Ba11%2B%2Bcase&qid=1796088063&s=electronics&sprefix=Samsung%2BGalaxy%2BTab%2BA11%2B%2Celectronics%2C243&sr=1-7&th=1",
            "priority": "MEDIUM",
            "note": "best paired with the tablet"
        },
        {
            "name": "3Doodler Start+",
            "price": "38",
            "image": "https://m.media-amazon.com/images/I/71XVMb8RXAL._AC_SX679_.jpg",
            "link": "https://www.amazon.ca/3Doodler-Start-Essentials-Pen-Set/dp/B086JQQHPK/ref=sxin_13_pa_sp_search_thematic_sspa?content-id=amzn1.sym.bfc366c7-1bc4-4d25-b8df-74e773a218a5-spons&aref=LPEbmrRunA&th=1",
            "priority": "LOW",
            "note": ""
        },
        {
            "name": "Flying Orb Ball",
            "price": "25$",
            "image": "https://m.media-amazon.com/images/I/71DrHrrv6AL._AC_SX679_.jpg",
            "link": "https://www.amazon.ca/gp/aw/d/B096LVFBMW?pd_rd_plhdr=t&hsa_cr_id=0&qid=1796088392&sr=1-2-5a5562f9-fdfd-4101-9f9d-d76aa9998432&i=toys&aref=f9yI3M2P7r&_encoding=UTF8&ref_=sbx__sbtcd2_asin_1_title&pd_rd_w=49lLP&content-id=amzn1.sym.623ad27a-a227-42ff-89b9-58ad813ed736%3Aamzn1.sym.623ad27a-a227-42ff-89b9-58ad813ed736&pf_rd_p=623ad27a-a227-42ff-89b9-58ad813ed736&pf_rd_r=FWFPEKPXSFS9YV3QNRSY&pd_rd_wg=mMYFA&pd_rd_r=871c5fb1-58b5-4afc-bc9f-b4b46b22e8d1&th=1",
            "priority": "MEDIUM",
            "note": ""
        }
    ]
};

const people = {
    me: { name: "My", giftsKey: "wishlist_me_gifts", lockKey: "wishlist_me_locked", budgetKey: "wishlist_me_budget" },
    sybil: { name: "Sybil's", giftsKey: "wishlist_sybil_gifts", lockKey: "wishlist_sybil_locked", budgetKey: "wishlist_sybil_budget" },
    navy: { name: "Navy's", giftsKey: "wishlist_navy_gifts", lockKey: "wishlist_navy_locked", budgetKey: "wishlist_navy_budget" }
};

let activePerson = "me";
let gifts = [];
let isLocked = false;
let budget = 0;

function loadPerson(personId) {
    const person = people[personId];

    let savedGifts = localStorage.getItem(person.giftsKey);
    let existingGifts = savedGifts ? JSON.parse(savedGifts) : [];

    // Add missing starter gifts without deleting existing gifts.
    const starterGifts = starterGiftsByPerson[personId] || [];

    starterGifts.forEach(starter => {
        const alreadyExists = existingGifts.some(gift =>
            gift.name.trim().toLowerCase() ===
            starter.name.trim().toLowerCase()
        );

        if (!alreadyExists) {
            existingGifts.push({ ...starter });
        }
    });

    gifts = existingGifts;

    // Ensure every gift has a parent note.
    gifts.forEach(gift => {
        if (typeof gift.note !== "string") {
            gift.note = "";
        }
    });

    // Save the merged list.
    localStorage.setItem(person.giftsKey, JSON.stringify(gifts));

    if (personId === "me" && localStorage.getItem(person.lockKey) === null) {
        localStorage.setItem(
            person.lockKey,
            localStorage.getItem("wishlistLocked") === "true"
                ? "true"
                : "false"
        );
    }

    if (personId === "me" && localStorage.getItem(person.budgetKey) === null) {
        const oldBudget = localStorage.getItem("christmasBudget");
        if (oldBudget !== null) {
            localStorage.setItem(person.budgetKey, oldBudget);
        }
    }

    isLocked = localStorage.getItem(person.lockKey) === "true";
    budget = Number(localStorage.getItem(person.budgetKey)) || 0;
}

function saveGifts() {
    localStorage.setItem(people[activePerson].giftsKey, JSON.stringify(gifts));
}

function saveLock() {
    localStorage.setItem(people[activePerson].lockKey, String(isLocked));
}

function getGiftPrice(gift) {
    return parseFloat(String(gift.price).replace(/[^0-9.-]/g, "")) || 0;
}

const giftList = document.getElementById("gift-list");
const form = document.getElementById("gift-form");
const lockButton = document.getElementById("lock-button");
const totalElement = document.getElementById("wishlist-total");
const totalGiftsElement = document.getElementById("total-gifts");
const statsCostElement = document.getElementById("stats-cost");
const averagePriceElement = document.getElementById("average-price");
const highPriorityElement = document.getElementById("high-priority");

const budgetInput = document.getElementById("budget-input");
const saveBudgetButton = document.getElementById("save-budget");
const budgetTotal = document.getElementById("budget-total");
const budgetSpent = document.getElementById("budget-spent");
const budgetLeft = document.getElementById("budget-left");
const budgetProgress = document.getElementById("budget-progress");
const budgetMessage = document.getElementById("budget-message");
const suggestionList = document.getElementById("suggestion-list");

// Create the Edit Gift window.
const editOverlay = document.createElement("div");
editOverlay.style.cssText = `
    display:none;
    position:fixed;
    inset:0;
    background:rgba(0,0,0,0.65);
    z-index:9999;
    justify-content:center;
    align-items:center;
    padding:20px;
`;

const editPanel = document.createElement("div");
editPanel.style.cssText = `
    background:white;
    color:#263b2d;
    padding:24px;
    border-radius:12px;
    width:100%;
    max-width:450px;
    max-height:90vh;
    overflow-y:auto;
    display:flex;
    flex-direction:column;
    gap:12px;
`;

const editHeading = document.createElement("h2");
editHeading.textContent = "✏️ Edit Gift";

const editName = document.createElement("input");
editName.placeholder = "Gift name";
editName.required = true;

const editPrice = document.createElement("input");
editPrice.placeholder = "Price";
editPrice.required = true;

const editImage = document.createElement("input");
editImage.placeholder = "Image URL";

const editLink = document.createElement("input");
editLink.placeholder = "Product link";

const editPriority = document.createElement("select");
editPriority.innerHTML = `
    <option value="HIGH">High Priority</option>
    <option value="MEDIUM">Medium Priority</option>
    <option value="LOW">Low Priority</option>
`;

const noteLabel = document.createElement("label");
noteLabel.textContent = "📝 Note for Parents";

const editNote = document.createElement("textarea");
editNote.placeholder = "Explain why you want this gift...";
editNote.rows = 5;
editNote.maxLength = 1000;
editNote.style.resize = "vertical";

const saveEditButton = document.createElement("button");
saveEditButton.type = "button";
saveEditButton.textContent = "💾 Save Changes";

const cancelEditButton = document.createElement("button");
cancelEditButton.type = "button";
cancelEditButton.textContent = "Cancel";

editPanel.append(
    editHeading,
    editName,
    editPrice,
    editImage,
    editLink,
    editPriority,
    noteLabel,
    editNote,
    saveEditButton,
    cancelEditButton
);

editOverlay.appendChild(editPanel);
document.body.appendChild(editOverlay);

[
    editName, editPrice, editImage, editLink, editPriority, editNote
].forEach(element => {
    element.style.cssText += `
        width:100%;
        box-sizing:border-box;
        padding:11px;
        border:1px solid #ccc;
        border-radius:7px;
        font:inherit;
    `;
});

let editingGiftIndex = null;

function openEditGift(index) {
    if (isLocked) return;

    editingGiftIndex = index;
    const gift = gifts[index];

    editName.value = gift.name || "";
    editPrice.value = gift.price || "";
    editImage.value = gift.image || "";
    editLink.value = gift.link || "";
    editPriority.value = gift.priority || "MEDIUM";
    editNote.value = gift.note || "";

    editOverlay.style.display = "flex";
}

function closeEditGift() {
    editOverlay.style.display = "none";
    editingGiftIndex = null;
}

saveEditButton.addEventListener("click", () => {
    if (editingGiftIndex === null || isLocked) return;

    const name = editName.value.trim();
    const price = editPrice.value.trim();

    if (!name || !price) {
        alert("Please enter a gift name and price.");
        return;
    }

    const gift = gifts[editingGiftIndex];

    gift.name = name;
    gift.price = price;
    gift.image = editImage.value.trim();
    gift.link = editLink.value.trim();
    gift.priority = editPriority.value;
    gift.note = editNote.value.trim();

    saveGifts();
    closeEditGift();
    refreshCurrentPerson();
});

cancelEditButton.addEventListener("click", closeEditGift);

editOverlay.addEventListener("click", event => {
    if (event.target === editOverlay) closeEditGift();
});

function displayGifts() {
    giftList.innerHTML = "";

    const total = gifts.reduce((sum, gift) => sum + getGiftPrice(gift), 0);

    totalElement.textContent = "🎁 Total Wishlist Cost: $" + total.toFixed(2);
    totalGiftsElement.textContent = gifts.length;
    statsCostElement.textContent = "$" + total.toFixed(2);
    averagePriceElement.textContent =
        "$" + (gifts.length ? total / gifts.length : 0).toFixed(2);

    highPriorityElement.textContent =
        gifts.filter(gift => gift.priority === "HIGH").length;

    form.style.display = isLocked ? "none" : "flex";
    lockButton.textContent = isLocked
        ? "🔓 Unlock Wishlist"
        : "🔒 Finalize Wishlist";

    gifts.forEach((gift, index) => {
        const card = document.createElement("div");
        card.className = "gift-card";

        const img = document.createElement("img");
        img.src = gift.image || "https://placehold.co/300x200?text=Gift";
        img.alt = gift.name;
        img.onerror = () => {
            img.src = "https://placehold.co/300x200?text=Gift";
        };

        const name = document.createElement("h3");
        name.textContent = gift.name;

        const price = document.createElement("p");
        price.textContent = "Price: " + gift.price;

        const priority = document.createElement("p");
        priority.textContent = "Priority: " + gift.priority;

        card.append(img, name, price, priority);

        // Parents can always read notes, even when the wishlist is locked.
        const details = document.createElement("details");
        details.className = "parent-note";
        details.style.margin = "12px 0";

        const summary = document.createElement("summary");
        summary.textContent = "📝 Note for Parents";
        summary.style.cursor = "pointer";
        summary.style.fontWeight = "bold";

        const noteText = document.createElement("p");
        noteText.textContent = gift.note
            ? gift.note
            : "No note has been added for this gift.";

        noteText.style.whiteSpace = "pre-wrap";

        details.append(summary, noteText);
        card.appendChild(details);

        const actions = document.createElement("div");
        actions.className = "gift-actions";

        if (gift.link) {
            const productLink = document.createElement("a");
            productLink.href = gift.link;
            productLink.textContent = "🛒 View Product";
            productLink.target = "_blank";
            productLink.rel = "noopener noreferrer";
            actions.appendChild(productLink);
        }

        if (!isLocked) {
            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.textContent = "✏️ Edit Gift";
            editButton.addEventListener("click", () => openEditGift(index));

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "🗑️ Remove Gift";

            deleteButton.addEventListener("click", () => {
                gifts.splice(index, 1);
                saveGifts();
                refreshCurrentPerson();
            });

            actions.append(editButton, deleteButton);
        }

        card.appendChild(actions);
        giftList.appendChild(card);
    });
}

function updateBudget() {
    const totalSpent = gifts.reduce((sum, gift) => sum + getGiftPrice(gift), 0);
    const remaining = budget - totalSpent;

    budgetTotal.textContent = "$" + budget.toFixed(2);
    budgetSpent.textContent = "$" + totalSpent.toFixed(2);
    budgetLeft.textContent = "$" + remaining.toFixed(2);

    const percentage = budget > 0 ? (totalSpent / budget) * 100 : 0;
    budgetProgress.style.width = Math.min(percentage, 100) + "%";

    if (budget === 0) {
        budgetMessage.textContent = "Set your budget to get started!";
        budgetProgress.style.background = "#2dc653";
    } else if (remaining < 0) {
        budgetMessage.textContent = "⚠️ You're over budget!";
        budgetProgress.style.background = "#e63946";
    } else {
        budgetMessage.textContent = "🎄 You have money left to spend!";
        budgetProgress.style.background = "#2dc653";
    }

    showBudgetSuggestions();
}

function showBudgetSuggestions() {
    suggestionList.innerHTML = "";

    if (budget <= 0) {
        suggestionList.textContent = "Set a budget first!";
        return;
    }

    const priorityPoints = { HIGH: 100, MEDIUM: 10, LOW: 1 };

    const validGifts = gifts.map(gift => ({
        ...gift,
        numericPrice: getGiftPrice(gift),
        priorityScore: priorityPoints[gift.priority] || 1
    })).filter(gift => gift.numericPrice > 0).slice(0, 20);

    let bestCombination = [];
    let bestScore = -1;
    let bestTotal = 0;

    const totalCombinations = 1 << validGifts.length;

    for (let mask = 1; mask < totalCombinations; mask++) {
        let combination = [];
        let total = 0;
        let score = 0;

        for (let i = 0; i < validGifts.length; i++) {
            if (mask & (1 << i)) {
                const gift = validGifts[i];
                combination.push(gift);
                total += gift.numericPrice;
                score += gift.priorityScore;
            }
        }

        if (total <= budget && (
            score > bestScore || (score === bestScore && total > bestTotal)
        )) {
            bestScore = score;
            bestTotal = total;
            bestCombination = combination;
        }
    }

    if (!bestCombination.length) {
        suggestionList.textContent =
            "No combination of wishlist gifts fits your budget.";
        return;
    }

    const heading = document.createElement("h3");
    heading.textContent = "🎄 Best combination for this budget!";
    suggestionList.appendChild(heading);

    bestCombination.forEach(gift => {
        const card = document.createElement("div");
        card.className = "suggestion-card";

        const name = document.createElement("h3");
        name.textContent = "🎁 " + gift.name;

        const price = document.createElement("p");
        price.className = "suggestion-price";
        price.textContent = "$" + gift.numericPrice.toFixed(2);

        const priority = document.createElement("p");
        priority.textContent = "Priority: " + gift.priority;

        card.append(name, price, priority);
        suggestionList.appendChild(card);
    });

    const totalDisplay = document.createElement("h3");
    totalDisplay.textContent = "Total: $" + bestTotal.toFixed(2);

    const leftover = document.createElement("p");
    leftover.textContent =
        "💰 Money left: $" + (budget - bestTotal).toFixed(2);

    suggestionList.append(totalDisplay, leftover);
}

function refreshCurrentPerson() {
    displayGifts();
    updateBudget();
}

// Adding a gift stays exactly as before — no note field here.
form.addEventListener("submit", event => {
    event.preventDefault();
    if (isLocked) return;

    const newGift = {
        name: document.getElementById("gift-name").value.trim(),
        price: document.getElementById("gift-price").value.trim(),
        image: document.getElementById("gift-image").value.trim(),
        link: document.getElementById("gift-link").value.trim(),
        priority: document.getElementById("gift-priority").value,
        note: ""
    };

    gifts.push(newGift);
    saveGifts();
    refreshCurrentPerson();
    form.reset();
});

lockButton.addEventListener("click", () => {
    if (!isLocked) {
        if (confirm("Are you sure you want to finalize this wishlist?")) {
            isLocked = true;
            saveLock();
            closeEditGift();
            displayGifts();
        }
    } else {
        const password = prompt("Enter the password to unlock:");

        if (password === "1021") {
            isLocked = false;
            saveLock();
            displayGifts();
        } else if (password !== null) {
            alert("Incorrect password!");
        }
    }
});

saveBudgetButton.addEventListener("click", () => {
    const newBudget = Number(budgetInput.value);

    if (budgetInput.value.trim() === "" ||
        !Number.isFinite(newBudget) || newBudget < 0) {
        alert("Please enter a valid budget!");
        return;
    }

    budget = newBudget;
    localStorage.setItem(people[activePerson].budgetKey, String(budget));
    updateBudget();
});

budgetInput.addEventListener("input", () => {
    if (budgetInput.value.trim() === "") {
        budget = 0;
    } else {
        const newBudget = Number(budgetInput.value);
        if (Number.isFinite(newBudget) && newBudget >= 0) {
            budget = newBudget;
        }
    }

    updateBudget();
});

// Switch between people's wishlists.
document.querySelectorAll(".person-tab").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".person-tab").forEach(tab =>
            tab.classList.remove("active")
        );

        button.classList.add("active");
        closeEditGift();

        activePerson = button.dataset.person;
        loadPerson(activePerson);

        document.getElementById("page-title").textContent =
            activePerson === "me"
                ? "🎄 My Christmas Wishlist 🎄"
                : activePerson === "sybil"
                    ? "🎄 Sybil's Christmas Wishlist 🎄"
                    : "🎄 Navy's Christmas Wishlist 🎄";

        document.getElementById("page-subtitle").textContent =
            activePerson === "me"
                ? "All I want for Christmas!"
                : "Add your Christmas wishes here!";

        budgetInput.value = budget || "";
        refreshCurrentPerson();
    });
});

// Wishlist, Statistics, and Budget tabs.
const tabButtons = document.querySelectorAll(".tab-button");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(button => {
    button.addEventListener("click", () => {
        tabButtons.forEach(tab => tab.classList.remove("active"));
        tabContents.forEach(tab => tab.classList.remove("active"));

        button.classList.add("active");
        document.getElementById(button.dataset.tab + "-tab")
            .classList.add("active");
    });
});

// Christmas countdown.
function updateCountdown() {
    const christmas = new Date(2026, 11, 25, 0, 0, 0);
    const difference = christmas - new Date();
    const timer = document.getElementById("countdown-timer");

    if (difference <= 0) {
        timer.textContent = "🎄 Merry Christmas!";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    timer.textContent =
        `${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds`;
}

loadPerson(activePerson);
budgetInput.value = budget || "";
refreshCurrentPerson();
updateCountdown();
setInterval(updateCountdown, 1000);
