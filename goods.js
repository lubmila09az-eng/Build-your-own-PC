// Товары. Цены сняты с витрин 24.12.2026. s: R = Регард, C = Ситилинк. w = ватты под нагрузкой (у БП: мощность).
const R='https://www.regard.ru/product/',C='https://www.citilink.ru/product/';
const CHECKED='24 декабря 2026';
const P={
// процессоры
r5600:{t:'cpu',n:'AMD Ryzen 5 5600 OEM',p:11450,id:418665,m:'100-000000927',u:'418665/processor-amd-ryzen-5-5600-oem',w:88,sock:'AM4'},
i12100:{t:'cpu',n:'Intel Core i3-12100 OEM',p:11660,id:425544,m:'CM8071504651012',u:'425544/processor-intel-core-i3-12100-oem',w:89,sock:'1700',ig:1},
i12400:{t:'cpu',n:'Intel Core i5-12400 OEM',p:15350,id:421879,m:'CM8071504650608',u:'421879/processor-intel-core-i5-12400-oem',w:117,sock:'1700',ig:1},
i12400f:{t:'cpu',n:'Intel Core i5-12400F OEM',p:11790,id:421881,m:'CM8071504650609',u:'421881/processor-intel-core-i5-12400f-oem',w:117,sock:'1700'},
r7500f:{t:'cpu',n:'AMD Ryzen 5 7500F OEM',p:12690,id:661697,m:'100-000000597',u:'661697/processor-amd-ryzen-5-7500f-oem',w:88,sock:'AM5'},
i14400f:{t:'cpu',n:'Intel Core i5-14400F OEM',p:14150,id:662246,m:'CM8071504821113',u:'662246/processor-intel-core-i5-14400f-oem',w:148,sock:'1700'},
r7800x3d:{t:'cpu',n:'AMD Ryzen 7 7800X3D OEM',p:28720,id:73872,m:'100-000000910',u:'73872/processor-amd-ryzen-7-7800x3d-oem',w:160,sock:'AM5'},
r9800x3d:{t:'cpu',n:'AMD Ryzen 7 9800X3D OEM',p:41490,id:718588,m:'100-000001084',u:'718588/processor-amd-ryzen-7-9800x3d-oem',w:160,sock:'AM5'},
r9950x3d:{t:'cpu',n:'AMD Ryzen 9 9950X3D OEM',p:64770,id:736259,m:'100-000000719',u:'736259/processor-amd-ryzen-9-9950x3d-oem',w:230,sock:'AM5'},
// платы
a520:{t:'mb',n:'MSI A520M-A PRO',p:5790,id:379419,u:'379419/materinskaia-plata-msi-a520m-a-pro',sock:'AM4',ddr:4},
b550:{t:'mb',n:'Gigabyte B550M DS3H R2 (rev. 1.2)',p:9320,id:1066417,u:'1066417/materinskaia-plata-gigabyte-b550m-ds3h-r2-rev-12',sock:'AM4',ddr:4},
h610:{t:'mb',n:'MSI PRO H610M-E DDR4',p:6660,id:447404,u:'447404/materinskaia-plata-msi-pro-h610m-e-ddr4',sock:'1700',ddr:4},
b760e:{t:'mb',n:'MSI PRO B760M-E DDR4',p:8120,id:472266,u:'472266/materinskaia-plata-msi-pro-b760m-e-ddr4',sock:'1700',ddr:4},
b760p:{t:'mb',n:'MSI PRO B760M-P DDR4',p:10130,id:475658,u:'475658/materinskaia-plata-msi-pro-b760m-p-ddr4',sock:'1700',ddr:4},
b760g:{t:'mb',n:'Gigabyte B760M GAMING X DDR4 GEN5',p:12290,id:781683,u:'781683/materinskaia-plata-gigabyte-b760m-gaming-x-ddr4-gen5',sock:'1700',ddr:4},
b850f:{t:'mb',n:'Gigabyte B850M FORCE WIFI6E (rev. 1.2)',p:13830,id:778740,u:'778740/materinskaia-plata-gigabyte-b850m-force-wifi6e-rev-12',sock:'AM5',ddr:5},
b850p:{t:'mb',n:'MSI PRO B850M-P WIFI',p:17340,id:521216,u:'521216/materinskaia-plata-msi-pro-b850m-p-wifi',sock:'AM5',ddr:5},
b850g:{t:'mb',n:'Gigabyte B850 GAMING WIFI6',p:16780,id:746353,u:'746353/materinskaia-plata-gigabyte-b850-gaming-wifi6',sock:'AM5',ddr:5},
tomahawk:{t:'mb',n:'MSI MAG B850 TOMAHAWK WIFI',p:24820,id:771194,u:'771194/materinskaia-plata-msi-mag-b850-tomahawk-wifi',sock:'AM5',ddr:5},
x870e:{t:'mb',n:'Gigabyte X870E AORUS ELITE X3D',p:33800,id:764549,u:'764549/materinskaia-plata-gigabyte-x870e-aorus-elite-x3d',sock:'AM5',ddr:5},
// память
d4_8:{t:'ram',n:'8 ГБ DDR4-3200 Netac Shadow S, одна планка',p:7460,id:690314,m:'NTSSD4P32SP-08W',u:'690314/operativnaia-pamiat-8gb-ddr4-3200mhz-netac-shadow-s-white-ntssd4p32sp-08w'},
d4_16:{t:'ram',n:'16 ГБ (2×8) DDR4-3200 Netac Shadow III',p:15990,id:757301,m:'NTSHD4P32DP-16K',u:'757301/operativnaia-pamiat-16gb-ddr4-3200mhz-netac-shadow-iii-ntshd4p32dp-16k-2x8gb-kit'},
d4_32:{t:'ram',n:'32 ГБ (2×16) DDR4-3200 Netac Shadow III',p:28990,id:757302,m:'NTSHD4P32DP-32W',u:'757302/operativnaia-pamiat-32gb-ddr4-3200mhz-netac-shadow-iii-ntshd4p32dp-32w-2x16gb-kit'},
d5_16:{t:'ram',n:'16 ГБ (2×8) DDR5-5600 ADATA XPG Lancer Blade',p:31990,id:756514,m:'AX5U5600C468G-DTLABBK',u:'756514/operativnaia-pamiat-16gb-ddr5-5600mhz-adata-xpg-lancer-blade-ax5u5600c468g-dtlabbk-2x8gb-kit'},
d5_32:{t:'ram',n:'32 ГБ (2×16) DDR5-6000 CL30 Patriot Viper Venom',p:58990,id:688836,m:'PVV532G600C30K',u:'688836/operativnaia-pamiat-32gb-ddr5-6000mhz-patriot-viper-venom-pvv532g600c30k-2x16gb-kit'},
d5_64:{t:'ram',n:'64 ГБ (2×32) DDR5-5600 Kingston Fury Beast',p:135990,id:751161,m:'KF556C40BB2K2-64',u:'751161/operativnaia-pamiat-64gb-ddr5-5600mhz-kingston-fury-beast-kf556c40bb2k2-64-2x32gb-kit'},
// видеокарты
igpu:{t:'gpu',n:'Встроенная графика процессора',p:0,w:0,none:1},
g1660s:{t:'gpu',n:'GeForce GTX 1660 Super CBR 6 ГБ',p:25540,id:720863,m:'VGA-STX1660S-6G-RTL',u:'720863/videokarta-nvidia-geforce-gtx-1660-super-cbr-6gb-vga-stx1660s-6g-rtl',w:125},
g3050:{t:'gpu',n:'GeForce RTX 3050 Gigabyte WINDFORCE OC 6 ГБ',p:33990,id:722472,m:'GV-N3050WF2OCV2-6GD',u:'722472/videokarta-nvidia-geforce-rtx-3050-gigabyte-windforce-oc-6gb-gv-n3050wf2ocv2-6gd',w:70},
g5060:{t:'gpu',n:'GeForce RTX 5060 Palit Dual OC 8 ГБ',p:69990,id:500502,m:'NE75060S19P1-GB2063D',u:'500502/videokarta-nvidia-geforce-rtx-5060-palit-dual-oc-8gb-ne75060s19p1-gb2063d',w:145},
g9060:{t:'gpu',n:'Radeon RX 9060 XT Sapphire Pulse 16 ГБ',p:92990,id:500978,m:'11350-03-20G',u:'500978/videokarta-amd-radeon-rx-9060-xt-sapphire-pulse-gaming-oc-16gb-11350-03-20g',w:170},
g5060ti:{t:'gpu',n:'GeForce RTX 5060 Ti MSI Shadow 2X 16 ГБ',p:116990,id:746538,m:'RTX 5060 TI 16G SHADOW 2X OC PLUS',u:'746538/videokarta-nvidia-geforce-rtx-5060-ti-msi-oc-16gb-rtx-5060-ti-16g-shadow-2x-oc-plus',w:180},
g9070xt:{t:'gpu',n:'Radeon RX 9070 XT Sapphire Nitro+ 16 ГБ',p:154990,id:737763,m:'11348-01-20G',u:'737763/videokarta-amd-radeon-rx-9070-xt-sapphire-nitro-16gb-11348-01-20g',w:330},
g5070ti:{t:'gpu',n:'GeForce RTX 5070 Ti Gigabyte GAMING OC 16 ГБ',p:229990,id:730436,m:'GV-N507TGAMING OC-16GD',u:'730436/videokarta-nvidia-geforce-rtx-5070-ti-gigabyte-gaming-oc-16gb-gv-n507tgaming-oc-16gd',w:300},
g5080:{t:'gpu',n:'GeForce RTX 5080 Palit Infinity 3 16 ГБ',p:229990,id:789887,m:'NE75080019T2-GB2035S',u:'789887/videokarta-nvidia-geforce-rtx-5080-palit-infinity-3-16gb-ne75080019t2-gb2035s',w:360},
// накопители
su650:{t:'ssd',n:'512 ГБ ADATA SU650 (SATA)',p:7470,id:401060,m:'ASU650SS-512GT-R',u:'401060/nakopitel-ssd-512gb-adata-su650-asu650ss-512gt-r'},
nv3_05:{t:'ssd',n:'500 ГБ Kingston NV3 (M.2 NVMe)',p:10700,id:699697,m:'SNV3S/500G',u:'699697/nakopitel-ssd-500gb-kingston-nv3-snv3s-500g'},
nv3_1:{t:'ssd',n:'1 ТБ Kingston NV3 (M.2 NVMe)',p:16490,id:699695,m:'SNV3S/1000G',u:'699695/nakopitel-ssd-1tb-kingston-nv3-snv3s-1000g'},
sn7100:{t:'ssd',n:'1 ТБ WD Black SN7100 (M.2 NVMe)',p:20990,id:738787,m:'WDS100T4X0E',u:'738787/nakopitel-ssd-1tb-wd-black-sn7100-wds100t4x0e'},
nv3_2:{t:'ssd',n:'2 ТБ Kingston NV3 (M.2 NVMe)',p:27990,id:699696,m:'SNV3S/2000G',u:'699696/nakopitel-ssd-2tb-kingston-nv3-snv3s-2000g'},
s990:{t:'ssd',n:'2 ТБ Samsung 990 PRO (PCIe 4.0)',p:43490,id:459279,m:'MZ-V9P2T0BW',u:'459279/nakopitel-ssd-2tb-samsung-990-pro-mz-v9p2t0bw'},
s9100:{t:'ssd',n:'2 ТБ Samsung 9100 PRO (PCIe 5.0)',p:46560,id:737825,m:'MZ-VAP2T0BW',u:'737825/nakopitel-ssd-2tb-samsung-9100-pro-mz-vap2t0bw'},
// блоки питания
vx500:{t:'psu',n:'500 Вт AeroCool VX-500 PLUS',p:2920,id:288954,u:'288954/blok-pitaniia-500w-aerocool-vx-500-plus',w:500},
pf500:{t:'psu',n:'500 Вт DeepCool PF500, 80 PLUS',p:3600,id:421781,u:'421781/blok-pitaniia-500w-deepcool-pf500',w:500},
a650:{t:'psu',n:'650 Вт MSI MAG A650BN, 80 PLUS Bronze',p:4610,id:425117,u:'425117/blok-pitaniia-650w-msi-mag-a650bn',w:650},
pq650:{t:'psu',n:'650 Вт DeepCool PQ650G, 80 PLUS Gold',p:6850,id:521563,u:'521563/blok-pitaniia-650w-gamerstorm-deepcool-pq650g',w:650},
a750:{t:'psu',n:'750 Вт MSI MAG A750GL PCIE5, 80 PLUS Gold',p:7900,id:723349,u:'723349/blok-pitaniia-750w-msi-mag-a750gl-pcie5',w:750},
a850:{t:'psu',n:'850 Вт MSI MAG A850GL PCIE5, 80 PLUS Gold',p:9480,id:668145,u:'668145/blok-pitaniia-850w-msi-mag-a850gl-pcie5',w:850},
pn1000:{t:'psu',n:'1000 Вт DeepCool PN1000M, 80 PLUS Gold',p:12060,id:721553,u:'721553/blok-pitaniia-1000w-gamerstorm-deepcool-pn1000m',w:1000},
// кулеры и корпуса
se224:{t:'cool',n:'Кулер ID-COOLING SE-224-XTS Black',p:2150,id:452936,u:'452936/kuler-id-cooling-se-224-xts-black'},
ag620:{t:'cool',n:'Кулер DeepCool AG620 G2',p:3490,id:776855,u:'776855/kuler-deepcool-ag620-g2'},
n4:{t:'case',n:'Корпус Zalman N4 Rev.1 Black',p:4300,id:452968,u:'452968/korpus-zalman-n4-rev1-black'},
l216:{t:'case',n:'Корпус Lian Li Lancool 216X Black',p:9730,id:37281,u:'37281/korpus-lian-li-lancool-216x-black'},
// ноутбуки
neo:{t:'lap',n:'Chuwi NeoBook 14',p:47920,id:1062605,m:'CWI658-C31E5E1PDMUN',u:'1062605/noutbuk-chuwi-neobook-14-cwi658-c31e5e1pdmun'},
k16:{t:'lap',n:'TECNO MegaBook K16SFA (Ryzen 5, 8 ГБ)',p:60999,id:2203485,m:'71005000546',s:'C',u:'noutbuk-tecno-megabook-k16sfa-ryzen-5-7535hs-8gb-ssd512gb-660m-16-ips-2203485/'},
air:{t:'lap',n:'CHUWI Corebook Air (Core Ultra 5 226V)',p:66990,id:2174247,m:'1747722',s:'C',u:'noutbuk-chuwi-corebook-air-ul5-226v-16gb-ssd512gb-130v-14-ips-2-8k-w11-2174247/'},
a16:{t:'lap',n:'Gigabyte Gaming A16 (RTX 5070)',p:175630,id:1057930,m:'CWHI3US864SH',u:'1057930/noutbuk-gigabyte-gaming-a16-ga6h-cwhi3us864sh'},
tuf:{t:'lap',n:'ASUS TUF Gaming F16 (RTX 5060)',p:195900,id:1062747,m:'FX608JMR',u:'1062747/noutbuk-asus-fx608jmr-tuf-gaming-f16-2025-f16i75060'},
};
for(const k in P){const g=P[k];g.k=k;g.shop=g.s==='C'?'Ситилинк':'Регард';if(g.u)g.url=(g.s==='C'?C:R)+g.u}
const SLOT={cpu:'Процессор',mb:'Материнская плата',ram:'Память',gpu:'Видеокарта',ssd:'Накопитель',psu:'Блок питания',cool:'Охлаждение',case:'Корпус',lap:'Ноутбук'};
