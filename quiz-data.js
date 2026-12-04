/*
  THIS WEEK'S QUIZ. This is the only file to edit for a new week.

  After editing, run:

      node tools/build.mjs

  That checks the questions and writes them into index.html in a
  scrambled form, so the answers cannot be read from the page source.
  Commit both files. This file is not part of the public website
  (see .vercelignore).

  Each question:
    q    the question
    o    the options (2 to 6)
    a    which option is correct, counting from 0. The page shuffles
         the options for every student, so keeping the correct one
         first (a:0) is fine.
    img  optional: a key from QUESTION_IMAGES, shown as a photo
    pic  optional: text shown on a card instead of a photo
         (patterns, sums, codes). Use \n for a new line.
    e    optional: an emoji, shown when there is no photo or it
         fails to load
*/

export const WEEK = {
  theme: "Winter Wonders",
  emoji: "❄️",
  date: "2026-12-05"   // the quiz Saturday, YYYY-MM-DD
};


export const QUESTION_IMAGES = {

  "snowlandscape": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Snow_Scene_at_Shipka_Pass_1.JPG/960px-Snow_Scene_at_Shipka_Pass_1.JPG",
  "snowman": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Huanglong_China_Children-with-almond-eye-snowman-01.jpg/960px-Huanglong_China_Children-with-almond-eye-snowman-01.jpg",
  "penguin": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Pygoscelis_papua_-Nagasaki_Penguin_Aquarium_-swimming_underwater-8a.jpg/960px-Pygoscelis_papua_-Nagasaki_Penguin_Aquarium_-swimming_underwater-8a.jpg",
  "polarbear": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Polar_bear_%28Ursus_maritimus%29_with_its_prey.jpg/960px-Polar_bear_%28Ursus_maritimus%29_with_its_prey.jpg",
  "sweater": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Knitted_Sweater.jpg/960px-Knitted_Sweater.jpg",
  "mittens": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Mittens%2C_pair_%28AM_1994.201-1%29.jpg/960px-Mittens%2C_pair_%28AM_1994.201-1%29.jpg",
  "hotchoc": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Dark_Hot_Chocolate%2C_San_Churro_Leederville%2C_2026_%2801%29.jpg/960px-Dark_Hot_Chocolate%2C_San_Churro_Leederville%2C_2026_%2801%29.jpg",
  "christmastree": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Christmas_tree_sxc_hu.jpg/960px-Christmas_tree_sxc_hu.jpg",
  "ice": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Ice_cubes_openphoto.jpg/960px-Ice_cubes_openphoto.jpg",
  "snowflake": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Snowflake_macro_photography_1.jpg/960px-Snowflake_macro_photography_1.jpg",
  "icecubes": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Ice_cubes_in_a_glass.jpg/960px-Ice_cubes_in_a_glass.jpg",
  "boots": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Winter_Boots_on_a_Snowy_balcony_at_the_Yale_School_of_Architecture%2C_2019.jpg/960px-Winter_Boots_on_a_Snowy_balcony_at_the_Yale_School_of_Architecture%2C_2019.jpg",
  "reindeer": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/20070818-0001-strolling_reindeer.jpg/960px-20070818-0001-strolling_reindeer.jpg",
  "seal": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Harp_seal_whitecoat.jpg/960px-Harp_seal_whitecoat.jpg",
  "fireplace": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Fireplace_3.jpg/960px-Fireplace_3.jpg",
  "soup": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/DFC_3982_A_steaming_bowl_of_homemade_vegetable_soup_garnished_with_chopped_parsley_served_with_a_slice_of_rustic_brown_bread.jpg/960px-DFC_3982_A_steaming_bowl_of_homemade_vegetable_soup_garnished_with_chopped_parsley_served_with_a_slice_of_rustic_brown_bread.jpg",
  "igloo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Aurora_australis_dancing_over_an_LED_illuminated_igloo.jpg/960px-Aurora_australis_dancing_over_an_LED_illuminated_igloo.jpg",
  "snowball": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Snowball_fight_at_China.jpg/960px-Snowball_fight_at_China.jpg",
  "arcticfox": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Arctic_fox_in_the_Russian_Arctic_National_Park%2C_Novaya_Zemlya_2015-1.jpg/960px-Arctic_fox_in_the_Russian_Arctic_National_Park%2C_Novaya_Zemlya_2015-1.jpg",
  "gingerbread": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Gingerbread_house_with_candy.jpg/960px-Gingerbread_house_with_candy.jpg",
  "frozenlake": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Frozen_Lake_Bled.jpg/960px-Frozen_Lake_Bled.jpg",
  "snowyowl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Bubo_scandiacus_-_Karlsruhe_Zoo_01.jpg/960px-Bubo_scandiacus_-_Karlsruhe_Zoo_01.jpg",
  "sled": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Micha%C5%82_Fr%C4%85ckowiak_-_Snow_Sledding_%28cropped%29.jpg/960px-Micha%C5%82_Fr%C4%85ckowiak_-_Snow_Sledding_%28cropped%29.jpg",
  "frost": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Frost_on_the_window_05.jpg/960px-Frost_on_the_window_05.jpg",
  "geese": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Migrating_geese_at_Inchterf_-_geograph.org.uk_-_2032912.jpg/960px-Migrating_geese_at_Inchterf_-_geograph.org.uk_-_2032912.jpg",
  "brownbear": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Kodiak_brown_bear_in_the_snow_%2851941640862%29.jpg/960px-Kodiak_brown_bear_in_the_snow_%2851941640862%29.jpg",
  "pine": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Snowy_pine_in_Brastad_1.jpg/960px-Snowy_pine_in_Brastad_1.jpg",
  "walrus": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Walrus_%28Odobenus_rosmarus%29_on_Svalbard.jpg/960px-Walrus_%28Odobenus_rosmarus%29_on_Svalbard.jpg",
  "bonfire": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Bonfire_night_celebrations_2019.jpg/960px-Bonfire_night_celebrations_2019.jpg",
  "chimney": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Winter_chimneys_with_backlit_smoke.jpg/960px-Winter_chimneys_with_backlit_smoke.jpg",
  "fireworks": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Bratislava_New_Year_Fireworks.jpg/960px-Bratislava_New_Year_Fireworks.jpg",
  "earth": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/The_Earth_seen_from_Apollo_17.jpg/960px-The_Earth_seen_from_Apollo_17.jpg",
  "himalaya": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Thorong_La%2C_Snow%2C_Himalaya%2C_Nepal.jpg/960px-Thorong_La%2C_Snow%2C_Himalaya%2C_Nepal.jpg",
  "fog": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/A_foggy_winter_morning.jpg/960px-A_foggy_winter_morning.jpg",
  "snowleopard": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Snow_leopard_portrait.jpg/960px-Snow_leopard_portrait.jpg",
  "glacier": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Matanuska_Glacier_mouth.jpg/960px-Matanuska_Glacier_mouth.jpg",
  "aurora": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg/960px-Aurora_borealis_over_Eielson_Air_Force_Base%2C_Alaska.jpg",
  "wool": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Wool.jpg/960px-Wool.jpg",
  "skating": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Wild_ice_skating_in_Swan_River%2C_Minnesota.webm/960px-Wild_ice_skating_in_Swan_River%2C_Minnesota.webm.jpg",
  "iceberg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Iceberg_in_the_Arctic_with_its_underside_exposed.jpg/960px-Iceberg_in_the_Arctic_with_its_underside_exposed.jpg",
  "winterforest": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Beech_forest_M%C3%A1tra_in_winter.jpg/960px-Beech_forest_M%C3%A1tra_in_winter.jpg",
  "ski": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Quebec_Sprint_Cross-country_Skiing_World_Cup_2012_%284%29_V2.jpg/960px-Quebec_Sprint_Cross-country_Skiing_World_Cup_2012_%284%29_V2.jpg",
};


export const QUIZZES = {

  "UKG": [

    {img:"snowlandscape",q:"What colour is snow?",o:["Red","Green","White","Black"],a:2,e:"❄️"},
    {img:"snowman",q:"What do we make from snow?",o:["A snowman","A sandcastle","A boat","A kite"],a:0,e:"⛄"},
    {img:"penguin",q:"Which bird lives in the cold snow and cannot fly?",o:["An eagle","A sparrow","A crow","A penguin"],a:3,e:"🐧"},
    {img:"polarbear",q:"Which big white animal lives in the snow?",o:["A tiger","A monkey","A polar bear","A lion"],a:2,e:"🐻‍❄️"},
    {img:"sweater",q:"What do we wear to keep warm in winter?",o:["Sunglasses","A sweater","Shorts","Slippers"],a:1,e:"🧶"},
    {img:"mittens",q:"What keeps our hands warm in the cold?",o:["A watch","A belt","A cap","Mittens"],a:3,e:"🧤"},
    {img:"hotchoc",q:"Which drink keeps us warm on a cold day?",o:["Cold milk","Hot chocolate","Ice lolly","Lemonade"],a:1,e:"☕"},
    {img:"christmastree",q:"Which tree do we decorate at Christmas?",o:["A Christmas tree","A banana tree","A mango tree","A rose plant"],a:0,e:"🎄"},
    {img:"ice",q:"What is ice?",o:["Hot water","Frozen water","Milk","Steam"],a:1,e:"🧊"},
    {img:"snowflake",q:"What falls from the sky in cold places in winter?",o:["Snow","Stones","Sand","Flowers"],a:0,e:"❄️"},
  ],

  "1": [

    {img:"snowflake",q:"What is a snowflake made of?",o:["Sand","Paper","Ice","Cotton"],a:2,e:"❄️"},
    {img:"icecubes",q:"What happens to ice when it gets warm?",o:["It flies away","It melts","It turns green","It grows bigger"],a:1,e:"🧊"},
    {img:"sweater",q:"Why do we wear woollen clothes in winter?",o:["To stay cool","To stay warm","To sleep","To swim"],a:1,e:"🧶"},
    {img:"boots",q:"What do we wear on our feet in the snow?",o:["Sandals","Snow boots","Socks only","Slippers"],a:1,e:"🥾"},
    {img:"reindeer",q:"Which animal pulls Santa's sleigh?",o:["A horse","A dog","A camel","A reindeer"],a:3,e:"🦌"},
    {img:"seal",q:"Which animal swims in icy seas and has thick fur?",o:["A monkey","A lion","A seal","A cow"],a:2,e:"🦭"},
    {img:"fireplace",q:"What keeps a house warm in winter?",o:["A fireplace","A cooler","An ice box","A fan"],a:0,e:"🔥"},
    {img:"soup",q:"Which food is hot and good on a cold day?",o:["Cold drink","Ice cream","Salad","Hot soup"],a:3,e:"🍲"},
    {img:"igloo",q:"What is a house made of blocks of ice called?",o:["An igloo","A hut","A palace","A tent"],a:0,e:"🧊"},
    {img:"snowball",q:"What game do children play in the snow?",o:["Hopscotch","Hide and seek in water","A snowball fight","Kite flying"],a:2,e:"⛄"},
  ],

  "2": [

    {img:"snowlandscape",q:"In which season does it snow in cold countries?",o:["Spring","Summer","Winter","Monsoon"],a:2,e:"❄️"},
    {img:"snowflake",q:"Snowflakes are made of tiny pieces of…",o:["Ice","Cotton","Paper","Glass"],a:0,e:"❄️"},
    {img:"polarbear",q:"Why is a polar bear white?",o:["To swim fast","To fly","To hide in the snow","To look pretty"],a:2,e:"🐻‍❄️"},
    {img:"arcticfox",q:"The Arctic fox changes its fur to which colour in winter?",o:["White","Blue","Green","Red"],a:0,e:"🦊"},
    {img:"penguin",q:"Penguins cannot fly, but they are very good at…",o:["Swimming","Singing","Running","Climbing trees"],a:0,e:"🐧"},
    {img:"mittens",q:"We wear mittens to keep our… warm.",o:["Eyes","Feet","Hands","Head"],a:2,e:"🧤"},
    {img:"gingerbread",q:"Which sweet house is made at Christmas time?",o:["A candy tree","A chocolate river","A biscuit boat","A gingerbread house"],a:3,e:"🍪"},
    {img:"frozenlake",q:"What happens to a lake in very cold winter?",o:["It boils","It turns green","It dries up","It freezes into ice"],a:3,e:"🧊"},
    {img:"snowyowl",q:"Which bird is white and lives in snowy lands?",o:["A crow","A snowy owl","A parrot","A peacock"],a:1,e:"🦉"},
    {img:"sled",q:"What do children ride down a snowy hill?",o:["A boat","A sled","A bicycle","A car"],a:1,e:"🛷"},
  ],

  "3": [

    {img:"snowflake",q:"How many sides does a snowflake have?",o:["Eight","Six","Five","Four"],a:1,e:"❄️"},
    {img:"frost",q:"What is the thin white layer of ice on grass on a cold morning?",o:["Frost","Dew","Rain","Fog"],a:0,e:"🌫️"},
    {img:"geese",q:"Some birds fly to warm places in winter. This is called…",o:["Swimming","Hibernation","Sleeping","Migration"],a:3,e:"🦢"},
    {img:"brownbear",q:"In winter, some bears sleep for many months. This long sleep is called…",o:["Hibernation","Freezing","Dreaming","Migration"],a:0,e:"🐻"},
    {img:"pine",q:"Which tree stays green even in winter?",o:["A banana tree","A papaya tree","A pine tree","A mango tree"],a:2,e:"🌲"},
    {img:"walrus",q:"Which sea animal has long white tusks and thick skin?",o:["A crab","A shark","A walrus","A dolphin"],a:2,e:"🦭"},
    {img:"bonfire",q:"Which festival do people in Punjab celebrate around a bonfire in January?",o:["Diwali","Holi","Baisakhi","Lohri"],a:3,e:"🔥"},
    {img:"chimney",q:"Why does smoke come out of chimneys in winter?",o:["To grow plants","To keep houses warm","To cool houses","To make rain"],a:1,e:"🏠"},
    {img:"fireworks",q:"The first day of a new year is…",o:["1 January","15 August","14 November","25 December"],a:0,e:"🎆"},
    {img:"icecubes",q:"At what temperature does water freeze?",o:["10°C","100°C","0°C","50°C"],a:2,e:"🧊"},
  ],

  "4": [

    {img:"earth",q:"Why do we have seasons like winter and summer?",o:["The Sun moves closer every day","The Earth stops spinning","The Earth is tilted as it goes around the Sun","The Moon changes colour"],a:2,e:"🌍"},
    {q:"In winter, the days are…",o:["Shorter","Longer","Missing","The same as summer"],a:0,e:"🌞"},
    {img:"himalaya",q:"Where in India does it snow in winter?",o:["In Mumbai","In the Himalaya mountains","In the Thar desert","In Kerala"],a:1,e:"🏔️"},
    {img:"fog",q:"On a cold winter morning, the air looks white and misty. This is called…",o:["Rain","Snow","Smoke","Fog"],a:3,e:"🌫️"},
    {img:"frost",q:"Frost forms when water vapour…",o:["Melts","Freezes on cold surfaces","Boils","Flies away"],a:1,e:"❄️"},
    {img:"snowleopard",q:"Which big cat lives in the snowy Himalaya mountains?",o:["A lion","A tiger","A snow leopard","A cheetah"],a:2,e:"🐆"},
    {img:"glacier",q:"A big river of ice moving slowly down a mountain is a…",o:["Waterfall","Cloud","Lake","Glacier"],a:3,e:"🏔️"},
    {img:"aurora",q:"The colourful lights in the night sky near the North Pole are called…",o:["Fireworks","Aurora","Lightning","Rainbow"],a:1,e:"🌌"},
    {img:"wool",q:"Woollen clothes keep us warm because wool traps…",o:["Air","Water","Stones","Light"],a:0,e:"🧶"},
    {img:"skating",q:"What do people wear on their feet to skate on ice?",o:["Slippers","Shoes","Sandals","Ice skates"],a:3,e:"⛸️"},
  ],

  "5": [

    {img:"snowflake",q:"Why does every snowflake have six sides?",o:["Because ice crystals grow in a six-sided pattern","Because clouds are square","Because wind cuts them","Because snow is painted"],a:0,e:"❄️"},
    {img:"ice",q:"Why does ice float on water?",o:["Ice is heavier than water","Ice is lighter than water","Ice is hot","Ice is magnetic"],a:1,e:"🧊"},
    {img:"iceberg",q:"Most of an iceberg is…",o:["On land","On top of the water","Under the water","In the clouds"],a:2,e:"🧊"},
    {img:"glacier",q:"Glaciers are made of…",o:["Snow that has become ice over many years","Rain water","Sea salt","Sand"],a:0,e:"🏔️"},
    {img:"aurora",q:"What makes the northern lights (aurora)?",o:["Clouds on fire","Moonlight on snow","Fireflies","Tiny bits from the Sun hitting the air high above Earth"],a:3,e:"🌌"},
    {img:"winterforest",q:"In winter, many trees lose their leaves to…",o:["Save water and stay alive in the cold","Sleep","Look pretty","Make snow"],a:0,e:"🌲"},
    {img:"seal",q:"Seals stay warm in icy water because of a thick layer of…",o:["Scales","Feathers","Wool","Fat called blubber"],a:3,e:"🦭"},
    {img:"earth",q:"The shortest day of the year in winter is called the winter…",o:["Equinox","Solstice","Eclipse","Festival"],a:1,e:"🌍"},
    {img:"ski",q:"Which sport is played on snow with long flat boards on the feet?",o:["Running","Swimming","Cycling","Skiing"],a:3,e:"⛷️"},
    {img:"hotchoc",q:"Which of these is a warm winter drink?",o:["Lemonade","Ice tea","Hot chocolate","Cold coffee"],a:2,e:"☕"},
  ],

  "6": [

    {img:"earth",q:"Why is it winter in India when it is summer in Australia?",o:["Australia is closer to the Moon","The Earth spins faster","The Earth's tilt points one part of the Earth away from the Sun","The Sun is smaller in winter"],a:2,e:"🌍"},
    {q:"In winter, the Sun's rays fall slanting on the Earth, so they give…",o:["No light","More heat","Less heat","The same heat"],a:2,e:"🌞"},
    {img:"wool",q:"Wool keeps us warm mainly because it traps…",o:["Water","Air, which stops heat escaping","Cold air","Sunlight"],a:1,e:"🧶"},
    {img:"frozenlake",q:"Why does a lake freeze only on the top and not all the way down?",o:["Fish warm the water","Water freezes from the bottom","The Sun heats the bottom","Ice floats and forms a cover"],a:3,e:"🧊"},
    {img:"fog",q:"When you breathe out on a cold day, you can see your breath because…",o:["Your lungs make smoke","The air catches fire","Your breath freezes into snow","The warm water vapour in your breath cools and turns into tiny drops"],a:3,e:"🌫️"},
    {img:"aurora",q:"The aurora happens when charged bits from the Sun hit…",o:["Gases high in the sky","The sea","The clouds","The mountains"],a:0,e:"🌌"},
    {img:"brownbear",q:"During hibernation, a bear's body…",o:["Slows down and uses stored fat","Stays awake","Grows faster","Eats snow"],a:0,e:"🐻"},
    {img:"snowlandscape",q:"Why is snow white?",o:["It is made of milk","It reflects all the colours of sunlight","It is painted white","It has no colour"],a:1,e:"❄️"},
    {img:"boots",q:"Why do people spread salt on icy roads?",o:["Salt makes ice harder","Salt makes the road white","Salt warms the road","Salt melts the ice by lowering the freezing point"],a:3,e:"🥾"},
    {img:"glacier",q:"When glaciers melt, sea levels…",o:["Rise","Fall","Freeze","Stay the same"],a:0,e:"🏔️"},
  ],

  "7": [

    {img:"earth",q:"The winter solstice is the day with the…",o:["Equal day and night","Longest day","No night at all","Shortest day and longest night"],a:3,e:"🌍"},
    {img:"aurora",q:"The aurora is also called the…",o:["Northern lights","Southern rain","Polar ice","Midnight sun"],a:0,e:"🌌"},
    {img:"ice",q:"Water is one of the few things that…",o:["Gets bigger when it freezes","Disappears when it freezes","Gets smaller when it freezes","Boils when it freezes"],a:0,e:"🧊"},
    {img:"frost",q:"Frost is water vapour that changes straight into…",o:["Snow","Steam","Rain","Ice without becoming liquid first"],a:3,e:"❄️"},
    {img:"sweater",q:"A woollen sweater keeps you warm by…",o:["Stopping the wind only","Blocking sunlight","Slowing down heat leaving your body","Making heat"],a:2,e:"🧶"},
    {img:"seal",q:"Blubber helps sea animals by…",o:["Helping them see","Making them lighter","Keeping body heat in, like a blanket","Making them swim faster"],a:2,e:"🦭"},
    {img:"glacier",q:"Icebergs break off from…",o:["Clouds","Volcanoes","Deserts","Glaciers"],a:3,e:"🏔️"},
    {img:"snowflake",q:"Snow looks white because its tiny ice crystals…",o:["Reflect only blue light","Are made of white paint","Scatter sunlight in all directions","Absorb all light"],a:2,e:"❄️"},
    {img:"boots",q:"Salt on an icy road works because salt water freezes at a…",o:["Boiling temperature","Lower temperature than pure water","Higher temperature","The same temperature"],a:1,e:"🥾"},
    {img:"geese",q:"Birds migrate in winter mainly to find…",o:["New nests","Food and warmer weather","Friends","Snow"],a:1,e:"🦢"},
  ],

  "8": [

    {img:"icecubes",q:"Which of these freezes first on a cold night?",o:["A shallow puddle","A deep lake","A river","The sea"],a:0,e:"🧊"},
    {img:"snowflake",q:"The six-sided shape of snowflakes comes from the way…",o:["Wind shapes them","Water molecules join together when they freeze","Clouds press them","Sunlight cuts them"],a:1,e:"❄️"},
    {img:"aurora",q:"The charged particles that cause the aurora come from…",o:["The stars","The Earth","The Moon","The Sun"],a:3,e:"🌌"},
    {img:"fog",q:"The white cloud you see when you breathe out in winter is made of…",o:["Tiny water droplets","Smoke","Dust","Ice cubes"],a:0,e:"🌫️"},
    {img:"glacier",q:"Sea level rises when glaciers melt because the meltwater…",o:["Freezes again","Flows into the oceans","Sinks into the ground","Evaporates at once"],a:1,e:"🏔️"},
    {img:"sweater",q:"Why do two thin sweaters keep you warmer than one thick one?",o:["Two sweaters make heat","One sweater is too heavy","The colour changes","Air trapped between the layers stops heat escaping"],a:3,e:"🧶"},
    {img:"ice",q:"An ice cube floats with most of it under water because…",o:["Ice is heavier than water","Ice is hollow","Water pushes it down","Ice is only a little less dense than water"],a:3,e:"🧊"},
    {img:"aurora",q:"During the polar night in the far north, the Sun…",o:["Sets every hour","Shines all day","Does not rise for many days","Turns blue"],a:2,e:"🌌"},
    {img:"brownbear",q:"A hibernating bear lives on fat stored in its body because…",o:["It is lazy","It is ill","It cannot find food in winter","It likes sleeping"],a:2,e:"🐻"},
    {img:"snowleopard",q:"Which of these is a true winter adaptation of animals?",o:["Thin skin","Thick fur and a layer of fat","Bright colours","Sleeping in water"],a:1,e:"🐆"},
  ],
};
