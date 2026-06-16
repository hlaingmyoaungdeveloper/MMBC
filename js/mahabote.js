/**
 * mahabote.js
 * Calculates the Mahabote branch based on Myanmar Year and Day of the Week.
 */

const MAHABOTE_BRANCHES = {
    BINGA: { name: "Binga (ဘင်္ဂ)", my: "ဘင်္ဂ", desc: "Instability, changes, and fluctuation.", details_my: "အပြောင်းအလဲများခြင်း၊ နေရာထိုင်ခင်းမမြဲခြင်း၊ စိတ်ရှုပ်ထွေးရတတ်ခြင်း၊ အိုးအိမ်နေရာ အပြောင်းအလဲကြုံရတတ်ပါသည်။", type: "warning" },
    ATUN: { name: "Atun (အထွန်း)", my: "အထွန်း", desc: "Shining, fame, and outstanding success.", details_my: "တောက်ပခြင်း၊ အောင်မြင်ခြင်း၊ အထက်လူကြီးမစခြင်း၊ ထင်ပေါ်ကျော်စောခြင်းနှင့် အလုပ်အကိုင် တိုးတက်လွယ်သော အကျိုးကျေးဇူးများ ရရှိတတ်ပါသည်။", type: "good" },
    RAZA: { name: "Raza (ရာဇ)", my: "ရာဇ", desc: "Leadership, power, and majestic glory.", details_my: "ဘုန်းတန်ခိုးကြီးခြင်း၊ သြဇာလွှမ်းမိုးခြင်း၊ ဦးဆောင်ဦးရွက်ပြုရခြင်းနှင့် အများ၏ လေးစားမှုကို ခံရတတ်ပါသည်။", type: "good" },
    ADIPATI: { name: "Adipati (အဓိပတိ)", my: "အဓိပတိ", desc: "Great authority, dominance, and leadership.", details_my: "ကြီးမြတ်ခြင်း၊ ခေါင်းဆောင်ဖြစ်ခြင်း၊ စီမံခန့်ခွဲနိုင်စွမ်းရှိခြင်းနှင့် အုပ်ချုပ်ရေးပိုင်းတွင် အထူးအောင်မြင်နိုင်ပါသည်။", type: "good" },
    MARANA: { name: "Marana (မရဏ)", my: "မရဏ", desc: "Death, sickness, or endings (Transformative).", details_my: "အဆုံးသတ်ခြင်း၊ ကျန်းမာရေးချို့တဲ့တတ်ခြင်း၊ ပြောင်းလဲခြင်းကြီးမားခြင်း၊ အစွဲအလမ်းကြီးတတ်ခြင်းနှင့် နိုင်ငံရပ်ခြားသို့ သွားရောက်လုပ်ကိုင်ပါက အကျိုးပေးတတ်ပါသည်။", type: "warning" },
    THAIK: { name: "Thaik (သိုက်)", my: "သိုက်", desc: "Wealth, treasure, and savings.", details_my: "ဥစ္စာဓနပေါကြွယ်ဝခြင်း၊ စုဆောင်းရရှိခြင်း၊ အမွေအနှစ်ရတတ်ခြင်း၊ စီးပွားရေးလုပ်ငန်းများတွင် အထူးအောင်မြင်ဖြစ်ထွန်းတတ်ပါသည်။", type: "good" },
    PUTI: { name: "Puti (ပုတိ)", my: "ပုတိ", desc: "Decay, weakness, or starting from scratch.", details_my: "ဆွေးမြေ့ခြင်း၊ အစမှပြန်လည်စတင်ရခြင်း၊ အားနည်းခြင်း၊ သူတစ်ပါး၏ အကူအညီကို ရယူရတတ်ခြင်းနှင့် ကြိုးစားမှုများစွာ လိုအပ်တတ်ပါသည်။", type: "warning" }
};

// 2D Array mapping: [Weekday][Remainder]
// Weekday: 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday
// Remainder: 0 to 6 (where 0 corresponds to 7 in the traditional chart)
const MAHABOTE_CHART = {
    0: { 1: MAHABOTE_BRANCHES.BINGA, 2: MAHABOTE_BRANCHES.ATUN, 3: MAHABOTE_BRANCHES.RAZA, 4: MAHABOTE_BRANCHES.ADIPATI, 5: MAHABOTE_BRANCHES.MARANA, 6: MAHABOTE_BRANCHES.THAIK, 0: MAHABOTE_BRANCHES.PUTI },
    1: { 1: MAHABOTE_BRANCHES.PUTI, 2: MAHABOTE_BRANCHES.BINGA, 3: MAHABOTE_BRANCHES.ATUN, 4: MAHABOTE_BRANCHES.RAZA, 5: MAHABOTE_BRANCHES.ADIPATI, 6: MAHABOTE_BRANCHES.MARANA, 0: MAHABOTE_BRANCHES.THAIK },
    2: { 1: MAHABOTE_BRANCHES.THAIK, 2: MAHABOTE_BRANCHES.PUTI, 3: MAHABOTE_BRANCHES.BINGA, 4: MAHABOTE_BRANCHES.ATUN, 5: MAHABOTE_BRANCHES.RAZA, 6: MAHABOTE_BRANCHES.ADIPATI, 0: MAHABOTE_BRANCHES.MARANA },
    3: { 1: MAHABOTE_BRANCHES.MARANA, 2: MAHABOTE_BRANCHES.THAIK, 3: MAHABOTE_BRANCHES.PUTI, 4: MAHABOTE_BRANCHES.BINGA, 5: MAHABOTE_BRANCHES.ATUN, 6: MAHABOTE_BRANCHES.RAZA, 0: MAHABOTE_BRANCHES.ADIPATI },
    4: { 1: MAHABOTE_BRANCHES.ADIPATI, 2: MAHABOTE_BRANCHES.MARANA, 3: MAHABOTE_BRANCHES.THAIK, 4: MAHABOTE_BRANCHES.PUTI, 5: MAHABOTE_BRANCHES.BINGA, 6: MAHABOTE_BRANCHES.ATUN, 0: MAHABOTE_BRANCHES.RAZA },
    5: { 1: MAHABOTE_BRANCHES.RAZA, 2: MAHABOTE_BRANCHES.ADIPATI, 3: MAHABOTE_BRANCHES.MARANA, 4: MAHABOTE_BRANCHES.THAIK, 5: MAHABOTE_BRANCHES.PUTI, 6: MAHABOTE_BRANCHES.BINGA, 0: MAHABOTE_BRANCHES.ATUN },
    6: { 1: MAHABOTE_BRANCHES.ATUN, 2: MAHABOTE_BRANCHES.RAZA, 3: MAHABOTE_BRANCHES.ADIPATI, 4: MAHABOTE_BRANCHES.MARANA, 5: MAHABOTE_BRANCHES.THAIK, 6: MAHABOTE_BRANCHES.PUTI, 0: MAHABOTE_BRANCHES.BINGA }
};

export function getMahabote(mmYear, weekday) {
    const remainder = mmYear % 7;
    return MAHABOTE_CHART[weekday][remainder];
}
