// Curated product-page content, keyed by Product.id (ids survive renames; slugs do not).
//
// Rules for editing:
//  - Only state facts from the product listing, the box, or the brand's own page.
//    If a figure is unknown or sellers disagree about it, leave it out.
//  - Never put prices or stock here. Those come live from the database.
//  - Products without an entry still get a full page, built by lib/product-details.ts.

import type { Faq } from '@/lib/seo';

export interface ProductContent {
    /** Short, clean name for the H1, title tag and structured data. */
    name: string;
    model?: string;
    summary: string;
    bestFor: string[];
    highlights: [title: string, text: string][];
    specs: [label: string, value: string][];
    faqs: Faq[];
    keywords: string[];
}

export const PRODUCT_CONTENT: Record<string, ProductContent> = {
    // ───────────────────────── Air conditioners ─────────────────────────
    'cmlxfvvfg000hof7obuks20wn': {
        name: 'Blue Star 1.5 Ton 3 Star 5-in-1 Convertible Inverter Split AC',
        model: 'IC318MNU',
        summary: 'The Blue Star IC318MNU is a 1.5 ton, 3 star inverter split AC from the M Series. It has a copper condenser, 4-way swing and 5-in-1 convertible cooling, so you can turn the capacity down on mild days and up in peak summer.',
        bestFor: ['Bedrooms and living rooms of about 120–180 sq ft', 'Moderate daily use', 'Rooms where the number of people changes through the day'],
        highlights: [
            ['5-in-1 convertible cooling', 'Five capacity settings let you run the AC lower when the room is nearly empty and higher when it is full.'],
            ['4-way swing', 'Louvres move up-down and left-right, so cool air reaches the corners as well as the bed or sofa.'],
            ['Copper condenser', 'Copper transfers heat well and is easier to repair than aluminium if a coil ever leaks.'],
            ['Inverter compressor', 'Slows down once the room is cool instead of switching off and on, which keeps the temperature steadier.'],
        ],
        specs: [['Series', 'M Series (2023 model)'], ['Capacity', '1.5 ton'], ['Star rating', '3 Star'], ['Type', 'Inverter split AC'], ['Convertible modes', '5-in-1'], ['Air swing', '4-way'], ['Condenser', 'Copper'], ['Refrigerant', 'R32']],
        faqs: [
            { q: 'What does 5-in-1 convertible mean on the Blue Star IC318MNU?', a: 'It means the AC can run at five different cooling capacities. A lower setting saves power when one or two people are in the room, and full capacity is there for hot afternoons.' },
            { q: 'Does the Blue Star IC318MNU have a copper coil?', a: 'Yes. The Blue Star IC318MNU has a copper condenser.' },
        ],
        keywords: ['Blue Star IC318MNU', 'Blue Star 1.5 ton 3 star inverter AC', 'Blue Star convertible AC', 'copper condenser split AC', '4-way swing AC'],
    },
    'cmmwgdh770000t8i0hue6lls4': {
        name: 'Lloyd 2 Ton 5 Star 5-in-1 Convertible Inverter Split AC',
        model: 'GLS24I5FWGEV',
        summary: 'The Lloyd GLS24I5FWGEV is a 2 ton inverter split AC for larger rooms of up to about 210 sq ft. It is rated to keep cooling at 52°C outside, uses copper coils with golden fins, and has a listed ISEER of 5.06.',
        bestFor: ['Living rooms and halls up to about 210 sq ft', 'Top-floor rooms with strong afternoon sun', 'Long daily running hours'],
        highlights: [
            ['Cools at up to 52°C outside', 'Rated for extreme heat, with room to spare on a Hyderabad May afternoon.'],
            ['30% to 110% capacity', 'Five convertible modes let you match cooling to the number of people in the room.'],
            ['Anti-viral + PM 2.5 filter', 'Traps fine dust, which helps in homes close to busy roads.'],
            ['Works from 100 to 300 V', 'Stabilizer-free operation within this range protects it from everyday voltage swings.'],
            ['Self-checks', 'Low gas detection, clean filter indication and installation check flag problems early.'],
        ],
        specs: [['Capacity', '2 ton'], ['Star rating', '5 Star (2025 BEE label)'], ['ISEER', '5.06'], ['Annual energy use', '970.29 units (kWh)'], ['Recommended room', 'Up to 210 sq ft'], ['Convertible modes', '5-in-1 (30%–110%)'], ['Air swing', '4-way'], ['Air throw', '12 m'], ['Max outdoor temperature', '52°C'], ['Stabilizer-free range', '100–300 V'], ['Indoor noise', '43 dB'], ['Coil', 'Copper with golden fin evaporator'], ['Filter', 'Anti-viral + PM 2.5'], ['Refrigerant', 'R32'], ['Indoor unit (L × B × H)', '116.1 × 24 × 34 cm, 14.2 kg'], ['Outdoor unit (L × B × H)', '94 × 37 × 68 cm, 34.6 kg'], ['In the box', 'Indoor unit, outdoor unit, 3 m copper pipe, drain pipe, remote with batteries, manual, warranty card'], ['Warranty', '1 year on product, 5 years on components including PCB, 10 years on compressor']],
        faqs: [
            { q: 'Is this Lloyd 2 ton AC still 5 star under the 2026 BEE rules?', a: 'The 5 star rating is from the 2025 BEE label. Under the BEE table effective 1 January 2026, the same AC is rated one star lower. Its ISEER of 5.06 and yearly consumption of 970.29 units do not change.' },
            { q: 'Does the Lloyd GLS24I5FWGEV need a stabilizer?', a: 'Not if your supply stays between 100 and 300 volts, which is its stabilizer-free range. If your area goes outside that range, use a stabilizer.' },
            { q: 'What comes in the box with this Lloyd 2 ton AC?', a: 'You get the indoor unit, outdoor unit, 3 metres of copper connecting pipe, a drain pipe, installation accessories, remote with batteries, user manual and warranty card.' },
        ],
        keywords: ['Lloyd GLS24I5FWGEV', 'Lloyd 2 ton 5 star inverter AC', '2 ton AC for hall', 'AC that cools at 52 degrees', 'PM 2.5 filter AC'],
    },
    'cmm0npazh000013yc6wtdqcny': {
        name: 'Carrier 1.5 Ton 3 Star Flexicool Inverter Split AC',
        summary: 'This Carrier 1.5 ton Flexicool inverter split AC offers 6-in-1 convertible cooling, a 100% copper condenser and dual HD + PM 2.5 filtration. Its listed ISEER is 4.35, and Carrier recommends it for mid-sized rooms of 111–150 sq ft.',
        bestFor: ['Bedrooms of 111–150 sq ft', 'Dusty, roadside homes', 'Areas with voltage fluctuation'],
        highlights: [
            ['6-in-1 Flexicool', 'Six capacity steps, so the AC only works as hard as the room needs.'],
            ['Smart energy display', 'Shows energy use on the unit, which makes it easier to keep the bill in check.'],
            ['Dual filtration', 'A high-density filter plus a PM 2.5 filter for fine dust.'],
            ['Follow Me', 'Senses temperature at the remote, so it cools where you are sitting, not just near the ceiling.'],
            ['Hydro Blue coating', 'Protects the copper coil from corrosion in humid weather.'],
        ],
        specs: [['Capacity', '1.5 ton'], ['Star rating', '3 Star'], ['ISEER', '4.35'], ['Cooling capacity', '4,800 W (5,400 W maximum)'], ['Recommended room', '111–150 sq ft'], ['Convertible modes', '6-in-1'], ['Airflow', '580 CFM'], ['Air swing', '2-way'], ['Fan speeds', '4'], ['Condenser', '100% copper with anti-corrosion blue coating'], ['Filter', 'HD + PM 2.5'], ['Stabilizer-free range', '135–280 V'], ['Refrigerant', 'R32'], ['Colour', 'White'], ['Warranty', '1 year on product, 10 years on compressor']],
        faqs: [
            { q: 'What is the ISEER of the Carrier Flexicool 1.5 ton 3 star AC?', a: 'Its listed ISEER is 4.35. A higher ISEER means more cooling for each unit of electricity.' },
            { q: 'Can the Carrier Flexicool run without a stabilizer?', a: 'Yes, between 135 and 280 volts. Outside that range you should add a stabilizer.' },
        ],
        keywords: ['Carrier Flexicool 1.5 ton', 'Carrier 1.5 ton 3 star inverter AC', 'Carrier 6 in 1 convertible AC', 'AC with PM 2.5 filter', 'Carrier AC ISEER 4.35'],
    },
    'cmlxfvukh0007of7or4dr6lqh': {
        name: 'Lloyd 1.5 Ton 3 Star Inverter Split AC',
        summary: 'A straightforward 1.5 ton, 3 star inverter split AC from Lloyd with a patterned front panel and 10 years of compressor warranty. It suits a standard bedroom where the AC runs mainly at night.',
        bestFor: ['Bedrooms of about 120–180 sq ft', 'Night-time use', 'Buyers who want an inverter AC on a budget'],
        highlights: [
            ['Inverter compressor', 'Adjusts its speed to the heat in the room, instead of stopping and starting at full power.'],
            ['10-year compressor warranty', 'Long cover on the most expensive part of the AC.'],
            ['1.5 ton capacity', 'The most common size for Hyderabad master bedrooms.'],
        ],
        specs: [['Capacity', '1.5 ton'], ['Star rating', '3 Star'], ['Type', 'Inverter split AC'], ['Warranty', '10 years on compressor']],
        faqs: [
            { q: 'Is a 3 star Lloyd inverter AC enough, or should I buy 5 star?', a: 'For night-time or occasional use, 3 star is good value. If the AC will run more than 6–8 hours a day through summer, compare it with a 5 star model, which costs more but uses less electricity.' },
            { q: 'How long is the compressor warranty on this Lloyd AC?', a: 'The compressor is covered for 10 years. Cover on other parts is on the Lloyd warranty card, which our staff can show you before you buy.' },
        ],
        keywords: ['Lloyd 1.5 ton 3 star inverter AC', 'Lloyd AC 10 year compressor warranty', 'budget inverter AC', '1.5 ton AC for bedroom'],
    },
    'cmmovbhmx0000enyfsqd0fjjf': {
        name: 'Lloyd Stylus 1.5 Ton 3 Star Inverter Split AC with Wi-Fi',
        summary: 'The Lloyd Stylus is a design-led 1.5 ton, 3 star split AC with a marble-look front panel and built-in Wi-Fi. It has 6-in-1 convertible cooling, smart 4-way swing and automatic humidity control.',
        bestFor: ['Living rooms and bedrooms where looks matter', 'People who want app control', 'Rooms of about 120–180 sq ft'],
        highlights: [
            ['Built-in Wi-Fi', 'Control the AC from your phone, for example to start cooling before you get home.'],
            ['6-in-1 convertible', 'Choose 40, 60, 80, 100 or 110% capacity, or leave it on Auto.'],
            ['Automatic humidity control', 'Helps the room feel dry and comfortable during the monsoon.'],
            ['Smart 4-way swing', 'Spreads air in all four directions for even cooling.'],
            ['Useful alerts', 'Low gas detection, installation check and clean filter indication.'],
        ],
        specs: [['Series', 'Stylus'], ['Capacity', '1.5 ton'], ['Star rating', '3 Star'], ['Convertible modes', '6-in-1 (40/60/80/100/110%/Auto)'], ['Air swing', 'Smart 4-way'], ['Wi-Fi', 'Built in'], ['Humidity control', 'Automatic'], ['Condenser', 'Golden fin'], ['Alerts', 'Low gas, clean filter, installation check']],
        faqs: [
            { q: 'Does the Lloyd Stylus AC have built-in Wi-Fi?', a: 'Yes. Wi-Fi is built in, so no separate module is needed to control it from a phone.' },
            { q: 'What makes the Lloyd Stylus different from a regular Lloyd 1.5 ton AC?', a: 'The Stylus adds a decorative marble-look panel, built-in Wi-Fi, automatic humidity control and a sixth convertible mode. If you only need basic cooling, the regular Lloyd 1.5 ton 3 star costs less.' },
        ],
        keywords: ['Lloyd Stylus AC', 'Lloyd Stylus 1.5 ton 3 star', 'WiFi AC 1.5 ton', 'designer split AC', 'Lloyd 6 in 1 convertible AC'],
    },
    'cmlxfvtwb0000of7ocpll3su5': {
        name: 'Daikin 1.5 Ton 5 Star Inverter Split AC',
        summary: 'A 1.5 ton, 5 star Daikin inverter split AC for rooms that need cooling for many hours a day. Coanda airflow sends air along the ceiling so it does not blow straight at you, and Power Chill cools the room quickly.',
        bestFor: ['Bedrooms of about 120–180 sq ft', '8+ hours of daily use', 'People who dislike direct cold air'],
        highlights: [
            ['Coanda airflow', 'Air travels along the ceiling and settles gently, instead of blowing on people in the room.'],
            ['Power Chill', 'Runs at high output for a short time to bring a hot room down fast.'],
            ['Econo mode', 'Limits power draw, which is handy when other heavy appliances are running.'],
            ['5 star inverter', 'A good match for long running hours, where efficiency matters most.'],
        ],
        specs: [['Capacity', '1.5 ton'], ['Star rating', '5 Star'], ['Type', 'Inverter split AC'], ['Airflow', 'Coanda'], ['Fast cooling', 'Power Chill'], ['Power saving', 'Econo mode']],
        faqs: [
            { q: 'What is Coanda airflow in a Daikin AC?', a: 'It is an airflow design that directs cool air along the ceiling before it falls into the room. You get even cooling without a cold draught on your face, which many people prefer while sleeping.' },
            { q: 'Is a 5 star Daikin AC worth the extra money?', a: 'Usually yes if it runs more than 6–8 hours a day in summer, because the lower consumption adds up. For a guest room used now and then, a 3 star AC makes more sense.' },
        ],
        keywords: ['Daikin 1.5 ton 5 star inverter AC', 'Daikin Coanda airflow AC', 'Daikin Power Chill', '5 star AC for long hours', 'Daikin split AC price'],
    },
    'cmmdaqgyx0000dkim9ivjwblo': {
        name: 'Lloyd 1.5 Ton 5 Star 5-in-1 Convertible Inverter Split AC',
        model: 'GLS18I5KOGEV',
        summary: 'The Lloyd GLS18I5KOGEV is a 1.5 ton, 5 star inverter split AC with 100% copper coils, an anti-viral dust filter and smart 4-way swing. Strong dehumidification makes it useful in the monsoon as well as summer.',
        bestFor: ['Bedrooms and living rooms of about 120–180 sq ft', 'Daily use through summer', 'Humid monsoon months'],
        highlights: [
            ['100% copper', 'Efficient heat transfer and easier repairs over the life of the AC.'],
            ['5-in-1 convertible', 'Run it at 40, 60, 80 or 100% capacity, or on Auto.'],
            ['Anti-viral dust filter', 'Cleans the air as it cools.'],
            ['Strong dehumidifier', 'Takes moisture out of sticky monsoon air.'],
            ['Wi-Fi ready', 'Add the optional Wi-Fi module later if you want phone control.'],
        ],
        specs: [['Capacity', '1.5 ton'], ['Star rating', '5 Star'], ['Convertible modes', '5-in-1 (40/60/80/100%/Auto)'], ['Air swing', 'Smart 4-way'], ['Coil', '100% copper with anti-corrosion coating'], ['Filter', 'Anti-viral dust filter'], ['Stabilizer', 'Stabilizer-free operation'], ['Wi-Fi', 'Ready (module optional)'], ['Colour', 'White']],
        faqs: [
            { q: 'Does the Lloyd GLS18I5KOGEV come with Wi-Fi?', a: 'It is Wi-Fi ready, but the Wi-Fi module is optional and not included as standard. If you want Wi-Fi built in, look at the Lloyd Stylus.' },
            { q: 'Is this Lloyd 5 star AC good for the monsoon?', a: 'Yes. It has a strong dehumidifier function that removes moisture, which matters more than low temperature on humid days.' },
        ],
        keywords: ['Lloyd GLS18I5KOGEV', 'Lloyd 1.5 ton 5 star inverter AC', '100% copper AC', 'WiFi ready AC', 'AC with dehumidifier'],
    },

    // ───────────────────────── Air coolers ─────────────────────────
    'cmlxfvutw000aof7oa3btwthv': {
        name: 'Orient Electric Tornado 52 L Desert Air Cooler',
        summary: 'The Orient Tornado 52 L is a mid-sized desert cooler that delivers 3,650 m³ of air an hour through dense honeycomb pads. The tank is big enough for a bedroom through the night, yet the body is easier to place than an 88 L cooler.',
        bestFor: ['Bedrooms and mid-sized living rooms', 'Homes short on floor space', 'Dry summer months'],
        highlights: [
            ['3,650 m³/hr airflow', 'Strong air delivery for a cooler of this size.'],
            ['Densenest honeycomb pads', 'Hold more water and last longer than wood wool.'],
            ['Castor wheels', 'Roll it to the window by day and the bedroom by night.'],
        ],
        specs: [['Type', 'Desert cooler'], ['Tank capacity', '52 L'], ['Air delivery', '3,650 m³/hr'], ['Power', '190 W'], ['Cooling pads', 'Densenest honeycomb'], ['Mobility', 'Castor wheels'], ['Warranty', '1 year']],
        faqs: [
            { q: 'Should I buy the Orient Tornado 52 L or the 88 L?', a: 'Both are listed at 3,650 m³/hr, so the main difference is the tank. Choose 52 L if space is tight, and 88 L if you want to refill less often.' },
        ],
        keywords: ['Orient Tornado 52L', 'Orient desert cooler 52 litre', '50 litre air cooler', 'honeycomb pad cooler', 'air cooler for bedroom'],
    },
    'cmlxfvue50005of7om7bwzoli': {
        name: 'Symphony Diet 12T Personal Tower Air Cooler, 12 L',
        model: 'Diet 12T',
        summary: 'The Symphony Diet 12T is a slim tower cooler with a 12 litre tank, made for one or two people in a small room. Symphony recommends it for rooms up to about 130 sq ft, and it draws just 142 W.',
        bestFor: ['Small bedrooms and hostel rooms', 'Study tables and home offices', 'Rented homes where space is limited'],
        highlights: [
            ['Slim tower body', 'Fits beside a bed or desk where a desert cooler will not.'],
            ['i-Pure technology', 'Symphony’s multi-stage filter for dust, smell and allergens.'],
            ['142 W power draw', 'Cheap to run, and light on a home inverter.'],
            ['Honeycomb pad', 'Even cooling with little upkeep.'],
        ],
        specs: [['Type', 'Personal tower cooler'], ['Tank capacity', '12 L'], ['Recommended room', 'Up to 130 sq ft (12 m²)'], ['Power', '142 W'], ['Cooling pad', 'Honeycomb'], ['Air filter', 'i-Pure']],
        faqs: [
            { q: 'Is a 12 litre cooler enough for a bedroom?', a: 'It is enough for one or two people sitting or sleeping close to it in a room up to about 130 sq ft. You will need to refill the 12 L tank more often than a desert cooler, so choose 40 L or more if you want it to run all night untouched.' },
        ],
        keywords: ['Symphony Diet 12T', 'Symphony tower cooler 12 litre', 'small room air cooler', 'personal air cooler', 'air cooler for hostel room'],
    },
    'cmlxfvuqx0009of7oh7cloid8': {
        name: 'Crompton Ozone 75 L Desert Air Cooler',
        model: 'Ozone 75',
        summary: 'The Crompton Ozone 75 is a 75 litre desert cooler for living rooms and larger bedrooms. It moves 4,200 m³ of air an hour, has an ice chamber for extra-hot days, and refills itself when connected to a water line.',
        bestFor: ['Living rooms up to about 490 sq ft', 'Families who want fewer refills', 'Homes with a tap close to the cooler'],
        highlights: [
            ['Auto fill', 'Connect it to a water supply and the tank tops itself up.'],
            ['Large, easy-clean ice chamber', 'Add ice for a cooler blast on peak summer afternoons.'],
            ['Everlast pump', 'Built to resist the scaling that hard water causes.'],
            ['4-way air deflection', 'Direct the air where people are sitting.'],
        ],
        specs: [['Type', 'Desert cooler'], ['Tank capacity', '75 L'], ['Air delivery', '4,200 m³/hr'], ['Recommended room', 'Up to about 490 sq ft'], ['Power', '190 W'], ['Cooling pads', 'High-density honeycomb'], ['Pump', 'Everlast'], ['Auto fill', 'Yes'], ['Ice chamber', 'Yes'], ['Air deflection', '4-way'], ['Warranty', '1 year']],
        faqs: [
            { q: 'How does auto fill work on the Crompton Ozone 75?', a: 'You connect the cooler to a water line with a pipe. A float valve lets water in when the level drops and stops it when the tank is full, so you do not have to carry buckets.' },
        ],
        keywords: ['Crompton Ozone 75', 'Crompton 75 litre desert cooler', 'auto fill air cooler', 'cooler with ice chamber', 'air cooler for living room'],
    },
    'cmlxfvv5t000eof7od0o3q8ud': {
        name: 'Crompton Ozone Royale 88 L Desert Air Cooler',
        model: 'Ozone Royale 88',
        summary: 'The Crompton Ozone Royale 88 is an 88 litre desert cooler with humidity control, auto fill and auto drain. It delivers 4,200 m³/hr on just 190 W and covers rooms up to 490 sq ft.',
        bestFor: ['Large living rooms up to 490 sq ft', 'Days when the air turns humid', 'Homes with power cuts and an inverter'],
        highlights: [
            ['Humidity control', 'Regulate water flow so the room does not turn sticky.'],
            ['Auto fill and auto drain', 'Fills itself, and empties without tilting a heavy tank.'],
            ['Runs on an inverter', 'At 190 W it can keep going through a power cut.'],
            ['Double ball bearing motor', 'Built for smooth running over long hours.'],
        ],
        specs: [['Type', 'Desert cooler'], ['Tank capacity', '88 L'], ['Air delivery', '4,200 m³/hr'], ['Recommended room', 'Up to 490 sq ft'], ['Power', '190 W'], ['Voltage', '230 V'], ['Fan speeds', '3'], ['Cooling pads', 'High-density honeycomb'], ['Pump', 'Everlast'], ['Humidity control', 'Yes'], ['Auto fill', 'Yes'], ['Auto drain', 'Yes'], ['Air deflection', '4-way'], ['Inverter compatible', 'Yes'], ['Empty tank alarm', 'No']],
        faqs: [
            { q: 'What is the difference between Crompton Ozone and Ozone Royale 88?', a: 'Both have an 88 litre tank, honeycomb pads and auto fill. The Ozone Royale adds humidity control and auto drain.' },
        ],
        keywords: ['Crompton Ozone Royale 88', 'Crompton 88 litre cooler', 'air cooler with humidity control', 'auto drain air cooler', 'inverter compatible cooler'],
    },
    'cmm0qrmbe0000scdmrlliy2dd': {
        name: 'Crompton Gale 90 L Desert Air Cooler',
        model: 'Gale DAC 90',
        summary: 'The Crompton Gale 90 is a 90 litre desert cooler aimed at large rooms and light commercial spaces. It delivers up to 4,000 m³/hr, and the big tank means fewer refills across a long day.',
        bestFor: ['Halls and large rooms up to about 470 sq ft', 'Shops and waiting areas', 'All-day running'],
        highlights: [
            ['90 L tank', 'Runs for long stretches between refills.'],
            ['Large, easy-clean ice chamber', 'Drop in ice for faster relief at midday.'],
            ['Everlast pump', 'Designed to cope with hard water.'],
            ['4-way air deflection', 'Covers a wide seating area.'],
        ],
        specs: [['Type', 'Desert cooler'], ['Tank capacity', '90 L'], ['Air delivery', 'Up to 4,000 m³/hr'], ['Recommended room', 'Up to about 470 sq ft'], ['Cooling pads', 'Honeycomb'], ['Pump', 'Everlast'], ['Ice chamber', 'Yes'], ['Air deflection', '4-way']],
        faqs: [
            { q: 'Is the Crompton Gale 90 suitable for a shop?', a: 'Yes. Crompton designed the Gale range for commercial and extra-large areas. For a shop, place it near an open door or window so it always draws in fresh, dry air.' },
        ],
        keywords: ['Crompton Gale 90', 'Crompton 90 litre desert cooler', 'air cooler for shop', 'commercial air cooler', 'large tank air cooler'],
    },
    'cmn77xmsi0001usxr1bj95e4o': {
        name: 'Crompton Gale DAC 60 L Desert Air Cooler',
        model: 'Gale DAC 60',
        summary: 'The Crompton Gale DAC 60 is the 60 litre version of Crompton’s Gale desert cooler. It moves up to 4,000 m³/hr, has motor overload protection, and rolls on wheels between rooms.',
        bestFor: ['Living rooms up to about 470 sq ft', 'Offices and small shops', 'Moving between rooms'],
        highlights: [
            ['High airflow, smaller body', 'The same 4,000 m³/hr class as the 90 L Gale with a more compact tank.'],
            ['Motor overload protection', 'Cuts out before the motor overheats.'],
            ['Everlast pump', 'Made for long life in hard-water areas.'],
            ['Easy to move', 'Wheels make it simple to shift and clean around.'],
        ],
        specs: [['Type', 'Desert cooler'], ['Tank capacity', '60 L'], ['Air delivery', 'Up to 4,000 m³/hr'], ['Recommended room', 'Up to about 470 sq ft'], ['Cooling pads', 'Honeycomb'], ['Pump', 'Everlast'], ['Motor protection', 'Overload protector'], ['Mobility', 'Wheels']],
        faqs: [
            { q: 'Crompton Gale 60 L or 90 L: which should I buy?', a: 'Both are listed at up to 4,000 m³/hr for rooms up to about 470 sq ft. Buy the 60 L if you move the cooler around, and the 90 L if it stays in one place and you want fewer refills.' },
        ],
        keywords: ['Crompton Gale DAC 60', 'Crompton 60 litre desert cooler', 'air cooler for office', 'cooler with overload protection', '60 litre air cooler'],
    },
    'cmm0p9zc30001t3yiw2uh9rqk': {
        name: 'TG Smart 85 L Air Cooler, Light Grey',
        summary: 'The TG Smart 85 L is a large plastic-body air cooler for homes and offices. The rust-free body suits hard water and damp corners, and the 85 litre tank keeps refills to a minimum.',
        bestFor: ['Living rooms and offices', 'Hard-water areas, where metal bodies rust', 'Long daily use'],
        highlights: [
            ['85 L water tank', 'Long cooling sessions without a refill.'],
            ['Plastic body', 'Does not rust, and is lighter than a metal cooler.'],
            ['Honeycomb pads', 'Hold water evenly for steady cooling.'],
            ['Low-noise operation', 'Comfortable for offices and evening TV.'],
        ],
        specs: [['Type', 'Air cooler'], ['Tank capacity', '85 L'], ['Body', 'Plastic'], ['Cooling pads', 'Honeycomb'], ['Colour', 'Light grey']],
        faqs: [
            { q: 'Is a plastic body cooler better than a metal one?', a: 'A plastic body does not rust and is safer around water, so it suits most homes. Metal coolers can be sturdier in rough commercial use but need repainting over time.' },
        ],
        keywords: ['TG Smart air cooler 85L', '85 litre air cooler', 'plastic body air cooler', 'rust free cooler', 'air cooler for office'],
    },
    'cmm0pm6570003t3yizsywo5ar': {
        name: 'Crompton Optimus 65 L Desert Air Cooler',
        model: 'Optimus 65',
        summary: 'The Crompton Optimus 65 pushes 5,500 m³ of air an hour, among the strongest airflow in our cooler range, from a 65 litre body. Humidity control and an ice chamber help it adapt from dry April to stickier June days.',
        bestFor: ['Big living rooms up to about 600 sq ft', 'Quick cooling when the family gathers', 'Changing humidity'],
        highlights: [
            ['5,500 m³/hr airflow', 'High air delivery that reaches the far side of the room.'],
            ['Humidity control', 'Reduce moisture when the weather turns sticky.'],
            ['Ice chamber', 'Large and easy to clean.'],
            ['Everlast pump', 'Built to handle hard water.'],
        ],
        specs: [['Type', 'Desert cooler'], ['Tank capacity', '65 L'], ['Air delivery', '5,500 m³/hr'], ['Recommended room', 'Up to about 600 sq ft'], ['Power', '200 W'], ['Cooling pads', 'High-density honeycomb'], ['Pump', 'Everlast'], ['Humidity control', 'Yes'], ['Ice chamber', 'Yes'], ['Warranty', '1 year']],
        faqs: [
            { q: 'Crompton Optimus 65 or Optimus 100: what is the difference?', a: 'Both deliver 5,500 m³/hr at 200 W. The Optimus 100 has a 100 litre tank with auto fill and drain, so it runs longer. The Optimus 65 is smaller and costs less.' },
        ],
        keywords: ['Crompton Optimus 65', 'Crompton 65 litre desert cooler', '5500 m3/hr air cooler', 'powerful air cooler', 'cooler with humidity control'],
    },
    'cmn78ah730001106ydxk9u4wi': {
        name: 'Crompton Surebreeze 95 L Desert Air Cooler with Auto Swing',
        model: 'Surebreeze 95',
        summary: 'The Crompton Surebreeze 95 is a 95 litre desert cooler for rooms up to 530 sq ft. It delivers 4,500 m³/hr on 190 W, swings automatically, and can fill itself from a water line.',
        bestFor: ['Halls and living rooms up to 530 sq ft', 'All-night cooling', 'Homes with an inverter'],
        highlights: [
            ['95 L tank with auto fill', 'Made for long, uninterrupted cooling.'],
            ['4-way deflection and auto swing', 'Spreads air across the room by itself.'],
            ['Ball bearing motor', 'Double ball bearings for smooth running.'],
            ['Inverter compatible', 'Keeps running through power cuts at 190 W.'],
        ],
        specs: [['Type', 'Desert cooler'], ['Tank capacity', '95 L'], ['Air delivery', '4,500 m³/hr'], ['Recommended room', 'Up to 530 sq ft'], ['Power', '190 W'], ['Voltage', '230 V'], ['Fan speeds', '3'], ['Cooling pads', 'High-density honeycomb'], ['Pump', 'Everlast'], ['Auto fill', 'Yes'], ['Ice chamber', 'Yes'], ['Air deflection', '4-way with auto swing'], ['Inverter compatible', 'Yes'], ['Empty tank alarm', 'No'], ['Dimensions (D × W × H)', '46.3 × 57.8 × 124.4 cm'], ['In the box', 'Cooler, instruction manual, warranty card'], ['Warranty', '1 year']],
        faqs: [
            { q: 'What are the dimensions of the Crompton Surebreeze 95?', a: 'It measures 46.3 cm deep, 57.8 cm wide and 124.4 cm high, so allow a floor space of about 2 × 2 feet plus a gap behind it for air.' },
        ],
        keywords: ['Crompton Surebreeze 95', 'Crompton 95 litre desert cooler', 'auto swing air cooler', 'air cooler for 500 sq ft', 'air cooler for hall'],
    },
    'cmmwhezqm000110iopg2aht6u': {
        name: 'Crompton Ozone 88 L Desert Air Cooler',
        model: 'Ozone 88',
        summary: 'The Crompton Ozone 88 is a large desert cooler from one of Crompton’s best-known cooler series. High-density honeycomb pads, auto fill and an ice chamber keep it cooling through long summer days.',
        bestFor: ['Large living rooms', 'Families who want fewer refills', 'Homes with a water point nearby'],
        highlights: [
            ['High-density honeycomb pads', 'Hold more water for longer-lasting cooling.'],
            ['Auto fill', 'Tops itself up from a connected water line.'],
            ['Ice chamber', 'For an extra drop in temperature on the hottest days.'],
        ],
        specs: [['Type', 'Desert cooler'], ['Tank capacity', '88 L'], ['Cooling pads', 'High-density honeycomb'], ['Auto fill', 'Yes'], ['Ice chamber', 'Yes']],
        faqs: [
            { q: 'Should I buy the Crompton Ozone 88 or the Ozone Royale 88?', a: 'The tank size is the same. The Ozone Royale adds humidity control and auto drain, so compare the live prices of both before deciding.' },
        ],
        keywords: ['Crompton Ozone 88', 'Crompton 88 litre desert cooler', 'auto fill desert cooler', 'large air cooler for home'],
    },
    'cmmwh8bd2000010ioei75wb5b': {
        name: 'Crompton Gale DAC Desert Air Cooler',
        model: 'Gale DAC',
        summary: 'The Crompton Gale DAC is a desert cooler built for commercial and extra-large areas. It combines honeycomb pads and high air delivery with motor overload protection, and adjustable wheels make it easy to move.',
        bestFor: ['Halls and large rooms', 'Shops and offices', 'Moving between spaces'],
        highlights: [
            ['Made for big spaces', 'High air delivery for halls and commercial rooms.'],
            ['Motor overload protection', 'Guards the motor in long running hours.'],
            ['Everlast pump', 'Built for long service life.'],
            ['Adjustable wheels', 'Easy to shift and to clean behind.'],
        ],
        specs: [['Type', 'Desert cooler'], ['Series', 'Gale DAC'], ['Cooling pads', 'Honeycomb'], ['Pump', 'Everlast'], ['Motor protection', 'Overload protector'], ['Mobility', 'Adjustable wheels']],
        faqs: [
            { q: 'What sizes does the Crompton Gale DAC come in?', a: 'Crompton makes the Gale in 60 litre and 90 litre versions. Call us before ordering and we will confirm which size is ready for delivery at this price.' },
        ],
        keywords: ['Crompton Gale DAC', 'Crompton Gale desert cooler', 'commercial desert cooler', 'air cooler for large hall'],
    },
    'cmn78ly5b0000xz180hjhpfj4': {
        name: 'Crompton 135 L Desert Air Cooler, Grey',
        model: 'ACGC-IBDAC135',
        summary: 'This 135 litre Crompton desert cooler has the largest tank in our range. It is meant for halls, showrooms, function spaces and workshops where a home cooler would run dry too soon.',
        bestFor: ['Halls, showrooms and workshops', 'Function and event spaces', 'All-day commercial use'],
        highlights: [
            ['135 L tank', 'The longest running time between refills of any cooler we list.'],
            ['Powerful air delivery', 'A large front fan pushes air deep into big rooms.'],
            ['Castor wheels', 'Two people can reposition it without lifting.'],
        ],
        specs: [['Type', 'Large desert cooler'], ['Tank capacity', '135 L'], ['Mobility', 'Castor wheels'], ['Colour', 'Grey']],
        faqs: [
            { q: 'Is a 135 litre cooler too big for home use?', a: 'For a normal bedroom or living room, yes. A 65–95 litre cooler is easier to place and costs less. Choose 135 litres for halls, showrooms or open areas with good cross-ventilation.' },
        ],
        keywords: ['Crompton 135 litre air cooler', 'Crompton ACGC-IBDAC135', 'commercial air cooler', 'air cooler for function hall', 'industrial air cooler for workshop'],
    },
    'cmly0prv50001ol888rg3ucga': {
        name: 'TG Smart 70 L Air Cooler',
        summary: 'The TG Smart 70 L air cooler balances tank size and price for everyday family use. It has honeycomb pads, three fan speeds and smooth castor wheels, and it runs quietly enough for a bedroom.',
        bestFor: ['Family living rooms', 'Bedrooms at low speed', 'Homes, offices and semi-outdoor areas'],
        highlights: [
            ['70 L tank', 'Long hours of cooling without frequent refills.'],
            ['3-speed control', 'Low for sleeping, high for hot afternoons.'],
            ['Honeycomb pads', 'Absorb heat well and cool air quickly.'],
            ['Portable', 'Light body on smooth-rolling castors.'],
        ],
        specs: [['Type', 'Air cooler'], ['Tank capacity', '70 L'], ['Fan speeds', '3 (low, medium, high)'], ['Cooling pads', 'Honeycomb'], ['Mobility', 'Castor wheels']],
        faqs: [
            { q: 'Which TG Smart cooler size should I choose: 40 L, 70 L or 85 L?', a: 'Pick 40 L for a single bedroom, 70 L for a family living room, and 85 L if the cooler runs most of the day and you want the fewest refills.' },
        ],
        keywords: ['TG Smart air cooler 70L', '70 litre air cooler', 'budget air cooler', 'portable air cooler', 'air cooler with wheels'],
    },
    'cmn78czr20002106yx7jgk12v': {
        name: 'Orient Electric Ultimo 65 L Desert Air Cooler, Grey',
        model: 'Ultimo 65',
        summary: 'The Orient Ultimo 65 is a 65 litre desert cooler with a long 59 ft air throw and 3,650 m³/hr air delivery. Thoughtful touches include water inlets on both sides, a cord winder and a mosquito repellent chamber.',
        bestFor: ['Long rooms, halls and restaurants', 'Homes with mosquitoes', 'Areas with power cuts'],
        highlights: [
            ['59 ft air throw', 'Air reaches people at the far end of a long room.'],
            ['Aerofan technology', 'Blades shaped for strong airflow with less noise.'],
            ['Dual-side water inlets', 'Fill from the front or the back.'],
            ['Mosquito repellent chamber', 'Holds a repellent at the back of the cooler.'],
            ['Fully collapsible louvres', 'Close it up off-season to keep dust and insects out.'],
        ],
        specs: [['Type', 'Desert cooler'], ['Tank capacity', '65 L'], ['Air delivery', '3,650 m³/hr'], ['Air throw', '59 ft'], ['Cooling pads', 'Densenest honeycomb'], ['Ice chamber', 'Yes'], ['Water inlets', 'Front and back'], ['Louvres', 'Fully collapsible'], ['Inverter compatible', 'Yes'], ['Colour', 'Grey'], ['Warranty', '1 year (Orient helpline 1800 103 7574)']],
        faqs: [
            { q: 'What is the mosquito repellent chamber on the Orient Ultimo?', a: 'It is a small compartment at the back of the cooler where you place a mosquito repellent, so the airflow carries it into the room. The repellent itself is bought separately.' },
        ],
        keywords: ['Orient Ultimo 65L', 'Orient 65 litre desert cooler', 'air cooler with mosquito repellent', 'long air throw cooler', 'air cooler for restaurant'],
    },
    'cmlxfvv9i000fof7oc0mc6q5e': {
        name: 'TG Smart 40 L Air Cooler, Dark Grey',
        summary: 'The TG Smart 40 L is an affordable cooler for single rooms. It has honeycomb pads, three fan speeds and castor wheels, in a dark grey body that takes up little floor space.',
        bestFor: ['Single bedrooms', 'Small offices and shops', 'First-time buyers on a budget'],
        highlights: [
            ['40 L tank', 'A practical middle ground between a personal and a desert cooler.'],
            ['3-speed control', 'Set it low for quiet sleep or high for quick relief.'],
            ['Low power use', 'Uses far less electricity than an air conditioner.'],
            ['Portable', 'Light, with smooth castor wheels.'],
        ],
        specs: [['Type', 'Air cooler'], ['Tank capacity', '40 L'], ['Fan speeds', '3 (low, medium, high)'], ['Cooling pads', 'Honeycomb'], ['Mobility', 'Castor wheels'], ['Colour', 'Dark grey']],
        faqs: [
            { q: 'Is a 40 litre cooler good for one room?', a: 'Yes. 40 litres suits a single bedroom or small office. For a combined living and dining area, move up to 70 litres or more.' },
        ],
        keywords: ['TG Smart air cooler 40L', '40 litre air cooler', 'small air cooler for bedroom', 'low budget air cooler'],
    },
    'cmlxfvv2x000dof7oj4kqo7ih': {
        name: 'Crompton Optimus 100 L Desert Air Cooler',
        model: 'Optimus 100',
        summary: 'The Crompton Optimus 100 pairs a 100 litre tank with 5,500 m³/hr airflow to cool rooms up to 650 sq ft. Auto fill, auto drain and humidity control make it one of the easiest big coolers to live with.',
        bestFor: ['Large halls up to 650 sq ft', 'Joint families', 'Offices and shops that run all day'],
        highlights: [
            ['5,500 m³/hr airflow', 'Strong enough for halls and open-plan rooms.'],
            ['100 L tank with auto fill and drain', 'Little daily effort despite the size.'],
            ['Humidity control', 'Keeps the room comfortable when the air is damp.'],
            ['Inverter compatible', 'Draws 200 W, so it can run through a power cut.'],
        ],
        specs: [['Type', 'Desert cooler'], ['Tank capacity', '100 L'], ['Air delivery', '5,500 m³/hr'], ['Recommended room', 'Up to 650 sq ft'], ['Power', '200 W'], ['Voltage', '230 V'], ['Fan speeds', '3'], ['Cooling pads', 'High-density honeycomb'], ['Pump', 'Everlast'], ['Humidity control', 'Yes'], ['Auto fill', 'Yes'], ['Auto drain', 'Yes'], ['Ice chamber', 'Yes'], ['Inverter compatible', 'Yes'], ['Empty tank alarm', 'No']],
        faqs: [
            { q: 'Can the Crompton Optimus 100 cool a hall?', a: 'Yes. It is listed for rooms up to 650 sq ft. Keep a window or door open on the opposite side so the humid air can leave.' },
        ],
        keywords: ['Crompton Optimus 100', 'Crompton 100 litre desert cooler', 'air cooler for 600 sq ft', 'big air cooler for hall', 'auto fill auto drain cooler'],
    },
    'cmm0qwnfx0000zozxswsmbvfo': {
        name: 'Crompton Surebreeze 95 L Desert Air Cooler',
        model: 'Surebreeze 95',
        summary: 'A 95 litre Crompton desert cooler with high-density honeycomb pads, 4-way air deflection and auto swing. It delivers 4,500 m³/hr and is listed for rooms up to 530 sq ft.',
        bestFor: ['Living rooms and halls up to 530 sq ft', 'Long hours without refilling', 'Homes with an inverter'],
        highlights: [
            ['95 L tank', 'Cools for long stretches between refills.'],
            ['Auto swing', 'Moves the air around the room for you.'],
            ['High-density pads', 'Faster cooling and even water flow.'],
            ['4,500 m³/hr airflow', 'Suited to bigger family rooms.'],
        ],
        specs: [['Type', 'Desert cooler'], ['Tank capacity', '95 L'], ['Air delivery', '4,500 m³/hr'], ['Recommended room', 'Up to 530 sq ft'], ['Power', '190 W'], ['Cooling pads', 'High-density honeycomb'], ['Air deflection', '4-way with auto swing'], ['Inverter compatible', 'Yes'], ['Dimensions (D × W × H)', '46.3 × 57.8 × 124.4 cm'], ['Warranty', '1 year']],
        faqs: [
            { q: 'Can the Crompton Surebreeze 95 run on a home inverter?', a: 'Yes. It is inverter compatible and draws 190 W. How long it runs depends on your battery and what else is switched on.' },
        ],
        keywords: ['Crompton Surebreeze 95', 'Crompton 95 litre cooler', 'inverter compatible air cooler', 'auto swing desert cooler'],
    },
    'cmn787ybu0000106yruffch0z': {
        name: 'Orient Electric Tornado 88 L Desert Air Cooler, Dark Grey',
        summary: 'The Orient Tornado 88 L is a high-capacity desert cooler with an 18.3 metre air throw. It delivers 3,650 m³/hr on 190 W, and its louvres fold shut to keep dust out when it is not in use.',
        bestFor: ['Large or long living rooms', 'All-night cooling', 'Homes with power cuts'],
        highlights: [
            ['18.3 m air throw', 'Pushes air to the far end of long rooms.'],
            ['88 L tank', 'Fewer refills on the hottest days.'],
            ['Fully collapsible louvres', 'Keep dust and insects out off-season.'],
            ['Inverter compatible', 'Runs at 190 W through power cuts.'],
        ],
        specs: [['Type', 'Desert cooler'], ['Tank capacity', '88 L'], ['Air delivery', '3,650 m³/hr'], ['Air throw', '18.3 m'], ['Power', '190 W'], ['Cooling pads', 'Densenest honeycomb'], ['Louvres', 'Fully collapsible'], ['Mobility', '4 castor wheels'], ['Inverter compatible', 'Yes'], ['Colour', 'Dark grey'], ['Warranty', '1 year by Orient']],
        faqs: [
            { q: 'How far does the Orient Tornado 88 L throw air?', a: 'Its listed air throw is 18.3 metres, or about 60 feet, which is longer than most home living rooms.' },
        ],
        keywords: ['Orient Tornado 88L', 'Orient 88 litre desert cooler', 'long throw air cooler', 'Orient cooler dark grey', 'inverter compatible air cooler'],
    },
    'cmn77nqb10000k3jr2dy9219x': {
        name: 'Crompton Zelus PAC 45 L Air Cooler',
        model: 'Zelus PAC 45',
        summary: 'The Crompton Zelus PAC 45 is a 45 litre cooler for small and medium rooms. Auto-swing louvres and 4-way deflection spread the air, and it works on a home inverter during power cuts.',
        bestFor: ['Small and medium bedrooms', 'Homes with frequent power cuts', 'Buyers who want a known brand on a budget'],
        highlights: [
            ['Auto-swing louvres', 'Air sweeps across the room by itself.'],
            ['4-way air deflection', 'Adjust the direction to suit your seating.'],
            ['Motor overload protector', 'Guards against overheating.'],
            ['Everlast pump', 'Helps prevent jamming, so the cooler lasts longer.'],
        ],
        specs: [['Type', 'Personal air cooler'], ['Tank capacity', '45 L'], ['Recommended room', 'Small to medium rooms'], ['Air deflection', '4-way with auto swing'], ['Pump', 'Everlast'], ['Motor protection', 'Overload protector'], ['Inverter compatible', 'Yes']],
        faqs: [
            { q: 'Is the Crompton Zelus PAC 45 good for a bedroom?', a: 'Yes. It is made for small and medium rooms, and the 45 litre tank is far larger than a typical 12–20 litre personal cooler.' },
        ],
        keywords: ['Crompton Zelus PAC 45', 'Crompton 45 litre air cooler', 'air cooler for small room', 'auto swing cooler'],
    },

    // ───────────────────────── Stabilizers ─────────────────────────
    'cmlxfvuww000bof7oaxz0srv7': {
        name: 'V-Guard Voltage Stabilizer for LED TV up to 55 inch',
        summary: 'A V-Guard voltage stabilizer for LED and smart TVs up to 140 cm (55 inches). It also covers the devices around the TV, such as a set-top box, home theatre or gaming console.',
        bestFor: ['LED and smart TVs up to 55 inches', 'Set-top box and home theatre setups', 'Areas with voltage swings'],
        highlights: [
            ['Made for TVs up to 55 inch', 'Matched to the load of modern LED and smart TVs.'],
            ['Protects the whole setup', 'Sockets for a set-top box, home theatre or console alongside the TV.'],
            ['Steadier supply', 'Shields sensitive electronics from high and low voltage.'],
        ],
        specs: [['Type', 'TV voltage stabilizer'], ['Suitable TV size', 'Up to 140 cm (55 inch)'], ['Also supports', 'Set-top box, home theatre, gaming console']],
        faqs: [
            { q: 'Do I need a stabilizer for an LED TV?', a: 'If the lights in your home flicker or dim, or your area has frequent voltage swings, yes. A stabilizer costs far less than a new TV panel or power board. If your supply is steady and the TV has a wide voltage range, it is optional.' },
            { q: 'Can I use this V-Guard stabilizer for an AC or fridge?', a: 'No. This model is sized for TVs and entertainment devices. ACs and refrigerators need a stabilizer rated for their higher starting load. Ask us and we will suggest the right one.' },
        ],
        keywords: ['V-Guard TV stabilizer', 'V-Guard stabilizer for 55 inch TV', 'stabilizer for LED TV', 'smart TV voltage stabilizer', 'stabilizer for home theatre'],
    },
    'cmmloflmu0000to94shppq4gb': {
        name: 'TG Smart Voltage Stabilizer for LED, LCD and Smart TVs',
        summary: 'The TG Smart electronic stabilizer protects LED, LCD and smart TVs from voltage spikes and drops. It uses 100% copper winding, has overload and short-circuit protection, and comes with a 12-month warranty.',
        bestFor: ['LED, LCD and smart TVs', 'Wall-mounted TV units with limited space', 'Budget-friendly TV protection'],
        highlights: [
            ['100% copper winding', 'Runs cooler and lasts longer than aluminium winding.'],
            ['Overload and short-circuit protection', 'Built-in safety for the TV and the stabilizer.'],
            ['Compact design', 'Tucks behind a TV or onto a small shelf.'],
            ['12-month warranty', 'Backed by TG Smart.'],
        ],
        specs: [['Type', 'Electronic TV voltage stabilizer'], ['Suitable for', 'LED, LCD and smart TVs'], ['Winding', '100% copper'], ['Protection', 'Voltage fluctuation, spikes, overload, short circuit'], ['Warranty', '12 months']],
        faqs: [
            { q: 'Why does copper winding matter in a stabilizer?', a: 'Copper carries current with less heat than aluminium, so the stabilizer runs cooler and usually lasts longer.' },
            { q: 'Can I use the TG Smart TV stabilizer for a refrigerator?', a: 'No. It is designed for TVs. A refrigerator or AC needs a stabilizer rated for a compressor load.' },
        ],
        keywords: ['TG Smart stabilizer', 'copper winding stabilizer', 'stabilizer for smart TV', 'LED TV voltage protection'],
    },

    // ───────────────────────── Refrigerators ─────────────────────────
    'cmlxfvu4p0002of7oa6slutr5': {
        name: 'LG 260 L 3 Star Frost-Free Double Door Smart Inverter Refrigerator',
        summary: 'This LG 260 litre double door refrigerator suits a family of three or four. It is frost-free, runs on LG’s Smart Inverter Compressor, and uses multi air flow so every shelf stays evenly cold.',
        bestFor: ['Families of 3–4', 'People who do not want to defrost by hand', 'Kitchens that need a separate freezer'],
        highlights: [
            ['Smart Inverter Compressor', 'Changes speed with demand, which means less noise and lower power use than a fixed-speed compressor.'],
            ['Frost-free', 'No ice build-up and no manual defrosting.'],
            ['Multi Air Flow', 'Vents at several levels keep the temperature even.'],
            ['Moist ‘N’ Fresh', 'Helps vegetables hold their moisture for longer.'],
        ],
        specs: [['Capacity', '260 L'], ['Type', 'Double door, frost-free'], ['Star rating', '3 Star'], ['Compressor', 'Smart Inverter'], ['Cooling', 'Multi Air Flow'], ['Vegetable care', 'Moist ‘N’ Fresh']],
        faqs: [
            { q: 'Is a 260 litre fridge enough for a family of 4?', a: 'Yes, for most families of three or four who shop once or twice a week. If you cook in bulk or have five or more people, look at 300 litres or above.' },
            { q: 'Does this LG double door fridge need defrosting?', a: 'No. It is frost-free, so ice does not build up in the freezer and you never have to defrost it by hand.' },
        ],
        keywords: ['LG 260L double door refrigerator', 'LG smart inverter fridge', '260 litre frost free refrigerator', 'fridge for family of 4', 'LG 3 star double door'],
    },
    'cmlwne0tb0000qhoqznzpdnvq': {
        name: 'Lloyd 92 L 1 Star Direct Cool Single Door Mini Refrigerator',
        summary: 'The Lloyd 92 litre mini fridge fits where a full-size refrigerator will not. It has a dedicated freezer section, a full vegetable box and room for big bottles, in a grey metallic finish.',
        bestFor: ['Bachelors, students and couples', 'Offices, clinics and hotel rooms', 'A second fridge for drinks'],
        highlights: [
            ['Dedicated freezer section', 'Separate space for ice and frozen snacks, unusual in a fridge this small.'],
            ['Big bottle storage', 'Door space for large water and soft-drink bottles.'],
            ['Full vegetable box', 'Keeps greens apart from everything else.'],
            ['Compact footprint', 'Easy to fit in a small kitchen, office or bedroom.'],
        ],
        specs: [['Capacity', '92 L'], ['Type', 'Single door, direct cool'], ['Star rating', '1 Star'], ['Freezer', 'Dedicated section'], ['Vegetable box', 'Full size'], ['Bottle storage', 'Big bottle rack'], ['Colour', 'Grey metallic']],
        faqs: [
            { q: 'Who should buy a 92 litre mini fridge?', a: 'It suits one or two people, or an office, clinic or hotel room. A family of three or more should look at 180 litres or above.' },
            { q: 'Does the Lloyd 92 L fridge have a freezer?', a: 'Yes. It has a dedicated freezer section for ice and small frozen items. It is a direct cool model, so it needs defrosting from time to time.' },
        ],
        keywords: ['Lloyd 92 litre mini fridge', 'mini refrigerator', 'small fridge for office', 'fridge for bachelors'],
    },

    // ───────────────────────── Televisions ─────────────────────────
    'cmmeohb8l0000yu15bv1788fn': {
        name: 'Sansui 75 inch (190 cm) 4K QLED Google TV',
        model: 'JSW75UG23QF',
        summary: 'The Sansui JSW75UG23QF is a 75 inch 4K QLED Google TV for a home-theatre feel in the living room. It supports Dolby Vision, HDR10+ and Dolby Atmos, with an HSR 120 Hz mode for smoother sport and games.',
        bestFor: ['Large living rooms', 'Movies and cricket with the family', 'Conference and training rooms'],
        highlights: [
            ['4K QLED panel', 'Quantum dots give brighter, richer colour than a standard LED TV.'],
            ['Dolby Vision and HDR10+', 'Supports both major dynamic HDR formats, so more shows look their best.'],
            ['Dolby Atmos sound', '2 × 15 W box speakers with tweeters.'],
            ['Google TV on Android 14', 'Apps, voice search and casting, with 2 GB RAM and 32 GB storage.'],
        ],
        specs: [['Screen size', '75 inch (190 cm)'], ['Panel', 'QLED'], ['Resolution', '4K Ultra HD (3840 × 2160)'], ['HDR', 'Dolby Vision, HDR10+, HDR10, HLG'], ['Refresh rate', 'HSR 120 Hz'], ['Sound', '2 × 15 W with tweeters, Dolby Atmos'], ['Operating system', 'Google TV (Android 14)'], ['Processor', 'A55 quad core, 1.5 GHz'], ['Memory', '2 GB RAM, 32 GB storage'], ['Wi-Fi', '2.4 GHz and 5 GHz'], ['Bluetooth', '5.1'], ['Ports', '3 HDMI, 2 USB, optical, mini AV, headphone, LAN, RF'], ['Apps', 'Netflix, YouTube, Prime Video, Google Play Store'], ['Casting and voice', 'Google Cast, Google Assistant'], ['Warranty', '2 years on panel']],
        faqs: [
            { q: 'What is HSR 120 Hz on this Sansui TV?', a: 'HSR stands for high screen refresh. It is a mode that makes fast motion look smoother. It is not the same as a native 120 Hz panel, so ask us for a demo if you are buying mainly for console gaming.' },
        ],
        keywords: ['Sansui JSW75UG23QF', 'Sansui 75 inch QLED TV', '75 inch 4K Google TV', 'Dolby Vision Atmos TV', 'TV for conference room'],
    },
    'cmm0rbe4s0001zozxoqba8jnt': {
        name: 'Sansui 43 inch (109 cm) Full HD Coolita Smart TV',
        model: 'JSW43CSFHD',
        summary: 'The Sansui JSW43CSFHD is a 43 inch Full HD smart TV with an IPS panel, so the picture holds up from side seats too. It runs the light Coolita system and has Dolby Audio with surround sound.',
        bestFor: ['Bedrooms and small living rooms', 'Families who watch from different angles', 'Moving up from a 32 inch TV'],
        highlights: [
            ['IPS panel', 'Colours stay consistent when you watch from the side.'],
            ['Full HD on 43 inches', 'Clearer than the HD Ready resolution of most 32 inch sets.'],
            ['Coolita OS', 'A simple, quick smart TV system for popular streaming apps.'],
            ['Dolby Audio', 'Clear dialogue with a surround sound effect.'],
        ],
        specs: [['Screen size', '43 inch (109 cm)'], ['Panel', 'IPS LED'], ['Resolution', 'Full HD (1920 × 1080)'], ['Refresh rate', '60 Hz'], ['Sound', 'Dolby Audio, surround sound'], ['Operating system', 'Coolita'], ['Colour', 'Black']],
        faqs: [
            { q: 'What is Coolita TV, and is it the same as Google TV?', a: 'No. Coolita is a lighter smart TV system with its own set of popular apps. It does not have the Google Play Store, so choose a Google TV model if you want the widest choice of apps.' },
        ],
        keywords: ['Sansui JSW43CSFHD', 'Sansui 43 inch smart TV', '43 inch Full HD TV', 'Coolita TV 43 inch', 'IPS panel TV'],
    },
    'cmmeqlocg0000bfu40a07z8g3': {
        name: 'Sansui 65 inch (165 cm) 4K QLED Google TV',
        model: 'JSW65UG23Q',
        summary: 'The Sansui JSW65UG23Q is a 65 inch 4K QLED Google TV with Dolby Vision, HDR10+ and Dolby Atmos. Google TV on Android 14 brings your apps together, and three HDMI ports take a set-top box, soundbar and console.',
        bestFor: ['Main living room TV', 'Streaming in Dolby Vision', 'Sport with smoother motion'],
        highlights: [
            ['4K QLED panel', 'Richer colour and brightness than a standard LED TV.'],
            ['Dolby Vision and HDR10+', 'Better contrast scene by scene on supported content.'],
            ['Dolby Atmos sound', '2 × 15 W box speakers with tweeters.'],
            ['Google TV on Android 14', '2 GB RAM and 32 GB storage for apps.'],
        ],
        specs: [['Screen size', '65 inch (165 cm)'], ['Panel', 'QLED'], ['Resolution', '4K Ultra HD (3840 × 2160)'], ['HDR', 'Dolby Vision, HDR10+, HDR10, HLG'], ['Refresh rate', 'HSR 120 Hz'], ['Sound', '2 × 15 W with tweeters, Dolby Atmos'], ['Operating system', 'Google TV (Android 14)'], ['Processor', 'A55 quad core, 1.5 GHz'], ['Memory', '2 GB RAM, 32 GB storage'], ['Wi-Fi', '2.4 GHz and 5 GHz'], ['Bluetooth', '5.1'], ['Ports', '3 HDMI, 2 USB, optical, mini AV, headphone, LAN, RF'], ['Apps', 'Netflix, YouTube, Prime Video, Google Play Store'], ['Casting and voice', 'Google Cast, Google Assistant']],
        faqs: [
            { q: 'Sansui 65 inch QLED or 65 inch LED: which is better?', a: 'The QLED (JSW65UG23Q) has richer colour, HDR10+ and an HSR 120 Hz mode. The LED model (JSW65GSUHDFF) usually costs less and adds far-field voice control and Filmmaker Mode. For bright rooms and sport, pick QLED.' },
        ],
        keywords: ['Sansui JSW65UG23Q', 'Sansui 65 inch QLED TV', '65 inch 4K Google TV', 'QLED TV with Dolby Atmos', '65 inch TV for living room'],
    },
    'cmmemvhci0000nklwgm8iv9ao': {
        name: 'Sansui 65 inch (165 cm) 4K Google TV with Far-Field Voice Control',
        model: 'JSW65GSUHDFF',
        summary: 'The Sansui JSW65GSUHDFF is a 65 inch 4K Google TV you can control hands-free with far-field voice. It has an IPS display with Dolby Vision, a Filmmaker Mode for movies, and 24 W Dolby Atmos speakers.',
        bestFor: ['Family living rooms with side seating', 'Hands-free voice control', 'Movie lovers'],
        highlights: [
            ['Far-field voice', 'Speak to the TV from across the room without the remote.'],
            ['IPS display', 'Wide viewing angles for sofas at the side.'],
            ['Filmmaker Mode', 'Shows films with the colour and motion the director intended.'],
            ['24 W Dolby Atmos', 'Box speakers with tweeters for clearer sound.'],
        ],
        specs: [['Screen size', '65 inch (165 cm)'], ['Panel', 'IPS LED (Zen panel)'], ['Resolution', '4K Ultra HD (3840 × 2160)'], ['HDR', 'Dolby Vision, HDR10'], ['Picture modes', 'Filmmaker Mode, Adaptive Luma Control'], ['Refresh rate', '60 Hz'], ['Sound', '24 W with tweeters, Dolby Atmos'], ['Operating system', 'Google TV'], ['Processor', 'A53 quad core, 1.5 GHz'], ['Memory', '2 GB RAM, 32 GB storage'], ['Wi-Fi', '2.4 GHz and 5 GHz'], ['Bluetooth', '5.1'], ['Voice control', 'Far-field, hands-free'], ['Apps', 'Netflix, Prime Video, JioHotstar, YouTube, Google Play Store']],
        faqs: [
            { q: 'What is far-field voice control on a TV?', a: 'The TV has its own microphones, so you can say a command from your sofa without picking up the remote.' },
        ],
        keywords: ['Sansui JSW65GSUHDFF', 'Sansui 65 inch Google TV', 'far field voice control TV', 'Filmmaker Mode TV'],
    },
    'cmng8uqbq00008jgfvxvbhu63': {
        name: 'Sansui 85 inch (216 cm) 4K Google TV with Far-Field Voice Control',
        model: 'JSW85GSUHDFF',
        summary: 'The Sansui JSW85GSUHDFF is an 85 inch 4K Google TV, the largest screen in our range. It supports Dolby Vision and Dolby Atmos, takes hands-free voice commands, and has a bezel-less design that keeps attention on the picture.',
        bestFor: ['Home theatres and large halls', 'Boardrooms and training centres', 'Hotels, clubs and community halls'],
        highlights: [
            ['85 inch 4K screen', 'A cinema-size picture without a projector or a dark room.'],
            ['Dolby Vision and HDR10', 'Better contrast on supported films and shows.'],
            ['Dolby Atmos', 'Fuller sound to match the big picture.'],
            ['Far-field voice', 'Use Google Assistant hands-free from across the room.'],
        ],
        specs: [['Screen size', '85 inch (216 cm)'], ['Resolution', '4K Ultra HD (3840 × 2160)'], ['HDR', 'Dolby Vision, HDR10'], ['Refresh rate', '60 Hz'], ['Sound', 'Dolby Atmos'], ['Operating system', 'Google TV'], ['Processor', 'CA53'], ['Voice control', 'Far-field, Google Assistant'], ['Screen sharing', 'Yes'], ['Design', 'Bezel-less'], ['Warranty', '2 years on panel']],
        faqs: [
            { q: 'Will an 85 inch TV fit in my living room?', a: 'An 85 inch screen is about 188 cm (6.2 ft) wide and 106 cm (3.5 ft) high before the frame. Check the wall, and also the lift, stairs and door on the way in. Call us before ordering and we will go through access with you.' },
        ],
        keywords: ['Sansui JSW85GSUHDFF', 'Sansui 85 inch TV', '85 inch 4K Google TV', 'big screen TV for hall', 'TV for boardroom'],
    },
    'cmmen9gg900005x9g6m0l4bhc': {
        name: 'Sansui 55 inch (140 cm) 4K Google TV with MEMC',
        model: 'JSW55UG23',
        summary: 'The Sansui JSW55UG23 is a 55 inch 4K Google TV that uses MEMC and an HSR 120 Hz mode to keep cricket and action scenes smooth. It has 30 W Dolby Audio speakers and three HDMI ports.',
        bestFor: ['Cricket and sport', 'Medium to large living rooms', 'Upgrading from a 43 inch TV'],
        highlights: [
            ['MEMC motion smoothing', 'Adds frames to fast scenes so the ball does not blur.'],
            ['FloLED 4K panel', 'Ultra HD detail with HDR10 and HLG support.'],
            ['30 W sound', '2 × 15 W box speakers with Dolby Audio.'],
            ['Google TV on Android 14', '2 GB RAM and 32 GB storage for apps.'],
        ],
        specs: [['Screen size', '55 inch (140 cm)'], ['Panel', 'FloLED'], ['Resolution', '4K Ultra HD (3840 × 2160)'], ['HDR', 'HDR10, HLG'], ['Refresh rate', 'HSR 120 Hz with MEMC'], ['Sound', '2 × 15 W, Dolby Audio, surround sound'], ['Operating system', 'Google TV (Android 14)'], ['Processor', 'A55 quad core, 1.5 GHz'], ['Memory', '2 GB RAM, 32 GB storage'], ['Wi-Fi', '2.4 GHz and 5 GHz'], ['Bluetooth', '5.1'], ['Ports', '3 HDMI, 2 USB, optical, mini AV, headphone, LAN, RF'], ['Apps', 'Netflix, YouTube, Prime Video, Google Play Store'], ['Casting and voice', 'Google Cast, Google Assistant']],
        faqs: [
            { q: 'What does MEMC do on the Sansui JSW55UG23?', a: 'MEMC stands for motion estimation, motion compensation. It creates in-between frames so fast movement in sport looks smoother.' },
        ],
        keywords: ['Sansui JSW55UG23', 'Sansui 55 inch 4K TV', '55 inch Google TV', 'MEMC TV for cricket'],
    },
    'cmlxfvu1v0001of7o5pir81c8': {
        name: 'Samsung 55 inch Crystal 4K UHD Smart TV',
        summary: 'A 55 inch Samsung Crystal 4K UHD TV with the Crystal Processor 4K, HDR10+ support and Q-Symphony. If you own or plan to buy a compatible Samsung soundbar, Q-Symphony plays the TV and soundbar speakers together.',
        bestFor: ['Living rooms with a Samsung soundbar', 'Everyday streaming and TV', 'Samsung phone owners'],
        highlights: [
            ['Crystal Processor 4K', 'Sharpens lower-resolution channels towards 4K.'],
            ['HDR10+', 'Adjusts brightness scene by scene on supported content.'],
            ['Q-Symphony', 'TV and compatible Samsung soundbar speakers work as one.'],
        ],
        specs: [['Screen size', '55 inch (138 cm)'], ['Resolution', '4K Ultra HD (3840 × 2160)'], ['Processor', 'Crystal Processor 4K'], ['HDR', 'HDR10+'], ['Sound', 'Q-Symphony'], ['Security', 'Samsung Knox']],
        faqs: [
            { q: 'What is Q-Symphony on a Samsung TV?', a: 'It lets the TV speakers and a compatible Samsung soundbar play at the same time, for fuller sound than the soundbar alone.' },
        ],
        keywords: ['Samsung 55 inch Crystal 4K TV', 'Samsung Crystal UHD 55', 'Samsung Q-Symphony TV', '55 inch Samsung smart TV price'],
    },
    'cmmequwp20002bfu45vzqbpdr': {
        name: 'Sansui 32 inch (80 cm) HD Google TV with IPS Display',
        model: 'JSW32HG5',
        summary: 'The Sansui JSW32HG5 is a 32 inch HD Google TV with an IPS panel, HDR10 and Dolby Audio. It runs full Google TV with the Play Store, so you get far more apps than on basic 32 inch sets.',
        bestFor: ['Bedrooms, kitchens and kids’ rooms', 'Hostels, clinics and shops', 'A second TV with full apps'],
        highlights: [
            ['Real Google TV', 'Play Store, Google Assistant and Google Cast built in.'],
            ['IPS panel', 'Good viewing from the side, useful in small rooms.'],
            ['20 W sound', '2 × 10 W speakers with Dolby Audio.'],
            ['Dual-band Wi-Fi', '5 GHz support for steadier streaming.'],
        ],
        specs: [['Screen size', '32 inch (80 cm)'], ['Panel', 'IPS'], ['Resolution', 'HD Ready (1366 × 768)'], ['HDR', 'HDR10, HLG'], ['Refresh rate', '60 Hz'], ['Sound', '2 × 10 W, Dolby Audio, surround sound'], ['Operating system', 'Google TV (Android 14)'], ['Processor', 'A55 quad core, 1.5 GHz'], ['Memory', '1 GB RAM, 8 GB storage'], ['Wi-Fi', '2.4 GHz and 5 GHz'], ['Bluetooth', '5.0'], ['Ports', '2 HDMI, 2 USB, digital audio, mini AV, RF, Ethernet'], ['Apps', 'Netflix, YouTube, Prime Video, Google Play Store']],
        faqs: [
            { q: 'Is HD Ready good enough on a 32 inch TV?', a: 'Yes, for normal bedroom viewing from 5 feet or more. Full HD or 4K becomes noticeable on screens of 43 inches and above.' },
        ],
        keywords: ['Sansui JSW32HG5', 'Sansui 32 inch Google TV', '32 inch smart TV', '32 inch IPS TV', 'TV for bedroom'],
    },
    'cmly0zaq90002ol88ij1vzyrr': {
        name: 'Samsung 55 inch (138 cm) Crystal 4K Ultra HD Smart LED TV',
        summary: 'This Samsung 55 inch Crystal 4K TV runs on Samsung’s own Tizen system with Knox security. Three HDMI ports take a set-top box, soundbar and console, and Anynet+ lets one remote control them.',
        bestFor: ['Medium and large living rooms', 'Families with several devices', 'Easy one-remote control'],
        highlights: [
            ['Crystal Processor 4K', 'Improves the detail of ordinary channels and streams.'],
            ['3 HDMI ports', 'Set-top box, soundbar and gaming console, all connected at once.'],
            ['Tizen smart TV', 'Quick menus and Samsung’s free streaming channels.'],
            ['Anynet+ (HDMI-CEC)', 'Control connected devices with the TV remote.'],
        ],
        specs: [['Screen size', '55 inch (138 cm)'], ['Panel', 'LED, slim design'], ['Resolution', '4K Ultra HD (3840 × 2160)'], ['Processor', 'Crystal Processor 4K'], ['Refresh rate', '50 Hz'], ['Operating system', 'Tizen'], ['Security', 'Samsung Knox'], ['Ports', '3 HDMI, RF in'], ['Device control', 'Anynet+ (HDMI-CEC)']],
        faqs: [
            { q: 'Does this Samsung TV run Android or Tizen?', a: 'It runs Tizen, Samsung’s own system. Popular apps such as YouTube, Netflix and Prime Video are available through Samsung’s app store, not the Google Play Store.' },
        ],
        keywords: ['Samsung 55 inch 4K smart TV', 'Samsung Crystal 4K Ultra HD', 'Samsung Tizen TV 55 inch', '55 inch TV with 3 HDMI', 'Samsung LED TV 138 cm'],
    },
    'cmmeqqg2n0001bfu4m3qfie1y': {
        name: 'Sansui 32 inch (80 cm) QLED Coolita Smart TV with Built-in Soundbar',
        model: 'JSS32CSQLED',
        summary: 'The Sansui JSS32CSQLED brings a QLED display and a built-in soundbar to a 32 inch TV. It gives a small room livelier colour and better sound than most sets this size.',
        bestFor: ['Bedrooms and studio flats', 'People who do not want a separate soundbar', 'Streaming YouTube, Prime Video and JioHotstar'],
        highlights: [
            ['QLED colour at 32 inches', 'Quantum dot colour is rare at this size.'],
            ['Built-in soundbar', 'Dolby Audio sound with no extra box or cable.'],
            ['Coolita OS', 'Light and simple, with the main streaming apps ready.'],
        ],
        specs: [['Screen size', '32 inch (80 cm)'], ['Panel', 'QLED, A+ grade'], ['Resolution', 'HD Ready (1366 × 768)'], ['Refresh rate', '60 Hz'], ['Sound', 'Built-in soundbar, Dolby Audio'], ['Operating system', 'Coolita'], ['Processor', 'Quad core (Amlogic)'], ['Memory', '512 MB RAM, 4 GB storage'], ['Wi-Fi', 'Yes'], ['Apps', 'YouTube, Prime Video, JioHotstar, Sony LIV']],
        faqs: [
            { q: 'Does this Sansui 32 inch QLED TV have Netflix?', a: 'The listed apps are YouTube, Prime Video, JioHotstar and Sony LIV. Netflix is not on the list, so choose the Sansui 32 inch Google TV (JSW32HG5) if you need it.' },
        ],
        keywords: ['Sansui JSS32CSQLED', 'Sansui 32 inch QLED TV', '32 inch TV with soundbar', 'Coolita smart TV'],
    },
    'cmly5dgcw0000s9pgngcxk7ec': {
        name: 'Sansui 32 inch (80 cm) HD LED Smart Google TV',
        model: 'JSW32HG5',
        summary: 'A 32 inch Sansui Google TV with HDR10, HLG and Dolby Audio. Google Assistant and the Google app store make it an easy way to get streaming into a bedroom or small living room.',
        bestFor: ['Bedrooms and small living rooms', 'PG accommodation, clinics and reception areas', 'First smart TV'],
        highlights: [
            ['Google TV', 'Find shows across apps, or just ask Google Assistant.'],
            ['HDR10 and HLG', 'Better contrast on supported video.'],
            ['Noise reduction', 'Cleans up grainy cable and set-top box channels.'],
            ['Dolby Audio', 'Clearer dialogue at normal volume.'],
        ],
        specs: [['Screen size', '32 inch (80 cm)'], ['Panel', 'LED'], ['Resolution', 'HD Ready (1366 × 768)'], ['HDR', 'HDR10, HLG'], ['Refresh rate', '60 Hz'], ['Sound', 'Dolby Audio'], ['Operating system', 'Google TV'], ['Voice control', 'Google Assistant'], ['Picture', 'Noise reduction'], ['Warranty', '2 years on panel']],
        faqs: [
            { q: 'Can I install apps on this 32 inch Sansui TV?', a: 'Yes. It runs Google TV, so you can install apps such as Netflix, YouTube and Prime Video from Google’s app store.' },
        ],
        keywords: ['Sansui 32 inch smart TV', 'Sansui JSW32HG5 price', 'small smart TV', 'TV for PG and hostel'],
    },

    // ───────────────────────── Washing machines ─────────────────────────
    'cmm0oyhrv0000t3yijhjtd9sd': {
        name: 'TG Smart 10 kg Semi-Automatic Top Load Washing Machine',
        summary: 'The TG Smart 10 kg is a twin-tub semi-automatic washing machine for big families and heavy loads such as bedsheets and curtains. It has a dual waterfall rinse, three wash programs and a rust-free body.',
        bestFor: ['Families of 5 or more', 'Bedsheets, curtains and blankets', 'Homes with irregular water supply'],
        highlights: [
            ['10 kg capacity', 'Finish the week’s washing in fewer loads.'],
            ['Dual waterfall', 'Two streams help detergent and rinse water reach every garment.'],
            ['Hydraulic damper', 'Lets the lid close softly.'],
            ['Rust-free body', 'Holds up in wet bathrooms and utility areas.'],
        ],
        specs: [['Capacity', '10 kg'], ['Type', 'Semi-automatic, top load'], ['Wash programs', '3'], ['Water flow', 'Dual waterfall'], ['Lid', 'Hydraulic damper'], ['Stability', 'Balancer technology'], ['Body', 'Rust-free']],
        faqs: [
            { q: 'Who needs a 10 kg semi-automatic washing machine?', a: 'It suits families of five or more, or anyone who washes heavy items at home. Couples and small families are better served by 7–8 kg.' },
        ],
        keywords: ['TG Smart 10kg washing machine', '10 kg semi automatic washing machine', 'washing machine for big family', 'twin tub washing machine', 'washing machine for blankets'],
    },
    'cmlxfvu7p0003of7od9gca164': {
        name: 'Whirlpool Royal Plus 7.5 kg 5 Star Fully Automatic Top Load Washing Machine',
        model: 'Royal Plus 7.5',
        summary: 'The Whirlpool Royal Plus is a 7.5 kg, 5 star fully automatic top loader with 12 wash programs. Its Hard Water Wash program and Zero Pressure Fill technology fit two common Hyderabad problems: borewell water and low tap pressure.',
        bestFor: ['Families of 4–5', 'Borewell and hard-water homes', 'Flats with low water pressure'],
        highlights: [
            ['Hard Water Wash', 'A program made to clean properly in hard water.'],
            ['Zero Pressure Fill', 'Fills the tub faster when tap pressure is low.'],
            ['Spiro Wash', 'A scrubbing wash action for everyday dirt.'],
            ['12 wash programs', 'Settings for daily wear, delicates and heavy loads.'],
        ],
        specs: [['Capacity', '7.5 kg'], ['Type', 'Fully automatic, top load'], ['Star rating', '5 Star'], ['Wash programs', '12'], ['Wash action', 'Spiro Wash'], ['Hard water program', 'Yes'], ['Water fill', 'Zero Pressure Fill']],
        faqs: [
            { q: 'Is the Whirlpool Royal Plus good for borewell water?', a: 'Yes. It has a dedicated Hard Water Wash program. Descaling the machine every month or two will also help it last longer on borewell water.' },
        ],
        keywords: ['Whirlpool Royal Plus 7.5 kg', 'Whirlpool 7.5 kg fully automatic', 'washing machine for hard water', 'washing machine for low water pressure', '5 star top load washing machine'],
    },
    'cmlxfvund0008of7o5o71gnw9': {
        name: 'TG Smart 7.5 kg Semi-Automatic Washing Machine, Grey',
        summary: 'A 7.5 kg TG Smart semi-automatic washing machine with separate wash and spin tubs. It is a simple, low-cost machine for a family of four, and it carries a 12-month warranty.',
        bestFor: ['Families of 3–5', 'Homes without a constant water supply', 'Buyers on a tight budget'],
        highlights: [
            ['7.5 kg capacity', 'Handles daily family washing comfortably.'],
            ['Twin tub', 'Wash one load while another spins.'],
            ['Flexible water use', 'Fill by hand or by pipe, whenever water is available.'],
            ['12-month warranty', 'Backed by TG Smart.'],
        ],
        specs: [['Capacity', '7.5 kg'], ['Type', 'Semi-automatic, twin tub'], ['Colour', 'Grey'], ['Warranty', '12 months']],
        faqs: [
            { q: 'Can a semi-automatic washing machine work without running water?', a: 'Yes. You can fill the wash tub with a bucket, which is why semi-automatic machines suit homes where water comes only at certain hours.' },
        ],
        keywords: ['TG Smart 7.5kg washing machine', '7.5 kg semi automatic washing machine', 'twin tub washing machine price'],
    },
    'cmm0pgxfy0002t3yipy11rafa': {
        name: 'TG Smart 7.5 kg Dual Tub Semi-Automatic Washing Machine, Maroon',
        summary: 'This TG Smart 7.5 kg dual-tub machine keeps things simple: a tough ABS plastic body, a separate air-dry spin tub and a compact size for small utility areas.',
        bestFor: ['Families of 3–5', 'Small bathrooms and balconies', 'First washing machine or rented homes'],
        highlights: [
            ['ABS plastic body', 'Does not rust, and is light enough to move.'],
            ['Dual tub with air dry', 'The spin tub removes most of the water, so clothes dry faster.'],
            ['Compact design', 'Fits narrow utility spaces.'],
        ],
        specs: [['Capacity', '7.5 kg'], ['Type', 'Semi-automatic, dual tub'], ['Body', 'ABS plastic'], ['Drying', 'Spin tub with air dry'], ['Colour', 'White and maroon']],
        faqs: [
            { q: 'Does air dry mean the clothes come out fully dry?', a: 'No. The spin tub removes most of the water and moves air through the clothes, so they come out damp and dry much faster on the line.' },
        ],
        keywords: ['TG Smart 7.5kg semi automatic', 'dual tub washing machine', 'ABS body washing machine', 'cheap washing machine'],
    },
    'cmnbpr3b70000ftrlgpogk98h': {
        name: 'Whirlpool StainWash Pro 7.5 kg 5 Star Top Load Washing Machine with Heater',
        model: 'StainWash Pro 7.5',
        summary: 'The Whirlpool StainWash Pro is a 7.5 kg, 5 star fully automatic top loader with a built-in heater. Warm water loosens oil, curry and collar stains that a cold wash leaves behind.',
        bestFor: ['Families with school-age children', 'Oil and food stains', 'Families of 4–5'],
        highlights: [
            ['In-built heater', 'Warm wash for tough stains without a separate geyser line.'],
            ['Spiro Wash', 'A scrubbing action that works detergent through the fabric.'],
            ['Express Wash', 'A shorter cycle for lightly soiled clothes.'],
            ['Auto Tub Clean', 'Keeps the drum fresh and free of residue.'],
        ],
        specs: [['Capacity', '7.5 kg'], ['Type', 'Fully automatic, top load'], ['Star rating', '5 Star'], ['Heater', 'In-built'], ['Spin speed', '740 rpm'], ['Wash action', 'Spiro Wash'], ['Quick cycle', 'Express Wash'], ['Tub cleaning', 'Auto Tub Clean'], ['Colour', 'Grey']],
        faqs: [
            { q: 'Is a washing machine with an in-built heater worth it?', a: 'Yes, if you often wash oily, food-stained or baby clothes, because warm water removes them better. Warm cycles use more electricity than cold ones, so keep the heater for loads that need it.' },
        ],
        keywords: ['Whirlpool StainWash Pro 7.5 kg', 'washing machine with heater', 'Whirlpool 5 star top load', 'stain removal washing machine', 'warm wash top load'],
    },

    // ───────────────────────── Water dispensers ─────────────────────────
    'cmlxfvuzo000cof7oc9ng8uje': {
        name: 'Blue Star Hot, Cold and Normal Water Dispenser with Refrigerator',
        summary: 'This floor-standing Blue Star dispenser gives hot, cold and normal water from one unit, and has a small refrigerator cabinet at the bottom. It takes a standard water can on top, which makes it a good fit for offices and clinics.',
        bestFor: ['Offices and clinics', 'Shops and showrooms', 'Homes that use 20 litre water cans'],
        highlights: [
            ['Three temperatures', 'Hot for tea, cold for summer, normal for everyone else.'],
            ['Refrigerator cabinet', 'Keeps milk, juice or lunch boxes cool.'],
            ['Floor standing', 'No table or counter needed.'],
        ],
        specs: [['Type', 'Floor-standing, top-loading'], ['Water', 'Hot, cold and normal'], ['Storage', 'Refrigerator cabinet'], ['Water source', 'Water can (bought separately)']],
        faqs: [
            { q: 'Does this Blue Star water dispenser purify water?', a: 'No. It heats and cools water from a can, but does not filter it. Use packaged or already purified water.' },
            { q: 'Is this water dispenser suitable for an office?', a: 'Yes. Hot, cold and normal taps cover tea and drinking water, and the refrigerator cabinet is handy for milk. For larger teams, call us about buying more than one with a GST invoice.' },
        ],
        keywords: ['Blue Star water dispenser', 'hot cold normal water dispenser', 'water dispenser with refrigerator', 'office water dispenser', 'floor standing water dispenser'],
    },
};
