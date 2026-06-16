/**
 * nakhat.js
 * Calculates the Nakhat based on Myanmar Year.
 */

export function getNakhat(mmYear) {
    const remainder = mmYear % 3;
    
    switch (remainder) {
        case 1:
            return {
                name: "Nat Nakhat (နတ်နက္ခတ်)",
                my: "နတ်နက္ခတ်",
                desc: "Divine or angelic nature. Tends to be calm, pure, and spiritually inclined.",
                details_my: "စိတ်ထားဖြူစင်ခြင်း၊ အေးချမ်းမှုကိုမြတ်နိုးခြင်း၊ သူတစ်ပါးအား ကူညီတတ်ခြင်း၊ ဘာသာတရားကိုင်းရှိုင်းခြင်းနှင့် ဖြောင့်မတ်မှန်ကန်သော စိတ်သဘောထား ရှိတတ်ပါသည်။",
                type: "good"
            };
        case 2:
            return {
                name: "Lu Nakhat (လူနက္ခတ်)",
                my: "လူနက္ခတ်",
                desc: "Human nature. Balanced, practical, and adaptable.",
                details_my: "လက်တွေ့ကျကျတွေးခေါ်တတ်ခြင်း၊ အခြေအနေနှင့်အလိုက် ပြောင်းလဲလွယ်ခြင်း၊ လောကီရေးရာတွင် အောင်မြင်လွယ်ခြင်း၊ အပေါင်းအသင်းဆံ့ခြင်းနှင့် လူမှုရေး၌ ထူးချွန်တတ်ပါသည်။",
                type: "info"
            };
        case 0:
            return {
                name: "Bilu Nakhat (ဘီလူးနက္ခတ်)",
                my: "ဘီလူးနက္ခတ်",
                desc: "Ogre or demon nature. Strong, fierce, aggressive, and highly energetic.",
                details_my: "စိတ်မြန်ကိုယ်မြန်ရှိခြင်း၊ ဒေါသထွက်လွယ်ခြင်း၊ ရဲရင့်ပြတ်သားခြင်း၊ အင်အားကြီးမားခြင်း၊ ခေါင်းမာတတ်ခြင်းနှင့် ခက်ခဲသော အလုပ်များကို ရဲဝံ့စွာ လုပ်ကိုင်နိုင်စွမ်း ရှိပါသည်။",
                type: "warning"
            };
        default:
            return null;
    }
}
