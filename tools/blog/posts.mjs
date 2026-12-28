// Every blog post, newest first. The words are in posts/<slug>.html. Then npm run build:blog
// slug: the end of its address, the same as on the old site, so Google and old links still find it
// search: the title and the lines Google shows. photo: [file, description, width, height]
export const POSTS = [
    {
        slug: "fresh", date: "2026-11-01", title: "Why Does Fresh, Never-Frozen Meat Make a Difference?",
        search: ["Why Does Fresh, Never-Frozen Meat Make a Difference?", "Our products are shipped fresh rather than frozen. See how that protects the taste, texture and quality of Hippey’s meats."],
        photo: ["/assets/photos/finished-rings.webp", "Smoked ring bologna hanging on a rack", 1000, 633],
    },
    {
        slug: "charcuterie-board", date: "2026-10-01", title: "How Can You Build a Fall Charcuterie Board with Ring Bologna?",
        search: ["How Can You Build a Fall Charcuterie Board with Ring Bologna", "Build a fall charcuterie board around familiar foods: smoky ring bologna, local cheese, crisp apples, pretzels and a good mustard."],
        photo: ["/assets/areas/big-board.webp", "A board of sliced bologna, cheese and vegetables", 1000, 750],
    },
    {
        slug: "meat-sticks-3", date: "2026-09-01", title: "Back-to-School Snacks Made Easy with Denver Meat Co. Meat Sticks",
        search: ["Meat Sticks: Back-to-School Snacks Made Easy", "Denver Meat Co. makes snack time simple with hardwood smoked meat sticks that deliver bold flavor in every bite."],
        photo: ["/assets/photos/sticks-jar.webp", "Meat sticks standing in a glass jar", 900, 712],
    },
    {
        slug: "pool-party", date: "2026-08-01", title: "Hosting a Pool Party? Easy Grill Recipes Everyone Will Love",
        search: ["Hosting a Pool Party? Easy Grill Recipes Everyone Will Love", "August is prime time for a pool party. Five easy ways to top a Hippey’s frank, from the BLT Dog to the Korean Dog."],
        photo: ["/assets/photos/franks-on-the-fire.webp", "Hippey’s franks cooking over hot coals", 1200, 800],
    },
    {
        slug: "road-trip", date: "2026-07-01", title: "Road Trip Ready: Why Meat Sticks Are the Perfect Summer Snack",
        search: ["Road Trip Ready: Why Meat Sticks Are a Perfect Summer Snack", "July is road trip season. Meat sticks are easy to pack, filling and ready to eat on the way to the mountains, the lake or a ballgame."],
        photo: ["/assets/photos/meat-sticks-tailgate.webp", "Hippey’s meat sticks on a truck tailgate at dusk", 1200, 800],
    },
    {
        slug: "snack", date: "2026-06-01", title: "Summer Snack Ideas: Making the Most of Meat Sticks and Frankfurters",
        search: ["Summer Snack Ideas: Make the Most of Meat Sticks and Franks", "Whether you’re packing a cooler for the lake, hosting a cookout, or looking for easy grab-and-go snacks, meat sticks and frankfurters make entertaining simple."],
        photo: ["/assets/areas/dogs-on-plates.webp", "Hot dogs with mustard and relish on plates", 1000, 750],
    },
    {
        slug: "memorial-day-2", date: "2026-05-01", title: "Hosting a Memorial Day Cookout: Meat Tips for a Perfect Celebration",
        search: ["Hosting a Memorial Day Cookout: Meat Tips for a Perfect Day", "Memorial Day weekend marks the unofficial start of summer, and that means it’s time to fire up the grill."],
        photo: ["/assets/photos/franks-on-the-grill.webp", "Sausages, kebabs and chicken skewers on a grill", 500, 500],
    },
    {
        slug: "spring-bbq", date: "2026-04-01", title: "Spring BBQ Essentials: Choosing the Best Meats for Your Grill",
        search: ["Spring BBQ Essentials: Choosing the Best Meats for the Grill", "The snow has melted, the days are getting longer, and spring is finally here in Denver, PA. For many of us, that means one thing—BBQ season!"],
        photo: ["/assets/blog/grilled-franks.webp", "Franks with char marks on a grill", 1200, 800],
    },
    {
        slug: "grilling", date: "2026-03-01", title: "Spring Into Grilling Season with Denver Meat Co.",
        search: ["Spring Into Grilling Season 2026 with Denver Meat Co.", "Whether you’re grilling frankfurters, slicing up ring bologna for sandwiches, or serving meat sticks, your guests will notice the difference quality makes."],
        photo: ["/assets/photos/table-spread.webp", "Friends sharing a table of hot dogs and sides", 1000, 559],
    },
    {
        slug: "the-secret-to-hippeys-why-denver-meat-co-s-hickory-smoked-meats-are-a-cut-above-the-rest", date: "2026-02-01", title: "The Secret to Hippey’s: Why Denver Meat Co.’s Hickory-Smoked Meats Are a Cut Above the Rest",
        search: ["The Secret to Hippey’s: Why Denver Meat Co.’s Hickory-Smoked Meats Are a Cut Above the Rest | Denver Meat Co.", "If you’re from Lancaster County or anywhere in Pennsylvania, chances are you’ve heard of Hippey’s — the iconic brand known for its classic hickory-smoked franks, sausages, and ring bologna."],
        photo: ["/assets/photos/smoke-rings.webp", "Rings of bologna hanging in the smokehouse", 1000, 667],
    },
    {
        slug: "super-bowl-2", date: "2026-01-01", title: "Planning Your Super Bowl Menu? Don’t Forget the Hippey’s",
        search: ["Planning Your Super Bowl Menu? Don’t Forget the Hippey’s | Denver Meat Co.", "Planning your Super Bowl menu? Don’t forget the Hippey’s: easy game day ideas with Denver Meat Co. favorites."],
        photo: ["/assets/photos/slow-cooker-franks.webp", "Franks in a slow cooker on game day", 1200, 800],
    },
    {
        slug: "gift-ideas", date: "2025-12-01", title: "2025 Holiday Gift Ideas from Denver Meats: Perfect for Food Lovers",
        search: ["2025 Holiday Gift Ideas from Denver Meats", "The holiday season is here, and finding the perfect gift ideas can be a challenge, especially for those who have everything."],
        photo: ["/assets/photos/party-board.webp", "A board of sliced bologna, cheese and vegetables", 1000, 667],
    },
    {
        slug: "pairings", date: "2025-11-01", title: "Perfect Pairings with Denver Meats: Elevate Your Meals This Holiday Season",
        search: ["Perfect Pairings with Denver Meats: Elevate Your Meals", "Let’s explore some fantastic pairings to complement your Denver Meats products and make your meals even more delicious this holiday season."],
        photo: ["/assets/blog/chicago-dog.webp", "A Chicago dog with mustard, onion and a pickle spear", 600, 899],
    },
    {
        slug: "holiday-recipes", date: "2025-10-01", title: "6 Holiday Recipes to Spice Up Your Meals with Denver Meats",
        search: ["6 Holiday Recipes to Spice Up Your Meals with Denver Meats | Denver Meat Co.", "At Denver Meat Co., we have a range of high-quality, locally sourced meats perfect for elevating your holiday recipes."],
        photo: ["/assets/photos/pasta.webp", "Pasta salad with slices of ring bologna", 900, 600],
    },
    {
        slug: "charcuterie", date: "2025-09-01", title: "Build the Ultimate Fall Charcuterie Board with Hippey’s Meats",
        search: ["Build the Ultimate Fall 2025 Charcuterie Board with Hippey’s", "As the weather cools down and cozy gatherings move indoors, there’s no better way to entertain than with a well-crafted charcuterie board."],
        photo: ["/assets/blog/cutting-board.webp", "Hippey’s ring bologna sliced on a cutting board with bread, apples and garlic", 1200, 801],
    },
    {
        slug: "back-to-school", date: "2025-08-01", title: "Back-to-School Snacks with Denver Meats: 5 Easy & Delicious Ideas",
        search: ["Back-to-School Snacks with Denver Meats: 5 Easy & Delicious Ideas | Denver Meat Co.", "When the back-to-school year kicks into high gear, having quick, nutritious, and delicious snacks on hand is a must."],
        photo: ["/assets/blog/products-on-wood.webp", "Hippey’s franks and ring bologna on dark wood", 1200, 469],
    },
    {
        slug: "gourmet", date: "2025-07-01", title: "Elevate Your Summer Cookout: Gourmet Toppings for Hippey’s",
        search: ["Elevate Your Summer Cookout: Gourmet Toppings for Hippey’s", "Summer is prime time for grilling. Hippey’s hardwood smoked franks are the perfect canvas for gourmet toppings."],
        photo: ["/assets/photos/franks-loaded.webp", "Two hot dogs topped with mustard and onion", 900, 600],
    },
    {
        slug: "grill-tips", date: "2025-06-01", title: "5 Grill Tips for the Perfect Summer Cookout",
        search: ["5 Grill Tips for the Perfect Summer Cookout", "To help you make the most of your summer barbecues, here are some expert grill tips to ensure every bite is packed with flavor."],
        photo: ["/assets/blog/grilled-franks.webp", "Franks with char marks on a grill", 1200, 800],
    },
    {
        slug: "memorial-day", date: "2025-05-01", title: "Make Memorial Day 2025 One to Remember with Hippey’s!",
        search: ["Make Memorial Day 2025 One to Remember with Hippey’s!", "Curious about how to make the most of your Memorial Day celebration? Denver Meat Co. has you covered. This blog will tackle how Hippey’s can help."],
        photo: ["/assets/photos/franks-on-the-grill.webp", "Sausages, kebabs and chicken skewers on a grill", 500, 500],
    },
    {
        slug: "meat-sticks-2", date: "2025-04-01", title: "Meat Sticks: Savor the Flavor for All of 2025",
        search: ["Meat Sticks: Savor the Flavor for All of 2025", "Looking for a snack that’s both tasty and satisfying? Look no further than Denver Meat Co.’s Hippey’s Meat Sticks!"],
        photo: ["/assets/photos/sticks-tall.webp", "Meat sticks standing in a glass jar", 800, 900],
    },
    {
        slug: "spring", date: "2025-03-01", title: "Spring Into Flavor with Hippey’s for 2025",
        search: ["Spring Into Flavor with Hippey’s Franks for 2025", "Spring is here! The grills are coming out of hibernation, the backyard is calling, and it’s time to bring the heat to your springtime feasts."],
        photo: ["/assets/areas/summer-table.webp", "A summer table with hot dogs and sides", 1000, 750],
    },
    {
        slug: "super-bowl", date: "2025-02-01", title: "Super Bowl 59 Snacking with Denver Meats: Hippey’s and More",
        search: ["Super Bowl 59 Snacking with Denver Meats: Hippey’s and More", "When it comes to the Super Bowl, the game is only half the excitement. The other half? The snacks."],
        photo: ["/assets/areas/board-close.webp", "Sliced and cubed bologna on a board", 1000, 750],
    },
    {
        slug: "msg-free", date: "2025-01-01", title: "Kick Off 2025 with MSG-Free Hot Dogs from Denver Meat Co.",
        search: ["Kick Off 2025 with MSG-Free Hot Dogs from Denver Meat Co.", "These special hot dogs are MSG-free, packed with flavor, and perfect for everything from tailgating to family dinners."],
        photo: ["/assets/photos/main-franks-on-wood.webp", "A pack of Hippey’s Original Franks", 800, 734],
    },
    {
        slug: "new-years-eve", date: "2024-12-01", title: "New Year’s Eve Bites: Celebrate 2025 in Style with Hippey’s",
        search: ["New Year’s Eve Bites: Celebrate 2025 in Style with Hippey’s", "New Year’s Eve is all about gathering with friends and family, reminiscing on the past year, and, of course, enjoying great food!"],
        photo: ["/assets/photos/bologna-board.webp", "Sliced bologna with cheese, olives and crackers", 500, 500],
    },
    {
        slug: "bologna", date: "2024-11-01", title: "Bologna for the Holidays: Spice Up Your Festivities with Denver Meats",
        search: ["Bologna for the Holidays: Spice Up Your Festivities in 2024", "When you think of holiday meals, bologna might not be the first thing that comes to mind."],
        photo: ["/assets/photos/ring-bologna-board.webp", "Hippey’s ring bologna, partly sliced", 1200, 800],
    },
    {
        slug: "fall-feast", date: "2024-10-01", title: "Savoring Fall Feasts with Denver Meat Co.’s Hippey’s Delights",
        search: ["Savoring Fall Feasts with Denver Meats for a Delicious 2024", "Our MSG-free hot dogs, meat sticks, and bologna are the perfect companions for your fall feasts."],
        photo: ["/assets/photos/on-the-shelf.webp", "Hippey’s franks, ring bologna and meat sticks in a store case", 1200, 800],
    },
    {
        slug: "snack-sticks", date: "2024-09-01", title: "Hippey’s Snack Sticks: Discover Deliciousness for 2024",
        search: ["Hippey’s Snack Sticks: Discover Deliciousness for 2024", "Looking for a snack that’s simple yet bursting with flavor? Look no further than our Hippey’s Snack Sticks!"],
        photo: ["/assets/photos/sticks-lodge.webp", "Meat sticks in a jar beside a snack board", 900, 945],
    },
    {
        slug: "msg-free-foods", date: "2024-08-01", title: "Enjoy the Benefits of MSG-Free Foods with Denver Meats",
        search: ["Enjoy the Benefits of MSG-Free Foods with Denver Meats", "Let’s dive into the benefits of choosing MSG-free foods and why Hippey’s Hot Dogs should be on your grill this August."],
        photo: ["/assets/blog/loaded-dogs.webp", "Two hot dogs piled with onions and relish", 500, 500],
    },
    {
        slug: "4th-of-july", date: "2024-07-01", title: "Celebrate 4th of July with Hippey’s!",
        search: ["Celebrate 4th of July with Hippey’s!", "Hey there, grill masters and meat enthusiasts! Are you ready to fire up the grill and celebrate 4th of July in style?"],
        photo: ["/assets/blog/burgers-on-the-grill.webp", "Burgers and sausages smoking on a grill", 500, 500],
    },
    {
        slug: "grill", date: "2024-06-01", title: "Master Your Grill Skills this Summer 2024 with Denver Meats Co. and Hippey’s Hot Dogs",
        search: ["Master Your Grill Skills this Summer with Denver Meats Co.", "As the temperatures rise and the days grow longer, it is time to dust off your grill and get ready for some sizzling summer cookouts."],
        photo: ["/assets/photos/franks-on-the-fire.webp", "Hippey’s franks cooking over hot coals", 1200, 800],
    },
    {
        slug: "meat-sticks", date: "2024-05-01", title: "Delicious Meat Sticks to Crave Your Hunger All Throughout 2024",
        search: ["Delicious Meat Sticks to Crave Your Hunger All Throughout 2024 | Denver Meat Co.", "At Denver Meats, we are all about serving up mouthwatering delights that satisfy even the most discerning meat lovers."],
        photo: ["/assets/photos/meat-sticks-pack.webp", "A pack of Hippey’s meat sticks", 900, 1200],
    },
    {
        slug: "hippeys-2", date: "2024-04-01", title: "Elevating the Classic Hot Dog Experience with Hippey’s from Denver Meats in 2024",
        search: ["Elevate the Classic Hot Dog Experience with Denver Meats", "Hot dogs – a timeless classic that has graced backyard barbecues, ball games, and family gatherings for generations."],
        photo: ["/assets/areas/mustard-dogs.webp", "Hot dogs with mustard", 1000, 750],
    },
    {
        slug: "grilling-tips", date: "2024-03-01", title: "Master the Grill: Essential Grilling Tips for Spring 2024 with Denver Meats",
        search: ["Essential Grilling Tips for Spring 2024 with Denver Meats", "Spring into March and master the grill with these essential grilling tips to enhance your Hippey’s experience even more."],
        photo: ["/assets/blog/grilled-franks.webp", "Franks with char marks on a grill", 1200, 800],
    },
    {
        slug: "hippeys", date: "2024-02-01", title: "Try These 6 Delicious Hippey’s Recipes for Your Next Meal",
        search: ["Try These 6 Delicious Hippey’s Recipes for Your Next Meal | Denver Meat Co.", "Nothing quite like expanding your food horizons with these delicious Hippey’s related recipes that friends and family will love!"],
        photo: ["/assets/areas/relish-dogs.webp", "Hot dogs with relish", 1000, 750],
    },
    {
        slug: "make-your-2023-school-year-a-great-one-with-hippeys", date: "2023-09-01", title: "Make Your 2023 School Year a Great One With Hippey’s",
        search: ["Make Your 2023 School Year a Great One With Hippey’s | Denver Meat Co.", "Going back to school can be an exciting and nerve-wracking experience at the same time."],
        photo: ["/assets/blog/saucy-dog.webp", "A hot dog with sauce and fresh herbs", 500, 500],
    },
    {
        slug: "make-your-next-picnic-great-with-hippeys-products", date: "2023-08-01", title: "Make Your Next Picnic Great With Hippey’s Products",
        search: ["Make Your Next Picnic Great With Hippey’s Products | Denver Meat Co.", "With still plenty of time to enjoy the warm weather of summer, there are a variety of ways to spend your August."],
        photo: ["/assets/areas/skewers-table.webp", "Grilled skewers on a summer table", 1000, 750],
    },
    {
        slug: "have-an-amazing-fourth-of-july-2023-by-getting-hippeys", date: "2023-07-01", title: "Have an Amazing Fourth of July 2023 by Getting Hippey’s",
        search: ["Have an Amazing Fourth of July 2023 by Getting Hippey’s | Denver Meat Co.", "With the calendar finally turning over to July, it is time to get ready for the month’s biggest staple: Independence Day."],
        photo: ["/assets/photos/franks-on-the-grill.webp", "Sausages, kebabs and chicken skewers on a grill", 500, 500],
    },
    {
        slug: "make-summer-2023-picnics-even-better-with-hippeys", date: "2023-06-01", title: "Make Summer 2023 Picnics Even Better With Hippey’s",
        search: ["Make Summer 2023 Picnics Even Better With Hippey’s | Denver Meat Co.", "When you think of the word summer, what comes to mind? America’s Pastime? A trip down to the beach? Longer nights?"],
        photo: ["/assets/blog/loaded-dogs.webp", "Two hot dogs piled with onions and relish", 500, 500],
    },
    {
        slug: "teacher-appreciation-week-2023-give-them-the-gift-of-hippeys", date: "2023-05-01", title: "Teacher Appreciation Week 2023: Give Them The Gift Of Hippey’s",
        search: ["Teacher Appreciation Week 2023: The Gift Of Hippey’s", "As the calendar quickly approaches summer, it is almost time for kids to celebrate their long vacation!"],
        photo: ["/assets/areas/veggie-board.webp", "A board of vegetables, cheese and sliced bologna", 1000, 750],
    },
    {
        slug: "find-hippeys-products-in-your-local-store", date: "2023-04-01", title: "Find Hippey’s Products in Your Local Store",
        search: ["Find Hippey’s Products in Your Local Store | Denver Meat Co.", "Find Hippey’s ring bologna, franks, sausages and meat sticks in a store near you with our store locator."],
        photo: ["/assets/photos/on-the-shelf.webp", "Hippey’s franks, ring bologna and meat sticks in a store case", 1200, 800],
    },
    {
        slug: "march-madness-munchies", date: "2023-03-01", title: "March Madness Munchies",
        search: ["March Madness Munchies | Denver Meat Co.", "It’s that time of year when basketball becomes life with brackets, parties, and lots of yummy food. It’s March Madness!"],
        photo: ["/assets/photos/slow-cooker-franks.webp", "Franks in a slow cooker on game day", 1200, 800],
    },
    {
        slug: "delicious-dates", date: "2023-02-01", title: "Delicious Dates",
        search: ["Delicious Dates | Denver Meat Co.", "Don’t skip out on quality this valentine’s day and choose delicious dates."],
        photo: ["/assets/areas/cucumber-board.webp", "Cheese, cucumber and sliced sausage on a board", 1000, 750],
    },
    {
        slug: "our-2023-meat-market-recap", date: "2023-01-01", title: "Our 2023 Meat Market Recap",
        search: ["Our 2023 Meat Market Recap | Denver Meat Co.", "2022 was another year full of new products, new shopping developments, and delicious memories."],
        photo: ["/assets/blog/fireworks.webp", "Fireworks in a night sky", 500, 500],
    },
    {
        slug: "gift-baskets-of-meat", date: "2022-12-01", title: "Gift Baskets of Meat",
        search: ["Gift Baskets of Meat | Denver Meat Co.", "Make someone’s holiday season delicious with Denver Meat Co. gift basket of meat. We offer a variety of meat options to fill out your gift basket."],
        photo: ["/assets/photos/party-board.webp", "A board of sliced bologna, cheese and vegetables", 1000, 667],
    },
    {
        slug: "give-the-gift-of-flavor", date: "2022-11-30", title: "Give the Gift of Flavor!",
        search: ["Give the Gift of Flavor! | Denver Meat Co.", "It is not too late to get them the gift they can’t forget! Give the gift of flavor, by combining your favorites together in a themed basket."],
        photo: ["/assets/photos/hero-ring-bologna.webp", "Hippey’s ring bologna, sliced, on a wooden board", 1448, 1086],
    },
    {
        slug: "build-the-best-party-board", date: "2022-11-15", title: "Build The Best Party Board!",
        search: ["Build The Best Party Board! | Denver Meat Co.", "Pair your favorite Hippey’s products with a variety of cheese and crackers to make an effortless snack tray!"],
        photo: ["/assets/photos/sticks-board.webp", "Cheese, cucumber and sliced meat sticks on a board", 900, 945],
    },
    {
        slug: "tips-for-the-ultimate-charcuterie-board", date: "2022-11-01", title: "Tips For The Ultimate Charcuterie Board",
        search: ["Tips For The Ultimate Charcuterie Board | Denver Meat Co.", "While ingredient choices are undoubtedly important, there are a few easy techniques that make a charcuterie board an easy and appealing appetizer for guests to share when entertaining at home, especially during the holidays!"],
        photo: ["/assets/photos/bologna-board.webp", "Sliced bologna with cheese, olives and crackers", 500, 500],
    },
    {
        slug: "who-let-the-dogs-out", date: "2022-10-15", title: "Who Let The Dogs Out?",
        search: ["Who Let The Dogs Out? | Denver Meat Co.", "How Samuel W. Hippey started a meat business from his home in Willow Street, PA in 1939, and what we make today."],
        photo: ["/assets/blog/chicago-dog.webp", "A Chicago dog with mustard, onion and a pickle spear", 600, 899],
    },
    {
        slug: "our-great-meat-sticks", date: "2022-10-01", title: "Our Great Meat Sticks",
        search: ["Our Great Meat Sticks | Denver Meat Co.", "Don’t waste your time on grocery store and gas station meat sticks that all taste the same."],
        photo: ["/assets/areas/sticks-in-jar.webp", "Meat sticks in a glass jar", 1000, 750],
    },
    {
        slug: "lets-be-frank", date: "2022-09-15", title: "Let’s Be Frank!",
        search: ["Let’s Be Frank! | Denver Meat Co.", "Hardwood smoked franks, ring bologna and locally made meat sticks. Serving quality meats since 1969."],
        photo: ["/assets/photos/franks-loaded.webp", "Two hot dogs topped with mustard and onion", 900, 600],
    },
    {
        slug: "what-is-ring-bologna", date: "2022-09-01", title: "What Is Ring Bologna?",
        search: ["What Is Ring Bologna? | Denver Meat Co.", "The most famous bologna began in Bologna, Italy—home of mortadella, the lovely sausage studded with pork fat and pale green pistachios, but ring bologna has evolved on its own in the United States."],
        photo: ["/assets/blog/ring-bologna-rack.webp", "A worker moving a rack of ring bologna", 1200, 801],
    },
    {
        slug: "denver-meat-co-is-proud-to-announce-our-new-partnership-with-pa-general-store", date: "2022-08-31", title: "Denver Meat Co. Is Proud To Announce Our New Partnership With PA General Store!",
        search: ["Denver Meat Co. Partners With PA General Store!", "Just in time for Labor Day Weekend, Hippey’s Meats is proud to announce our exciting new partnership with PA General Store!"],
        photo: ["/assets/photos/factory-building.webp", "The Denver Meat Co. building with a Hippey’s truck outside", 1672, 941],
    },
    {
        slug: "shop-anytime-online", date: "2022-08-15", title: "Shop Anytime, Online.",
        search: ["Shop Anytime, Online. | Denver Meat Co.", "Shop online for Hippey’s hardwood smoked franks, ring bologna and locally made meat sticks, anytime."],
        photo: ["/assets/blog/products-on-wood.webp", "Hippey’s franks and ring bologna on dark wood", 1200, 469],
    },
    {
        slug: "online-ordering", date: "2022-08-01", title: "Online Ordering",
        search: ["Online Ordering | Denver Meat Co.", "Denver Meat Company traces its roots back to the late 1930s. We offer online ordering for personal and commercial use."],
        photo: ["/assets/photos/wholesale.webp", "A case of Hippey’s franks", 1199, 1312],
    },
    {
        slug: "cook-the-best-hotdog-this-summer", date: "2022-07-15", title: "Cook the Best Hotdog This Summer!",
        search: ["Cook the Best Hotdog This Summer! | Denver Meat Co.", "How to cook the best hot dog this summer: start with Hippey’s Franks, then try the BLT, Chicago, Pizza or California Dog."],
        photo: ["/assets/photos/franks-on-the-fire.webp", "Hippey’s franks cooking over hot coals", 1200, 800],
    },
    {
        slug: "summer-hot-dog-recipes", date: "2022-07-01", title: "Summer Hot Dog Recipes",
        search: ["Summer Hot Dog Recipes | Denver Meat Co.", "A perennial classic, the all-beef frank will never go out of style, and we will never compromise our quality."],
        photo: ["/assets/blog/loaded-dogs.webp", "Two hot dogs piled with onions and relish", 500, 500],
    },
    {
        slug: "the-origins-of-the-summer-bbq", date: "2022-06-15", title: "The Origins of the Summer BBQ",
        search: ["The Origins of the Summer BBQ | Denver Meat Co.", "Synonymous with summer, the BBQ cookout is truly a time-tested tradition that millions replicate every year."],
        photo: ["/assets/blog/burgers-on-the-grill.webp", "Burgers and sausages smoking on a grill", 500, 500],
    },
    {
        slug: "top-tier-taste", date: "2022-06-01", title: "Top-Tier Taste!",
        search: ["Top-Tier Taste! | Denver Meat Co.", "Ring bologna made locally in Denver, PA, free recipes, and our trivia question of the month."],
        photo: ["/assets/photos/ring-bologna-board.webp", "Hippey’s ring bologna, partly sliced", 1200, 800],
    },
    {
        slug: "bring-it-home", date: "2022-05-15", title: "Bring It Home!",
        search: ["Bring It Home! | Denver Meat Co.", "Solve our puzzle of the month, then bring home Hippey’s hardwood smoked franks, ring bologna and meat sticks."],
        photo: ["/assets/areas/sticks-close.webp", "A close look at meat sticks", 900, 1200],
    },
    {
        slug: "remembering-meat-history", date: "2022-05-01", title: "Remembering Meat History",
        search: ["Remembering Meat History | Denver Meat Co.", "The American meat processing and resale industry is as old as the country itself, if not older and is a key part of our nation."],
        photo: ["/assets/photos/old-plant.webp", "An old photo of the Hippey’s meat plant", 960, 840],
    },
    {
        slug: "warm-days-hot-dogs", date: "2022-04-15", title: "Warm Days; Hot Dogs",
        search: ["Warm Days; Hot Dogs | Denver Meat Co.", "Warm days are for hot dogs. Hippey’s franks are great for gatherings, parties and picnics. Plus our riddle of the month."],
        photo: ["/assets/areas/dogs-on-plates.webp", "Hot dogs with mustard and relish on plates", 1000, 750],
    },
    {
        slug: "our-delicious-meat-products", date: "2022-04-01", title: "Our Delicious Meat Products!",
        search: ["Our Delicious Meat Products! | Denver Meat Co.", "Meat lovers everywhere love the amazing, fresh taste of Hippey’s Meats from Denver Meat Company."],
        photo: ["/assets/areas/ring-sliced.webp", "Sliced ring bologna", 1000, 750],
    },
    {
        slug: "are-you-ready-for-spring-grilling-season", date: "2022-03-15", title: "Are You Ready For Spring Grilling Season?",
        search: ["Are You Ready For Spring Grilling Season? | Denver Meat Co.", "Fire up the grill because winter is finally over and spring grilling season is finally upon us! Tired of the same-old-same-old recipes?"],
        photo: ["/assets/blog/grilled-franks.webp", "Franks with char marks on a grill", 1200, 800],
    },
    {
        slug: "frankly-you-cant-resist", date: "2022-03-01", title: "Frankly, You Can’t Resist!",
        search: ["Frankly, You Can’t Resist! | Denver Meat Co.", "From package to ‘Mmmm’ is as easy as 1 - 2 - 3: open, slice, enjoy. Plus a word scramble to solve."],
        photo: ["/assets/blog/cutting-board.webp", "Hippey’s ring bologna sliced on a cutting board with bread, apples and garlic", 1200, 801],
    },
    {
        slug: "bite-into-goodness", date: "2022-02-15", title: "Bite Into Goodness!",
        search: ["Bite Into Goodness! | Denver Meat Co.", "We have the tastiest bites in town! Bring the flavor to the party with Denver Meat Co. Plus our joke of the month."],
        photo: ["/assets/areas/board-close.webp", "Sliced and cubed bologna on a board", 1000, 750],
    },
    {
        slug: "did-you-know", date: "2022-02-01", title: "Did You Know?",
        search: ["Did You Know? | Denver Meat Co.", "Our bologna and franks are the easiest hors d’oeuvres on the planet and perfect for any occasion or charcuterie board!"],
        photo: ["/assets/areas/ring-and-cheese.webp", "Ring bologna and cheese", 1000, 750],
    },
    {
        slug: "new-year-same-great-taste", date: "2022-01-15", title: "New Year, Same Great Taste!",
        search: ["New Year, Same Great Taste! | Denver Meat Co.", "Hippey Meats defines what a hot dog should taste like! Enjoy our franks year after year with new topping trends and a taste you can always count on."],
        photo: ["/assets/blog/saucy-dog.webp", "A hot dog with sauce and fresh herbs", 500, 500],
    },
    {
        slug: "hot-dog-topping-trends-to-try-in-2022", date: "2022-01-01", title: "Hot Dog Topping Trends To Try In 2022",
        search: ["Hot Dog Topping Trends To Try In 2022 | Denver Meat Co.", "Are you looking for something new in the New Year? Are your resolutions about trying new things?"],
        photo: ["/assets/blog/pulled-pork-dog.webp", "A hot dog topped with pulled pork and slaw", 500, 500],
    },
];
