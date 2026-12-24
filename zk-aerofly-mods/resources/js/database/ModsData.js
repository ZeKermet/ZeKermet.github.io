const databaseImagesPath = "./resources/js/database/images/";

function ModsData() {
    return [
        {
            id: 1224260, // CHANGE THIS NUMBER
            title: "A330-300 Mod (Camera, Shake, Sounds) | Android Only",
            author: "ZK Aviation",
            datePublished: "December 24, 2026",
            lastUpdated: "December 24, 2026",
            tags: ["a330-300", "Camera", "Shake", "Sounds", "Engines", "Airbus"],
            articleImage: "a330_300_landing_cover.jpg",
            content: [
                {
                    type: "subheader",
                    value: "Airbus A330-300 Features"
                },
                {
                    type: "ul",
                    list: [
                        "Modified cockpit and passenger views",
                        "Camera movements on turns and touchdown",
                        "Cabin + Cockpit shake and touchdown sounds",
                        "Enhanced thrust and reverse rumble sounds",
                        "High pitch wheel sounds at high speeds"
                    ]
                },
                {
                    type: "image-list",
                    srcList: [
                        "a330_cabin_view_1.jpg",
                        "a330_cabin_view_2.jpg",
                        "a330_cabin_view_3.jpg"
                    ]
                },
                {
                    type: "subheader",
                    value: "Sound Clips"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/YP8an-eXXiY?si=Sit8nvoMvQU9aDjR"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/e9Pu2uFvz70?si=YNNVqQQfWQBvsPfr"
                },
                {
                    type: "download-links",
                    downloadsList: [
                        {
                            name: `ZK_a330_300_mod_v1.0.0.tme`,
                            src: "https://drive.google.com/file/d/1sqR9B7HMTDY7sXS2DDo5P9EsQgsLChC3/view?usp=sharing"
                        },
                        
                    ]
                }
            ]
        },
        {
            id: 1225251,
            title: "B737 Family Mod (Sounds, Shake, & More) | Android Only",
            author: "ZK Aviation",
            datePublished: "December 25, 2025",
            lastUpdated: "December 24, 2026",
            tags: ["b737-500", "b737-800", "b737-900", "b737 Max-9", "Sounds", "Camera", "Shake", "EFB", "Wingtips", "Livery", "Boeing"],
            articleImage: "b737max9_ryanvulk_front_sounds_2.png",
            content: [
                {
                    type: "subheader",
                    value: "General Boeing 737 Features"
                },
                {
                    type: "ul",
                    list: [
                        "Modified cockpit and cabin views",
                        "Jumpseat view brought towards the front for a better view",
                        "Camera movements on turns and touchdown",
                        "Cabin + Cockpit shake and touchdown sounds added",
                        "Engine thrust and reverse rumble sounds enhanced"
                    ]
                },
                {
                    type: "subheader",
                    value: "Boeing 737 New Gen features"
                },
                {
                    type: "ul",
                    list: [
                        "Scimitar and Blended (regular) wingtips options added to some 737-800 and -900 liveries",
                        `EFBs added for the pilot and copilot <span class="italic">(<span style="color: red;">Not functional</span>, model downloaded from <a class="extlink" href="https://sketchfab.com/3d-models/tablet-samsung-tab-a8-low-poly-025a44323269426da905c64c4ba2b335" target="#blank">this page</a>)</span>`,
                        `Max-9 Ryanair livery for OpenGL & Vulkan <span class="italic">(Created by <a class="extlink" target="_blank" href="https://www.aerofly.com/community/index.php?user/67532-yolo/">YOLO._</a> from the Aerofly FS Forum)</span>`,
                        // former tablet: https://sketchfab.com/3d-models/tablet-pc-forktab-45d08742d2a44f088c7a5742c879fe15
                    ]
                },
                {
                    type: "image-list",
                    srcList: [
                        "b737_s_tablet_1.jpg",
                        "b737_s_tablet_2.jpg",
                        "b737max9_ryanvulk_front_sounds_1.png",
                        "b737max9_ryanvulk_front_sounds_2.png",
                        "b738_sound_front_wingtips_jumpseat.png",
                        "b738_sound_front_wingtips_fiji_1.png",
                        "b738_sound_front_wingtips_fiji_2.png",
                        "b738_sound_front_wingtips_delta_1.png",
                        "b738_sound_front_wingtips_delta_2.png"
                    ]
                },
                {
                    type: "subheader",
                    value: "Boeing 737-500 Features"
                },
                {
                    type: "ul",
                    list: [
                        "Passenger views placed inside the cabin (see images below)",
                    ]
                },
                {
                    type: "image-list",
                    srcList: [
                        "b737_500_cockpit.png",
                        "b737_500_cabin_1.png",
                        "b737_500_cabin_2.png",
                        "b737_500_cabin_3.png",
                    ]
                },
                {
                    type: "subheader",
                    value: "Sound Clips"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/CLfkYaz5rto?si=HuzI8Q6_ucaDeYix"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/yLkogQMdCTw?si=ex--uWG-lv3XNaot"
                },
                {
                    type: "download-links",
                    downloadsList: [
                        {
                            name: "ZK_b737family_mod_v1.3.0.tme",
                            src: "https://drive.google.com/file/d/1hg3olaNiCpNvCR82q7mERnphGExcC92C/view?usp=sharing"
                        },
                    ]
                }
            ]
        },
        {
            id: 1229251,
            title: "B747-400 Mod (Livery, Shake, Sounds, Front) | Android Only",
            author: "ZK Aviation",
            datePublished: "December 29, 2025",
            lastUpdated: "September 13, 2026",
            tags: ["b747-400", "Camera", "Shake", "Sounds", "Livery", "Boeing"],
            articleImage: "b747_mod_livery_ryanair.png",
            content: [
                {
                    type: "subheader",
                    value: "Boeing 747-400 Features"
                },
                {
                    type: "ul",
                    list: [
                        "Modified cockpit and passenger views",
                        "Jumpseat camera moved to the front for a better view",
                        "Camera movements on turns and touchdown",
                        "Cabin + Cockpit shake and touchdown sounds",
                        `Realistic engine sounds & rumble | Sources: [<a class="extlink" target="#blank" href="https://youtu.be/mYyt_BD7Lt4?si=mNMjRAQZNf8s4QTX">#1</a>, <a class="extlink" target="#blank" href="https://youtu.be/l_oHN1eQg44?si=BpKdPCmFRxE5pvNH">#2</a>, <a class="extlink" target="#blank "href="https://youtu.be/ViRXk11AWqc?si=MHCCchyEtnpYLKRk">#3</a>]`,
                        `Includes old mobile Lufthansa livery <span class="bold">(Works for OpenGL & Vulkan)</span>`
                    ]
                },
                {
                    type: "image-list",
                    srcList: [
                        "b747_mod_jumpseat.png",
                        "b747_mod_cabin_1.png",
                        "b747_mod_cabin_2.png",
                        "b747_mod_cabin_3.png",
                        "b747_mod_livery_old_lufthansa.png",
                    ]
                },
                {
                    type: "subheader",
                    value: "Vulkan Livery Pack | VULKAN REQUIRED"
                },
                {
                    type: "paragraph",
                    value: "Liveries Added:"
                },
                {
                    type: "ul",
                    list: [
                        "Aero Argentinas",
                        "Air Force One",
                        "Atlas Air",
                        "BOAC",
                        "Condor",
                        "Evergreen",
                        "Iberia",
                        "Modern KLM",
                        "NWA",
                        "Pan Am",
                        "Pokemon (lol???)",
                        "Qantas",
                        `<span class="bold">Ryanair (?????)</span>`,
                        "Star Alliance",
                        "Swiss Air",
                        "Swiss Old",
                        "TWA Retro",
                        "United Airlines (1985)",
                        "Virgin Atlantic"
                    ]
                },
                {
                    type: "paragraph",
                    value: `<span class="italic">All liveries were downloaded from <a class="extlink" target="_blank" href="https://www.aerofly.com/community/index.php?user/195-higgy/">Higgy's</a> former site, http://flight-sim.org/filebase. You can find him on the Aerofly forum</span>`
                },
                {
                    type: "image-list",
                    srcList: [
                        "b747_mod_livery_ryanair.png",
                        "b747_mod_livery_1.png",
                        "b747_mod_livery_2.png",
                        "b747_mod_livery_3.png",
                        "b747_mod_livery_4.png",
                    ]
                },
                {
                    type: "paragraph",
                    value: `<span class="italic">Note: Liveries <span class="bold">WILL NOT WORK PROPERLY</span> without Vulkan, and <span class="bold">IS NOT GUARANTEED</span> to work even with it.</span>`
                },
                {
                    type: "subheader",
                    value: "Sound Clips"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/Rv3jfrRTC6Y?si=x3B7Y6NOqHk2dt4u"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/p-z-MXsaWs0?si=Unu3W3kR2Ls8yOV_"
                },
                {
                    type: "download-links",
                    downloadsList: [
                        {
                            name: "ZK_b747_400_mod_v1.3.0.tme",
                            src: "https://drive.google.com/file/d/1-n_yd5GIBC3xfuGl29EUo1xos1884idl/view?usp=sharing"
                        },
                        {
                            name: `ZK_b747_400_VulkLiveryPack_v1.0.0.tme <span class="italic no-bold" style="color: red;">(Vulkan Liveries)</span>`,
                            src: "https://drive.google.com/file/d/1sZ14hhyEgI8JaA2CojkDqq9UNy2w7RLS/view?usp=sharing"
                        },
                        
                    ]
                }
            ]
        },
        {
            id: 1225250,
            title: "A380 Mod (OldEmir, Shake, Sounds, Front) | Android Only",
            author: "ZK Aviation",
            datePublished: "December 25, 2025",
            lastUpdated: "September 13, 2026",
            tags: ["A380", "Camera", "Shake", "Sounds", "Engines", "Airbus"],
            articleImage: "a380_oldemir_sounds_front_jumpseat.png",
            content: [
                {
                    type: "subheader",
                    value: "Airbus A380 Features"
                },
                {
                    type: "ul",
                    list: [
                        "Modified cockpit and passenger views",
                        "Jumpseat camera moved to the front for a better view (Img Above)",
                        "Camera movements on turns and touchdown",
                        `Realistic engine and rumble sounds (internal & external) | Sources: [<a href="https://youtu.be/4f7B09BU0Pw?si=OzYFCLXgQRLVeqTh" class="extlink" target="#blank">#1</a>, <a href="https://www.youtube.com/watch?v=lRe-l6Zgk4w&t=126s" class="extlink" target="#blank">#2</a>]`,
                        "Cabin + Cockpit shake and touchdown sounds added",
                        "Flaps sound altered to sound closer to the real one",
                        "Wind sound changed for better quality and quietness",
                        "Extra gear tilt",
                        `Includes old mobile Emirates livery <span class="bold">(Works for OpenGL & Vulkan)</span>`
                    ]
                },
                {
                    type: "subheader",
                    value: "Sound Clips"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/gtpHzT9cXMc?si=JlZoMEowxXypbY72"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/jFRuu3epUcU?si=HEL4mEa0EKhHLIqc"
                },
                {
                    type: "download-links",
                    downloadsList: [
                        {
                            name: "ZK_a380_mod_v1.4.0.tme",
                            src: "https://drive.google.com/file/d/1MwvBmzjsNMFuGnjqVnHYrQEZVPG-D5fo/view?usp=sharing"
                        },
                        
                    ]
                }
            ]
        },
        {
            id: 1229250,
            title: "B777 Family Mod (Livery, Shake, Sounds, Camera) | Android Only",
            author: "ZK Aviation",
            datePublished: "December 29, 2025",
            lastUpdated: "September 13, 2026",
            tags: ["b777", "b777-300er", "b777-200f", "Camera", "Shake", "Sounds", "Livery", "Boeing"],
            articleImage: "b777_lr_liv_3.jpg",
            content: [
                {
                    type: "subheader",
                    value: "General Boeing 777 Features"
                },
                {
                    type: "ul",
                    list: [
                        "Modified cockpit and passenger views",
                        "Jumpseat camera moved to the front for a better view",
                        "Camera movements on turns and touchdown",
                        "Cabin + Cockpit shake and touchdown sounds added",
                        `Includes old mobile Emirates livery <span class="bold">(Works for OpenGL & Vulkan)</span>`
                    ]
                },
                {
                    type: "image-list",
                    srcList: [
                        "b777_mod_jumpseat.png",
                        "b777_mod_cabin_1.png",
                        "b777_mod_cabin_2.png",
                        "b777_mod_cabin_3.png"
                    ]
                },
                {
                    type: "subheader",
                    value: "Boeing 777-200f Features"
                },
                {
                    type: "paragraph",
                    value: `777-300 liveries were imported over to make it seem like an "-200LR" variant. <span class="bold">All work for OpenGL & Vulkan</span>. Liveries include:`
                },
                {
                    type: "ul",
                    list: [
                        "American Airlines",
                        "Swiss Airlines",
                        "Air Canada",
                        "KLM",
                        `<span class="italic">...and 18 more</span>`
                    ]
                },
                {
                    type: "image-list",
                    srcList: [
                        "b777_lr_liv_3.jpg",
                        "b777_lr_liv_1.jpg",
                        "b777_lr_liv_2.jpg",
                    ]
                },
                /*
                {
                    type: "paragraph",
                    value: "For the 777-200f, the views were intentionally placed so you can see the interior"
                },
                {
                    type: "image",
                    src: "b777_mod_freight_interior.png"
                },
                */
                {
                    type: "subheader",
                    value: "Sound Clip"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/20hkXFzpFxQ?si=eaLqbYdPuV7PD3dD"
                },
                {
                    type: "download-links",
                    downloadsList: [
                        {
                            name: "ZK_b777family_mod_v1.2.3.tme",
                            src: "https://drive.google.com/file/d/1aYNzT5_tsow_e9qp6ewMwShX9u4hTXPV/view?usp=sharing"
                        },
                        
                    ]
                }
            ]
        },
        {
            id: 1225253,
            title: "A320 Family Mod (Sound, Shake, Front) | Android Only",
            author: "ZK Aviation",
            datePublished: "December 25, 2025",
            lastUpdated: "May 31, 2026",
            tags: ["A320 Family", "A319", "A320neo", "A321", "A321xlr", "Sounds", "Shake", "Camera", "Cabin", "EFB", "Airbus"],
            articleImage: "a320family_tabletimg_1.png",
            content: [
                {
                    type: "subheader",
                    value: `General Airbus A32x Features <span class="italic no-bold" style="font-size: var(--font-size-h6);">(No A320ceo unfortunately)`
                },
                {
                    type: "ul",
                    list: [
                        "Modified cockpit views",
                        "Cabin views option",
                        "Camera movements on turns and touchdown",
                        "Cabin + Cockpit shake and touchdown sounds added",
                        `Engine rumble sounds <span class="italic">(not included for the neo version yet)</span>`,
                        `EFBs added for the pilot and copilot <span class="italic">(<span style="color: red;">Not functional</span>, model downloaded from <a class="extlink" href="https://sketchfab.com/3d-models/tablet-samsung-tab-a8-low-poly-025a44323269426da905c64c4ba2b335" target="#blank">this page</a>)</span>`,
                    ]
                },
                {
                    type: "image-list",
                    srcList: [
                        "a320family_tabletimg_2.jpg",
                        "a320family_tabletimg_3.png",
                        "a320family_sounds_front_jumpseat.png",
                        "a320family_sounds_front_cabin_2.png",
                        "a320family_sounds_front_cabin_3.png",
                        "a320family_sounds_front_cabin_6.png",
                    ]
                },
                {
                    type: "subheader",
                    value: "Sound Clips"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/qFYC-UQMNJs?si=UyjFt7MfCGhFmHcP"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/3EDExTUFSTI?si=YQRQnJBmskkpyKRK"
                },
                {
                    type: "download-links",
                    downloadsList: [
                        {
                            name: "ZK_a32xfamily_mod_v1.2.4_(Shake_Sounds).tme",
                            src: "https://drive.google.com/file/d/1TW1S5QoGe5MeLxIRQhw3OIZvpmiB66fD/view?usp=sharing"
                        },
                        {
                            name: `ZK_a32xfamily_mod_v1.2.4_(Shake_Sounds_Cabin).tme <span class="italic no-bold" style="color: red;">(Cabin option)</span>`,
                            src: "https://drive.google.com/file/d/1GG9X7G7jY8Wt_QmQ2bW1y0qzMTWymwkG/view?usp=sharing"
                        },
                    ]
                }
            ]
        },
        {
            id: 1225254,
            title: "B787 Family Mod (Camera, Shake, Sounds) | Android Only",
            author: "ZK Aviation",
            datePublished: "December 25, 2025",
            lastUpdated: "May 27, 2026",
            tags: ["b787", "b787-10", "b787-9", "Camera", "Shake", "Sounds", "Cabin", "Boeing"],
            articleImage: "b787_mod_pilot.png",
            content: [
                {
                    type: "subheader",
                    value: "General Boeing 787 Features"
                },
                {
                    type: "ul",
                    list: [
                        "Lowered cockpit view height",
                        "Jumpseat view pushed forward",
                        "Cockpit + Cabin shake and touchdown sounds added",
                        "Camera movements on turns and touchdown",
                        `Cabin view as an option`,
                        "Modified autopilot disengage warning sound"
                    ]
                },
                {
                    type: "image-list",
                    srcList: [
                        "b787_mod_jumpseat.png",
                        "b787_mod_cabin_1.png",
                        "b787_mod_cabin_4.png",
                        "b787_mod_cabin_5.png",
                    ]
                },
                {
                    type: "paragraph",
                    value: "Note: Because of the lowered view, the HUD will not display properly."
                },
                {
                    type: "image",
                    src: "b787_mod_cockpit_hud_issue.png"
                },
                {
                    type: "subheader",
                    value: "Sound Clip"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/gNBEEE3_Gvw?si=Tb0D15gGM2-xV8pZ"
                },
                {
                    type: "download-links",
                    downloadsList: [
                        {
                            name: "ZK_b787family_mod_v1.2.3_(Shake_Sounds).tme",
                            src: "https://drive.google.com/file/d/1EJXqkF_MatKIvOqFbOE9afpISVnolwCG/view?usp=sharing"
                        },
                        {
                            name: `ZK_b787family_mod_v1.2.3_(Shake_Sounds_Cabin).tme <span class="italic no-bold" style="color: red;">(Cabin option)</span>`,
                            src: "https://drive.google.com/file/d/1wkh1LKxql1kzfRPvLyYddQUtkq1SmJkg/view?usp=sharing"
                        },
                    ]
                }
            ]
        },
        {
            id: 1225252,
            title: "A350-1000 Mod (Livery, Shake, Sound, Front) | Android Only",
            author: "ZK Aviation",
            datePublished: "December 25, 2025",
            lastUpdated: "April 26, 2026",
            tags: ["A350-1000", "Sounds", "Camera", "Shake", "Cabin", "Livery", "Airbus"],
            articleImage: "a350_1000_liv1_air.jpg",
            content: [
                {
                    type: "subheader",
                    value: "General Airbus A350 Features"
                },
                {
                    type: "ul",
                    list: [
                        "Modified cockpit and cabin views",
                        "Jumpseat view brought towards the front for a better view",
                        "Camera movements on turns and touchdown",
                        "Cabin + Cockpit shake and touchdown sounds added",
                    ]
                },
                {
                    type: "image-list",
                    srcList: [
                        "a350_1000_liv3_delta.jpg",
                        "a350_1000_liveryvulk_sounds_front_liv2.png",
                        "a350_1000_sounds_front_jumpseat.png",
                        "a350_1000_sounds_front_cabin_1.png",
                        "a350_1000_sounds_front_cabin_3.png",
                        "a350_1000_sounds_front_cabin_6.png",
                    ]
                },
                {
                    type: "subheader",
                    value: "Liveries (OpenGL & Vulkan)"
                },
                {
                    type: "paragraph",
                    value: "Liveries Added:"
                },
                {
                    type: "ul",
                    list: [
                        "Delta 100",
                        "Japan Airlines 1000",
                        "Qantas Airbus (house)"
                    ]
                },
                {
                    type: "paragraph",
                    value: `<span class="italic">Credits to <a class="extlink" target="_blank" href="https://www.aerofly.com/community/index.php?user/67532-yolo/">YOLO._</a> for creating all these liveries. You can find him on the Aerofly Forum</span>`
                },
                {
                    type: "subheader",
                    value: "Sound Clips"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/jV0QXnevqTc?si=dqLZYang_pR3RR6I"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/eToQzAoUx6k?si=h2Xa4wI7lYrPjuSh"
                },
                {
                    type: "download-links",
                    downloadsList: [
                        {
                            name: "ZK_a350_1000_mod_v1.3.1_(Livery_Shake_Sounds_Front).tme",
                            src: "https://drive.google.com/file/d/1pMTRmJxs3hOBxkbz4M6xEEyqBDO5gl4W/view?usp=sharing"
                        },
                        {
                            name: `ZK_a350_1000_mod_v1.3.1_(xCabin_Livery_Shake_Sounds_Front).tme <span class="no-bold italic" style="color: red;">(removed cabin)</span>`,
                            src: "https://drive.google.com/file/d/1M5nDFaUOwCpoyqDzWXGMXqnIxcm_oZD5/view?usp=sharing"
                        },
                    ]
                }
            ]
        },
        {
            id: 2208260,
            title: "CRJ-900 (Shake, Sounds) | Android Only",
            author: "ZK Aviation",
            datePublished: "February 8, 2026",
            lastUpdated: "April 26, 2026",
            tags: ["crj900", "Camera", "Shake", "Sounds", "Bombardier"],
            articleImage: "crj_900_cover.jpg",
            content: [
                {
                    type: "subheader",
                    value: "CRJ-900 Features"
                },
                {
                    type: "ul",
                    list: [
                        "Modified cockpit views",
                        "Camera movements on turns and touchdown",
                        "Cabin + Cockpit shake and touchdown sounds added",
                        "Enhanced engine sounds"
                    ]
                },
                {
                    type: "image",
                    src: "crj_900_cockpit.jpg"
                },
                {
                    type: "subheader",
                    value: "Sound Clips"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/OQu-2cTz3Cs?si=Obt-LtKfLAUjuY_m"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/YqV5Vfx-bko?si=gbtt1vaM5PywfxUi"
                },
                {
                    type: "download-links",
                    downloadsList: [
                        {
                            name: "ZK_crj900_mod_v1.0.1_(Shake_Sounds).tme",
                            src: "https://drive.google.com/file/d/1qJKhkkq4PXemoQQqn3HTdgNoiQmjugbl/view?usp=sharing"
                        },
                        
                    ]
                }
            ]
        },
    ];
}


function getModArticle(id) {
    for (const modArticle of ModsData()) {
        if (id === modArticle.id) return modArticle;
    }
    return null;
}

function getModArticleIndex(start, end = -1) {
    const data = [];
    const modsDataCopy = ModsData();
    if (end === -1 || end > modsDataCopy.length) end = modsDataCopy.length - 1;
    for (let i=start; i <= end; i++) {
        data[data.length] = modsDataCopy[i];
    }

    return data;
}





// ----------- TEST MODS DATA HERE!!! -----------
/*
function ModsData() {
    return [
        {
            id: 2187,
            title: "747 Landing Copenhagen TEMP",
            author: "Test dude",
            datePublished: "August 14, 2021",
            lastUpdated: "September 9, 2022",
            tags: ["Simply", "For", "WIP NOW"],
            articleImage: "747landingcopenhagen.jpg",
            content: [
                {
                    type: "subheader",
                    value: "This is a subheader TEMP"
                },
                {
                    type: "paragraph",
                    value: "(GENERATED) It really doesn't matter what she thinks as it isn't her problem to solve. That's what he kept trying to convince himself. She was trying to insert her opinion where it wasn't wanted or welcome. He already had a plan and even though that plan didn't correspond with what she wanted him to do or what should be done, it wasn't her decision to make. The question now became whether he would stick to his convictions and go through with his plan knowing she wouldn't approve."
                },
                {
                    type: "paragraph",
                    value: "(GENERATED) For instance, in some styles of writing, particularly journalistic styles, a paragraph can be just one sentence long. Ultimately, a paragraph is a sentence or group of sentences that support one main idea. In this handout, we will refer to this as the “controlling idea,” because it controls what happens in the rest of the paragraph."
                },
                {
                    type: "ul",
                    list: [
                        "Modified a320 stuff ig",
                        "Modified 747 stuff GENERATED"
                    ]
                },
                {
                    type: "subheader",
                    value: "Images"
                },
                {
                    type: "image",
                    src: "a350sunsetlanding.jpg"
                },
                {
                    type: "image-list",
                    srcList: [
                        "747landingcopenhagen.jpg",
                        "ytlogo.jpg",
                        "747landingcopenhagen.jpg",
                        "747landingcopenhagen.jpg",
                        "a350sunsetlanding.jpg"
                    ]
                },
                {
                    type: "subheader",
                    value: "Sound Clips"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/e3tL1vrrIgg?si=D5CmeYVtHUpO6C42"
                },
                {
                    type: "download-links",
                    downloadsList: [
                        {
                            name: "a321-Generated",
                            src: "https://drive.google.com"
                        },
                        {
                            name: "a320neo-Generated",
                            src: "https://drive.google.com"
                        },
                        
                    ]
                }
            ]
        },
        {
            id: 2413,
            title: "A350 Landing Sunset TEMP",
            author: "Test dude",
            datePublished: "August 14, 2021",
            lastUpdated: "September 9, 2022",
            tags: ["Simply", "For", "WIP NOW"],
            articleImage: "a350sunsetlanding.jpg",
            content: [
                {
                    type: "subheader",
                    value: "This is a subheader TEMP"
                },
                {
                    type: "paragraph",
                    value: "(GENERATED) It really doesn't matter what she thinks as it isn't her problem to solve. That's what he kept trying to convince himself. She was trying to insert her opinion where it wasn't wanted or welcome. He already had a plan and even though that plan didn't correspond with what she wanted him to do or what should be done, it wasn't her decision to make. The question now became whether he would stick to his convictions and go through with his plan knowing she wouldn't approve."
                },
                {
                    type: "paragraph",
                    value: "(GENERATED) For instance, in some styles of writing, particularly journalistic styles, a paragraph can be just one sentence long. Ultimately, a paragraph is a sentence or group of sentences that support one main idea. In this handout, we will refer to this as the “controlling idea,” because it controls what happens in the rest of the paragraph."
                },
                {
                    type: "ul",
                    list: [
                        "Modified a320 stuff ig",
                        "Modified 747 stuff GENERATED"
                    ]
                },
                {
                    type: "subheader",
                    value: "Images"
                },
                {
                    type: "image",
                    src: "a350sunsetlanding.jpg"
                },
                {
                    type: "image-list",
                    srcList: [
                        "747landingcopenhagen.jpg",
                        "ytlogo.jpg",
                        "747landingcopenhagen.jpg",
                        "747landingcopenhagen.jpg",
                        "a350sunsetlanding.jpg"
                    ]
                },
                {
                    type: "subheader",
                    value: "Sound Clips"
                },
                {
                    type: "youtube-embed",
                    src: "https://www.youtube.com/embed/e3tL1vrrIgg?si=D5CmeYVtHUpO6C42"
                },
                {
                    type: "download-links",
                    downloadsList: [
                        {
                            name: "a321-Generated",
                            src: "https://drive.google.com"
                        },
                        {
                            name: "a320neo-Generated",
                            src: "https://drive.google.com"
                        },
                        
                    ]
                }
            ]
        }
    ];
}
*/
