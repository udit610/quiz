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
  theme: "Animals and Nature Around Us",
  emoji: "🦁",
  date: "2026-12-12"   // the quiz Saturday, YYYY-MM-DD
};


export const QUESTION_IMAGES = {
  "dog": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/D%C3%BClmen%2C_Hausd%C3%BClmen%2C_Golden_Retriever_--_2022_--_5945.jpg/960px-D%C3%BClmen%2C_Hausd%C3%BClmen%2C_Golden_Retriever_--_2022_--_5945.jpg",
  "cat": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg",
  "cow": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/A_Cow_Grazing_Nonchalantly_in_a_Field_of_Wildflowers.jpg/960px-A_Cow_Grazing_Nonchalantly_in_a_Field_of_Wildflowers.jpg",
  "elephant": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/African_bush_elephants_%28Loxodonta_africana%29_female_with_six-week-old_baby.jpg/960px-African_bush_elephants_%28Loxodonta_africana%29_female_with_six-week-old_baby.jpg",
  "sparrow": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/House_sparrow_male_in_Prospect_Park_%2853532%29.jpg/960px-House_sparrow_male_in_Prospect_Park_%2853532%29.jpg",
  "fish": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Seattle_Aquarium_093_-_Tropical_Pacific_-_clownfish_and_sea_anemone_%2815785934434%29.jpg/960px-Seattle_Aquarium_093_-_Tropical_Pacific_-_clownfish_and_sea_anemone_%2815785934434%29.jpg",
  "mango": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Mangos_-_single_and_halved.jpg/960px-Mangos_-_single_and_halved.jpg",
  "sunflower": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Sunflower_head_2026_G1.jpg/960px-Sunflower_head_2026_G1.jpg",
  "rabbit": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Lapin_blanc.jpg/960px-Lapin_blanc.jpg",
  "rain": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Dark_rain_clouds_departing_over_Brofjorden.jpg/960px-Dark_rain_clouds_departing_over_Brofjorden.jpg",
  "hen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Hen_with_chicks%2C_Raisen_district%2C_MP%2C_India.jpg/960px-Hen_with_chicks%2C_Raisen_district%2C_MP%2C_India.jpg",
  "duck": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Anas_platyrhynchos_male_female.jpg/960px-Anas_platyrhynchos_male_female.jpg",
  "monkey": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Macaque_India_3.jpg/960px-Macaque_India_3.jpg",
  "bee": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/European_honey_bee_extracts_nectar.jpg/960px-European_honey_bee_extracts_nectar.jpg",
  "butterfly": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Monarch_Butterfly_Before_Wings_Inflated_7234.jpg/960px-Monarch_Butterfly_Before_Wings_Inflated_7234.jpg",
  "frog": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Golden-eyed_tree_frog_%28Agalychnis_annae%29.jpg/960px-Golden-eyed_tree_frog_%28Agalychnis_annae%29.jpg",
  "lion": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/002_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg/960px-002_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg",
  "plant": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Seedling_in_soil.jpg/960px-Seedling_in_soil.jpg",
  "peacock": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Pavo_cristatus_Phasianidae.jpg/960px-Pavo_cristatus_Phasianidae.jpg",
  "tiger": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Bengal_tiger_%28Panthera_tigris_tigris%29_female_3.jpg/960px-Bengal_tiger_%28Panthera_tigris_tigris%29_female_3.jpg",
  "camel": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Dromedary_in_Thar_desert.jpg/960px-Dromedary_in_Thar_desert.jpg",
  "ostrich": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Struthio_camelus_portrait_Whipsnade_Zoo.jpg/960px-Struthio_camelus_portrait_Whipsnade_Zoo.jpg",
  "spider": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Spider_web_Luc_Viatour.jpg/960px-Spider_web_Luc_Viatour.jpg",
  "ant": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Close-up_photograph_of_Oecophylla_smaragdina_%28Red_weaver_ant%29.jpg/960px-Close-up_photograph_of_Oecophylla_smaragdina_%28Red_weaver_ant%29.jpg",
  "owl": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Tyto_alba_%28Scopoli%2C_1769%29.jpg/960px-Tyto_alba_%28Scopoli%2C_1769%29.jpg",
  "snake": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/086_Wild_Grass_snake_at_Lake_Geneva_Photo_by_Giles_Laurent.jpg/960px-086_Wild_Grass_snake_at_Lake_Geneva_Photo_by_Giles_Laurent.jpg",
  "turtle": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Hawaii_turtle_2.JPG/960px-Hawaii_turtle_2.JPG",
  "seed": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Persea_americana_seedling_%28sprout_emerging_from_seed%29.jpg/960px-Persea_americana_seedling_%28sprout_emerging_from_seed%29.jpg",
  "leaf": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Leaf_1_web.jpg/960px-Leaf_1_web.jpg",
  "earthworm": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Aporrectodea_rosea_%28Gelderland%2C_Netherlands%29.jpg/960px-Aporrectodea_rosea_%28Gelderland%2C_Netherlands%29.jpg",
  "bear": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Brown_bear_%28Ursus_arctos_arctos%29_running.jpg/960px-Brown_bear_%28Ursus_arctos_arctos%29_running.jpg",
  "forest": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Spring_forest_Yyteri_3.jpg/960px-Spring_forest_Yyteri_3.jpg",
  "caterpillar": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Monarch_Caterpillar_%2854763532126%29.jpg/960px-Monarch_Caterpillar_%2854763532126%29.jpg",
  "tree": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Oak_tree_with_memorial_bench%2C_Croxley_Green%2C_Herts_%28Nov%29.jpg/960px-Oak_tree_with_memorial_bench%2C_Croxley_Green%2C_Herts_%28Nov%29.jpg",
  "river": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/A_Flowing_River_in_a_Forest_in_Northern_Ghana.jpg/960px-A_Flowing_River_in_a_Forest_in_Northern_Ghana.jpg",
  "bat": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Fruit_bat_hanging_from_tree_branch_in_city.jpg/960px-Fruit_bat_hanging_from_tree_branch_in_city.jpg",
  "chameleon": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Montagne_d%27Ambre_leaf_chameleon_%28Brookesia_tuberculata%29_male_2.jpg/960px-Montagne_d%27Ambre_leaf_chameleon_%28Brookesia_tuberculata%29_male_2.jpg",
  "grass": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Blond_and_green_rice_fields.jpg/960px-Blond_and_green_rice_fields.jpg",
  "mushroom": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/False_Parasol_mushroom_in_Kings_Forest%2C_Suffolk.jpg/960px-False_Parasol_mushroom_in_Kings_Forest%2C_Suffolk.jpg",
  "mangrove": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Havelock_Island%2C_Mangrove_tree_on_the_beach%2C_Andaman_Islands.jpg/960px-Havelock_Island%2C_Mangrove_tree_on_the_beach%2C_Andaman_Islands.jpg",
  "geese": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Migrating_geese_at_Inchterf_-_geograph.org.uk_-_2032912.jpg/960px-Migrating_geese_at_Inchterf_-_geograph.org.uk_-_2032912.jpg",
  "roots": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Exposed_tree_roots_and_trunks_in_a_park%2C_Dhaka.jpg/960px-Exposed_tree_roots_and_trunks_in_a_park%2C_Dhaka.jpg",
  "wetland": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Migratory_birds_at_Ropar_Wetland%2C_Feb_2020_04.jpg/960px-Migratory_birds_at_Ropar_Wetland%2C_Feb_2020_04.jpg",
  "rainforest": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Cheow_Lan_Lake%2C_Rainforest%2C_Khao_Sok%2C_Thailand.jpg/960px-Cheow_Lan_Lake%2C_Rainforest%2C_Khao_Sok%2C_Thailand.jpg",
  "cactus": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Carnegiea_gigantea_or_Sahuaro_or_Saguaro.jpg/960px-Carnegiea_gigantea_or_Sahuaro_or_Saguaro.jpg",
  "plastic": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Plastic_waste_6.jpg/960px-Plastic_waste_6.jpg",
  "gir": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Portrait_of_an_Asiatic_lion_at_Gir_National_Park_02.jpg/960px-Portrait_of_an_Asiatic_lion_at_Gir_National_Park_02.jpg",
  "fox": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Alaska_Red_Fox_%28Vulpes_vulpes%29.jpg/960px-Alaska_Red_Fox_%28Vulpes_vulpes%29.jpg",
  "lizard": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Bosc%27s_fringe-toed_lizard_%28Acanthodactylus_boskianus_asper%29_juvenile.jpg/960px-Bosc%27s_fringe-toed_lizard_%28Acanthodactylus_boskianus_asper%29_juvenile.jpg",
  "whale": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Humpback_whale_%28Megaptera_novaeangliae%29_calf_Moorea_2.jpg/960px-Humpback_whale_%28Megaptera_novaeangliae%29_calf_Moorea_2.jpg",
  "clouds": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Cirrus_uncinus_clouds_in_the_morning_sky.jpg/960px-Cirrus_uncinus_clouds_in_the_morning_sky.jpg",
  "soil": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Child_hand_are_holding_black_garden_soil_in_closeup.jpg/960px-Child_hand_are_holding_black_garden_soil_in_closeup.jpg",
  "squirrel": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Indian_giant_squirrel_in_Kuldiha_Wildlife_Sanctuary_March_2025_by_Tisha_Mukherjee_01.jpg/960px-Indian_giant_squirrel_in_Kuldiha_Wildlife_Sanctuary_March_2025_by_Tisha_Mukherjee_01.jpg",
  "sun": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Sunshine_in_mountain_valleys_%28India%2C_2015%29.jpg/960px-Sunshine_in_mountain_valleys_%28India%2C_2015%29.jpg",
  "coral": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/IMG_Coral_reef_fish.jpg/960px-IMG_Coral_reef_fish.jpg",
  "legume": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Horseweed_Plant_Growing_in_a_Soybean_Field.JPG/960px-Horseweed_Plant_Growing_in_a_Soybean_Field.JPG",
  "panda": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Ailuropoda_melanoleuca_%28Panda_g%C3%A9ant%29_-_445.jpg/960px-Ailuropoda_melanoleuca_%28Panda_g%C3%A9ant%29_-_445.jpg",
  "watershed": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/ARG-2016-Aerial-Tierra_del_Fuego_%28Ushuaia%29%E2%80%93Valle_Carbajal_01.jpg/960px-ARG-2016-Aerial-Tierra_del_Fuego_%28Ushuaia%29%E2%80%93Valle_Carbajal_01.jpg",
  "giraffe": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Three_giraffes_01.jpg/960px-Three_giraffes_01.jpg",
  "algae": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Pond_covered_with_green_algae_-_geograph.org.uk_-_2371127.jpg/960px-Pond_covered_with_green_algae_-_geograph.org.uk_-_2371127.jpg",
  "wolf": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Front_view_of_a_resting_Canis_lupus_ssp.jpg/960px-Front_view_of_a_resting_Canis_lupus_ssp.jpg",
  "bamboo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Bamboo_Forest%2C_Arashiyama%2C_Kyoto%2C_Japan.jpg/960px-Bamboo_Forest%2C_Arashiyama%2C_Kyoto%2C_Japan.jpg",
  "mountain": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Zagedan_Lakes%2C_Mountain_cirque%2C_Caucasus_Mountains.jpg/960px-Zagedan_Lakes%2C_Mountain_cirque%2C_Caucasus_Mountains.jpg",
};


export const QUIZZES = {

  "UKG": [

    {img:"dog",q:"Which animal says bow-wow?",o:["A cat", "A cow", "A dog", "A duck"],a:2,e:"🐶"},
    {img:"cat",q:"Which animal says meow?",o:["A cat", "A dog", "A hen", "A frog"],a:0,e:"🐱"},
    {img:"cow",q:"Which animal gives us milk?",o:["A tiger", "A monkey", "A snake", "A cow"],a:3,e:"🐄"},
    {img:"elephant",q:"Which animal has a long trunk?",o:["A rabbit", "An elephant", "A goat", "A pigeon"],a:1,e:"🐘"},
    {img:"sparrow",q:"Which of these can fly?",o:["A fish", "A frog", "A sparrow", "A turtle"],a:2,e:"🐦"},
    {img:"fish",q:"Where does a fish live?",o:["In water", "In a nest", "On a tree", "In a burrow"],a:0,e:"🐠"},
    {img:"mango",q:"Which fruit grows on a mango tree?",o:["An apple", "A mango", "A banana", "Grapes"],a:1,e:"🥭"},
    {img:"sunflower",q:"Which flower is big and yellow and faces the sun?",o:["A rose", "A lotus", "A marigold", "A sunflower"],a:3,e:"🌻"},
    {img:"rabbit",q:"Which animal has long ears and hops?",o:["An elephant", "A cow", "A rabbit", "A duck"],a:2,e:"🐰"},
    {img:"rain",q:"Rain falls from…",o:["Trees", "Clouds", "Mountains", "The sea floor"],a:1,e:"🌧️"},
  ],

  "1": [

    {img:"hen",q:"Which bird lays eggs on a farm?",o:["A peacock", "A hen", "An owl", "A crow"],a:1,e:"🐔"},
    {img:"duck",q:"Which bird swims in a pond and says quack?",o:["A sparrow", "A parrot", "A duck", "An eagle"],a:2,e:"🦆"},
    {img:"monkey",q:"Which animal climbs trees and loves bananas?",o:["A monkey", "A cow", "A fish", "A turtle"],a:0,e:"🐒"},
    {img:"bee",q:"Which insect makes honey?",o:["An ant", "A butterfly", "A spider", "A bee"],a:3,e:"🐝"},
    {img:"butterfly",q:"Which insect has colourful wings and visits flowers?",o:["A bee", "A butterfly", "An ant", "A snail"],a:1,e:"🦋"},
    {img:"frog",q:"Which animal jumps and lives near water?",o:["A lion", "A horse", "A frog", "A goat"],a:2,e:"🐸"},
    {img:"lion",q:"Which animal roars and is called the king of the jungle?",o:["A lion", "A tiger", "A deer", "A zebra"],a:0,e:"🦁"},
    {img:"plant",q:"What does a small plant need to grow?",o:["Only darkness", "Sand only", "Ice", "Water and sunlight"],a:3,e:"🌱"},
    {img:"peacock",q:"Which is the national bird of India?",o:["The crow", "The pigeon", "The peacock", "The owl"],a:2,e:"🦚"},
    {img:"tiger",q:"Which animal has orange fur with black stripes?",o:["A lion", "A tiger", "A deer", "A monkey"],a:1,e:"🐅"},
  ],

  "2": [

    {img:"camel",q:"Which animal is called the ship of the desert?",o:["A camel", "A horse", "An elephant", "A cow"],a:0,e:"🐪"},
    {img:"ostrich",q:"Which is the biggest bird, but it cannot fly?",o:["A sparrow", "A duck", "An ostrich", "A peacock"],a:2,e:"🦩"},
    {img:"spider",q:"How many legs does a spider have?",o:["Six", "Eight", "Four", "Ten"],a:1,e:"🕷️"},
    {img:"ant",q:"Which tiny insect carries food and lives in a colony?",o:["A bee", "A butterfly", "A frog", "An ant"],a:3,e:"🐜"},
    {img:"owl",q:"Which bird is awake at night?",o:["A hen", "A duck", "An owl", "A pigeon"],a:2,e:"🦉"},
    {img:"snake",q:"Which animal has no legs and slithers?",o:["A snake", "A lizard", "A frog", "A turtle"],a:0,e:"🐍"},
    {img:"turtle",q:"Which animal carries a hard shell on its back?",o:["A snail", "A turtle", "A crab", "A fish"],a:1,e:"🐢"},
    {img:"seed",q:"A seed grows into…",o:["A stone", "An animal", "A cloud", "A plant"],a:3,e:"🌱"},
    {img:"leaf",q:"Which part of a plant is usually green and flat?",o:["The leaf", "The root", "The seed", "The bark"],a:0,e:"🍃"},
    {img:"earthworm",q:"Which small animal lives in soil and helps it stay healthy?",o:["A bee", "A spider", "An earthworm", "A butterfly"],a:2,e:"🪱"},
  ],

  "3": [

    {img:"leaf",q:"Plants make their own food using sunlight. This is called…",o:["Digestion", "Hibernation", "Photosynthesis", "Migration"],a:2,e:"🍃"},
    {img:"cow",q:"An animal that eats only plants is called a…",o:["Carnivore", "Herbivore", "Omnivore", "Predator"],a:1,e:"🐄"},
    {img:"lion",q:"An animal that eats other animals is called a…",o:["Carnivore", "Herbivore", "Producer", "Decomposer"],a:0,e:"🦁"},
    {img:"bear",q:"An animal that eats both plants and animals is called an…",o:["Herbivore", "Carnivore", "Insect", "Omnivore"],a:3,e:"🐻"},
    {img:"forest",q:"The natural home of an animal or plant is its…",o:["Nest", "Habitat", "Cage", "Farm"],a:1,e:"🌳"},
    {img:"frog",q:"A baby frog is called a…",o:["Cub", "Chick", "Tadpole", "Calf"],a:2,e:"🐸"},
    {img:"caterpillar",q:"A caterpillar grows up to become a…",o:["Bee", "Ant", "Spider", "Butterfly"],a:3,e:"🐛"},
    {img:"tree",q:"Trees give us which gas to breathe?",o:["Oxygen", "Carbon dioxide", "Smoke", "Steam"],a:0,e:"🌳"},
    {img:"river",q:"Rainwater collects and flows in…",o:["Deserts only", "Clouds only", "Rivers and lakes", "Rocks"],a:2,e:"🏞️"},
    {img:"bee",q:"Bees help flowers make seeds by carrying…",o:["Water", "Pollen", "Soil", "Leaves"],a:1,e:"🐝"},
  ],

  "4": [

    {img:"camel",q:"A camel's hump helps it in the desert because it stores…",o:["Water in a bottle", "Fat", "Food for babies", "Sand"],a:1,e:"🐪"},
    {img:"bat",q:"Animals that are active at night are called…",o:["Nocturnal", "Diurnal", "Aquatic", "Herbivores"],a:0,e:"🦇"},
    {img:"chameleon",q:"A chameleon can change its colour to…",o:["Fly faster", "Swim deeper", "Hide from enemies", "Make food"],a:2,e:"🦎"},
    {img:"grass",q:"In a food chain, grass is eaten by a rabbit, and the rabbit may be eaten by a…",o:["Cow", "Deer", "Goat", "Fox"],a:3,e:"🌿"},
    {img:"mushroom",q:"Dead leaves and wood are broken down by…",o:["Fungi and bacteria", "Birds", "Fish", "Trees"],a:0,e:"🍄"},
    {img:"mangrove",q:"Mangrove trees grow well in…",o:["Dry desert sand", "Salty coastal water", "Snow", "Deep ocean"],a:1,e:"🌿"},
    {img:"geese",q:"Birds flying to warmer places in winter is called…",o:["Hibernation", "Pollination", "Migration", "Camouflage"],a:2,e:"🦢"},
    {img:"tiger",q:"An animal in danger of disappearing forever is called…",o:["Extinct", "Domestic", "Nocturnal", "Endangered"],a:3,e:"🐅"},
    {img:"roots",q:"Which part of a plant absorbs water from the soil?",o:["The flower", "The roots", "The leaf", "The fruit"],a:1,e:"🌳"},
    {img:"forest",q:"Tree roots help the soil by…",o:["Holding it in place", "Making it dry", "Turning it to sand", "Blocking rain"],a:0,e:"🌳"},
  ],

  "5": [

    {img:"wetland",q:"An ecosystem is…",o:["Living things and their surroundings together", "Only animals", "Only water", "A zoo"],a:0,e:"🦆"},
    {img:"grass",q:"In a food chain, plants are called…",o:["Consumers", "Producers", "Decomposers", "Predators"],a:1,e:"🌿"},
    {img:"bee",q:"Pollination means…",o:["Seeds falling to the ground", "Leaves falling in autumn", "Pollen moving from flower to flower", "Rain falling on flowers"],a:2,e:"🐝"},
    {img:"rainforest",q:"Biodiversity means…",o:["The number of zoos", "Rain in a forest", "Animals in a cage", "The variety of living things in a place"],a:3,e:"🌴"},
    {img:"wetland",q:"Wetlands help people by…",o:["Making plastic", "Drying rivers", "Cleaning water and controlling floods", "Blocking rain"],a:2,e:"🦆"},
    {img:"cactus",q:"A cactus survives in a desert because it…",o:["Has very big leaves", "Stores water in its thick stem", "Lives in snow", "Drinks sea water"],a:1,e:"🌵"},
    {img:"rainforest",q:"Rainforests are special because they…",o:["Get lots of rain and have many species", "Have no trees", "Are always frozen", "Have only one animal"],a:0,e:"🌴"},
    {img:"forest",q:"Plants take in which gas from the air?",o:["Oxygen", "Smoke", "Helium", "Carbon dioxide"],a:3,e:"🌳"},
    {img:"plastic",q:"Plastic waste in rivers and seas is harmful because…",o:["It makes water clean", "Animals can eat it or get trapped in it", "Fish build homes from it safely", "It turns into food"],a:1,e:"🛍️"},
    {img:"gir",q:"Asiatic lions in India are found in the wild in…",o:["The Thar desert", "The Sundarbans", "Gir National Park, Gujarat", "Ladakh"],a:2,e:"🦁"},
  ],

  "6": [

    {img:"forest",q:"Cutting down large areas of forest is called…",o:["Pollination", "Migration", "Deforestation", "Irrigation"],a:2,e:"🌳"},
    {img:"fox",q:"A food web is…",o:["A spider's web", "A net for catching fish", "A list of farm animals", "Many food chains linked together"],a:3,e:"🦊"},
    {img:"fish",q:"Fish breathe underwater using…",o:["Lungs", "Gills", "Skin only", "Fins"],a:1,e:"🐠"},
    {img:"frog",q:"Frogs are amphibians because they…",o:["Live both in water and on land", "Only fly", "Only live in deserts", "Lay eggs in nests on trees"],a:0,e:"🐸"},
    {img:"lizard",q:"Snakes and lizards are…",o:["Mammals", "Amphibians", "Reptiles", "Birds"],a:2,e:"🦎"},
    {img:"whale",q:"A whale is a mammal because it…",o:["Lays eggs on land", "Feeds its babies with milk", "Has feathers", "Lives only in rivers"],a:1,e:"🐳"},
    {img:"leaf",q:"Photosynthesis needs sunlight, water and…",o:["Sand", "Plastic", "Salt", "Carbon dioxide"],a:3,e:"🍃"},
    {img:"clouds",q:"Water rising as vapour from lakes and seas is called…",o:["Evaporation", "Condensation", "Precipitation", "Collection"],a:0,e:"☁️"},
    {img:"soil",q:"The top layer of soil is important because it…",o:["Is made of plastic", "Is rich in nutrients for plants", "Has no living things", "Is always frozen"],a:1,e:"🌱"},
    {img:"squirrel",q:"A species brought from another place that harms native species is called…",o:["An endangered species", "A producer", "An invasive species", "A decomposer"],a:2,e:"🐿️"},
  ],

  "7": [

    {img:"bee",q:"Bees and flowers help each other. This kind of relationship is called…",o:["Predation", "Mutualism", "Competition only", "Parasitism"],a:1,e:"🐝"},
    {img:"lion",q:"Predators help an ecosystem by…",o:["Eating all plants", "Stopping rain", "Keeping prey animal numbers in balance", "Making soil dry"],a:2,e:"🦁"},
    {img:"sun",q:"Weather is about a short time, but climate is about…",o:["One rainy day", "Today's temperature only", "One storm", "The usual weather over many years"],a:3,e:"☀️"},
    {img:"clouds",q:"Greenhouse gases in the air…",o:["Trap heat around the Earth", "Make the Earth colder always", "Block all sunlight", "Turn into rain"],a:0,e:"🌍"},
    {img:"coral",q:"Coral reefs turn white and get damaged when sea water becomes…",o:["Too cold", "Too warm", "Too salty only", "Too deep"],a:1,e:"🪸"},
    {img:"mangrove",q:"Mangroves protect villages near the coast from…",o:["Snowfall", "Earthquakes only", "Volcanoes", "Storms and big waves"],a:3,e:"🌿"},
    {img:"legume",q:"Plants like peas and beans help soil by adding…",o:["Plastic", "Salt", "Nitrogen", "Sand"],a:2,e:"🌱"},
    {img:"panda",q:"An extinct species is one that…",o:["No longer exists anywhere", "Is very common", "Lives in a zoo", "Sleeps in winter"],a:0,e:"🐼"},
    {img:"chameleon",q:"Blending in with surroundings to hide is called…",o:["Migration", "Pollination", "Camouflage", "Hibernation"],a:2,e:"🦎"},
    {img:"watershed",q:"A watershed is land where rainwater drains into…",o:["Different oceans only", "The same river or lake", "Underground caves only", "The sky"],a:1,e:"🏞️"},
  ],

  "8": [

    {img:"bee",q:"Pollination by bees is an example of…",o:["An ecosystem service", "Deforestation", "Erosion", "Extinction"],a:0,e:"🐝"},
    {img:"forest",q:"Forests act as carbon sinks because they…",o:["Release plastic", "Block sunlight", "Store carbon in trees and soil", "Make carbon disappear"],a:2,e:"🌳"},
    {img:"forest",q:"The biggest cause of species loss today is…",o:["Too many zoos", "Loss of habitat", "Animals sleeping", "Rainfall"],a:1,e:"🌳"},
    {img:"giraffe",q:"An adaptation is a feature that helps an organism…",o:["Change the weather", "Live forever", "Avoid all predators", "Survive and reproduce in its habitat"],a:3,e:"🦒"},
    {img:"algae",q:"Too many nutrients in a pond can cause…",o:["Algae to grow too much and use up oxygen", "Fish to grow wings", "Water to freeze", "Plants to stop growing"],a:0,e:"🌿"},
    {img:"wolf",q:"A keystone species is one that…",o:["Is the biggest animal", "Has a very big effect on its whole ecosystem", "Lives alone", "Eats only plants"],a:1,e:"🐺"},
    {img:"plastic",q:"Your ecological footprint measures…",o:["Your shoe size in soil", "How far you walk in a forest", "How much of nature's resources you use", "The number of trees you plant"],a:2,e:"♻️"},
    {img:"bamboo",q:"Using nature in a way that meets our needs without harming the future is called…",o:["Deforestation", "Overfishing", "Pollution", "Sustainable use"],a:3,e:"🎋"},
    {img:"wetland",q:"Wetlands help fight climate change because they…",o:["Release smoke", "Dry up rivers", "Store carbon and control floods", "Block rain clouds"],a:2,e:"🦆"},
    {img:"mountain",q:"As climate warms, many animals may need to…",o:["Move to cooler places or change their habits", "Stop eating", "Grow feathers", "Live underground forever"],a:0,e:"⛰️"},
  ],
};
