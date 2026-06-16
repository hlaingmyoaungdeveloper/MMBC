/**
 * mahabote.js
 * Calculates the Mahabote branch based on Myanmar Year and Day of the Week.
 */

const MAHABOTE_BRANCHES = {
    BINGA: { 
        name: "Binga (ဘင်္ဂ)", 
        my: "ဘင်္ဂ", 
        desc: "Instability, changes, and fluctuation.", 
        details_my: "<strong>ဘင်္ဂဖွားများ၏ အထွေထွေသဘာဝ:</strong><br>အပြောင်းအလဲများခြင်း၊ နေရာထိုင်ခင်းမမြဲခြင်း၊ စိတ်ရှုပ်ထွေးရတတ်ခြင်း၊ အိုးအိမ်နေရာ အပြောင်းအလဲကြုံရတတ်ပါသည်။<br><br><strong>အားသာချက်:</strong><br>ပြောင်းလဲနေသော အခြေအနေများတွင် အလွယ်တကူ လိုက်လျောညီထွေ နေထိုင်တတ်သည်။ အကြံဉာဏ်သစ်များ အမြဲထွက်ပေါ်တတ်ပြီး ခရီးသွားလာရေးနှင့် ပတ်သက်သော လုပ်ငန်းများတွင် အထူးအောင်မြင်နိုင်သည်။<br><br><strong>အားနည်းချက်:</strong><br>စိတ်မငြိမ်သက်ခြင်း၊ ဆုံးဖြတ်ချက် ခဏခဏ ပြင်တတ်ခြင်းနှင့် တစ်နေရာတည်းတွင် ကြာရှည်စွာ အခြေချရန် ခက်ခဲတတ်သည်။ စိတ်ရှည်သည်းခံမှု အားနည်းတတ်ပါသည်။", 
        type: "warning" 
    },
    ATUN: { 
        name: "Atun (အထွန်း)", 
        my: "အထွန်း", 
        desc: "Shining, fame, and outstanding success.", 
        details_my: "<strong>အထွန်းဖွားများ၏ အထွေထွေသဘာဝ:</strong><br>တောက်ပခြင်း၊ အောင်မြင်ခြင်း၊ အထက်လူကြီးမစခြင်း၊ ထင်ပေါ်ကျော်စောခြင်းနှင့် အလုပ်အကိုင် တိုးတက်လွယ်သော အကျိုးကျေးဇူးများ ရရှိတတ်ပါသည်။<br><br><strong>အားသာချက်:</strong><br>လုပ်ငန်းကိုင်ငန်းများတွင် အရှိန်အဟုန်ဖြင့် တိုးတက်အောင်မြင်တတ်သည်။ ကံကြမ္မာ၏ ဖေးမကူညီမှုကို အမြဲရရှိပြီး နာမည်ကျော်ကြား လူသိများသော ဘဝကို ပိုင်ဆိုင်နိုင်ပါသည်။ ဉာဏ်ရည်ထက်မြက်ပြီး အများ၏ ချစ်ခင်လေးစားမှုကို ရရှိတတ်သည်။<br><br><strong>အားနည်းချက်:</strong><br>အောင်မြင်မှုများပြားသဖြင့် မနာလိုသူ များပြားတတ်သည်။ အလွန်အမင်း ယုံကြည်မှုလွန်ကဲပါက အမှားများ ပြုလုပ်မိတတ်ပါသည်။", 
        type: "good" 
    },
    RAZA: { 
        name: "Raza (ရာဇ)", 
        my: "ရာဇ", 
        desc: "Leadership, power, and majestic glory.", 
        details_my: "<strong>ရာဇဖွားများ၏ အထွေထွေသဘာဝ:</strong><br>ဘုန်းတန်ခိုးကြီးခြင်း၊ သြဇာလွှမ်းမိုးခြင်း၊ ဦးဆောင်ဦးရွက်ပြုရခြင်းနှင့် အများ၏ လေးစားမှုကို ခံရတတ်ပါသည်။<br><br><strong>အားသာချက်:</strong><br>မွေးရာပါ ခေါင်းဆောင်မှု အရည်အသွေးရှိသည်။ အုပ်ချုပ်ရေးပိုင်း၊ နိုင်ငံရေးနှင့် စီမံခန့်ခွဲမှုကဏ္ဍများတွင် အလွန်ထူးချွန်သည်။ ဂုဏ်သရေရှိသော အသိုင်းအဝိုင်းတွင် နေရာရတတ်ပြီး အများက အားထားရသော သူတစ်ဦး ဖြစ်လာတတ်ပါသည်။<br><br><strong>အားနည်းချက်:</strong><br>မာနကြီးတတ်ခြင်း၊ သူတစ်ပါး၏ အကြံဉာဏ်ကို လက်ခံရန် ခက်ခဲတတ်ခြင်းနှင့် တစ်ခါတစ်ရံ အာဏာရှင်ဆန်တတ်သော အပြုအမူများ ရှိတတ်ပါသည်။", 
        type: "good" 
    },
    ADIPATI: { 
        name: "Adipati (အဓိပတိ)", 
        my: "အဓိပတိ", 
        desc: "Great authority, dominance, and leadership.", 
        details_my: "<strong>အဓိပတိဖွားများ၏ အထွေထွေသဘာဝ:</strong><br>ကြီးမြတ်ခြင်း၊ ခေါင်းဆောင်ဖြစ်ခြင်း၊ စီမံခန့်ခွဲနိုင်စွမ်းရှိခြင်းနှင့် အုပ်ချုပ်ရေးပိုင်းတွင် အထူးအောင်မြင်နိုင်ပါသည်။<br><br><strong>အားသာချက်:</strong><br>ကြီးမားသော ရည်မှန်းချက်များထားရှိပြီး ထိုရည်မှန်းချက်များကို အကောင်အထည်ဖော်နိုင်စွမ်း ရှိသည်။ လုပ်ငန်းကြီးများကို ဦးစီးဦးဆောင် ပြုလုပ်နိုင်ပြီး ဘဝတွင် ကြီးကျယ်ခမ်းနားသော အောင်မြင်မှုများကို ရရှိပိုင်ဆိုင်နိုင်ပါသည်။<br><br><strong>အားနည်းချက်:</strong><br>အလွန်အမင်း ပြီးပြည့်စုံမှုကို လိုလားတတ်သဖြင့် မိမိကိုယ်ကိုရော သူတစ်ပါးကိုပါ ဖိအားပေးတတ်သည်။ တစ်ကိုယ်ကောင်းဆန်သည်ဟု အထင်ခံရတတ်ပါသည်။", 
        type: "good" 
    },
    MARANA: { 
        name: "Marana (မရဏ)", 
        my: "မရဏ", 
        desc: "Death, sickness, or endings (Transformative).", 
        details_my: "<strong>မရဏဖွားများ၏ အထွေထွေသဘာဝ:</strong><br>အဆုံးသတ်ခြင်း၊ ကျန်းမာရေးချို့တဲ့တတ်ခြင်း၊ ပြောင်းလဲခြင်းကြီးမားခြင်း၊ အစွဲအလမ်းကြီးတတ်ခြင်းနှင့် နိုင်ငံရပ်ခြားသို့ သွားရောက်လုပ်ကိုင်ပါက အကျိုးပေးတတ်ပါသည်။<br><br><strong>အားသာချက်:</strong><br>အခြားသူများ မလုပ်နိုင်သော ခက်ခဲကြမ်းတမ်းသော အလုပ်များကို လုပ်ကိုင်နိုင်စွမ်းရှိသည်။ ဘဝ၏ အခက်အခဲများကို ကြံ့ကြံ့ခံ ရင်ဆိုင်နိုင်ပြီး ပြင်းထန်သော စိတ်ဓာတ်ခွန်အား ရှိသည်။ ပြည်ပနိုင်ငံများနှင့် ဆက်သွယ်လုပ်ကိုင်ခြင်း၊ နိုင်ငံရပ်ခြားတွင် အခြေချခြင်းများ အထူးကောင်းမွန်ပါသည်။<br><br><strong>အားနည်းချက်:</strong><br>ရောဂါဘယ ထူပြောတတ်ခြင်း၊ ဘဝတွင် မထင်မှတ်သော ဆုံးရှုံးမှုကြီးများနှင့် ကြုံတွေ့ရတတ်ခြင်း။ စိတ်ဓာတ်ကျလွယ်တတ်ပါသည်။", 
        type: "warning" 
    },
    THAIK: { 
        name: "Thaik (သိုက်)", 
        my: "သိုက်", 
        desc: "Wealth, treasure, and savings.", 
        details_my: "<strong>သိုက်ဖွားများ၏ အထွေထွေသဘာဝ:</strong><br>ဥစ္စာဓနပေါကြွယ်ဝခြင်း၊ စုဆောင်းရရှိခြင်း၊ အမွေအနှစ်ရတတ်ခြင်း၊ စီးပွားရေးလုပ်ငန်းများတွင် အထူးအောင်မြင်ဖြစ်ထွန်းတတ်ပါသည်။<br><br><strong>အားသာချက်:</strong><br>ငွေကြေးစီမံခန့်ခွဲမှုတွင် အလွန်တော်သည်။ ကံကောင်းထောက်မစွာ ငွေကြေးအမြောက်အမြား ဝင်ရောက်တတ်ပြီး ကိုယ်ပိုင်စီးပွားရေး လုပ်ငန်းများတွင် အထူးအောင်မြင်နိုင်ပါသည်။ ရှေးဟောင်းပစ္စည်းများ၊ ရွှေ၊ ငွေ ရတနာများနှင့် ပတ်သက်၍ အကျိုးပေးပါသည်။<br><br><strong>အားနည်းချက်:</strong><br>စီးပွားရေး တွက်ချေကိုက်လွန်းသဖြင့် ကပ်စေးနှဲသည်ဟု အထင်ခံရတတ်သည်။ စိတ်ပူပန်မှု များတတ်ပြီး ငွေရှာရန် အလွန်အမင်း အာရုံစိုက်လွန်းတတ်ပါသည်။", 
        type: "good" 
    },
    PUTI: { 
        name: "Puti (ပုတိ)", 
        my: "ပုတိ", 
        desc: "Decay, weakness, or starting from scratch.", 
        details_my: "<strong>ပုတိဖွားများ၏ အထွေထွေသဘာဝ:</strong><br>ဆွေးမြေ့ခြင်း၊ အစမှပြန်လည်စတင်ရခြင်း၊ အားနည်းခြင်း၊ သူတစ်ပါး၏ အကူအညီကို ရယူရတတ်ခြင်းနှင့် ကြိုးစားမှုများစွာ လိုအပ်တတ်ပါသည်။<br><br><strong>အားသာချက်:</strong><br>ချို့ယွင်းချက်၊ ပျက်စီးချက်များကို ပြုပြင်မွမ်းမံရာတွင် အလွန်တော်သည်။ စိုက်ပျိုးရေး၊ မွေးမြူရေး လုပ်ငန်းများနှင့် အဟောင်းအစုတ်များကို ပြန်လည်မွမ်းမံသော လုပ်ငန်းများတွင် အောင်မြင်နိုင်သည်။ လုံ့လဝီရိယ ကြီးမားပါက ကြီးကျယ်သော အောင်မြင်မှုများကို တည်ဆောက်နိုင်ပါသည်။<br><br><strong>အားနည်းချက်:</strong><br>ငယ်ရွယ်စဉ်တွင် ပင်ပန်းဆင်းရဲရတတ်သည်။ လုပ်ငန်းများ အစပြုရာတွင် အခက်အခဲများစွာ ကြုံတွေ့ရတတ်ပြီး ကြိုးစားသလောက် အရာမထင်ဟု ခံစားရတတ်ပါသည်။", 
        type: "warning" 
    }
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
