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
];
