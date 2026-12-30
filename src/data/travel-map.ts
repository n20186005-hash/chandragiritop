export const mapPaths = { ne: '/chandragiri-travel-map/', en: '/en/chandragiri-travel-map/' };
export const operator = 'https://www.chandragirihills.com/';
const tourism = 'https://ntb.gov.np/plan-your-trip/trip-ideas/chandragiri-chitlang-kulekhani';

type Localized = { en: string; ne: string };
type Stop = { name: Localized; visit: Localized; guide?: string };
type Route = {
  id: string;
  color: string;
  name: Localized;
  plan: Localized;
  advice: Localized;
  stops: Stop[];
};

export const routes: Route[] = [
  {
    id: 'heritage', color: '#9a2939',
    name: { en: 'Heritage · Two temple stops', ne: 'सम्पदा · दुई मन्दिर' },
    plan: {
      en: '5–7 hours from Kathmandu, including the return. Start at Thankot and finish sightseeing in Kirtipur. For worship and Newar heritage.',
      ne: 'काठमाडौंबाट आउजाउसहित ५–७ घण्टा। थानकोटबाट सुरु गरी कीर्तिपुरमा घुमाइ टुङ्ग्याउनुहोस्। दर्शन र नेवार सम्पदामा रुचि भएकालाई उपयुक्त।'
    },
    advice: {
      en: 'Check the operator’s return cutoff before going up. Arrange a driver to meet you back at Bottom Station if you want to continue straight to Kirtipur. Follow signs around each shrine and ask before taking photos.',
      ne: 'माथि जानुअघि सञ्चालकसँग फर्कने अन्तिम समय बुझ्नुहोस्। सीधै कीर्तिपुर जाने हो भने चालकलाई तल्लो स्टेसनमा भेट्ने समय दिनुहोस्। मन्दिरका सूचना पालना गर्नुहोस् र फोटो खिच्नुअघि सोध्नुहोस्।'
    },
    stops: [
      {
        name: { en: 'Thankot Bottom Station', ne: 'थानकोट तल्लो स्टेसन' }, guide: 'base-station',
        visit: { en: 'Come in the morning. Allow 45–75 min by road from central Kathmandu and 20–40 min for tickets and boarding. Buy the appropriate return fare from the operator.', ne: 'बिहान आउनुहोस्। मध्य काठमाडौंबाट गाडीमा ४५–७५ मिनेट र टिकट तथा चढ्न २०–४० मिनेट छुट्याउनुहोस्। सञ्चालकबाट आफूलाई लागू हुने दोहोरो टिकट लिनुहोस्।' }
      },
      {
        name: { en: 'Bhaleshwor Mahadev Temple', ne: 'भालेश्वर महादेव मन्दिर' }, guide: 'bhaleshwor-mahadev-temple',
        visit: { en: 'Ride up in about 9–13 min, then allow 5–15 min on the summit paths. Spend 20–40 min in the morning around the shrine, with extra time for worship queues. Follow posted access rules.', ne: 'केबल कारमा करिब ९–१३ मिनेट र माथिको बाटोमा ५–१५ मिनेट लाग्ने गरी योजना बनाउनुहोस्। बिहान मन्दिर परिसरमा २०–४० मिनेट बस्नुहोस् र दर्शनको लाइनका लागि थप समय राख्नुहोस्। प्रवेशसम्बन्धी सूचना पालना गर्नुहोस्।' }
      },
      {
        name: { en: 'Bagh Bhairab Temple, Kirtipur', ne: 'बाघ भैरव मन्दिर, कीर्तिपुर' }, guide: 'bagh-bhairab-temple',
        visit: { en: 'Descend to Bottom Station, then budget 35–60 min by car to Kirtipur, plus a short uphill walk from drop-off. Allow 30–45 min in daylight for the temple square and nearby lanes. Ask onsite about worship access.', ne: 'तल्लो स्टेसनमा ओर्लेर कीर्तिपुरसम्म गाडीमा ३५–६० मिनेट र ओर्लेको ठाउँबाट केही समय उकालो पैदल यात्राका लागि राख्नुहोस्। दिउँसो मन्दिरको चोक र आसपासका गल्लीलाई ३०–४५ मिनेट दिनुहोस्। दर्शनको अनुमति त्यहीँ बुझ्नुहोस्।' }
      }
    ]
  },
  {
    id: 'ecology', color: '#246348',
    name: { en: 'Ecology · Forest and ridge walk', ne: 'प्रकृति · वन र डाँडाको पदयात्रा' },
    plan: {
      en: '6–8 hours from Kathmandu including road legs and descent. Go from Godam to Chandragiri Bhanjyang and up to the summit. For confident uphill walkers.',
      ne: 'काठमाडौंबाट गाडीको यात्रा र ओरालोसहित ६–८ घण्टा। गोदामबाट चन्द्रागिरि भञ्ज्याङ हुँदै शिखरसम्म। उकालो हिँड्न अभ्यस्त यात्रुका लागि।'
    },
    advice: {
      en: 'The historic Godam–Bhanjyang–summit approach is documented in a local wildlife survey. Ask onsite about today’s access, fees or permissions and route condition. In fog or after heavy rain, switch to the cable-car complex when it is operating. Confirm one-way descent and your pickup before starting.',
      ne: 'स्थानीय वन्यजन्तु अध्ययनले गोदाम–भञ्ज्याङ–शिखरको पुरानो बाटो उल्लेख गरेको छ। आजको प्रवेश, शुल्क वा अनुमति र बाटोको अवस्था स्थानीयसँग बुझ्नुहोस्। बाक्लो कुहिरो वा ठूलो पानीपछि केबल कार चलिरहेको भए त्यसकै परिसर रोज्नुहोस्। हिँड्नुअघि एकतर्फी ओरालो टिकट र फर्कने सवारी पक्का गर्नुहोस्।'
    },
    stops: [
      {
        name: { en: 'Godam, above Thankot', ne: 'थानकोटमाथिको गोदाम' }, guide: 'thankot-travel-guide',
        visit: { en: 'Start early. Allow 45–75 min by road from central Kathmandu and 15–20 min to confirm the correct trailhead locally. Agree any guide fee before leaving.', ne: 'सबेरै सुरु गर्नुहोस्। मध्य काठमाडौंबाट गाडीमा ४५–७५ मिनेट र स्थानीयसँग सही पदमार्गको सुरु बिन्दु बुझ्न १५–२० मिनेट राख्नुहोस्। पथप्रदर्शक लिने भए शुल्क पहिले तय गर्नुहोस्।' }
      },
      {
        name: { en: 'Chandragiri Bhanjyang', ne: 'चन्द्रागिरि भञ्ज्याङ' },
        visit: { en: 'Budget roughly 2½–3½ hours uphill from Godam, as part of the 3–4 hour approach described in the survey. Pause 15–25 min in late morning to watch for birds around forest edges. Stay on the locally confirmed public approach.', ne: 'अध्ययनमा उल्लिखित ३–४ घण्टाको उकालोमध्ये गोदामबाट यहाँसम्म करिब साढे २–साढे ३ घण्टा छुट्याउनुहोस्। बिहान ढल्कँदै गर्दा वनको किनारमा चरा हेर्न १५–२५ मिनेट बस्नुहोस्। स्थानीयले पुष्टि गरेको सार्वजनिक बाटोमै हिँड्नुहोस्।' }
      },
      {
        name: { en: 'Chandragiri summit and Top Station', ne: 'चन्द्रागिरि शिखर र माथिल्लो स्टेसन' }, guide: 'top-station',
        visit: { en: 'Allow about 30–45 min uphill from the pass and 20–40 min at the summit to look across the forest and valley. Reach the station early enough for your preconfirmed descent. The gondola ticket is paid separately.', ne: 'भञ्ज्याङबाट उकालो ३०–४५ मिनेट र शिखरबाट वन तथा उपत्यका हेर्न २०–४० मिनेट राख्नुहोस्। पहिले बुझेर राखेको ओरालो समयभन्दा चाँडै स्टेसन पुग्नुहोस्। केबल कारको टिकट छुट्टै लाग्छ।' }
      }
    ]
  },
  {
    id: 'water', color: '#215c9b',
    name: { en: 'Waterside · Taudaha and Indra Sarovar', ne: 'जलदृश्य · टौदह र इन्द्रसरोवर' },
    plan: {
      en: '7–9 hours by car from Kathmandu and back. This inland route follows the southern valley road from Taudaha through Pharping to Markhu. For lakeside views and a long lunch.',
      ne: 'काठमाडौंबाट गाडीमा आउजाउसहित ७–९ घण्टा। उपत्यकाको दक्षिणी सडकमा टौदहबाट फर्पिङ हुँदै मार्खु पुग्ने ताल र जलाशयको यात्रा। जलदृश्य र फुर्सदको खानाका लागि।'
    },
    advice: {
      en: 'Arrange the round trip with a driver in advance and have them confirm the Pharping–Phakhel road that morning. If it is disrupted, keep the day to Taudaha and Pharping. A shore visit works even when boats are unavailable.',
      ne: 'चालकसँग आउजाउ पहिल्यै मिलाउनुहोस् र त्यही बिहान फर्पिङ–फाखेल सडकको अवस्था बुझ्न लगाउनुहोस्। बाटो अवरुद्ध भए टौदह र फर्पिङमै दिन बिताउनुहोस्। डुङ्गा नचले पनि किनार घुम्न सकिन्छ।'
    },
    stops: [
      {
        name: { en: 'Taudaha Lake', ne: 'टौदह' }, guide: 'taudaha-lake',
        visit: { en: 'Budget 35–65 min by road from central Kathmandu. Spend 35–60 min by the lake in the morning, when it is easier to watch shorebirds quietly. Check the gate’s current fee and access.', ne: 'मध्य काठमाडौंबाट गाडीमा ३५–६५ मिनेट छुट्याउनुहोस्। बिहान शान्तसँग तालका चरा हेर्न किनारमा ३५–६० मिनेट बस्नुहोस्। प्रवेश र शुल्क गेटमा बुझ्नुहोस्।' }
      },
      {
        name: { en: 'Pharping', ne: 'फर्पिङ' },
        visit: { en: 'Allow 25–45 min by road from Taudaha. Take a 30–45 min late-morning tea and walking break around the town. If entering any shrine, follow its own opening and access rules.', ne: 'टौदहबाट गाडीमा २५–४५ मिनेट राख्नुहोस्। खाना अघिको समयमा बजारतिर चिया र छोटो हिँडाइका लागि ३०–४५ मिनेट बस्नुहोस्। कुनै धार्मिक स्थल छिर्दा त्यहाँको खुल्ने समय र नियम मान्नुहोस्।' }
      },
      {
        name: { en: 'Markhu shore, Indra Sarovar', ne: 'मार्खु किनार, इन्द्रसरोवर' },
        visit: { en: 'Allow 1½–2½ hours on hill roads from Pharping as a planning allowance. Keep 60–90 min for lunch and the shore by early afternoon. Ask about boat availability and price onsite and wear a life jacket if boating. Head back in daylight.', ne: 'फर्पिङबाट पहाडी सडकका लागि डेढदेखि साढे २ घण्टाको समय राख्नुहोस्। दिउँसो सबेरै खाना र किनारका लागि ६०–९० मिनेट छुट्याउनुहोस्। डुङ्गाको उपलब्धता र भाडा त्यहीँ बुझ्नुहोस् र चढ्दा लाइफ ज्याकेट लगाउनुहोस्। उज्यालोमै फर्कनुहोस्।' }
      }
    ]
  },
  {
    id: 'family', color: '#984e0a',
    name: { en: 'Family · Gondola, play and lunch', ne: 'परिवार · केबल कार, खेल र खाना' },
    plan: {
      en: '4–6 hours from Kathmandu and back. This is a round trip via Thankot and the summit complex, with time for play and a meal.',
      ne: 'काठमाडौंबाट आउजाउसहित ४–६ घण्टा। थानकोटबाट माथिल्लो परिसर पुगेर खेल्ने र खाना खाने समयसहित उही बाटो फर्कनुहोस्।'
    },
    advice: {
      en: 'Confirm child fare, supervision rules, playground access and the return schedule with the operator. If paths are wet or steps are a problem, ask staff for the easiest open route and swap play time for a short indoor meal.',
      ne: 'बालबालिकाको भाडा, साथमा को हुनुपर्ने, खेलमैदान खुल्ने र फर्कने समय सञ्चालकसँग बुझ्नुहोस्। बाटो भिजेको छ वा भर्‍याङ अप्ठ्यारो छ भने कर्मचारीसँग सजिलो खुला बाटो सोध्नुहोस् र खेल्ने समय भित्र बसेर खान प्रयोग गर्नुहोस्।'
    },
    stops: [
      {
        name: { en: 'Thankot Bottom Station', ne: 'थानकोट तल्लो स्टेसन' }, guide: 'base-station',
        visit: { en: 'Travel 45–75 min by road from central Kathmandu. Arrive early and allow 25–45 min for tickets, toilets and queues. Bring any ID required for your fare category.', ne: 'मध्य काठमाडौंबाट गाडीमा ४५–७५ मिनेट छुट्याउनुहोस्। चाँडै पुगेर टिकट, शौचालय र लाइनका लागि २५–४५ मिनेट राख्नुहोस्। आफ्नो टिकट वर्गलाई चाहिने परिचयपत्र ल्याउनुहोस्।' }
      },
      {
        name: { en: 'Top Station', ne: 'माथिल्लो स्टेसन' }, guide: 'top-station',
        visit: { en: 'Ride for about 9–13 min after boarding. Pause 10–20 min in the morning in the arrival area for layers and orientation. Ask staff which paths have steps.', ne: 'चढिसकेपछि सवारी करिब ९–१३ मिनेटको हुन्छ। बिहान ओर्लेको ठाउँमा न्यानो लुगा लगाउन र बाटो बुझ्न १०–२० मिनेट लिनुहोस्। कुन बाटामा भर्‍याङ छ कर्मचारीसँग सोध्नुहोस्।' }
      },
      {
        name: { en: 'Children’s playground', ne: 'बाल खेलमैदान' },
        visit: { en: 'Allow 5–15 min on marked hilltop paths and 25–45 min for late-morning play. Check opening and any separate charge or age rules onsite.', ne: 'माथिका चिह्न लगाइएका बाटामा ५–१५ मिनेट र खाना अघि खेल्न २५–४५ मिनेट राख्नुहोस्। खुल्ने समय, छुट्टै शुल्क वा उमेरको नियम त्यहीँ बुझ्नुहोस्।' }
      },
      {
        name: { en: 'Hilltop food court', ne: 'माथिल्लो परिसरको खाना खाने ठाउँ' }, guide: 'hilltop-restaurants',
        visit: { en: 'Allow 5–15 min to walk within the complex and 35–60 min for lunch before the return queue. Meals are paid separately; check what is open and keep snacks on hand.', ne: 'परिसरभित्र हिँड्न ५–१५ मिनेट र फर्कने लाइनअघि खाना खान ३५–६० मिनेट राख्नुहोस्। खानाको पैसा छुट्टै लाग्छ। कुन ठाउँ खुला छ हेर्नुहोस् र खाजा साथमा राख्नुहोस्।' }
      }
    ]
  },
  {
    id: 'countryside', color: '#703b84',
    name: { en: 'Countryside · Chitlang and Taukhel', ne: 'गाउँघर · चित्लाङ र टौखेल' },
    plan: {
      en: 'A full day (7–9 hours) with a confirmed road return, or stay a night. Start at Godam, take the pass road to Chitlang and finish at Taukhel. For village lanes, fields and a slower meal.',
      ne: 'फर्कने गाडी पक्का भए ७–९ घण्टाको दिनभरको यात्रा, वा एक रात बसाइ। गोदामबाट भञ्ज्याङको सडक हुँदै चित्लाङ गएर टौखेलमा घुमाइ टुङ्ग्याउनुहोस्। गाउँका गल्ली, खेत र फुर्सदको खानाका लागि।'
    },
    advice: {
      en: 'Arrange a pickup in Taukhel or ask your Chitlang host about an agreed return from the village. The tourism board describes local pickups and buses, but confirm pickup point and departure locally. Book a homestay ahead if you need dinner and a bed.',
      ne: 'टौखेलमा लिन आउने गाडी मिलाउनुहोस् वा चित्लाङका बासधनीसँग गाउँबाट फर्कने सवारीको व्यवस्था बुझ्नुहोस्। पर्यटन बोर्डले स्थानीय पिकअप र बस उल्लेख गरेको छ, तर चढ्ने ठाउँ र छुट्ने समय स्थानीयसँग पक्का गर्नुहोस्। खाना र बास चाहिने भए होमस्टे पहिल्यै मिलाउनुहोस्।'
    },
    stops: [
      {
        name: { en: 'Godam road junction', ne: 'गोदामको सडक भेटिने ठाउँ' }, guide: 'thankot-travel-guide',
        visit: { en: 'Allow 45–75 min by road from central Kathmandu. Use 10–20 min early in the day to meet your driver and confirm that the pass road is open. Agree the fare and drop-off before boarding.', ne: 'मध्य काठमाडौंबाट गाडीमा ४५–७५ मिनेट राख्नुहोस्। बिहान चालकलाई भेट्न र भञ्ज्याङको सडक खुला छ भनी बुझ्न १०–२० मिनेट लिनुहोस्। चढ्नुअघि भाडा र ओर्लने ठाउँ तय गर्नुहोस्।' }
      },
      {
        name: { en: 'Chitlang village centre', ne: 'चित्लाङ गाउँको केन्द्र' },
        visit: { en: 'Allow 60–100 min by vehicle via the pass when the road is open. Spend 1½–2½ hours from late morning on public lanes and lunch. Arrange any home meal with your host and ask before entering farms.', ne: 'सडक खुला हुँदा भञ्ज्याङ हुँदै गाडीमा ६०–१०० मिनेट राख्नुहोस्। बिहान ढल्केपछि सार्वजनिक गल्ली र खानाका लागि डेढदेखि साढे २ घण्टा दिनुहोस्। घरको खाना बासधनीसँग मिलाउनुहोस् र खेतमा पस्नुअघि सोध्नुहोस्।' }
      },
      {
        name: { en: 'Taukhel, near Chitlang', ne: 'चित्लाङ नजिकको टौखेल' },
        visit: { en: 'Allow 50–75 min on foot from Chitlang using the locally confirmed public route. Reach the meeting point by early afternoon and give yourself 15–25 min before your agreed ride. Confirm the fare and boarding location in advance.', ne: 'स्थानीयसँग सार्वजनिक बाटो बुझेर चित्लाङबाट पैदल ५०–७५ मिनेट राख्नुहोस्। दिउँसो सबेरै भेट्ने ठाउँ पुग्नुहोस् र तय भएको सवारीअघि १५–२५ मिनेट राख्नुहोस्। भाडा र चढ्ने ठाउँ पहिल्यै पक्का गर्नुहोस्।' }
      }
    ]
  }
];

export const sources = [
  { url: operator + 'map/', en: 'Chandragiri Hills operator directions and cable car', ne: 'चन्द्रागिरि हिल्सका दिशा र केबल कारको जानकारी' },
  { url: operator + 'activities/', en: 'Summit facilities and playground', ne: 'माथिल्लो परिसरका सुविधा र खेलमैदान' },
  { url: operator + 'blogs/things-to-do-at-chandragiri-hills/', en: 'Operator’s Bhaleshwor and summit guide', ne: 'सञ्चालकको भालेश्वर र शिखर गाइड' },
  { url: 'https://kirtipurmun.gov.np/heritage/baghbhairav/index.html?lang=ne', en: 'Bagh Bhairab, Kirtipur Municipality', ne: 'बाघ भैरव, कीर्तिपुर नगरपालिका' },
  { url: 'https://ntb.gov.np/en/kirtipur', en: 'Kirtipur and Taudaha, Nepal Tourism Board', ne: 'कीर्तिपुर र टौदह, नेपाल पर्यटन बोर्ड' },
  { url: 'https://trade.ntb.gov.np/tourist-destination/around-kathmandu/', en: 'Pharping and the Kathmandu Valley, Nepal Tourism Board', ne: 'फर्पिङ र काठमाडौं उपत्यका, नेपाल पर्यटन बोर्ड' },
  { url: 'https://journals.ku.edu/EuroJEcol/article/download/13520/12962#page=4', en: 'Chandragiri wildlife survey and historical walking approaches', ne: 'चन्द्रागिरिको वन्यजन्तु अध्ययन र पुराना पदमार्ग' },
  { url: 'https://dmgnepal.gov.np/uploads/documents/annual-report-3pdf-5436-868-1687343417.pdf#page=34', en: 'Pharping–Phakhel–Kulekhani, Department of Mines and Geology', ne: 'फर्पिङ–फाखेल–कुलेखानी, खानी तथा भूगर्भ विभाग' },
  { url: tourism, en: 'Chitlang and Kulekhani transport, Nepal Tourism Board', ne: 'चित्लाङ र कुलेखानीको यातायात, नेपाल पर्यटन बोर्ड' },
  { url: 'https://www.youtube.com/watch?v=FoDyfHD8CoQ', en: 'Markhu on Indra Sarovar, Nepal Tourism Board', ne: 'इन्द्रसरोवरको मार्खु, नेपाल पर्यटन बोर्ड' }
];
