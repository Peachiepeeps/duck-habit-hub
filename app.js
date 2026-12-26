// Hub v24.166 — Duckie Dash shop + max-happiness reward repair
const STORAGE_KEY = "duckHabitHubSave_v1";
const SAVE_VERSION = 65;

const CHARACTERS = {
  peep: {
    id: "peep",
    name: "Peep",
    type: "layered",
    assetFolder: "assets/peep/",
    duckHeadPlacement: {
      left: 53,
      top: 36.8,
      width: 18
    },
    profile: {
      height: "5'4''",
      favoriteItem: "Strawberry, Cupcake, Gummy Bear, Milk Tea, and Wedding cake!",
      likes: "Sweets, fruit, duckies, naps, cats, her husband, and anything cute!",
      dislikes: "Veggies, too much social interaction, heat, physical touch unless you're special to her.",
      description: "A cheerful lady who collects ducks! She's very indulgent in what she loves, and doesn't quite care how others feel about it. She's cuddly and doting to those she deems special."
    },
    giftPreferences: {
      "strawberry": "favorite",
      "cupcake": "favorite",
      "gummy-bear": "favorite",
      "milk-tea": "favorite",
      "wedding-cake": "favorite",
      "pudding": "like",
      "lollipop": "like",
      "watermelon": "like",
      "cookie": "like",
      "cake-slice": "like",
      "cake": "like",
      "fancy-milk-tea": "like",
      "pizza": "okay",
      "burger": "okay",
      "milk": "okay",
      "lemon": "okay",
      "lime": "not-her-thing",
      "water": "not-her-thing"
    }
  },
  miko: {
    id: "miko",
    name: "Miko",
    type: "layered",
    assetFolder: "assets/miko/",
    duckHeadPlacement: {
      left: 53,
      top: 36.4,
      width: 17.2
    },
    invitationImage: "assets/oc-invitations/Miko-invitation.webp",
    profile: {
      height: "5'5''",
      favoriteItem: "Lollipop",
      likes: "His lovers, being pampered, being complimented, sweets.",
      dislikes: "Michi, talking about his dad/seeing his dad, sour foods.",
      description: "A cute but smug young man who originally was a bit of a playboy. He has issues with commitment, so when he learned he can just have multiple lovers, he became poly and is now happy with his little group."
    },
    giftPreferences: {
      "lollipop": "favorite",
      "cupcake": "favorite",
      "apple": "favorite",
      "milk-tea": "favorite",
      "wedding-cake": "favorite",
      "pudding": "like",
      "milk": "like",
      "watermelon": "okay",
      "cookie": "like",
      "cake-slice": "like",
      "cake": "like",
      "water": "like",
      "fancy-milk-tea": "like",
      "pizza": "okay",
      "burger": "okay",
      "strawberry": "okay",
      "lemon": "not-his-thing",
      "lime": "not-his-thing"
    }
  },
  io: {
    id: "io",
    name: "Io",
    type: "layered",
    assetFolder: "assets/io/",
    duckHeadPlacement: {
      // v24.119: Io's curl covered too much of her head duck. Shift only her
      // perch left so the duck stays visible while still looking seated.
      left: 45.0,
      top: 37.0,
      width: 17.2
    },
    invitationImage: "assets/oc-invitations/Io-invitation.webp",
    profile: {
      height: "5'2''",
      favoriteItem: "Parfait, Champagne",
      likes: "Sweets, eating, drinking magical juice, quiet spaces, and relaxing by herself.",
      dislikes: "Being a magical girl, cliches, spicy foods.",
      description: "Io became aware of herself being a stereotypical magical girl. Pink hair, annoying other cliches. She tries desperately to avoid them, and tends to drink... a lot."
    },
    giftPreferences: {
      // Change any "okay" below to "favorite", "like", or "not-her-thing" when you are ready.
      "bread-loaf": "okay",
      "apple": "okay",
      "burger": "okay",
      "cake-slice": "okay",
      "cake": "okay",
      "champagne": "favorite",
      "chocolate-brioche": "okay",
      "concha": "okay",
      "cookie": "okay",
      "croissant": "okay",
      "cupcake": "okay",
      "fancy-milk-tea": "like",
      "fruit-cup": "like",
      "fruit-tart": "like",
      "gummy-bear": "okay",
      "lemon": "okay",
      "lime": "okay",
      "lollipop": "okay",
      "milk-tea": "okay",
      "milk": "okay",
      "mushroom": "okay",
      "parfait": "favorite",
      "pizza": "okay",
      "pudding": "okay",
      "strawberry-shortcake": "like",
      "strawberry": "like",
      "water": "okay",
      "watermelon": "okay",
      "wedding-cake": "not-her-thing",
      "bouquet": "not-her-thing",
      "heart-locket": "not-her-thing",
      "love-letter": "not-her-thing",
      "rings": "not-her-thing",
      "teddy-bear": "okay"
    }
  },
  miho: {
    id: "miho",
    name: "Miho",
    type: "layered",
    assetFolder: "assets/miho/",
    duckHeadPlacement: {
      left: 51.8,
      top: 36.6,
      width: 17.4
    },
    invitationImage: "assets/oc-invitations/Miho-invitation.webp",
    profile: {
      height: "5'5''",
      favoriteItem: "Teddy bear, gummy bear, and water!",
      likes: "Studying biology, fashion, quiet areas.",
      dislikes: "Being flustered, being annoyed, her twin brother, her father bothering her.",
      description: "Miko's twin sister, nicknamed \"Majo\" by some other characters due to her attitude and style. She's cold, cruel, and very tough to get her sweeter side out. She has a PHD in Biology."
    },
    giftPreferences: {
      // Change any "okay" below to "favorite", "like", or "not-her-thing" when you are ready.
      "bread-loaf": "okay",
      "apple": "okay",
      "burger": "okay",
      "cake-slice": "not-her-thing",
      "cake": "not-her-thing",
      "champagne": "like",
      "chocolate-brioche": "okay",
      "concha": "okay",
      "cookie": "okay",
      "croissant": "like",
      "cupcake": "not-her-thing",
      "fancy-milk-tea": "okay",
      "fruit-cup": "okay",
      "fruit-tart": "okay",
      "gummy-bear": "favorite",
      "lemon": "like",
      "lime": "like",
      "lollipop": "not-her-thing",
      "milk-tea": "okay",
      "milk": "okay",
      "mushroom": "like",
      "parfait": "okay",
      "pizza": "okay",
      "pudding": "okay",
      "strawberry-shortcake": "not-her-thing",
      "strawberry": "okay",
      "water": "favorite",
      "watermelon": "okay",
      "wedding-cake": "not-her-thing",
      "bouquet": "okay",
      "heart-locket": "okay",
      "love-letter": "okay",
      "rings": "okay",
      "teddy-bear": "favorite"
    }
  },
  annika: {
    id: "annika",
    name: "Annika",
    type: "layered",
    assetFolder: "assets/annika/",
    duckHeadPlacement: {
      left: 50.4,
      top: 38.0,
      width: 17.0
    },
    invitationImage: "assets/oc-invitations/Annika-invitation.png",
    profile: {
      height: "5'6''",
      favoriteItem: "Strawberries! Anything including strawberries!",
      likes: "Sweets, taking care of those she loves, acrobatics.",
      dislikes: "Mushrooms, sour things, Midori.",
      description: "Annika is an acrobat at her family's circus. She's flexible, and talented. As well as kind and motherly. Annika isn't afraid to scold others if they do wrong."
    },
    giftPreferences: {
      // Change any "okay" below to "favorite", "like", or "not-her-thing" when you are ready.
      "bread-loaf": "okay",
      "apple": "okay",
      "burger": "okay",
      "cake-slice": "like",
      "cake": "like",
      "champagne": "okay",
      "chocolate-brioche": "okay",
      "concha": "okay",
      "cookie": "okay",
      "croissant": "okay",
      "cupcake": "okay",
      "fancy-milk-tea": "okay",
      "fruit-cup": "like",
      "fruit-tart": "like",
      "gummy-bear": "okay",
      "lemon": "not-her-thing",
      "lime": "not-her-thing",
      "lollipop": "okay",
      "milk-tea": "okay",
      "milk": "okay",
      "mushroom": "okay",
      "parfait": "like",
      "pizza": "okay",
      "pudding": "okay",
      "strawberry-shortcake": "favorite",
      "strawberry": "favorite",
      "water": "okay",
      "watermelon": "okay",
      "wedding-cake": "like",
      "bouquet": "favorite",
      "heart-locket": "like",
      "love-letter": "like",
      "rings": "favorite",
      "teddy-bear": "like"
    }
  },
  shiyu: {
    id: "shiyu", name: "Shiyu", type: "layered",
    assetFolder: "assets/shiyu/",
    invitationImage: "assets/oc-invitations/Shiyu-invitation.png",
    duckHeadPlacement: {left:52,top:37,width:17.0},
    profile: {height:"Coming Soon",favoriteItem:"Coming Soon",likes:"Coming Soon",dislikes:"Coming Soon",description:"Coming Soon"},
    giftPreferences: {}
  },
  angel: {
    id:"angel",name:"Angel",type:"layered",assetFolder:"assets/angel/",
    invitationImage:"assets/oc-invitations/Angel-invitation.png",
    duckHeadPlacement:{left:52,top:37,width:17.0},
    profile:{height:"Coming Soon",favoriteItem:"Pet Rock",likes:"Cute critters, sweet treats, and her twin brother Demon.",dislikes:"Bananas and green apples.",description:"An affectionate celestial mage who loves collecting adorable critters. Demon is her twin brother."},
    giftPreferences:{"pet-rock":"favorite","cupcake":"favorite","pudding":"favorite","strawberry":"favorite","cookie":"favorite"}
  },
  momoko: {
    id:"momoko",name:"Momoko",type:"layered",assetFolder:"assets/momoko/",
    invitationImage:"assets/oc-invitations/Momoko-invitation.png",
    duckHeadPlacement:{left:52,top:37,width:17},
    profile:{height:"Coming Soon",favoriteItem:"Sandwiches",likes:"Cats, sandwiches, her family, quiet time.",dislikes:"Hot Coffee and Love Letters.",description:"Moriko's twin sister. Calm, independent, and devoted to her family."},
    giftPreferences:{}
  }
};

const PROFILE_ICON_BACKGROUNDS = Object.freeze([
  // Starter
  {id:"white",label:"White",value:"#fffaf3",rarity:"starter",source:"starter"},

  // Guaranteed level-up colors
  {id:"pink",label:"Pink",value:"#f2b4ca",rarity:"level",source:"level"},
  {id:"sky-blue",label:"Sky Blue",value:"#b7dbf3",rarity:"level",source:"level"},
  {id:"mint",label:"Mint",value:"#b9e2cb",rarity:"level",source:"level"},
  {id:"lavender",label:"Lavender",value:"#d7c4ef",rarity:"level",source:"level"},
  {id:"periwinkle",label:"Periwinkle",value:"#b9c2ef",rarity:"level",source:"level"},
  {id:"peach",label:"Peach",value:"#f5c1a8",rarity:"level",source:"level"},
  {id:"lilac",label:"Lilac",value:"#e3c7ee",rarity:"level",source:"level"},
  {id:"aqua",label:"Aqua",value:"#a9dfe3",rarity:"level",source:"level"},

  // Chest colors
  {id:"buttercream",label:"Buttercream",value:"#f8e9ae",rarity:"common",source:"chest",weight:10},
  {id:"blush",label:"Blush",value:"#f5ccd7",rarity:"common",source:"chest",weight:10},
  {id:"rose",label:"Rose Pink",value:"#eaa6bb",rarity:"common",source:"chest",weight:9},
  {id:"baby-blue",label:"Baby Blue",value:"#c7e1f5",rarity:"common",source:"chest",weight:9},
  {id:"seafoam",label:"Seafoam",value:"#c2e5d8",rarity:"common",source:"chest",weight:9},
  {id:"soft-coral",label:"Soft Coral",value:"#f2b1a4",rarity:"common",source:"chest",weight:8},
  {id:"sage",label:"Sage",value:"#c8d8b5",rarity:"common",source:"chest",weight:8},

  // Patterned chest backgrounds — pure CSS, no image files needed.
  {id:"pink-gingham",label:"Pink Gingham",rarity:"uncommon",source:"chest",weight:5,value:"linear-gradient(90deg,rgba(255,255,255,.45) 50%,transparent 50%),linear-gradient(rgba(255,255,255,.45) 50%,transparent 50%),#efb8ca",size:"24px 24px"},
  {id:"lavender-gingham",label:"Lavender Gingham",rarity:"uncommon",source:"chest",weight:5,value:"linear-gradient(90deg,rgba(255,255,255,.42) 50%,transparent 50%),linear-gradient(rgba(255,255,255,.42) 50%,transparent 50%),#cdb8eb",size:"24px 24px"},
  {id:"mint-gingham",label:"Mint Gingham",rarity:"uncommon",source:"chest",weight:5,value:"linear-gradient(90deg,rgba(255,255,255,.42) 50%,transparent 50%),linear-gradient(rgba(255,255,255,.42) 50%,transparent 50%),#afd9c2",size:"24px 24px"},
  {id:"periwinkle-gingham",label:"Periwinkle Gingham",rarity:"uncommon",source:"chest",weight:5,value:"linear-gradient(90deg,rgba(255,255,255,.4) 50%,transparent 50%),linear-gradient(rgba(255,255,255,.4) 50%,transparent 50%),#adb8ea",size:"24px 24px"},
  {id:"pink-polka",label:"Pink Polka Dots",rarity:"uncommon",source:"chest",weight:4,value:"radial-gradient(circle at 7px 7px,#fff7fb 0 3px,transparent 3.5px),#ecabc3",size:"22px 22px"},
  {id:"tiny-hearts",label:"Tiny Hearts",rarity:"rare",source:"chest",weight:2,value:"radial-gradient(circle at 25% 35%,#fff 0 3px,transparent 3.5px),radial-gradient(circle at 75% 65%,#fff 0 3px,transparent 3.5px),linear-gradient(135deg,#f4b7cb,#e6c1ef)",size:"28px 28px"},
  {id:"pink-glitter",label:"Pink Glitter",rarity:"rare",source:"chest",weight:1.8,value:"radial-gradient(circle at 15% 20%,#fff 0 1.5px,transparent 2px),radial-gradient(circle at 72% 28%,#ffe9a8 0 1.3px,transparent 1.8px),radial-gradient(circle at 38% 75%,#fff 0 1px,transparent 1.7px),linear-gradient(135deg,#eda9c4,#d995c1)",size:"22px 22px,28px 28px,18px 18px,auto"},
  {id:"lavender-glitter",label:"Lavender Glitter",rarity:"rare",source:"chest",weight:1.8,value:"radial-gradient(circle at 20% 22%,#fff 0 1.5px,transparent 2px),radial-gradient(circle at 68% 40%,#fff0b8 0 1.2px,transparent 1.8px),radial-gradient(circle at 42% 78%,#fff 0 1px,transparent 1.7px),linear-gradient(135deg,#c6b1ea,#aa95d9)",size:"22px 22px,30px 30px,18px 18px,auto"},
  {id:"starry-periwinkle",label:"Starry Periwinkle",rarity:"rare",source:"chest",weight:1.5,value:"radial-gradient(circle at 18% 22%,#fff9cf 0 2px,transparent 2.5px),radial-gradient(circle at 72% 34%,#fff 0 1.5px,transparent 2px),radial-gradient(circle at 48% 78%,#fff9cf 0 1.5px,transparent 2px),linear-gradient(160deg,#9da9df,#c1b1e5)",size:"30px 30px,26px 26px,34px 34px,auto"},
  {id:"gold-glitter",label:"Gold Glitter",rarity:"rare",source:"chest",weight:1.2,value:"radial-gradient(circle at 18% 20%,#fff8d7 0 1.5px,transparent 2px),radial-gradient(circle at 70% 28%,#fff 0 1px,transparent 1.7px),radial-gradient(circle at 45% 78%,#f7c75e 0 1.5px,transparent 2px),linear-gradient(135deg,#edd38a,#cda654)",size:"20px 20px,26px 26px,30px 30px,auto"},

  // Special pastel chest backgrounds — intentionally harder to find.
  {id:"strawberry-milk-sparkle",label:"Strawberry Milk Sparkle",rarity:"rare",source:"chest",weight:.70,value:"radial-gradient(circle at 16% 18%,#fff 0 1.5px,transparent 2px),radial-gradient(circle at 72% 34%,#ffe8a8 0 1.2px,transparent 1.8px),radial-gradient(circle at 40% 78%,#fff 0 1px,transparent 1.7px),linear-gradient(145deg,#f8c3d4,#f4dce4,#fff4ed)",size:"21px 21px,29px 29px,18px 18px,auto"},
  {id:"peach-soda-bubbles",label:"Peach Soda Bubbles",rarity:"rare",source:"chest",weight:.58,value:"radial-gradient(circle at 18% 24%,rgba(255,255,255,.92) 0 3px,transparent 3.7px),radial-gradient(circle at 70% 58%,rgba(255,255,255,.75) 0 2px,transparent 2.8px),radial-gradient(circle at 42% 82%,rgba(255,247,221,.85) 0 1.5px,transparent 2.2px),linear-gradient(145deg,#f7bda7,#f8d5bf,#fff0dc)",size:"34px 34px,27px 27px,23px 23px,auto"},
  {id:"mint-candy-stars",label:"Mint Candy Stars",rarity:"rare",source:"chest",weight:.48,value:"radial-gradient(circle at 20% 25%,#fff3b8 0 2px,transparent 2.6px),radial-gradient(circle at 72% 35%,#e7c9f4 0 2px,transparent 2.6px),radial-gradient(circle at 42% 78%,#f6b9cf 0 1.8px,transparent 2.4px),linear-gradient(135deg,#bce7cf,#d8f0dc)",size:"28px 28px,34px 34px,24px 24px,auto"},
  {id:"cotton-candy-clouds",label:"Cotton Candy Clouds",rarity:"rare",source:"chest",weight:.40,value:"radial-gradient(ellipse at 20% 35%,rgba(255,255,255,.62) 0 8px,transparent 9px),radial-gradient(ellipse at 74% 62%,rgba(255,255,255,.52) 0 9px,transparent 10px),linear-gradient(145deg,#bedef5,#f5c3d9 52%,#d9c7f1)",size:"48px 34px,52px 38px,auto"},
  {id:"sakura-mist",label:"Sakura Mist",rarity:"rare",source:"chest",weight:.32,value:"radial-gradient(ellipse at 18% 24%,#fff2f6 0 3px,transparent 3.8px),radial-gradient(ellipse at 72% 42%,#f6b6cb 0 2.5px,transparent 3.3px),radial-gradient(ellipse at 42% 78%,#fff6f0 0 2px,transparent 2.8px),linear-gradient(145deg,#f4c8d7,#e6d1ef,#f9e6ea)",size:"31px 25px,37px 29px,27px 23px,auto"},

  // Extra ultra-rare special drops.
  {id:"lavender-moonlight",label:"Lavender Moonlight",rarity:"ultra",source:"chest",weight:.10,value:"radial-gradient(circle at 22% 25%,#fff7c9 0 2px,transparent 2.6px),radial-gradient(circle at 72% 34%,#fff 0 1.4px,transparent 2px),radial-gradient(circle at 45% 78%,#fff7c9 0 1.2px,transparent 1.8px),linear-gradient(155deg,#aeb4e8,#c9b8ec,#e3ccef)",size:"34px 34px,27px 27px,39px 39px,auto"},
  {id:"angel-ribbon",label:"Angel Ribbon",rarity:"ultra",source:"chest",weight:.08,value:"repeating-linear-gradient(135deg,rgba(255,255,255,.48) 0 7px,transparent 7px 19px),linear-gradient(135deg,#cbe5f6,#fff3df 48%,#f4c7d9)",size:"34px 34px,auto"},
  {id:"dreamy-hearts",label:"Dreamy Hearts",rarity:"ultra",source:"chest",weight:.065,value:"radial-gradient(circle at 20% 28%,#fff 0 2.4px,transparent 3px),radial-gradient(circle at 72% 38%,#ffe4ef 0 2.4px,transparent 3px),radial-gradient(circle at 44% 78%,#fff5bf 0 1.8px,transparent 2.5px),linear-gradient(145deg,#efb7d0,#d4c1ef,#bfe0ef)",size:"29px 29px,35px 35px,24px 24px,auto"},
  {id:"pastel-confetti",label:"Pastel Confetti",rarity:"ultra",source:"chest",weight:.05,value:"radial-gradient(circle at 16% 22%,#f0a9c5 0 1.8px,transparent 2.4px),radial-gradient(circle at 70% 28%,#a9d9ed 0 1.8px,transparent 2.4px),radial-gradient(circle at 42% 76%,#bde0bf 0 1.8px,transparent 2.4px),radial-gradient(circle at 82% 82%,#d2b9ec 0 1.8px,transparent 2.4px),#fff7e8",size:"24px 24px,31px 31px,28px 28px,35px 35px,auto"},
  {id:"holographic-pastel",label:"Holographic Pastel",rarity:"ultra",source:"chest",weight:.035,value:"radial-gradient(circle at 18% 22%,rgba(255,255,255,.9) 0 1.5px,transparent 2px),radial-gradient(circle at 72% 68%,rgba(255,255,255,.8) 0 1.2px,transparent 1.8px),conic-gradient(from 35deg,#f4b7cf,#c3e2f5,#d8c5f0,#c7ead5,#fff0b8,#f4b7cf)",size:"26px 26px,33px 33px,auto"},
  {id:"sweetheart-rainbow",label:"Sweetheart Rainbow",rarity:"ultra",source:"chest",weight:.02,value:"radial-gradient(circle at 15% 20%,#fff 0 1.7px,transparent 2.2px),radial-gradient(circle at 72% 32%,#fff7ba 0 1.5px,transparent 2px),radial-gradient(circle at 44% 78%,#fff 0 1.3px,transparent 2px),linear-gradient(135deg,#f5a9c3,#f7c999,#d5e5aa,#b6dff0,#c9b8ef,#ecb8dd)",size:"22px 22px,29px 29px,34px 34px,auto"},


  // v39 — extra CSS-only chest backgrounds.
  {id:"lemon-cream-dots",label:"Lemon Cream Dots",rarity:"uncommon",source:"chest",weight:4.2,value:"radial-gradient(circle at 7px 7px,#fffaf0 0 3px,transparent 3.6px),#f4dda0",size:"22px 22px"},
  {id:"peach-checker",label:"Peach Checker",rarity:"uncommon",source:"chest",weight:4,value:"conic-gradient(#f8d2c5 25%,#efb6a7 0 50%,#f8d2c5 0 75%,#efb6a7 0)",size:"22px 22px"},
  {id:"mint-heart-confetti",label:"Mint Heart Confetti",rarity:"rare",source:"chest",weight:1.6,value:"radial-gradient(circle at 18% 25%,#fff 0 2.5px,transparent 3.1px),radial-gradient(circle at 72% 38%,#f6b8cf 0 2.3px,transparent 3px),radial-gradient(circle at 45% 78%,#d1b8ec 0 1.9px,transparent 2.6px),linear-gradient(145deg,#bce5ce,#dff2e5)",size:"29px 29px,35px 35px,25px 25px,auto"},
  {id:"blueberry-stardust",label:"Blueberry Stardust",rarity:"rare",source:"chest",weight:1.25,value:"radial-gradient(circle at 17% 21%,#fff5bd 0 1.8px,transparent 2.4px),radial-gradient(circle at 71% 33%,#fff 0 1.4px,transparent 2px),radial-gradient(circle at 43% 77%,#d9c8ff 0 1.7px,transparent 2.3px),linear-gradient(155deg,#6f78ba,#8d91ce,#b1a7dc)",size:"27px 27px,34px 34px,23px 23px,auto"},
  {id:"lilac-bubbles",label:"Lilac Bubbles",rarity:"rare",source:"chest",weight:1.1,value:"radial-gradient(circle at 18% 24%,rgba(255,255,255,.88) 0 3px,rgba(255,255,255,.25) 3.2px 4.5px,transparent 4.8px),radial-gradient(circle at 70% 62%,rgba(255,255,255,.7) 0 2px,rgba(255,255,255,.18) 2.2px 3.5px,transparent 3.8px),linear-gradient(145deg,#d5bce9,#ead9f2)",size:"36px 36px,29px 29px,auto"},
  {id:"rose-gold-sparkle",label:"Rose Gold Sparkle",rarity:"rare",source:"chest",weight:.9,value:"radial-gradient(circle at 15% 20%,#fff7e8 0 1.6px,transparent 2.1px),radial-gradient(circle at 71% 31%,#f8dcae 0 1.4px,transparent 2px),radial-gradient(circle at 43% 78%,#fff 0 1.2px,transparent 1.8px),linear-gradient(135deg,#d89a9c,#e5b7ac,#c99a80)",size:"21px 21px,28px 28px,32px 32px,auto"},
  {id:"cherry-blossom-glow",label:"Cherry Blossom Glow",rarity:"rare",source:"chest",weight:.7,value:"radial-gradient(circle at 20% 27%,rgba(255,255,255,.9) 0 2.5px,transparent 3.2px),radial-gradient(circle at 74% 43%,#f2a8c2 0 2.7px,transparent 3.5px),radial-gradient(circle at 43% 79%,#fff2f6 0 2px,transparent 2.8px),linear-gradient(145deg,#f1b7c9,#f8d9df,#f4c6d8)",size:"32px 32px,38px 38px,27px 27px,auto"},
  {id:"midnight-hearts",label:"Midnight Hearts",rarity:"ultra",source:"chest",weight:.12,value:"radial-gradient(circle at 18% 26%,#f8bfdc 0 2.5px,transparent 3.1px),radial-gradient(circle at 72% 39%,#d5c2ff 0 2.4px,transparent 3px),radial-gradient(circle at 44% 79%,#fff3b9 0 1.7px,transparent 2.4px),linear-gradient(150deg,#34355f,#545083,#735a91)",size:"29px 29px,36px 36px,24px 24px,auto"},

  // Ultra-rare chest prizes
  {id:"rainbow",label:"Rainbow",rarity:"ultra",source:"chest",weight:.45,value:"linear-gradient(135deg,#ed9baa,#f1c781,#b7daa0,#9dcfe2,#b7a6e4,#e2abd8)"},
  {id:"rainbow-gingham",label:"Rainbow Gingham",rarity:"ultra",source:"chest",weight:.28,value:"linear-gradient(90deg,rgba(255,255,255,.38) 50%,transparent 50%),linear-gradient(rgba(255,255,255,.38) 50%,transparent 50%),linear-gradient(135deg,#ef9cac,#f4d18d,#b6dda2,#9fd4e6,#b8a9e6,#e7add8)",size:"24px 24px,24px 24px,auto"},
  {id:"rainbow-glitter",label:"Rainbow Glitter",rarity:"ultra",source:"chest",weight:.16,value:"radial-gradient(circle at 14% 20%,#fff 0 1.7px,transparent 2.2px),radial-gradient(circle at 72% 30%,#fff9bd 0 1.5px,transparent 2px),radial-gradient(circle at 42% 76%,#fff 0 1.3px,transparent 2px),linear-gradient(135deg,#ee9dac,#f0c982,#b5dca0,#9fd2e4,#b6a6e2,#e3acd7)",size:"20px 20px,27px 27px,31px 31px,auto"}
]);

function profileIconBackgroundById(id) {
  return PROFILE_ICON_BACKGROUNDS.find(background => background.id === id) || PROFILE_ICON_BACKGROUNDS[0];
}

const PROFILE_ICON_BORDER_STYLES = Object.freeze([
  { id: "none", label: "No Border", source: "starter", rarity: "starter", file: "" },
  { id: "stitched", label: "Stitched Border", source: "chest", rarity: "common", weight: 10, file: "assets/ui/profile-borders/Stitched-border.png" },
  { id: "sparkle", label: "Sparkle Border", source: "chest", rarity: "uncommon", weight: 6, file: "assets/ui/profile-borders/Sparkle-border.png" },
  { id: "sakura", label: "Sakura Border", source: "chest", rarity: "rare", weight: 3.2, file: "assets/ui/profile-borders/Sakura-border.png" }
]);

const PROFILE_ICON_BORDER_COLORS = Object.freeze([
  { id: "white", label: "White", value: "#fffaf3", source: "starter", rarity: "starter" },
  { id: "cream", label: "Cream", value: "#f7ead2", source: "chest", rarity: "common", weight: 10 },
  { id: "blush", label: "Blush", value: "#f4c8d5", source: "chest", rarity: "common", weight: 10 },
  { id: "baby-blue", label: "Baby Blue", value: "#c8e1f6", source: "chest", rarity: "common", weight: 9 },
  { id: "mint", label: "Mint", value: "#bde3cf", source: "chest", rarity: "common", weight: 9 },
  { id: "peach", label: "Peach", value: "#f3c3ae", source: "chest", rarity: "common", weight: 8.5 },
  { id: "lavender", label: "Lavender", value: "#d6c5ef", source: "chest", rarity: "common", weight: 8.5 },
  { id: "rose", label: "Rose", value: "#e5a5bb", source: "chest", rarity: "uncommon", weight: 6 },
  { id: "sage", label: "Sage", value: "#c8d7b7", source: "chest", rarity: "uncommon", weight: 5.5 },
  { id: "periwinkle", label: "Periwinkle", value: "#b8c1ef", source: "chest", rarity: "uncommon", weight: 5.5 },
  { id: "berry", label: "Berry", value: "#bf7797", source: "chest", rarity: "uncommon", weight: 4.2 },
  { id: "gold", label: "Gold", value: "#d7ba65", source: "chest", rarity: "rare", weight: 2.4 },
  { id: "crimson", label: "Crimson", value: "#bb5c74", source: "chest", rarity: "rare", weight: 1.9 },
  { id: "black", label: "Black", value: "#43343b", source: "chest", rarity: "rare", weight: 1.4 },
  { id: "rose-gold", label: "Rose Gold", value: "#c98d89", source: "chest", rarity: "rare", weight: 1.15 }
]);

function profileIconBorderStyleById(id) {
  return PROFILE_ICON_BORDER_STYLES.find(style => style.id === id) || PROFILE_ICON_BORDER_STYLES[0];
}

function profileIconBorderColorById(id) {
  return PROFILE_ICON_BORDER_COLORS.find(color => color.id === id) || PROFILE_ICON_BORDER_COLORS[0];
}

const CHARACTER_UNLOCKS = {
  miko: {
    name: "Miko Invitation",
    image: "assets/oc-invitations/Miko-invitation.webp",
    priceText: "Invite Miko to the hub and unlock his default wardrobe."
  },
  io: {
    name: "Io Invitation",
    image: "assets/oc-invitations/Io-invitation.webp",
    priceText: "Invite Io to the hub and unlock her default wardrobe."
  },
  miho: {
    name: "Miho Invitation",
    image: "assets/oc-invitations/Miho-invitation.webp",
    priceText: "Invite Miho to the hub and unlock her default wardrobe."
  },
  annika: {
    name: "Annika Invitation",
    image: "assets/oc-invitations/Annika-invitation.png",
    priceText: "Invite Annika to the hub and unlock her default wardrobe."
  },
  shiyu: {name:"Shiyu Invitation", image:"assets/oc-invitations/Shiyu-invitation.png", priceText:"Invite Shiyu to your home and unlock her starter wardrobe."},
  angel: {name:"Angel Invitation", image:"assets/oc-invitations/Angel-invitation.png", priceText:"Invite Angel and unlock her original starter outfit."},
  momoko: {name:"Momoko Invitation", image:"assets/oc-invitations/Momoko-invitation.png", priceText:"Invite Momoko and unlock her original starter outfit."}
};

const INVENTORY_CATEGORIES = {
  "crafting": {
    "label": "Crafting Supplies",
    "subtitle": "Items used in Duck Crafter recipes.",
    "empty": "No crafting supplies yet. Shopping trips are a good place to find some!"
  },
  "paint": {
    "label": "Paint",
    "subtitle": "Base and mixed paints used for ducks and paintable furniture.",
    "empty": "No paint yet. You may find some while shopping or mix some yourself!"
  },
  "food": {
    "label": "Food",
    "subtitle": "Treats can be gifted, sold, or used in certain duck recipes.",
    "empty": "No food yet. Bakery rewards will eventually appear here too!"
  },
  "battle": {
    "label": "Battle Items",
    "subtitle": "Consumables you can bring into Duck Quest battles.",
    "empty": "No battle items yet. Find them in Duck Quest or buy refills in the Shop!"
  },
  "furniture": {
    "label": "Furniture",
    "subtitle": "Choose your furniture color, then place it in the room.",
    "empty": "No furniture yet. Visit the Shop to get some!"
  },
  "gift": {
    "label": "Gifts",
    "subtitle": "Special presents for OCs and dates.",
    "empty": "No special gifts yet."
  }
};


const FURNITURE_COLOR_OPTIONS = Object.freeze([
  { id: "white", label: "White", paintItemId: null, swatch: "#fffaf3" },
  { id: "red", label: "Red", paintItemId: "red-paint", swatch: "#d95a62" },
  { id: "dark-red", label: "Dark Red", paintItemId: "dark-red-paint", swatch: "#8f3d46" },
  { id: "magenta", label: "Magenta", paintItemId: "magenta-paint", swatch: "#d62d79" },
  { id: "orange", label: "Orange", paintItemId: "orange-paint", swatch: "#e99655" },
  { id: "peach", label: "Peach", paintItemId: "peach-paint", swatch: "#f2b394" },
  { id: "gold", label: "Gold", paintItemId: "gold-paint", swatch: "#c8a24a" },
  { id: "silver", label: "Silver", paintItemId: "silver-paint", swatch: "#b9bec8" },
  { id: "bronze", label: "Bronze", paintItemId: "bronze-paint", swatch: "#a77650" },
  { id: "green", label: "Green", paintItemId: "green-paint", swatch: "#75a56e" },
  { id: "mint", label: "Mint", paintItemId: "mint-paint", swatch: "#a7d8bd" },
  { id: "aqua", label: "Aqua", paintItemId: "aqua-paint", swatch: "#84c9cf" },
  { id: "sky-blue", label: "Sky Blue", paintItemId: "sky-blue-paint", swatch: "#9bc9e9" },
  { id: "blue", label: "Blue", paintItemId: "blue-paint", swatch: "#648fc7" },
  { id: "periwinkle", label: "Periwinkle", paintItemId: "periwinkle-paint", swatch: "#9fa8dc" },
  { id: "purple", label: "Purple", paintItemId: "purple-paint", swatch: "#9874b7" },
  { id: "violet", label: "Violet", paintItemId: "violet-paint", swatch: "#c08ecf" },
  { id: "pink", label: "Pink", paintItemId: "pink-paint", swatch: "#e9a0bb" },
  { id: "grey", label: "Grey", paintItemId: "grey-paint", swatch: "#9b9ca2" },
  { id: "black", label: "Black", paintItemId: "black-paint", swatch: "#333137" },
  { id: "rainbow", label: "Rainbow", paintItemId: "rainbow-paint", swatch: "linear-gradient(135deg,#e87083,#e9b469,#9dc985,#80b8db,#a98bd1)" }
]);

const PAINTABLE_FURNITURE_FAMILIES = Object.freeze({
  "pet-bed": {
    id: "pet-bed",
    name: "Pet Bed",
    itemPrefix: "petbed-",
    baseItemId: "petbed-white",
    price: 200,
    maxOwned: 21,
    furnitureSlot: "petBed",
    furnitureType: "petBed",
    duckPerch: "petBed",
    assetFolder: "assets/furniture/pet-beds/",
    assetPrefix: "Bed-",
    assetExtension: ".webp",
    thumbBounds: [837, 1669, 1060, 1787]
  },
  "lights": {
    id: "lights",
    name: "Lights",
    itemPrefix: "lights-",
    baseItemId: "lights-white",
    price: 200,
    maxOwned: 21,
    furnitureSlot: "lights",
    furnitureType: "lights",
    duckPerch: null,
    assetFolder: "assets/furniture/lights/",
    assetPrefix: "Lights-",
    assetExtension: ".webp",
    // Full-canvas wall overlay; this crop keeps the string lights large in cards.
    thumbBounds: [0, 80, 1080, 390]
  }
});

function makePaintableFurnitureItems() {
  const entries = [];
  for (const family of Object.values(PAINTABLE_FURNITURE_FAMILIES)) {
    for (const color of FURNITURE_COLOR_OPTIONS) {
      const itemId = `${family.itemPrefix}${color.id}`;
      entries.push([itemId, {
        name: color.id === "white" ? family.name : `${color.label} ${family.name}`,
        category: "furniture",
        image: `${family.assetFolder}${family.assetPrefix}${color.id}${family.assetExtension || ".webp"}`,
        icon: "♡",
        sellValue: 12,
        furnitureSlot: family.furnitureSlot,
        furnitureType: family.furnitureType,
        duckPerch: family.duckPerch,
        thumbBounds: family.thumbBounds,
        customizableFurniture: true,
        furnitureFamily: family.id,
        furnitureColor: color.id,
        paintItemId: color.paintItemId
      }]);
    }
  }
  return Object.fromEntries(entries);
}

const ITEMS = {
  "exp-candy-small": {
    "name": "EXP Candy Small", "category": "battle", "image": "assets/items/quest-boosts/Exp-candy-small.png", "icon": "🍬", "sellValue": 0
  },
  "exp-candy-large": {
    "name": "EXP Candy Large", "category": "battle", "image": "assets/items/quest-boosts/Exp-candy-large.png", "icon": "🍬", "sellValue": 0
  },
  "warm-blanket": {
    "name": "Warm Blanket", "category": "battle", "image": "assets/items/quest-boosts/Warm-blanket.png", "icon": "🧣", "sellValue": 0
  },
  "jump-token": {
    "name": "Jump Token",
    "category": "special",
    "image": "duck-quest/assets/dash/Jump-Token.png",
    "icon": "✦",
    "sellValue": 0
  },
  "common-egg": {
    "name": "Common Egg",
    "category": "special",
    "image": "duck-quest/assets/eggs/Common-egg.png",
    "icon": "🥚",
    "sellValue": 0
  },
  "rare-egg": {
    "name": "Rare Egg",
    "category": "special",
    "image": "duck-quest/assets/eggs/Rare-egg.png",
    "icon": "🥚",
    "sellValue": 0
  },
  "dash-cart-pink": {
    "name": "Pink Duckie Dash Cart",
    "category": "dash-cart",
    "image": "duck-quest/assets/dash/carts/Duck-car-pink.png",
    "icon": "🦆",
    "sellValue": 0
  },
  "dash-cart-mint": {
    "name": "Mint Duckie Dash Cart",
    "category": "dash-cart",
    "image": "duck-quest/assets/dash/carts/Duck-car-mint.png",
    "icon": "🦆",
    "sellValue": 0
  },
  "dash-cart-purple": {
    "name": "Purple Duckie Dash Cart",
    "category": "dash-cart",
    "image": "duck-quest/assets/dash/carts/Duck-car-purple.png",
    "icon": "🦆",
    "sellValue": 0
  },
  "dash-cart-black": {
    "name": "Black Duckie Dash Cart",
    "category": "dash-cart",
    "image": "duck-quest/assets/dash/carts/Duck-car-black.png",
    "icon": "🦆",
    "sellValue": 0
  },
  "buddy-pon": {
    "name": "Lil Pon",
    "category": "battle",
    "image": "assets/items/buddy-pons/buddy-pon.webp",
    "icon": "♡",
    "sellValue": 15
  },
  "super-buddy-pon": {
    "name": "Super Lil Pon",
    "category": "battle",
    "image": "assets/items/buddy-pons/super-buddy-pon.webp",
    "icon": "✦",
    "sellValue": 30
  },
  "boss-buddy-pon": {
    "name": "Boss Lil Pon",
    "category": "battle",
    "image": "assets/items/buddy-pons/boss-buddy-pon.webp",
    "icon": "★",
    "sellValue": 50
  },
  "pink-heart-refill": {
    "name": "Pink Heart Refill",
    "category": "battle",
    "image": "assets/bakery/drops/Pink-heart-refill.webp",
    "icon": "♥",
    "sellValue": 25
  },
  "gold-heart-refill": {
    "name": "Gold Heart Refill",
    "category": "battle",
    "image": "assets/bakery/drops/Gold-heart-refill.webp",
    "icon": "♥",
    "sellValue": 80
  },
  "standard-duck": {
    "name": "Standard Duck",
    "category": "crafting",
    "image": "assets/ducks/Standard-duck.webp",
    "icon": "🦆",
    "sellValue": 15
  },
  "sunglasses": {
    "name": "Sunglasses",
    "category": "crafting",
    "image": "assets/gifts/Sunglasses.webp",
    "icon": "😎",
    "sellValue": 6
  },
  "yarn": {
    "name": "Yarn",
    "category": "crafting",
    "image": "assets/ingredients/Yarn.webp",
    "icon": "🧶",
    "sellValue": 7
  },
  "thread": {
    "name": "Thread",
    "category": "crafting",
    "image": "assets/ingredients/Thread.webp",
    "icon": "🧵",
    "sellValue": 7
  },
  "party-hat": {
    "name": "Party Hat",
    "category": "crafting",
    "image": "assets/gifts/Party-hat.webp",
    "icon": "🥳",
    "sellValue": 6
  },
  "knife": {
    "name": "Knife",
    "category": "crafting",
    "image": "assets/gifts/Knife.webp",
    "icon": "🔪",
    "sellValue": 8
  },
  "game-controller": {
    "name": "Game Controller",
    "category": "crafting",
    "image": "assets/gifts/Gaming-controller.webp",
    "icon": "🎮",
    "sellValue": 10
  },
  "pill": {
    "name": "Pill",
    "category": "crafting",
    "image": "assets/gifts/Pill.webp",
    "icon": "💊",
    "sellValue": 7
  },
  "ufo": {
    "name": "UFO",
    "category": "crafting",
    "image": "assets/gifts/UFO.webp",
    "icon": "🛸",
    "sellValue": 12
  },
  "pocket-monster-ball": {
    "name": "Pocket Monster Ball",
    "category": "crafting",
    "image": "assets/gifts/Pocket-monster-ball.webp",
    "icon": "🔴",
    "sellValue": 10
  },
  "jester-bell": {
    "name": "Jester Bell",
    "category": "crafting",
    "image": "assets/gifts/Jester-bell.webp",
    "icon": "🔔",
    "sellValue": 8
  },
  "crown": {
    "name": "Crown",
    "category": "crafting",
    "image": "assets/gifts/Crown.webp",
    "icon": "👑",
    "sellValue": 12
  },
  "magical-girl-pendant": {
    "name": "Magical Girl Pendant",
    "category": "crafting",
    "image": "assets/gifts/Magical-girl-pendant.webp",
    "icon": "💖",
    "sellValue": 12
  },
  "bunny-ears": {
    "name": "Bunny Ears",
    "category": "crafting",
    "image": "assets/gifts/Bunny-ears.webp",
    "icon": "🐰",
    "sellValue": 8
  },
  "flower": {
    "name": "Flower",
    "category": "crafting",
    "image": "assets/gifts/Flower.webp",
    "icon": "🌸",
    "sellValue": 5
  },
  "sleep-mask": {
    "name": "Sleep Mask",
    "category": "crafting",
    "image": "assets/gifts/Sleep-mask.webp",
    "icon": "😴",
    "sellValue": 7
  },
  "paintbrush": {
    "name": "Paintbrush",
    "category": "crafting",
    "image": "assets/gifts/Paint-brush.webp",
    "icon": "🖌️",
    "sellValue": 7
  },
  "ghost": {
    "name": "Ghost",
    "category": "crafting",
    "image": "assets/ingredients/Ghost.webp",
    "icon": "👻",
    "sellValue": 8
  },
  "demon-wing": {
    "name": "Demon Wing",
    "category": "crafting",
    "image": "assets/ingredients/Demon-wing.webp",
    "icon": "🖤",
    "sellValue": 11
  },
  "angel-wing": {
    "name": "Angel Wing",
    "category": "crafting",
    "image": "assets/ingredients/Angel-wing.webp",
    "icon": "🤍",
    "sellValue": 11
  },
  "glitter": {
    "name": "Glitter",
    "category": "crafting",
    "image": "assets/ingredients/Sparkle.webp",
    "icon": "✨",
    "sellValue": 8
  },
  "cat-ears": {
    "name": "Cat Ears",
    "category": "crafting",
    "image": "assets/gifts/Cat-ears.webp",
    "icon": "🐱",
    "sellValue": 8
  },
  "moon": {
    "name": "Moon",
    "category": "crafting",
    "image": "assets/ingredients/Moon.webp",
    "icon": "🌙",
    "sellValue": 9
  },
  "mustache": {
    "name": "Mustache",
    "category": "crafting",
    "image": "assets/gifts/Mustache.webp",
    "icon": "🥸",
    "sellValue": 6
  },
  "top-hat": {
    "name": "Top Hat",
    "category": "crafting",
    "image": "assets/gifts/Top-hat.webp",
    "icon": "🎩",
    "sellValue": 9
  },
  "bow": {
    "name": "Bow",
    "category": "crafting",
    "image": "assets/gifts/Bow.webp",
    "icon": "🎀",
    "sellValue": 7
  },
  "googly-eyes": {
    "name": "Googly Eyes",
    "category": "crafting",
    "image": "assets/ingredients/googly-eyes.webp",
    "icon": "👀",
    "sellValue": 6
  },
  "scarf": {
    "name": "Scarf",
    "category": "crafting",
    "image": "assets/ingredients/scarf.webp",
    "icon": "🧣",
    "sellValue": 7
  },
  "skateboard": {
    "name": "Skateboard",
    "category": "crafting",
    "image": "assets/ingredients/skateboard.webp",
    "icon": "🛹",
    "sellValue": 10
  },
  "wig": {
    "name": "Wig",
    "category": "crafting",
    "image": "assets/ingredients/wig.webp",
    "icon": "💇",
    "sellValue": 8
  },
  "eyebrows": {
    "name": "Eyebrows",
    "category": "crafting",
    "image": "assets/ingredients/eyebrows.webp",
    "icon": "😠",
    "sellValue": 6
  },
  "vampire-teeth": {
    "name": "Vampire Teeth",
    "category": "crafting",
    "image": "assets/ingredients/vampire-teeth.webp",
    "icon": "🧛",
    "sellValue": 8
  },
  "bathtub": {
    "name": "Bathtub",
    "category": "crafting",
    "image": "assets/ingredients/bathtub.webp",
    "icon": "🛁",
    "sellValue": 10
  },
  "flour": {
    "name": "Flour",
    "category": "crafting",
    "image": "assets/food/Flour.webp",
    "icon": "🌾",
    "sellValue": 4
  },
  "red-paint": {
    "name": "Red Paint",
    "category": "paint",
    "image": "assets/paint/Red-paint.webp",
    "icon": "🎨",
    "sellValue": 6
  },
  "dark-red-paint": {
    "name": "Dark Red Paint",
    "category": "paint",
    "image": "assets/paint/Dark-red-paint.webp",
    "icon": "🎨",
    "sellValue": 8
  },
  "magenta-paint": {
    "name": "Magenta Paint",
    "category": "paint",
    "image": "assets/paint/magenta-paint.webp",
    "icon": "🎨",
    "sellValue": 9
  },
  "orange-paint": {
    "name": "Orange Paint",
    "category": "paint",
    "image": "assets/paint/Orange-paint.webp",
    "icon": "🎨",
    "sellValue": 6
  },
  "peach-paint": {
    "name": "Peach Paint",
    "category": "paint",
    "image": "assets/paint/Peach-paint.webp",
    "icon": "🎨",
    "sellValue": 8
  },
  "gold-paint": {
    "name": "Gold Paint",
    "category": "paint",
    "image": "assets/paint/Gold-paint.webp",
    "icon": "🎨",
    "sellValue": 12
  },
  "silver-paint": {
    "name": "Silver Paint",
    "category": "paint",
    "image": "assets/paint/Silver-paint.webp",
    "icon": "🎨",
    "sellValue": 11
  },
  "bronze-paint": {
    "name": "Bronze Paint",
    "category": "paint",
    "image": "assets/paint/Bronze-paint.webp",
    "icon": "🎨",
    "sellValue": 10
  },
  "green-paint": {
    "name": "Green Paint",
    "category": "paint",
    "image": "assets/paint/Green-paint.webp",
    "icon": "🎨",
    "sellValue": 6
  },
  "mint-paint": {
    "name": "Mint Paint",
    "category": "paint",
    "image": "assets/paint/Mint-paint.webp",
    "icon": "🎨",
    "sellValue": 8
  },
  "aqua-paint": {
    "name": "Aqua Paint",
    "category": "paint",
    "image": "assets/paint/Aqua-paint.webp",
    "icon": "🎨",
    "sellValue": 9
  },
  "sky-blue-paint": {
    "name": "Sky Blue Paint",
    "category": "paint",
    "image": "assets/paint/Sky-blue-paint.webp",
    "icon": "🎨",
    "sellValue": 8
  },
  "blue-paint": {
    "name": "Blue Paint",
    "category": "paint",
    "image": "assets/paint/Blue-paint.webp",
    "icon": "🎨",
    "sellValue": 6
  },
  "periwinkle-paint": {
    "name": "Periwinkle Paint",
    "category": "paint",
    "image": "assets/paint/Periwinkle-paint.webp",
    "icon": "🎨",
    "sellValue": 10
  },
  "purple-paint": {
    "name": "Purple Paint",
    "category": "paint",
    "image": "assets/paint/Purple-paint.webp",
    "icon": "🎨",
    "sellValue": 6
  },
  "violet-paint": {
    "name": "Violet Paint",
    "category": "paint",
    "image": "assets/paint/Violet-paint.webp",
    "icon": "🎨",
    "sellValue": 8
  },
  "pink-paint": {
    "name": "Pink Paint",
    "category": "paint",
    "image": "assets/paint/Pink-paint.webp",
    "icon": "🎨",
    "sellValue": 8
  },
  "white-paint": {
    "name": "White Paint",
    "category": "paint",
    "image": "assets/paint/White-paint.webp",
    "icon": "🎨",
    "sellValue": 6
  },
  "grey-paint": {
    "name": "Grey Paint",
    "category": "paint",
    "image": "assets/paint/Grey-paint.webp",
    "icon": "🎨",
    "sellValue": 8
  },
  "black-paint": {
    "name": "Black Paint",
    "category": "paint",
    "image": "assets/paint/Black-paint.webp",
    "icon": "🎨",
    "sellValue": 6
  },
  "rainbow-paint": {
    "name": "Rainbow Paint",
    "category": "paint",
    "image": "assets/paint/Rainbow-paint.webp",
    "icon": "🎨",
    "sellValue": 16
  },
  "bread-loaf": {
    "name": "Bread Loaf",
    "category": "food",
    "image": "assets/food/Bread-loaf.webp",
    "icon": "🍽️",
    "sellValue": 4,
    "giftable": true
  },
  "apple": {
    "name": "Apple",
    "category": "food",
    "image": "assets/food/apple.webp",
    "icon": "🍎",
    "sellValue": 5,
    "giftable": true
  },
  "burger": {
    "name": "Burger",
    "category": "food",
    "image": "assets/food/Burger.webp",
    "icon": "🍽️",
    "sellValue": 8,
    "giftable": true
  },
  "cake-slice": {
    "name": "Cake Slice",
    "category": "food",
    "image": "assets/food/Cake-slice.webp",
    "icon": "🍽️",
    "sellValue": 8,
    "giftable": true
  },
  "cake": {
    "name": "Cake",
    "category": "food",
    "image": "assets/food/Cake.webp",
    "icon": "🍽️",
    "sellValue": 12,
    "giftable": true
  },
  "champagne": {
    "name": "Champagne",
    "category": "food",
    "image": "assets/food/Champagne.webp",
    "icon": "🍽️",
    "sellValue": 12,
    "giftable": true
  },
  "chocolate-brioche": {
    "name": "Chocolate Brioche",
    "category": "food",
    "image": "assets/food/Chocolate-brioche.webp",
    "icon": "🍽️",
    "sellValue": 7,
    "giftable": true
  },
  "concha": {
    "name": "Concha",
    "category": "food",
    "image": "assets/food/Concha.webp",
    "icon": "🍽️",
    "sellValue": 6,
    "giftable": true
  },
  "cookie": {
    "name": "Cookie",
    "category": "food",
    "image": "assets/food/Cookie.webp",
    "icon": "🍽️",
    "sellValue": 5,
    "giftable": true
  },
  "croissant": {
    "name": "Croissant",
    "category": "food",
    "image": "assets/food/Croissant.webp",
    "icon": "🍽️",
    "sellValue": 6,
    "giftable": true
  },
  "cupcake": {
    "name": "Cupcake",
    "category": "food",
    "image": "assets/food/Cupcake.webp",
    "icon": "🍽️",
    "sellValue": 9,
    "giftable": true
  },
  "fancy-milk-tea": {
    "name": "Fancy Milk Tea",
    "category": "food",
    "image": "assets/food/Fancy-milk-tea.webp",
    "icon": "🍽️",
    "sellValue": 10,
    "giftable": true
  },
  "fruit-cup": {
    "name": "Fruit Cup",
    "category": "food",
    "image": "assets/food/Fruit-cup.webp",
    "icon": "🍽️",
    "sellValue": 6,
    "giftable": true
  },
  "fruit-tart": {
    "name": "Fruit Tart",
    "category": "food",
    "image": "assets/food/Fruit-tart.webp",
    "icon": "🍽️",
    "sellValue": 9,
    "giftable": true
  },
  "gummy-bear": {
    "name": "Gummy Bear",
    "category": "food",
    "image": "assets/food/Gummy-bear.webp",
    "icon": "🍽️",
    "sellValue": 6,
    "giftable": true
  },
  "lemon": {
    "name": "Lemon",
    "category": "food",
    "image": "assets/food/Lemon.webp",
    "icon": "🍽️",
    "sellValue": 5,
    "giftable": true
  },
  "lime": {
    "name": "Lime",
    "category": "food",
    "image": "assets/food/Lime.webp",
    "icon": "🍽️",
    "sellValue": 5,
    "giftable": true
  },
  "lollipop": {
    "name": "Lollipop",
    "category": "food",
    "image": "assets/food/Lollipop.webp",
    "icon": "🍽️",
    "sellValue": 6,
    "giftable": true
  },
  "milk-tea": {
    "name": "Milk Tea",
    "category": "food",
    "image": "assets/food/Milk-tea.webp",
    "icon": "🍽️",
    "sellValue": 7,
    "giftable": true
  },
  "milk": {
    "name": "Milk",
    "category": "food",
    "image": "assets/food/Milk.webp",
    "icon": "🍽️",
    "sellValue": 3,
    "giftable": true
  },
  "mushroom": {
    "name": "Mushroom",
    "category": "food",
    "image": "assets/food/Mushroom.webp",
    "icon": "🍽️",
    "sellValue": 6,
    "giftable": true
  },
  "parfait": {
    "name": "Parfait",
    "category": "food",
    "image": "assets/food/Parfait.webp",
    "icon": "🍽️",
    "sellValue": 9,
    "giftable": true
  },
  "pizza": {
    "name": "Pizza",
    "category": "food",
    "image": "assets/food/Pizza.webp",
    "icon": "🍽️",
    "sellValue": 8,
    "giftable": true
  },
  "pudding": {
    "name": "Pudding",
    "category": "food",
    "image": "assets/food/Pudding.webp",
    "icon": "🍽️",
    "sellValue": 7,
    "giftable": true
  },
  "strawberry-shortcake": {
    "name": "Strawberry Shortcake",
    "category": "food",
    "image": "assets/food/Strawberry-shortcake.webp",
    "icon": "🍽️",
    "sellValue": 10,
    "giftable": true
  },
  "strawberry": {
    "name": "Strawberry",
    "category": "food",
    "image": "assets/food/Strawberry.webp",
    "icon": "🍽️",
    "sellValue": 8,
    "giftable": true
  },
  "water": {
    "name": "Water",
    "category": "food",
    "image": "assets/food/Water.webp",
    "icon": "🍽️",
    "sellValue": 1,
    "giftable": true
  },
  "watermelon": {
    "name": "Watermelon",
    "category": "food",
    "image": "assets/food/Watermelon.webp",
    "icon": "🍽️",
    "sellValue": 7,
    "giftable": true
  },
  "wedding-cake": {
    "name": "Wedding Cake",
    "category": "food",
    "image": "assets/food/Wedding-cake.webp",
    "icon": "🍽️",
    "sellValue": 25,
    "giftable": true
  },
  "bouquet": {
    "name": "Bouquet",
    "category": "gift",
    "image": "assets/gifts/Bouquet.webp",
    "icon": "🎁",
    "sellValue": 10,
    "giftable": true
  },
  "heart-locket": {
    "name": "Heart Locket",
    "category": "gift",
    "image": "assets/gifts/Heart-locket.webp",
    "icon": "🎁",
    "sellValue": 14,
    "giftable": true
  },
  "love-letter": {
    "name": "Love Letter",
    "category": "gift",
    "image": "assets/gifts/Love-letter.webp",
    "icon": "🎁",
    "sellValue": 8,
    "giftable": true
  },
  "rings": {
    "name": "Rings",
    "category": "gift",
    "image": "assets/gifts/Rings.webp",
    "icon": "🎁",
    "sellValue": 20,
    "giftable": true
  },
  "teddy-bear": {
    "name": "Teddy Bear",
    "category": "gift",
    "image": "assets/gifts/Teddy-bear.webp",
    "icon": "🎁",
    "sellValue": 12,
    "giftable": true
  },
  ...makePaintableFurnitureItems(),

  // Legacy Pet Bed IDs are kept only long enough to migrate older saves.
  "petbed-gray": {
    "name": "Legacy Gray Pet Bed",
    "category": "legacy-furniture",
    "image": "assets/furniture/pet-beds/Bed-grey.webp",
    "icon": "♡",
    "sellValue": 0,
    "legacyFurnitureTarget": "petbed-grey"
  },
  "petbed-cream": {
    "name": "Legacy Cream Pet Bed",
    "category": "legacy-furniture",
    "image": "assets/furniture/pet-beds/Bed-white.webp",
    "icon": "♡",
    "sellValue": 0,
    "legacyFurnitureTarget": "petbed-white"
  },
  "shelf-white": {
    "name": "White Six-Shelf",
    "category": "furniture",
    "image": "assets/furniture/shelves/shelf-white.webp",
    "icon": "▤",
    "sellValue": 14,
    "furnitureSlot": "left",
    "furnitureType": "shelf",
    "duckPerch": "shelf",
    "thumbBounds": [0, 320, 254, 1807]
  },
  "shelf-dark-brown": {
    "name": "Dark Brown Six-Shelf",
    "category": "furniture",
    "image": "assets/furniture/shelves/shelf-dark-brown.webp",
    "icon": "▤",
    "sellValue": 14,
    "furnitureSlot": "left",
    "furnitureType": "shelf",
    "duckPerch": "shelf",
    "thumbBounds": [0, 320, 254, 1807]
  },
  "shelf-brown": {
    "name": "Brown Six-Shelf",
    "category": "furniture",
    "image": "assets/furniture/shelves/shelf-brown.webp",
    "icon": "▤",
    "sellValue": 14,
    "furnitureSlot": "left",
    "furnitureType": "shelf",
    "duckPerch": "shelf",
    "thumbBounds": [0, 320, 254, 1807]
  },
  "book-shelf-brown": {
    "name": "Brown Book Shelf",
    "category": "furniture",
    "image": "assets/furniture/book-shelves/book-shelf-brown.png",
    "icon": "▔",
    "sellValue": 0,
    "furnitureSlot": "bookShelf",
    "furnitureType": "bookShelf",
    "thumbBounds": [327, 292, 753, 347]
  },
  "book-shelf-white": {
    "name": "White Book Shelf",
    "category": "furniture",
    "image": "assets/furniture/book-shelves/book-shelf-white.png",
    "icon": "▔",
    "sellValue": 0,
    "furnitureSlot": "bookShelf",
    "furnitureType": "bookShelf",
    "thumbBounds": [327, 292, 753, 347]
  },
  "book-shelf-dark": {
    "name": "Dark Book Shelf",
    "category": "furniture",
    "image": "assets/furniture/book-shelves/book-shelf-dark.png",
    "icon": "▔",
    "sellValue": 0,
    "furnitureSlot": "bookShelf",
    "furnitureType": "bookShelf",
    "thumbBounds": [327, 292, 753, 347]
  },
  "dresser-brown": {
    "name": "Brown Dresser",
    "category": "furniture",
    "image": "assets/furniture/dressers/dresser-brown.webp",
    "icon": "▰",
    "sellValue": 14,
    "furnitureSlot": "left",
    "furnitureType": "dresser",
    "duckPerch": "dresser",
    "thumbBounds": [0, 1278, 248, 1832]
  },
  "dresser-dark-brown": {
    "name": "Dark Brown Dresser",
    "category": "furniture",
    "image": "assets/furniture/dressers/dresser-dark-brown.webp",
    "icon": "▰",
    "sellValue": 14,
    "furnitureSlot": "left",
    "furnitureType": "dresser",
    "duckPerch": "dresser",
    "thumbBounds": [0, 1278, 248, 1832]
  },
  "bookshelf": {
    "name": "Bookshelf", "category": "furniture",
    "image": "assets/furniture/shelves/shelf-white.webp", "icon": "▤",
    "sellValue": 0, "furnitureSlot": "left", "furnitureType": "shelf",
    "duckPerch": "shelf", "thumbBounds": [0,320,254,1807]
  },
  "dresser": {
    "name": "Dresser", "category": "furniture",
    "image": "assets/furniture/dressers/dresser-brown.webp", "icon": "▰",
    "sellValue": 0, "furnitureSlot": "left", "furnitureType": "dresser",
    "duckPerch": "dresser", "thumbBounds": [0,1278,248,1832]
  },
  "rug-cloud-dark": {
    "name": "Dark Cloud Rug",
    "category": "furniture",
    "image": "assets/furniture/rugs/rug-cloud-dark.webp",
    "icon": "☁",
    "sellValue": 10,
    "furnitureSlot": "rug",
    "furnitureType": "rug",
    "thumbBounds": [282, 1730, 829, 1906]
  },
  "rug-cloud-white": {
    "name": "White Cloud Rug",
    "category": "furniture",
    "image": "assets/furniture/rugs/rug-cloud-white.webp",
    "icon": "☁",
    "sellValue": 10,
    "furnitureSlot": "rug",
    "furnitureType": "rug",
    "thumbBounds": [282, 1730, 829, 1906]
  },
  "rug-heart-white": {
    "name": "White Heart Rug",
    "category": "furniture",
    "image": "assets/furniture/rugs/rug-heart-white.webp",
    "icon": "♡",
    "sellValue": 10,
    "furnitureSlot": "rug",
    "furnitureType": "rug",
    "thumbBounds": [323, 1731, 862, 1920]
  },
  "rug-heart-dark": {
    "name": "Dark Heart Rug",
    "category": "furniture",
    "image": "assets/furniture/rugs/rug-heart-dark.webp",
    "icon": "♡",
    "sellValue": 10,
    "furnitureSlot": "rug",
    "furnitureType": "rug",
    "thumbBounds": [323, 1731, 862, 1920]
  },
  "rug-heart-pink": {
    "name": "Pink Heart Rug",
    "category": "furniture",
    "image": "assets/furniture/rugs/rug-heart-pink.webp",
    "icon": "♡",
    "sellValue": 10,
    "furnitureSlot": "rug",
    "furnitureType": "rug",
    "thumbBounds": [323, 1731, 862, 1920]
  },
  "rug-heart-blue": {
    "name": "Blue Heart Rug",
    "category": "furniture",
    "image": "assets/furniture/rugs/rug-heart-blue.webp",
    "icon": "♡",
    "sellValue": 10,
    "furnitureSlot": "rug",
    "furnitureType": "rug",
    "thumbBounds": [323, 1731, 862, 1920]
  }
};

const ITEM_NAME_TO_ID = Object.fromEntries(
  Object.entries(ITEMS).map(([id, item]) => [item.name.toLowerCase(), id])
);

const ITEM_ALIASES = {
  "jester hat": "jester-bell",
  "jester-hat": "jester-bell",
  "jester bell": "jester-bell",
  "jester-bell": "jester-bell",
  "bunny hat": "bunny-ears",
  "bunny-hat": "bunny-ears",
  "bunny ears": "bunny-ears",
  "bunny-ears": "bunny-ears",
  "eye mask": "sleep-mask",
  "eye-mask": "sleep-mask",
  "sleep mask": "sleep-mask",
  "paint brush": "paintbrush",
  "paintbrush": "paintbrush",
  "sparkle": "glitter",
  "glitter": "glitter"
};

const SHOPPING_LOOT_POOL = [
  "standard-duck",
  "sunglasses",
  "gummy-bear",
  "yarn",
  "thread",
  "party-hat",
  "knife",
  "game-controller",
  "pill",
  "ufo",
  "pocket-monster-ball",
  "jester-bell",
  "crown",
  "magical-girl-pendant",
  "bunny-ears",
  "mushroom",
  "flower",
  "sleep-mask",
  "paintbrush",
  "ghost",
  "pudding",
  "cupcake",
  "pizza",
  "burger",
  "lemon",
  "lime",
  "watermelon",
  "strawberry",
  "demon-wing",
  "angel-wing",
  "glitter",
  "cat-ears",
  "moon",
  "lollipop",
  "mustache",
  "top-hat",
  "bow",
  "googly-eyes",
  "scarf",
  "skateboard",
  "wig",
  "eyebrows",
  "vampire-teeth",
  "bathtub",
  "apple"
];


const SHOP_CATEGORIES = {
  supplies: {
    label: "Duck Supplies",
    subtitle: "Useful supplies for crafting your duck collection."
  },
  food: {
    label: "Food",
    subtitle: "Stock up on treats to gift your OCs. Every giftable food item is available here."
  },
  paint: {
    label: "Paint",
    subtitle: "Buy the base paint colors here. Mixed colors still come from Paint Crafting!"
  },
  battle: {
    label: "Battle Items",
    subtitle: "Stock up for Duck Quest. Lil Pons befriend defeated enemies; Pink and Gold Hearts restore HP."
  },
  profiles: {
    label: "Invitations",
    subtitle: "Invite new OCs to the hub and unlock their wardrobe pages."
  },
  rooms: {
    label: "Room Styles",
    subtitle: "Unlock a new room color permanently here."
  },
  furniture: {
    label: "Furniture",
    subtitle: "Paintable furniture starts in White. Buy extra bases, then recolor them in Furniture Crafting!"
  },
  hair: {
    label: "Hair",
    subtitle: "Permanent hairstyle unlocks."
  },
  clothing: {
    label: "Clothing",
    subtitle: "Permanent clothing unlocks."
  },
  shoes: {
    label: "Shoes",
    subtitle: "Permanent shoe unlocks."
  },
  accessories: {
    label: "Accessories",
    subtitle: "Permanent accessory unlocks."
  }
};

// Harder economy: Standard Duck is 75 coins and always stays first.
// v24.119: Food is built from the full ITEMS food catalog so no food can be
// accidentally left out of the Shop again. Prices keep the existing tiers.
const FOOD_SHOP_ORDER = Object.freeze([
  "water", "milk", "apple", "lemon", "lime", "strawberry", "cookie",
  "gummy-bear", "lollipop", "bread-loaf", "fruit-cup", "milk-tea",
  "pudding", "watermelon", "mushroom", "burger", "pizza", "cake-slice",
  "croissant", "cupcake", "fruit-tart", "strawberry-shortcake",
  "fancy-milk-tea", "concha", "cake", "champagne", "chocolate-brioche",
  "parfait", "wedding-cake"
]);
const FOOD_SHOP_PRICES = Object.freeze({
  water:50, milk:50, apple:50, lemon:50, lime:50, strawberry:50, cookie:50,
  "gummy-bear":50, lollipop:50, "bread-loaf":60, "fruit-cup":60,
  "milk-tea":60, pudding:60, watermelon:60, mushroom:60, burger:75, pizza:75,
  "cake-slice":75, croissant:75, cupcake:75, "fruit-tart":75,
  "strawberry-shortcake":90, "fancy-milk-tea":90, concha:90, cake:100,
  champagne:125, "chocolate-brioche":125, parfait:125, "wedding-cake":150
});
const ALL_FOOD_SHOP_IDS = Object.freeze([
  ...FOOD_SHOP_ORDER.filter(itemId => ITEMS[itemId]?.category === "food"),
  ...Object.keys(ITEMS)
    .filter(itemId => ITEMS[itemId]?.category === "food" && !FOOD_SHOP_ORDER.includes(itemId))
    .sort((a, b) => String(ITEMS[a]?.name || a).localeCompare(String(ITEMS[b]?.name || b)))
]);
function foodShopPrice(itemId) {
  return FOOD_SHOP_PRICES[itemId] ?? 60;
}

// Base colors are the paints that are not produced by PAINT_RECIPES.
// All are repeat-buy and cost 60 coins.
const BASE_PAINT_SHOP_IDS = Object.freeze([
  "red-paint", "orange-paint", "gold-paint", "silver-paint", "bronze-paint",
  "green-paint", "blue-paint", "purple-paint", "white-paint", "black-paint"
]);

const SHOP_STOCK = {
  supplies: [
    { itemId: "standard-duck", price: 75 },
    { itemId: "dash-cart-pink", price: 500 },
    { itemId: "dash-cart-mint", price: 500 },
    { itemId: "dash-cart-purple", price: 600 },
    { itemId: "dash-cart-black", price: 600 },
    { itemId: "sunglasses", price: 50 },
    { itemId: "yarn", price: 50 },
    { itemId: "thread", price: 50 },
    { itemId: "party-hat", price: 50 },
    { itemId: "knife", price: 60 },
    { itemId: "game-controller", price: 60 },
    { itemId: "pill", price: 50 },
    { itemId: "ufo", price: 75 },
    { itemId: "pocket-monster-ball", price: 75 },
    { itemId: "jester-bell", price: 60 },
    { itemId: "crown", price: 75 },
    { itemId: "magical-girl-pendant", price: 75 },
    { itemId: "bunny-ears", price: 60 },
    { itemId: "flower", price: 50 },
    { itemId: "sleep-mask", price: 50 },
    { itemId: "paintbrush", price: 50 },
    { itemId: "ghost", price: 60 },
    { itemId: "demon-wing", price: 75 },
    { itemId: "angel-wing", price: 75 },
    { itemId: "glitter", price: 60 },
    { itemId: "cat-ears", price: 60 },
    { itemId: "moon", price: 60 },
    { itemId: "mustache", price: 50 },
    { itemId: "top-hat", price: 60 },
    { itemId: "bow", price: 50 },
    { itemId: "googly-eyes", price: 50 },
    { itemId: "scarf", price: 60 },
    { itemId: "skateboard", price: 75 },
    { itemId: "wig", price: 60 },
    { itemId: "eyebrows", price: 50 },
    { itemId: "vampire-teeth", price: 60 },
    { itemId: "bathtub", price: 75 }
  ],
  food: ALL_FOOD_SHOP_IDS.map(itemId => ({ itemId, price: foodShopPrice(itemId) })),
  paint: BASE_PAINT_SHOP_IDS.map(itemId => ({ itemId, price: 60 })),
  battle: [
    { itemId: "buddy-pon", price: 50 },
    { itemId: "super-buddy-pon", price: 100 },
    { itemId: "boss-buddy-pon", price: 175 },
    { itemId: "pink-heart-refill", price: 75 },
    { itemId: "gold-heart-refill", price: 250 }
  ],
  profiles: [
    { characterId: "miko", price: 1500 },
    { characterId: "io", price: 1500 },
    { characterId: "miho", price: 1500 },
    { characterId: "annika", price: 1500 },
    { characterId: "shiyu", price: 1500 },
    { characterId: "angel", price: 1500 },
    { characterId: "momoko", price: 1500 }
  ],
  rooms: [
    { roomId: "green", price: 350 },
    { roomId: "blue", price: 350 },
    { roomId: "purple", price: 350 },
    { roomId: "peach", price: 350 },
    { roomId: "pink", price: 350 },
    { roomId: "dark-purple", price: 350 },
    { roomId: "cotton-candy", price: 350 },
    { roomId: "chocolate-brown", price: 350 },
    { wallpaperId: "pink-gingham-wallpaper", price: 125 },
    { wallpaperId: "strawberry-cream-wallpaper", price: 135 },
    { wallpaperId: "mint-checker-wallpaper", price: 135 },
    { wallpaperId: "tiny-hearts-wallpaper", price: 145 },
    { wallpaperId: "daisy-picnic-wallpaper", price: 150 },
    { wallpaperId: "cloudy-blue-wallpaper", price: 155 },
    { wallpaperId: "lavender-stripes-wallpaper", price: 155 },
    { wallpaperId: "peach-polka-wallpaper", price: 165 },
    { wallpaperId: "rose-ribbon-wallpaper", price: 170 },
    { wallpaperId: "berry-bows-wallpaper", price: 175 },
    { wallpaperId: "soft-cloud-check-wallpaper", price: 175 },
    { wallpaperId: "midnight-starfall-wallpaper", price: 185 },
    { wallpaperId: "crown-confetti-wallpaper", price: 185 }
  ],
  furniture: [
    { itemId: "petbed-white", price: 200, customizableFurniture: true, maxQuantity: 21 },
    { itemId: "lights-white", price: 200, customizableFurniture: true, maxQuantity: 21 },
    { itemId: "dresser", price: 225 },
    { itemId: "rug-cloud-dark", price: 160 },
    { itemId: "rug-cloud-white", price: 160 },
    { itemId: "rug-heart-white", price: 160 },
    { itemId: "rug-heart-dark", price: 160 },
    { itemId: "rug-heart-pink", price: 160 },
    { itemId: "rug-heart-blue", price: 160 }
  ],
  hair: [
    { wardrobeId: "io-hair-pigtails", price: 150 },
    { wardrobeId: "io-hair-long", price: 150 },
    { wardrobeId: "hair-low-pigtails", price: 150 },
    { wardrobeId: "hair-ponytail", price: 150 },
    { wardrobeId: "hair-long-pigtails", price: 150 },
    { wardrobeId: "hair-jellyfish", price: 150 },
    { wardrobeId: "miko-bangs-pinned", price: 150 },
    { wardrobeId: "miho-hair-long", price: 150 },
    { wardrobeId: "annika-hair-ponytail", price: 150 },
    { wardrobeId: "shiyu-hair-short", price: 150 },
    { wardrobeId: "shiyu-hair-long", price: 150 },
    { wardrobeId: "angel-hair-braids", price: 150 },
    { wardrobeId: "angel-hair-ponytail", price: 150 },
    { wardrobeId: "angel-hair-short", price: 150 },
    { wardrobeId: "angel-hair-long", price: 150 }
  ],
  clothing: [
    { wardrobeId: "io-magical-stockings", price: 150 },
    { wardrobeId: "io-magical-dress", price: 150 },
    { wardrobeId: "io-mew-dress", price: 150 },
    { wardrobeId: "io-mew-jacket", price: 150 },
    { wardrobeId: "top-shirt", price: 150 },
    { wardrobeId: "bottom-fluffy", price: 150 },
    { wardrobeId: "socks-blue", price: 150 },
    { wardrobeId: "jacket", price: 150 },
    { wardrobeId: "miko-top-sweater", price: 150 },
    { wardrobeId: "miko-bottom-jeans", price: 150 },
    { wardrobeId: "miko-top-big-shirt", price: 150 },
    { wardrobeId: "miko-bottom-boxers", price: 150 },
    { wardrobeId: "miko-socks", price: 150 },
    { wardrobeId: "peep-dress-white", price: 150 },
    { wardrobeId: "peep-legwear-white-lace", price: 150 },
    { wardrobeId: "peep-cardigan-white", price: 150 },
    { wardrobeId: "miko-shirt-blouse", price: 150 },
    { wardrobeId: "miko-bottom-shorts", price: 150 },
    { wardrobeId: "miko-socks-garter", price: 150 },
    { wardrobeId: "miko-outer-black-blazer", price: 150 },
    { wardrobeId: "miho-top-shirt", price: 150 },
    { wardrobeId: "miho-top-button-shirt", price: 150 },
    { wardrobeId: "miho-jacket-red", price: 150 },
    { wardrobeId: "miho-bottom-skirt", price: 150 },
    { wardrobeId: "miho-bottom-slit-skirt", price: 150 },
    { wardrobeId: "miho-bottom-shorts", price: 150 },
    { wardrobeId: "miho-legwear-laceup", price: 150 },
    { wardrobeId: "annika-sheer-shirt", price: 150 },
    { wardrobeId: "annika-bow-sweater", price: 150 },
    { wardrobeId: "annika-leotard", price: 150 },
    { wardrobeId: "annika-black-stockings", price: 150 },
    { wardrobeId: "annika-circus-stockings", price: 150 },
    { wardrobeId: "shiyu-babydoll", price: 150 },
    { wardrobeId: "angel-top-sweater", price: 150 },
    { wardrobeId: "angel-bottom-pleated", price: 150 },
    { wardrobeId: "angel-top-frill", price: 150 },
    { wardrobeId: "angel-bottom-shorts", price: 150 },
    { wardrobeId: "shiyu-frill-stockings", price: 150 },
    { wardrobeId: "angel-legwear-tights", price: 150 },
    { wardrobeId: "momoko-ninja-hoodie", price: 150 },
    { wardrobeId: "momoko-ninja-fishnets", price: 150 },
    { wardrobeId: "momoko-sweet-dress", price: 150 },
    { wardrobeId: "momoko-sweet-frills", price: 150 }
  ],
  shoes: [
    { wardrobeId: "io-magical-boots", price: 150 },
    { wardrobeId: "io-mew-boots", price: 150 },
    { wardrobeId: "shoes-sneaker", price: 150 },
    { wardrobeId: "peep-shoes-white-mary-jane", price: 150 },
    { wardrobeId: "miko-shoes-fancy-loafers", price: 150 },
    { wardrobeId: "miho-shoes-booties", price: 150 },
    { wardrobeId: "annika-shoes-booties", price: 150 },
    { wardrobeId: "annika-shoes-folded-booties", price: 150 },
    { wardrobeId: "shiyu-booties", price: 150 },
    { wardrobeId: "angel-shoes-mary-janes", price: 150 },
    { wardrobeId: "momoko-ninja-boots", price: 150 },
    { wardrobeId: "momoko-sweet-boots", price: 150 }
  ],
  accessories: [
    { wardrobeId: "io-magical-back-bow", price: 150 },
    { wardrobeId: "io-sheep-ears", price: 150 },
    { wardrobeId: "io-crown", price: 150 },
    { wardrobeId: "io-mew-garter", price: 150 },
    { wardrobeId: "io-mew-collar", price: 150 },
    { wardrobeId: "cow-ears", price: 150 },
    { wardrobeId: "tail-cow", price: 150 },
    { wardrobeId: "collar", price: 150 },
    { wardrobeId: "leg-bandage", price: 150 },
    { wardrobeId: "horns", price: 150 },
    { wardrobeId: "hair-side-ribbon", price: 150 },
    { wardrobeId: "large-back-bow", price: 150 },
    { wardrobeId: "beret", price: 150 },
    { wardrobeId: "peep-bow-white", price: 150 },
    { wardrobeId: "miko-headband", price: 150 },
    { wardrobeId: "miko-hairpins-black", price: 150 },
    { wardrobeId: "miho-bow-low", price: 150 },
    { wardrobeId: "miho-neck-bow", price: 150 },
    { wardrobeId: "annika-hair-bow-high", price: 150 },
    { wardrobeId: "annika-circus-back-bow", price: 150 },
    { wardrobeId: "annika-scarf", price: 150 },
    { wardrobeId: "shiyu-big-ribbon", price: 150 },
    { wardrobeId: "angel-hair-bow-big", price: 150 },
    { wardrobeId: "angel-hair-ribbons-large", price: 150 }
  ]
};

const SHOP_MAX_QUANTITY = 10;

const PAINT_RECIPES = {
  "dark-red-paint": {
    "red-paint": 1,
    "black-paint": 1
  },
  "magenta-paint": {
    "pink-paint": 1,
    "red-paint": 1
  },
  "peach-paint": {
    "orange-paint": 1,
    "white-paint": 1
  },
  "mint-paint": {
    "green-paint": 1,
    "white-paint": 1
  },
  "aqua-paint": {
    "green-paint": 1,
    "blue-paint": 1
  },
  "sky-blue-paint": {
    "blue-paint": 1,
    "white-paint": 1
  },
  "periwinkle-paint": {
    "blue-paint": 1,
    "purple-paint": 1,
    "white-paint": 1
  },
  "violet-paint": {
    "purple-paint": 1,
    "white-paint": 1
  },
  "pink-paint": {
    "red-paint": 1,
    "white-paint": 1
  },
  "grey-paint": {
    "white-paint": 1,
    "black-paint": 1
  },
  "rainbow-paint": {
    "red-paint": 1,
    "orange-paint": 1,
    "green-paint": 1,
    "blue-paint": 1,
    "purple-paint": 1
  }
};

const FURNITURE_RECIPES = Object.freeze(Object.fromEntries(
  Object.values(PAINTABLE_FURNITURE_FAMILIES).flatMap(family =>
    FURNITURE_COLOR_OPTIONS
      .filter(color => color.id !== "white" && color.paintItemId)
      .map(color => [
        `${family.itemPrefix}${color.id}`,
        {
          familyId: family.id,
          colorId: color.id,
          recipe: {
            [family.baseItemId]: 1,
            [color.paintItemId]: 1
          }
        }
      ])
  )
));

const DUCKS = {
  "lain-duck": {name:"Lain Duck",file:"duck-quest/assets/love-interests/lain/Lain-duck.png",acquisition:"love-interest-lain"},
  "tamao-duck": {name:"Tamao Duck",file:"duck-quest/assets/love-interests/tamao/Tamao-Duck.png",acquisition:"love-interest-tamao"},
  "shin-duck": {name:"Shin Duck",file:"duck-quest/assets/love-interests/shin/Shin-duck.png",acquisition:"love-interest-shin"},
  "bubble-duck": {name:"Bubble Duck",file:"duck-quest/assets/love-interests/bubble/Bubble-duck.png",acquisition:"love-interest-bubble"},
  "jenson-duck": {
    "name": "Jenson Duck",
    "file": "duck-quest/assets/love-interests/jenson/Jenson-duck.png",
    "acquisition": "love-interest-jenson"
  },
  "moriko-duck": {
    "name": "Moriko Duck",
    "file": "duck-quest/assets/love-interests/moriko/Moriko-duck.png",
    "acquisition": "love-interest-moriko"
  },
  "nene-duck": {
    "name": "Nene Duck",
    "file": "duck-quest/assets/love-interests/nene/Nene-duck.png",
    "acquisition": "love-interest-nene"
  },
  "nico-duck": {
    "name": "Nico Duck",
    "file": "duck-quest/assets/love-interests/nico/Nico-duck.png",
    "acquisition": "love-interest-nico"
  },
  "cybil-duck": {
    "name": "Cybil Duck",
    "file": "duck-quest/assets/love-interests/cybil/Cybil-duck.png",
    "acquisition": "love-interest-cybil"
  },
  "luka-duck": {
    "name": "Luka Duck",
    "file": "duck-quest/assets/love-interests/luka/Luka-duck.png",
    "acquisition": "love-interest-luka"
  },
  "midori-duck": {
    "name": "Midori Duck",
    "file": "duck-quest/assets/love-interests/midori/Midori-duck.png",
    "acquisition": "love-interest-midori"
  },
  "kiri-duck": {
    "name": "Kiri Duck",
    "file": "duck-quest/assets/love-interests/kiri/Kiri-duck.png",
    "acquisition": "love-interest-kiri"
  },
  "quin-duck": {
    "name": "Quin Duck",
    "file": "duck-quest/assets/love-interests/quin/Quin-duck.png",
    "acquisition": "love-interest-quin"
  },
  "circe-duck": {
    "name": "Circe Duck",
    "file": "duck-quest/assets/love-interests/circe/Circe-duck.png",
    "acquisition": "love-interest-circe"
  },
  "westley-duck": {
    "name": "Westley Duck",
    "file": "duck-quest/assets/love-interests/westley/Westley-duck.png",
    "acquisition": "love-interest-westley"
  },
  "yuzuru-duck": {
    "name": "Yuzuru Duck",
    "file": "duck-quest/assets/love-interests/yuzuru/Yuzuru-duck.png",
    "acquisition": "love-interest-yuzuru"
  },
  "devlin-duck": {
    "name": "Devlin Duck",
    "file": "duck-quest/assets/love-interests/devlin/Devlin-duck.png",
    "acquisition": "love-interest-devlin"
  },
  "hibiki-duck": {
    "name": "Hibiki Duck",
    "file": "duck-quest/assets/love-interests/hibiki/Hibiki-duck.png",
    "acquisition": "love-interest-hibiki"
  },
  "cheryln-duck": {
    "name": "Cheryln Duck",
    "file": "duck-quest/assets/love-interests/cheryln/Cheryln-duck.png",
    "acquisition": "love-interest-cheryln"
  },
  "shinobu-duck": {
    "name": "Shinobu Duck",
    "file": "duck-quest/assets/love-interests/shinobu/Shinobu-duck.png",
    "acquisition": "love-interest-shinobu"
  },
  "ranger-duck": { "name": "Ranger Duck", "file": "duck-quest/assets/love-interests/ranger/Ranger-duck.png", "acquisition": "love-interest-ranger" },
  "lovell-duck": { "name": "Lovell Duck", "file": "duck-quest/assets/love-interests/lovell/Lovell-duck.png", "acquisition": "love-interest-lovell" },
  "collin-duck": { "name": "Collin Duck", "file": "duck-quest/assets/love-interests/collin/Collin-duck.png", "acquisition": "love-interest-collin" },
  "beau-duck": { "name": "Beau Duck", "file": "duck-quest/assets/love-interests/beau/Beau-duck.png", "acquisition": "love-interest-beau" },
  "ein-duck": { "name": "Ein Duck", "file": "duck-quest/assets/love-interests/ein/Ein-duck.png", "acquisition": "love-interest-ein" },
  "ideno-duck": { "name": "Ideno Duck", "file": "duck-quest/assets/love-interests/ideno/Ideno-duck.png", "acquisition": "love-interest-ideno" },
  "hinaru-duck": { "name": "Hinaru Duck", "file": "duck-quest/assets/love-interests/hinaru/Hinaru-duck.png", "acquisition": "love-interest-hinaru" },
  "lukio-duck": {
    "name": "Lukio Duck",
    "file": "duck-quest/assets/love-interests/lukio/Lukio-duck.png",
    "acquisition": "love-interest-lukio"
  },
  "angry-duck": {
    "name": "Angry Duck",
    "file": "assets/ducks/angry-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "eyebrows": 1
    }
  },
  "apple-duck": {
    "name": "Apple Duck",
    "file": "assets/ducks/apple-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "apple": 1
    }
  },
  "bathtime-duck": {
    "name": "Bathtime Duck",
    "file": "assets/ducks/bathtime-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "bathtub": 1
    }
  },
  "duck-on-skateboard": {
    "name": "Duck on a Skateboard",
    "file": "assets/ducks/duck-on-skateboard.webp",
    "recipe": {
      "standard-duck": 1,
      "skateboard": 1
    }
  },
  "googly-eye-duck": {
    "name": "Googly Eye Duck",
    "file": "assets/ducks/googly-eye-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "googly-eyes": 1
    }
  },
  "long-hair-duck": {
    "name": "Long Hair Duck",
    "file": "assets/ducks/long-hair-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "wig": 1
    }
  },
  "magenta-duck": {
    "name": "Magenta Duck",
    "file": "assets/ducks/magenta-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "magenta-paint": 1
    }
  },
  "pile-of-tiny-ducks": {
    "name": "Pile of Tiny Ducks",
    "file": "assets/ducks/pile-of-tiny-ducks.webp",
    "acquisition": "hundred-tiny-sightings"
  },
  "scarf-duck": {
    "name": "Scarf Duck",
    "file": "assets/ducks/scarf-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "scarf": 1
    }
  },
  "vampire-duck": {
    "name": "Vampire Duck",
    "file": "assets/ducks/vampire-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "vampire-teeth": 1
    }
  },
  "alien-duck": {
    "name": "Alien Duck",
    "file": "assets/ducks/Alien-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "ufo": 1
    }
  },
  "angel-duck": {
    "name": "Heavenly Duck",
    "file": "assets/ducks/Angel-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "angel-wing": 1
    }
  },
  "aqua-duck": {
    "name": "Aqua Duck",
    "file": "assets/ducks/Aqua-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "aqua-paint": 1
    }
  },
  "artist-duck": {
    "name": "Artist Duck",
    "file": "assets/ducks/Artist-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "paintbrush": 1
    }
  },
  "black-duck": {
    "name": "Black Duck",
    "file": "assets/ducks/Black-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "black-paint": 1
    }
  },
  "blue-duck": {
    "name": "Blue Duck",
    "file": "assets/ducks/Blue-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "blue-paint": 1
    }
  },
  "bow-duck": {
    "name": "Bow Duck",
    "file": "assets/ducks/Bow-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "bow": 1
    }
  },
  "bronze-duck": {
    "name": "Bronze Duck",
    "file": "assets/ducks/Bronze-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "bronze-paint": 1
    }
  },
  "bunny-duck": {
    "name": "Bunny Duck",
    "file": "assets/ducks/Bunny-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "bunny-ears": 1
    }
  },
  "burger-duck": {
    "name": "Burger Duck",
    "file": "assets/ducks/Burger-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "burger": 1
    }
  },
  "cat-duck": {
    "name": "Cat Duck",
    "file": "assets/ducks/Cat-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "cat-ears": 1
    }
  },
  "cool-duck": {
    "name": "Cool Duck",
    "file": "assets/ducks/Cool-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "sunglasses": 1
    }
  },
  "cosmic-duck": {
    "name": "Cosmic Duck",
    "file": "assets/ducks/Cosmic-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "moon": 1
    }
  },
  "cupcake-duck": {
    "name": "Cupcake Duck",
    "file": "assets/ducks/Cupcake-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "cupcake": 1
    }
  },
  "dark-red-duck": {
    "name": "Dark Red Duck",
    "file": "assets/ducks/Dark-red-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "dark-red-paint": 1
    }
  },
  "demon-duck": {
    "name": "Devilish Duck",
    "file": "assets/ducks/Demon-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "demon-wing": 1
    }
  },
  "doctor-duck": {
    "name": "Doctor Duck",
    "file": "assets/ducks/Doctor-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "pill": 1
    }
  },
  "duck-with-a-knife": {
    "name": "Duck with a Knife",
    "file": "assets/ducks/Duck-with-a-knife.webp",
    "recipe": {
      "standard-duck": 1,
      "knife": 1
    }
  },
  "duckvee": {
    "name": "Duckvee",
    "file": "assets/ducks/Duckvee.webp",
    "recipe": {
      "standard-duck": 1,
      "pocket-monster-ball": 1
    }
  },
  "fancy-duck": {
    "name": "Fancy Duck",
    "file": "assets/ducks/Fancy-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "mustache": 1
    }
  },
  "flower-duck": {
    "name": "Flower Duck",
    "file": "assets/ducks/Flower-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "flower": 1
    }
  },
  "gamer-duck": {
    "name": "Gamer Duck",
    "file": "assets/ducks/Gamer-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "game-controller": 1
    }
  },
  "ghost-duck": {
    "name": "Ghost Duck",
    "file": "assets/ducks/Ghost-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "ghost": 1
    }
  },
  "glitter-duck": {
    "name": "Glitter Duck",
    "file": "assets/ducks/Glitter-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "glitter": 1
    }
  },
  "golden-duck": {
    "name": "Golden Duck",
    "file": "assets/ducks/Golden-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "gold-paint": 1
    }
  },
  "goose": {
    "name": "Goose",
    "file": "assets/ducks/Goose.webp",
    "acquisition": "honk-of-approval"
  },
  "green-duck": {
    "name": "Green Duck",
    "file": "assets/ducks/Green-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "green-paint": 1
    }
  },
  "grey-duck": {
    "name": "Grey Duck",
    "file": "assets/ducks/Grey-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "grey-paint": 1
    }
  },
  "gummy-duck": {
    "name": "Gummy Duck",
    "file": "assets/ducks/Gummy-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "gummy-bear": 1
    }
  },
  "jester-duck": {
    "name": "Jester Duck",
    "file": "assets/ducks/Jester-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "jester-bell": 1
    }
  },
  "kidcore-duck": {
    "name": "Kidcore Duck",
    "file": "assets/ducks/Kidcore-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "lollipop": 1
    }
  },
  "king-duck": {
    "name": "King Duck",
    "file": "assets/ducks/King-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "crown": 1
    }
  },
  "knitted-duck": {
    "name": "Knitted Duck",
    "file": "assets/ducks/Knitted-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "yarn": 1
    }
  },
  "lemon-duck": {
    "name": "Lemon Duck",
    "file": "assets/ducks/Lemon-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "lemon": 1
    }
  },
  "lime-duck": {
    "name": "Lime Duck",
    "file": "assets/ducks/Lime-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "lime": 1
    }
  },
  "magical-girl-duck": {
    "name": "Magical Girl Duck",
    "file": "assets/ducks/Magical-girl-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "magical-girl-pendant": 1
    }
  },
  "mint-duck": {
    "name": "Mint Duck",
    "file": "assets/ducks/Mint-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "mint-paint": 1
    }
  },
  "mushroom-duck": {
    "name": "Mushroom Duck",
    "file": "assets/ducks/Mushroom-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "mushroom": 1
    }
  },
  "miko-duck": {
    "name": "Miko Duck",
    "file": "assets/ducks/miko-duck.webp",
    "acquisition": "character-happiness-100",
    "characterId": "miko"
  },
  "io-duck": {
    "name": "Io Duck",
    "file": "assets/ducks/io-duck.webp",
    "acquisition": "character-happiness-100",
    "characterId": "io"
  },
  "miho-duck": {
    "name": "Miho Duck",
    "file": "assets/ducks/miho-duck.webp",
    "acquisition": "character-happiness-100",
    "characterId": "miho"
  },
  "annika-duck": {
    "name": "Annika Duck",
    "file": "assets/ducks/annika-duck.png",
    "acquisition": "character-happiness-100",
    "characterId": "annika"
  },
  "shiyu-duck": {"name":"Shiyu Duck","file":"assets/ducks/shiyu-duck.png","acquisition":"character-happiness-100","characterId":"shiyu"},
  "angel-character-duck": {"name":"Angel Duck","file":"assets/ducks/angel-character-duck.png","acquisition":"character-happiness-100","characterId":"angel"},
  "momoko-duck": {"name":"Momoko Duck","file":"assets/ducks/momoko-duck.png","acquisition":"character-happiness-100","characterId":"momoko"},
  "demon-character-duck": {"name":"Demon Duck","file":"assets/ducks/demon-character-duck.png","acquisition":"sibling-reunion-demon"},
  "yukine-duck": {"name":"Yukine Duck","file":"duck-quest/assets/love-interests/yukine/Yukine-duck.png","acquisition":"love-interest-yukine"},
  "minako-duck": {"name":"Minako Duck","file":"duck-quest/assets/love-interests/minako/Minako-duck.png","acquisition":"love-interest-minako"},
  "osamu-duck": {"name":"Osamu Duck","file":"duck-quest/assets/love-interests/osamu/Osamu-duck.png","acquisition":"love-interest-osamu"},
  "orange-duck": {
    "name": "Orange Duck",
    "file": "assets/ducks/Orange-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "orange-paint": 1
    }
  },
  "party-hat-duck": {
    "name": "Party Hat Duck",
    "file": "assets/ducks/Party-hat-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "party-hat": 1
    }
  },
  "peach-duck": {
    "name": "Peach Duck",
    "file": "assets/ducks/Peach-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "peach-paint": 1
    }
  },
  "peep-duck": {
    "name": "Peep Duck",
    "file": "assets/ducks/peep-duck.webp",
    "acquisition": "character-happiness-100",
    "characterId": "peep"
  },
  "periwinkle-duck": {
    "name": "Periwinkle Duck",
    "file": "assets/ducks/Periwinkle-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "periwinkle-paint": 1
    }
  },
  "pink-duck": {
    "name": "Pink Duck",
    "file": "assets/ducks/Pink-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "pink-paint": 1
    }
  },
  "pizza-duck": {
    "name": "Pizza Duck",
    "file": "assets/ducks/Pizza-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "pizza": 1
    }
  },
  "plush-duck": {
    "name": "Plush Duck",
    "file": "assets/ducks/Plush-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "thread": 1
    }
  },
  "pompompurin-duck": {
    "name": "Pompompurin Duck",
    "file": "assets/ducks/Pompompurin-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "pudding": 1
    }
  },
  "purple-duck": {
    "name": "Purple Duck",
    "file": "assets/ducks/Purple-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "purple-paint": 1
    }
  },
  "rainbow-duck": {
    "name": "Rainbow Duck",
    "file": "assets/ducks/Rainbow-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "rainbow-paint": 1
    }
  },
  "red-duck": {
    "name": "Red Duck",
    "file": "assets/ducks/Red-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "red-paint": 1
    }
  },
  "silver-duck": {
    "name": "Silver Duck",
    "file": "assets/ducks/Silver-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "silver-paint": 1
    }
  },
  "sky-blue-duck": {
    "name": "Sky Blue Duck",
    "file": "assets/ducks/Sky-blue-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "sky-blue-paint": 1
    }
  },
  "sleepy-time-duck": {
    "name": "Sleepy Time Duck",
    "file": "assets/ducks/Sleepy-time-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "sleep-mask": 1
    }
  },
  "standard-duck": {
    "name": "Standard Duck",
    "file": "assets/ducks/Standard-duck.webp",
    "acquisition": "drop-or-shop"
  },
  "strawberry-duck": {
    "name": "Strawberry Duck",
    "file": "assets/ducks/Strawberry-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "strawberry": 1
    }
  },
  "tiny-duck-stack": {
    "name": "Tiny Duck Stack",
    "file": "assets/ducks/Tiny-duck-stack.webp",
    "acquisition": "four-tiny-sightings"
  },
  "tiny-duck": {
    "name": "Tiny Duck",
    "file": "assets/ducks/Tiny-duck.webp",
    "acquisition": "hidden-sighting"
  },
  "top-hat-duck": {
    "name": "Top Hat Duck",
    "file": "assets/ducks/Top-hat-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "top-hat": 1
    }
  },
  "violet-duck": {
    "name": "Violet Duck",
    "file": "assets/ducks/Violet-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "violet-paint": 1
    }
  },
  "watermelon-duck": {
    "name": "Watermelon Duck",
    "file": "assets/ducks/Watermelon-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "watermelon": 1
    }
  },
  "white-duck": {
    "name": "White Duck",
    "file": "assets/ducks/White-duck.webp",
    "recipe": {
      "standard-duck": 1,
      "white-paint": 1
    }
  }
};

const DUCK_TOTAL = Object.keys(DUCKS).length;
const DUCK_NAME_TO_ID = Object.fromEntries(
  Object.entries(DUCKS).map(([id, duck]) => [duck.name.toLowerCase(), id])
);

const BAKERY_ASSETS = {
  "background": "assets/bakery/backgrounds/Bakery-background.webp",
  "drops": {
    "gold-coin": {
      "name": "Gold Coin",
      "file": "assets/bakery/drops/Gold-coin.webp",
      "effect": {
        "type": "coins",
        "amount": 5
      }
    },
    "rose-gold-coin": {
      "name": "Rose Gold Coin",
      "file": "assets/bakery/drops/Rose-gold-coin.webp",
      "effect": {
        "type": "coins",
        "amount": 10
      }
    },
    "pink-heart-refill": {
      "name": "Pink Heart Refill",
      "file": "assets/bakery/drops/Pink-heart-refill.webp",
      "effect": {
        "type": "energy-percent",
        "amount": 20
      }
    },
    "gold-heart-refill": {
      "name": "Gold Heart Refill",
      "file": "assets/bakery/drops/Gold-heart-refill.webp",
      "effect": {
        "type": "energy-percent",
        "amount": 50
      }
    }
  }
};


const GIFT_REACTIONS = {
  favorite: { label: "Favorite 💖", happiness: 5, expression: "expression-happy", duration: 2800, burst: "💖" },
  like: { label: "Likes it!", happiness: 3, expression: "expression-happy", duration: 2200, burst: "♡" },
  okay: { label: "Okay.", happiness: 1, expression: "expression-neutral", duration: 1500, burst: "♡" },
  "not-her-thing": { label: "Not her thing 😐", happiness: 0, expression: "expression-sad", duration: 1400, burst: "…" }
};

function normalizeItemId(value) {
  if (!value) return null;
  if (ITEMS[value]) return value;
  const normalized = String(value).trim().toLowerCase();
  return ITEM_NAME_TO_ID[normalized] || ITEM_ALIASES[normalized] || null;
}

function migrateLegacyInventory(saved) {
  const inventory = {};
  const source = saved?.inventory && typeof saved.inventory === "object"
    ? saved.inventory
    : saved?.craftingInventory && typeof saved.craftingInventory === "object"
      ? saved.craftingInventory
      : {};

  for (const [key, quantity] of Object.entries(source)) {
    const normalizedId = normalizeItemId(key);
    // Do not erase inventory introduced by a newer minigame or Quest shop.
    // Unknown safe keys stay in storage, ready for the catalog to recognize them.
    const id = normalizedId || (/^[a-z0-9][a-z0-9_.:-]{0,100}$/i.test(key) ? key : null);
    const qty = Math.max(0, Math.floor(Number(quantity) || 0));
    if (!id || !qty) continue;
    inventory[id] = (inventory[id] || 0) + qty;
  }
  return inventory;
}

const FREE_BOOK_SHELF_IDS = Object.freeze([
  "book-shelf-brown",
  "book-shelf-white",
  "book-shelf-dark"
]);

function ensureFreeBookShelves() {
  if (!save.inventory || typeof save.inventory !== "object") save.inventory = {};
  for (const itemId of FREE_BOOK_SHELF_IDS) {
    save.inventory[itemId] = Math.max(1, Number(save.inventory[itemId]) || 0);
  }
}


const SHOPPING_DURATION_MS = 60 * 60 * 1000;
const SHOPPING_DAILY_LIMIT = 3;
const PAINT_MIXING_DURATION_MS = 60 * 60 * 1000;
const PAINT_MIXING_DAILY_LIMIT = 2;
const FRIENDSHIP_DATE_DURATION_MS = 60 * 60 * 1000;
const FRIENDSHIP_DATE_DAILY_LIMIT = 2;
const FRIENDSHIP_DATE_HAPPINESS = 3;

const FRIENDSHIP_DATE_ICONS = Object.freeze({
  peep: "assets/ducks/peep-duck.webp",
  miko: "assets/ducks/miko-duck.webp",
  io: "assets/ducks/io-duck.webp",
  miho: "assets/ducks/miho-duck.webp",
  annika: "assets/ducks/annika-duck.png",
  shiyu: "assets/ducks/shiyu-duck.png",
  angel: "assets/ducks/angel-character-duck.png",
  momoko: "assets/ducks/momoko-duck.png"
});

const PAINT_MIXING_LOOT_POOL = [
  { id: "red-paint", weight: 5 }, { id: "orange-paint", weight: 5 },
  { id: "gold-paint", weight: 5 }, { id: "silver-paint", weight: 5 },
  { id: "bronze-paint", weight: 5 }, { id: "green-paint", weight: 5 },
  { id: "blue-paint", weight: 5 }, { id: "purple-paint", weight: 5 },
  { id: "white-paint", weight: 5 }, { id: "black-paint", weight: 5 },
  { id: "dark-red-paint", weight: 3 }, { id: "magenta-paint", weight: 3 },
  { id: "peach-paint", weight: 3 }, { id: "mint-paint", weight: 3 },
  { id: "aqua-paint", weight: 3 }, { id: "sky-blue-paint", weight: 3 },
  { id: "periwinkle-paint", weight: 3 }, { id: "violet-paint", weight: 3 },
  { id: "pink-paint", weight: 3 }, { id: "grey-paint", weight: 3 },
  { id: "rainbow-paint", weight: 1 }
];


const ROOMS = [
  { id: "cream", name: "Cream Room", file: "assets/rooms/cream.webp", swatch: "#f4e2c8", unlocked: true },
  { id: "green", name: "Green Room", file: "assets/rooms/green.webp", swatch: "#c8d4bd", unlocked: false },
  { id: "blue", name: "Blue Room", file: "assets/rooms/blue.webp", swatch: "#c9dce8", unlocked: false },
  { id: "purple", name: "Purple Room", file: "assets/rooms/purple.webp", swatch: "#d8cce7", unlocked: false },
  { id: "peach", name: "Peach Room", file: "assets/rooms/peach.webp", swatch: "#f2cdbb", unlocked: false },
  { id: "pink", name: "Pink Room", file: "assets/rooms/pink.webp", swatch: "#f6c9d4", unlocked: false },
  { id: "dark-purple", name: "Dark Purple Room", file: "assets/rooms/dark-purple.webp", swatch: "#b79aad", unlocked: false },
  { id: "cotton-candy", name: "Cotton Candy Room", file: "assets/rooms/cotton-candy.webp", swatch: "#cfe7f7", unlocked: false },
  { id: "chocolate-brown", name: "Chocolate Brown Room", file: "assets/rooms/chocolate-brown.webp", swatch: "#b88e78", unlocked: false }
];

const ASSETS = {
  // Back layers
  "tail-cow": { label: "Cow Tail", file: "cow-tail.webp", z: 10 },
  "tail-bunny": { label: "Bunny Tail", file: "bunny-tail.webp", z: 10 },
  "large-back-bow": { label: "Large Back Hair Bow", file: "large-back-hair-bow.webp", z: 12 },
  "hair-short": { label: "Short Hair", file: "hair-short.webp", z: 15 },
  "hair-low-pigtails": { label: "Low Pigtails", file: "hair-low-pigtails.webp", z: 15 },
  "hair-ponytail": { label: "Ponytail", file: "hair-ponytail.webp", z: 15 },
  "hair-long-pigtails": { label: "Long Pigtails", file: "hair-long-pigtails.webp", z: 15 },
  "hair-jellyfish": { label: "Jellyfish Hair", file: "hair-jellyfish.webp", z: 15 },

  // Body / clothing
  "base": { label: "Base", file: "base.webp", z: 25 },
  "sock-left-blue": { label: "Blue Sock · Left", file: "sock-left-blue.webp", z: 29 },
  "sock-right-blue": { label: "Blue Sock · Right", file: "sock-right-blue.webp", z: 29 },
  "sock-left-rainbow": { label: "Rainbow Sock · Left", file: "sock-left-rainbow.webp", z: 29 },
  "sock-right-rainbow": { label: "Rainbow Sock · Right", file: "sock-right-rainbow.webp", z: 29 },
  "leg-bandage": { label: "Right Leg Bandage", file: "right-leg-bandage.webp", z: 30 },
  "bottom-fluffy": { label: "Fluffy Skirt", file: "fluffy-skirt.webp", z: 31 },
  "bottom-pleated": { label: "Pleated Skirt", file: "pleated-skirt.webp", z: 31 },
  "top-shirt": { label: "Short-Sleeved Shirt", file: "short-sleeved-shirt.webp", z: 32 },
  "top-sweater": { label: "Off-Shoulder Sweater", file: "off-shoulder-sweater.webp", z: 32 },
  "jacket": { label: "Cropped Jacket", file: "cropped-jacket.webp", z: 34 },
  "shoes-loafer": { label: "Loafers", file: "loafer-shoes.webp", z: 35 },
  "shoes-sneaker": { label: "Colorful Sneakers", file: "colorful-sneakers.webp", z: 35 },

  // Peep shop outfit layers
  "legwear-white-lace": { label: "White Lace Stockings", file: "white-lace-stockings.webp", z: 29.5 },
  "dress-white": { label: "White Dress", file: "white-dress.webp", z: 32.5 },
  "cardigan-white": { label: "White Cardigan", file: "white-cardigan-sides.webp", previewFile: "white-cardigan-shop.webp", z: 34.2 },
  "shoes-white-mary-jane": { label: "White Mary Janes", file: "white-mary-janes.webp", z: 35 },
  "bow-white": { label: "White Bow", file: "white-bow.webp", z: 13 },

  // Expressions are automatic reactions, not closet choices.
  "expression-neutral": { label: "Neutral", file: "expression-neutral.webp", z: 42 },
  "expression-happy": { label: "Happy", file: "expression-happy.webp", z: 42 },
  "expression-sad": { label: "Sad", file: "expression-sad.webp", z: 42 },
  "expression-shocked": { label: "Shocked", file: "expression-shocked.webp", z: 42 },
  "expression-mad": { label: "Mad", file: "expression-mad.webp", z: 42 },

  // Front/head layers
  "cow-ears": { label: "Cow Ears", file: "cow-ears.webp", z: 44 },
  "cat-ears": { label: "Cat Ears", file: "cat-ears.webp", z: 44 },
  "horns": { label: "Horns", file: "horns.webp", z: 45 },
  "bangs": { label: "Bangs", file: "bangs.webp", z: 46 },
  "collar": { label: "Collar", file: "collar.webp", z: 40 },
  "cheek-bandage": { label: "Cheek Bandage", file: "cheek-bandage.webp", z: 49 },
  "left-bow": { label: "Left Bow", file: "left-bow.webp", z: 52 },
  "right-bow": { label: "Right Bow", file: "right-bow.webp", z: 52 },
  "hair-side-ribbon": { label: "Hair Side Ribbon", file: "hair-side-ribbon.webp", z: 52 },
  "beret": { label: "Beret", file: "beret.webp", z: 5 },
  "daisy-crown": { label: "Daisy Crown", file: "Daisy-Crown.png", z: 53 },
  "ocean-sunglasses": { label: "Sunglasses", file: "Sunglasses.png", z: 54 },
  "halo": { label: "Halo", file: "Halo.png", z: 55 },
  "candy-hairclip": { label: "Candy Hairclip", file: "Candy-Hairclip.webp", z: 56 },
  "city-crown": { label: "City Crown", file: "City-Crown-Base.png", z: 57 }
};

// Alpha bounds from the 1080×1920 source canvases. They let us make useful cropped
// closet previews WITHOUT asking the user to upload a second set of thumbnail files.
const THUMB_BOUNDS = {
  "bangs.webp": [315,758,874,1246],
  "beret.webp": [291,723,932,1059],
  "bunny-tail.webp": [560,1279,821,1496],
  "cat-ears.webp": [340,715,851,942],
  "cheek-bandage.webp": [697,1160,753,1195],
  "collar.webp": [557,1216,642,1264],
  "colorful-sneakers.webp": [444,1730,746,1818],
  "cow-ears.webp": [200,1023,980,1181],
  "cow-tail.webp": [730,1357,1072,1604],
  "cropped-jacket.webp": [354,1234,845,1525],
  "fluffy-skirt.webp": [408,1343,794,1508],
  "hair-jellyfish.webp": [195,771,1000,1559],
  "hair-long-pigtails.webp": [204,865,991,1426],
  "hair-low-pigtails.webp": [244,780,952,1271],
  "hair-ponytail.webp": [477,659,906,1156],
  "hair-short.webp": [258,784,927,1237],
  "hair-side-ribbon.webp": [805,890,901,1003],
  "horns.webp": [399,784,787,872],
  "large-back-hair-bow.webp": [267,635,924,948],
  "left-bow.webp": [278,868,433,997],
  "loafer-shoes.webp": [445,1742,745,1808],
  "off-shoulder-sweater.webp": [374,1221,839,1531],
  "pleated-skirt.webp": [423,1358,782,1498],
  "right-bow.webp": [753,868,908,997],
  "right-leg-bandage.webp": [615,1591,732,1670],
  "short-sleeved-shirt.webp": [462,1220,732,1356],
  "sock-left-blue.webp": [447,1529,579,1794],
  "sock-left-rainbow.webp": [445,1523,589,1795],
  "sock-right-blue.webp": [611,1529,743,1794],
  "sock-right-rainbow.webp": [601,1523,745,1795],
  "white-cardigan-shop.webp": [308,1212,891,1467],
  "white-cardigan-sides.webp": [308,1212,891,1467],
  "white-dress.webp": [358,1222,834,1530],
  "white-lace-stockings.webp": [446,1399,749,1797],
  "white-mary-janes.webp": [443,1749,749,1803],
  "white-bow.webp": [201,695,1010,1068],
  "Daisy-Crown.png": [202,788,859,1007],
  "Sunglasses.png": [281,761,789,978],
  "Halo.png": [436,575,765,755],
  "Candy-Hairclip.webp": [307,995,382,1071]
};

const MIKO_THUMB_BOUNDS = {
  "Miko-Lukio-Hair-Streak.png": [426,878,551,1049],
  "Miko-Lukio-hoodie-shop.png": [371,1189,739,1530],
  "Miko-Lukio-Shorts.png": [407,1403,660,1551],
  "Miko-Lukio-Socks.png": [385,1647,686,1796],
  "Miko-Lukio-Booties.png": [379,1723,691,1812],
  "Miko-angry.webp": [332,953,740,1164],
  "Miko-bangs.webp": [250,766,826,1216],
  "Miko-base-arm.webp": [389,1171,492,1355],
  "Miko-base.webp": [319,798,761,1794],
  "Miko-belt.webp": [420,1422,654,1465],
  "Miko-button-shirt-closet.webp": [390,1202,743,1495],
  "Miko-button-shirt.webp": [408,1215,743,1495],
  "Miko-button-sleeve.webp": [390,1202,483,1356],
  "Miko-capri-pants.webp": [406,1426,665,1687],
  "Miko-hair.webp": [178,743,898,1218],
  "Miko-happy.webp": [352,961,715,1179],
  "Miko-headband.webp": [284,727,798,977],
  "Miko-hoodie-back.webp": [496,1445,565,1528],
  "Miko-hoodie-closet.webp": [378,1202,764,1544],
  "Miko-hoodie-sleeve.webp": [378,1202,487,1355],
  "Miko-hoodie.webp": [379,1254,764,1544],
  "Miko-jeans.webp": [402,1417,667,1762],
  "Miko-loafers.webp": [382,1745,690,1807],
  "Miko-neutral.webp": [356,933,716,1146],
  "Miko-sad.webp": [332,939,740,1146],
  "Miko-shocked.webp": [356,929,716,1165],
  "Miko-smug.webp": [332,945,740,1146],
  "Miko-sweater-closet.webp": [378,1195,762,1488],
  "Miko-sweater-sleeve.webp": [378,1195,495,1371],
  "Miko-sweater.webp": [415,1230,762,1488],
  "Miko-bangs-pinned.webp": [245,750,835,1225],
  "Miko-Boxers.webp": [360,1330,720,1585],
  "Miko-big-shirt.webp": [335,1145,805,1605],
  "Miko-socks.webp": [425,1680,660,1828],
  "black-blazer-shop.webp": [390,1204,741,1472],
  "black-blazer.webp": [416,1222,741,1472],
  "black-blazer-arm-piece.webp": [390,1204,491,1361],
  "black-hairpins.webp": [684,970,747,1038],
  "blouse.webp": [431,1219,655,1423],
  "shorts.webp": [402,1402,668,1503],
  "white-garter-socks.webp": [384,1614,686,1795],
  "fancy-loafers.webp": [380,1745,688,1816],
  "Daisy-Crown.png": [202,776,859,995],
  "Sunglasses.png": [281,753,789,970],
  "Halo.png": [376,540,705,720],
  "Candy-Hairclip.webp": [295,983,370,1059],
  "Miko-Shino-Baret.png": [286, 612, 845, 1004],
  "Miko-Shino-Boots.png": [383, 1673, 689, 1805],
  "Miko-Shino-Jeans.png": [403, 1407, 667, 1772],
  "Miko-Shino-Sweater-Shop.png": [377, 1199, 736, 1508],
  "Miko-Shino-Sweater.png": [399, 1220, 736, 1508],
  "Miko-Shino-sleeve.png": [377, 1199, 492, 1357],
  "Miko-Cheryln-Banana-Hairpin.png": [682, 910, 743, 993],
  "Miko-Cheryln-boots.png": [385, 1725, 687, 1805],
  "Miko-Cheryln-shorts.png": [398, 1388, 673, 1524],
  "Miko-Cheryln-sweater.png": [388, 1215, 693, 1447],
  "Miko-Cheryln-white-tights.png": [388, 1412, 685, 1793],
  "Miko-Hibiki-Ribbon.png": [761, 978, 861, 1101],
  "Miko-Hibiki-back-coat.png": [485, 1437, 581, 1605],
  "Miko-Hibiki-boots.png": [385, 1701, 685, 1807],
  "Miko-Hibiki-coat-shop.png": [352, 1202, 810, 1639],
  "Miko-Hibiki-coat-sleeve.png": [385, 978, 861, 1357],
  "Miko-Hibiki-coat.png": [352, 1225, 810, 1639],
  "Miko-Hibiki-shirt.png": [430, 1216, 642, 1442],
  "Miko-Hibiki-shorts.png": [404, 1358, 669, 1547],
  "Miko-Hibiki-stockings.png": [388, 1571, 682, 1794],
  "Miko-Devlin-Belt.png": [420, 1414, 664, 1454],
  "Miko-Devlin-Tie.png": [515, 1246, 560, 1392],
  "Miko-Devlin-Vest.png": [424, 1221, 650, 1433],
  "Miko-Devlin-loafers.png": [380, 1746, 691, 1808],
  "Miko-Devlin-pants.png": [405, 1436, 664, 1769],
  "Miko-Devlin-shirt.png": [391, 1216, 673, 1463],
  "Miko-Yuzuru-bracelet.png": [427, 1204, 483, 1229],
  "Miko-Yuzuru-shirt.png": [383, 1226, 694, 1526],
  "Miko-Yuzuru-shoes.png": [382, 1721, 689, 1811],
  "Miko-Yuzuru-shorts.png": [411, 1407, 662, 1548],
  "Miko-Yuzuru-socks.png": [386, 1653, 686, 1795],
  "Miko-Westley-Face-makeup.png": [395, 1127, 678, 1175],
  "Miko-Westley-Jacket-shop.png": [376, 1179, 763, 1533],
  "Miko-Westley-Jacket.png": [389, 1208, 763, 1533],
  "Miko-Westley-boots.png": [384, 1633, 687, 1817],
  "Miko-Westley-pants.png": [399, 1407, 675, 1646],
  "Miko-Westley-sleeve.png": [376, 1179, 500, 1359],
  "Miko-Westley-top.png": [427, 1221, 654, 1429],
  "Miko-circe-choker.png": [507, 1220, 566, 1246],
  "Miko-circe-shoes.png": [383, 1724, 687, 1804],
  "Miko-circe-shorts.png": [403, 1417, 664, 1561],
  "Miko-circe-stockings.png": [385, 1403, 685, 1795],
  "Miko-circe-sweater-shop.png": [373, 1195, 735, 1458],
  "Miko-circe-sweater.png": [396, 1210, 735, 1458],
  "Miko-circe-tank-top.png": [427, 1223, 647, 1452],
  "Miko-circe-sleeve.png": [373, 1195, 491, 1355],
  "Miko-Quin-Hairpins.png": [685, 954, 741, 1037],
  "Miko-Quin-back-jacket.png": [455, 1227, 604, 1507],
  "Miko-Quin-boots.png": [383, 1699, 688, 1805],
  "Miko-Quin-jacket-shop.png": [386, 1168, 773, 1548],
  "Miko-Quin-jacket.png": [386, 1216, 773, 1548],
  "Miko-Quin-shirt.png": [422, 1221, 660, 1494],
  "Miko-Quin-shorts.png": [400, 1408, 669, 1536],
  "Miko-Quin-sleeve.png": [387, 1168, 535, 1357],
  "Miko-Kiri-Capri-Pants.png": [391,1395,677,1655],
  "Miko-Kiri-Hairpiece.png": [680,811,824,977],
  "Miko-Kiri-Shoes.png": [380,1749,688,1810],
  "Miko-Kiri-Sleeve.png": [376,1204,497,1360],
  "Miko-Kiri-Socks.png": [386,1722,688,1795],
  "Miko-Kiri-Top-shop.png": [376,1204,742,1471],
  "Miko-Kiri-Top.png": [392,1213,742,1471],
  "Miko-Midori-Boots.png": [380,1703,691,1806],
  "Miko-Midori-Low-Ponytail.png": [641,1160,762,1275],
  "Miko-Midori-Scarf.png": [428,1181,651,1391],
  "Miko-Midori-Shorts.png": [408,1420,666,1495],
  "Miko-Midori-Sleeve.png": [379,1202,489,1359],
  "Miko-Midori-Stockings.png": [383,1512,689,1793],
  "Miko-Midori-Suit-shop.png": [379,1202,734,1475],
  "Miko-Midori-Suit.png": [403,1219,734,1475],
  "Miko-Luka-Back-hair.png": [178,743,898,1218],
  "Miko-Luka-Bangs.png": [250,766,826,1216],
  "Miko-Luka-Jacket.png": [385,1214,710,1509],
  "Miko-Luka-Jeans.png": [405,1411,669,1776],
  "Miko-Luka-Shirt.png": [415,1218,651,1445],
  "Miko-Luka-Sneakers.png": [381,1739,688,1809],
  "Miko-Cybil-Ponytail.png": [677,735,829,892],
  "Miko-Cybil-Shirt-shop.png": [389,1201,738,1470],
  "Miko-Cybil-Shirt.png": [399,1214,738,1470],
  "Miko-Cybil-Shorts.png": [405,1340,662,1497],
  "Miko-Cybil-Sleeve.png": [389,1201,489,1356],
  "Miko-Cybil-Vest.png": [433,1217,636,1414],
  "Miko-Cybil-boots.png": [381,1668,691,1806],
  "Miko-Cybil-stockings.png": [383,1412,687,1794],
  "Miko-Nico-Back-Bow.png": [375,1364,697,1658],
  "Miko-Nico-Hat.png": [510,669,736,844],
  "Miko-Nico-Jacket-shop.png": [379,1196,745,1475],
  "Miko-Nico-Jacket.png": [401,1220,745,1475],
  "Miko-Nico-Shirt.png": [427,1216,662,1442],
  "Miko-Nico-Shoes.png": [385,1745,687,1808],
  "Miko-Nico-Shorts.png": [408,1403,659,1491],
  "Miko-Nico-Sleeve.png": [379,1196,497,1359],
  "Miko-Nico-Socks.png": [386,1576,686,1794],
  "Miko-Nene-Glasses.png": [331,964,748,1157],
  "Miko-Nene-Pants.png": [399,1409,670,1772],
  "Miko-Nene-Shirt-shop.png": [388,1204,733,1466],
  "Miko-Nene-Shirt-sleeve.png": [388,1204,487,1367],
  "Miko-Nene-Shirt.png": [405,1219,733,1466],
  "Miko-Nene-Shoes.png": [379,1747,692,1811],
  "Miko-Nene-Sweater-Sleeve.png": [381,1194,492,1364],
  "Miko-Nene-Sweater-shop.png": [381,1194,739,1472],
  "Miko-Nene-Sweater.png": [398,1220,739,1472],
  "Miko-Moriko-Bangs.png": [250,766,826,1216],
  "Miko-Moriko-Hair.png": [178,743,898,1218],
  "Miko-Moriko-Hoodie-Shop.png": [378,1202,738,1516],
  "Miko-Moriko-Hoodie.png": [396,1210,738,1516],
  "Miko-Moriko-Necklace.png": [511,1217,561,1303],
  "Miko-Moriko-Pants.png": [409,1426,662,1769],
  "Miko-Moriko-Shoes.png": [377,1747,690,1809],
  "Miko-Moriko-Sleeve.png": [378,1202,480,1366],
  "Miko-Jenson-Glasses.png": [339,1023,737,1142],
  "Miko-Jenson-Pants.png": [405,1426,662,1768],
  "Miko-Jenson-Shoes.png": [382,1747,689,1808],
  "Miko-Jenson-Top.png": [393,1222,684,1487]
};

const MIKO_ASSETS = {
  "kiri-top": { label: "Kiri Set · Top", file: "Miko-Kiri-Top.png", previewFile: "Miko-Kiri-Top-shop.png", z: 32 },
  "kiri-sleeve": { label: "Kiri Set · Sleeve", file: "Miko-Kiri-Sleeve.png", z: 36 },
  "kiri-capris": { label: "Kiri Set · Capri Pants", file: "Miko-Kiri-Capri-Pants.png", z: 31 },
  "kiri-socks": { label: "Kiri Set · Socks", file: "Miko-Kiri-Socks.png", z: 29 },
  "kiri-shoes": { label: "Kiri Set · Shoes", file: "Miko-Kiri-Shoes.png", z: 39 },
  "kiri-hairpiece": { label: "Kiri Set · Hairpiece", file: "Miko-Kiri-Hairpiece.png", z: 55 },
  "midori-suit": { label: "Midori Set · Suit", file: "Miko-Midori-Suit.png", previewFile: "Miko-Midori-Suit-shop.png", z: 34 },
  "midori-sleeve": { label: "Midori Set · Sleeve", file: "Miko-Midori-Sleeve.png", z: 37 },
  "midori-shorts": { label: "Midori Set · Shorts", file: "Miko-Midori-Shorts.png", z: 31 },
  "midori-stockings": { label: "Midori Set · Stockings", file: "Miko-Midori-Stockings.png", z: 29 },
  "midori-boots": { label: "Midori Set · Boots", file: "Miko-Midori-Boots.png", z: 39 },
  "midori-scarf": { label: "Midori Set · Scarf", file: "Miko-Midori-Scarf.png", z: 55 },
  "midori-low-ponytail": { label: "Midori Set · Low Ponytail", file: "Miko-Midori-Low-Ponytail.png", z: 49 },
  "luka-back-hair": { label: "Luka Set · Back Hair", file: "Miko-Luka-Back-hair.png", z: 15 },
  "luka-bangs": { label: "Luka Set · Bangs", file: "Miko-Luka-Bangs.png", z: 48 },
  "luka-shirt": { label: "Luka Set · Shirt", file: "Miko-Luka-Shirt.png", z: 32 },
  "luka-jacket": { label: "Luka Set · Jacket", file: "Miko-Luka-Jacket.png", z: 34 },
  "luka-jeans": { label: "Luka Set · Jeans", file: "Miko-Luka-Jeans.png", z: 31 },
  "luka-sneakers": { label: "Luka Set · Sneakers", file: "Miko-Luka-Sneakers.png", z: 39 },
  "cybil-shirt": { label: "Cybil Set · Shirt", file: "Miko-Cybil-Shirt.png", previewFile: "Miko-Cybil-Shirt-shop.png", z: 32 },
  "cybil-vest": { label: "Cybil Set · Vest", file: "Miko-Cybil-Vest.png", z: 34 },
  "cybil-sleeve": { label: "Cybil Set · Sleeve", file: "Miko-Cybil-Sleeve.png", z: 36 },
  "cybil-shorts": { label: "Cybil Set · Shorts", file: "Miko-Cybil-Shorts.png", z: 31 },
  "cybil-stockings": { label: "Cybil Set · Stockings", file: "Miko-Cybil-stockings.png", z: 29 },
  "cybil-boots": { label: "Cybil Set · Boots", file: "Miko-Cybil-boots.png", z: 39 },
  "cybil-ponytail": { label: "Cybil Set · Ponytail", file: "Miko-Cybil-Ponytail.png", z: 49 },
  "nico-shirt": { label: "Nico Set · Shirt", file: "Miko-Nico-Shirt.png", z: 32 },
  "nico-jacket": { label: "Nico Set · Jacket", file: "Miko-Nico-Jacket.png", previewFile: "Miko-Nico-Jacket-shop.png", z: 34 },
  "nico-sleeve": { label: "Nico Set · Sleeve", file: "Miko-Nico-Sleeve.png", z: 37 },
  "nico-shorts": { label: "Nico Set · Shorts", file: "Miko-Nico-Shorts.png", z: 31 },
  "nico-socks": { label: "Nico Set · Socks", file: "Miko-Nico-Socks.png", z: 29 },
  "nico-shoes": { label: "Nico Set · Shoes", file: "Miko-Nico-Shoes.png", z: 39 },
  "nico-hat": { label: "Nico Set · Hat", file: "Miko-Nico-Hat.png", z: 55 },
  "nico-back-bow": { label: "Nico Set · Back Bow", file: "Miko-Nico-Back-Bow.png", z: 0 },
  "nene-shirt": { label: "Nene Set · Shirt", file: "Miko-Nene-Shirt.png", previewFile: "Miko-Nene-Shirt-shop.png", z: 32 },
  "nene-shirt-sleeve": { label: "Nene Set · Shirt Sleeve", file: "Miko-Nene-Shirt-sleeve.png", z: 36 },
  "nene-sweater": { label: "Nene Set · Sweater", file: "Miko-Nene-Sweater.png", previewFile: "Miko-Nene-Sweater-shop.png", z: 34 },
  "nene-sweater-sleeve": { label: "Nene Set · Sweater Sleeve", file: "Miko-Nene-Sweater-Sleeve.png", z: 37 },
  "nene-pants": { label: "Nene Set · Pants", file: "Miko-Nene-Pants.png", z: 31 },
  "nene-shoes": { label: "Nene Set · Shoes", file: "Miko-Nene-Shoes.png", z: 39 },
  "nene-glasses": { label: "Nene Set · Glasses", file: "Miko-Nene-Glasses.png", z: 55 },
  "moriko-hair": { label: "Moriko Set · Hair", file: "Miko-Moriko-Hair.png", z: 15 },
  "moriko-bangs": { label: "Moriko Set · Bangs", file: "Miko-Moriko-Bangs.png", z: 48 },
  "moriko-hoodie": { label: "Moriko Set · Hoodie", file: "Miko-Moriko-Hoodie.png", previewFile: "Miko-Moriko-Hoodie-Shop.png", z: 34 },
  "moriko-sleeve": { label: "Moriko Set · Sleeve", file: "Miko-Moriko-Sleeve.png", z: 37 },
  "moriko-pants": { label: "Moriko Set · Pants", file: "Miko-Moriko-Pants.png", z: 31 },
  "moriko-shoes": { label: "Moriko Set · Shoes", file: "Miko-Moriko-Shoes.png", z: 39 },
  "moriko-necklace": { label: "Moriko Set · Necklace", file: "Miko-Moriko-Necklace.png", z: 55 },
  "jenson-top": { label: "Jenson Set · Top", file: "Miko-Jenson-Top.png", z: 32 },
  "jenson-pants": { label: "Jenson Set · Pants", file: "Miko-Jenson-Pants.png", z: 31 },
  "jenson-shoes": { label: "Jenson Set · Shoes", file: "Miko-Jenson-Shoes.png", z: 39 },
  "jenson-glasses": { label: "Jenson Set · Glasses", file: "Miko-Jenson-Glasses.png", z: 55 },
  "circe-tank-top": { label: "Circe Set · Tank Top", file: "Miko-circe-tank-top.png", z: 24 },
  "circe-sweater": { label: "Circe Set · Sweater", file: "Miko-circe-sweater.png", previewFile: "Miko-circe-sweater-shop.png", z: 34 },
  "circe-sleeve": { label: "Circe Set · Sleeve", file: "Miko-circe-sleeve.png", z: 37 },
  "circe-shorts": { label: "Circe Set · Shorts", file: "Miko-circe-shorts.png", z: 31 },
  "circe-stockings": { label: "Circe Set · Stockings", file: "Miko-circe-stockings.png", z: 29 },
  "circe-shoes": { label: "Circe Set · Shoes", file: "Miko-circe-shoes.png", z: 39 },
  "circe-choker": { label: "Circe Set · Choker", file: "Miko-circe-choker.png", z: 55 },
  "quin-shirt": { label: "Quin Set · Shirt", file: "Miko-Quin-shirt.png", z: 24 },
  "quin-jacket": { label: "Quin Set · Jacket", file: "Miko-Quin-jacket.png", previewFile: "Miko-Quin-jacket-shop.png", z: 34 },
  "quin-back-jacket": { label: "Quin Set · Back Jacket", file: "Miko-Quin-back-jacket.png", z: 22 },
  "quin-sleeve": { label: "Quin Set · Sleeve", file: "Miko-Quin-sleeve.png", z: 37 },
  "quin-shorts": { label: "Quin Set · Shorts", file: "Miko-Quin-shorts.png", z: 31 },
  "quin-boots": { label: "Quin Set · Boots", file: "Miko-Quin-boots.png", z: 39 },
  "quin-hairpins": { label: "Quin Set · Hairpins", file: "Miko-Quin-Hairpins.png", z: 55 },
  "yuzuru-shirt": { label: "Yuzuru Set · Shirt", file: "Miko-Yuzuru-shirt.png", z: 34 },
  "yuzuru-shorts": { label: "Yuzuru Set · Shorts", file: "Miko-Yuzuru-shorts.png", z: 31 },
  "yuzuru-socks": { label: "Yuzuru Set · Socks", file: "Miko-Yuzuru-socks.png", z: 29 },
  "yuzuru-shoes": { label: "Yuzuru Set · Shoes", file: "Miko-Yuzuru-shoes.png", z: 39 },
  "yuzuru-bracelet": { label: "Yuzuru Set · Bracelet", file: "Miko-Yuzuru-bracelet.png", z: 55 },
  "westley-top": { label: "Westley Set · Top", file: "Miko-Westley-top.png", z: 24 },
  "westley-jacket": { label: "Westley Set · Jacket", file: "Miko-Westley-Jacket.png", previewFile: "Miko-Westley-Jacket-shop.png", z: 34 },
  "westley-sleeve": { label: "Westley Set · Sleeve", file: "Miko-Westley-sleeve.png", z: 37 },
  "westley-pants": { label: "Westley Set · Pants", file: "Miko-Westley-pants.png", z: 31 },
  "westley-boots": { label: "Westley Set · Boots", file: "Miko-Westley-boots.png", z: 39 },
  "westley-face-makeup": { label: "Westley Set · Face Makeup", file: "Miko-Westley-Face-makeup.png", z: 43 },
  "hibiki-ribbon": { label: "Hibiki Set · Ribbon", file: "Miko-Hibiki-Ribbon.png", z: 49 },
  "hibiki-shirt": { label: "Hibiki Set · Shirt", file: "Miko-Hibiki-shirt.png", z: 24 },
  "hibiki-back-coat": { label: "Hibiki Set · Back Coat", file: "Miko-Hibiki-back-coat.png", z: 21 },
  "hibiki-coat": { label: "Hibiki Set · Coat", file: "Miko-Hibiki-coat.png", previewFile: "Miko-Hibiki-coat-shop.png", z: 34 },
  "hibiki-coat-sleeve": { label: "Hibiki Set · Coat Sleeve", file: "Miko-Hibiki-coat-sleeve.png", z: 37 },
  "hibiki-shorts": { label: "Hibiki Set · Shorts", file: "Miko-Hibiki-shorts.png", z: 31 },
  "hibiki-stockings": { label: "Hibiki Set · Stockings", file: "Miko-Hibiki-stockings.png", z: 29 },
  "hibiki-boots": { label: "Hibiki Set · Boots", file: "Miko-Hibiki-boots.png", z: 39 },
  "devlin-shirt": { label: "Devlin Set · Shirt", file: "Miko-Devlin-shirt.png", z: 24 },
  "devlin-vest": { label: "Devlin Set · Vest", file: "Miko-Devlin-Vest.png", previewFile: "Miko-Devlin-Vest.png", z: 34 },
  "devlin-tie": { label: "Devlin Set · Tie", file: "Miko-Devlin-Tie.png", z: 36 },
  "devlin-pants": { label: "Devlin Set · Pants", file: "Miko-Devlin-pants.png", z: 31 },
  "devlin-belt": { label: "Devlin Set · Belt", file: "Miko-Devlin-Belt.png", z: 32 },
  "devlin-loafers": { label: "Devlin Set · Loafers", file: "Miko-Devlin-loafers.png", z: 39 },
  "devlin-bangs-pinned": { label: "Devlin Set · Pinned Bangs", file: "Miko-bangs-pinned.png", z: 49 },
  "shino-beret": { label: "Shinobu Set · Beret", file: "Miko-Shino-Baret.png", z: 49 },
  "shino-sweater": { label: "Shinobu Set · Sweater", file: "Miko-Shino-Sweater.png", previewFile: "Miko-Shino-Sweater-Shop.png", z: 34 },
  "shino-sleeve": { label: "Shinobu Set · Sleeve", file: "Miko-Shino-sleeve.png", z: 37 },
  "shino-jeans": { label: "Shinobu Set · Jeans", file: "Miko-Shino-Jeans.png", z: 31 },
  "shino-boots": { label: "Shinobu Set · Boots", file: "Miko-Shino-Boots.png", z: 39 },
  "cheryln-hairpin": { label: "Cheryln Set · Banana Hairpin", file: "Miko-Cheryln-Banana-Hairpin.png", z: 49 },
  "cheryln-sweater": { label: "Cheryln Set · Sweater", file: "Miko-Cheryln-sweater.png", previewFile: "Miko-Cheryln-sweater.png", z: 34 },
  "cheryln-shorts": { label: "Cheryln Set · Shorts", file: "Miko-Cheryln-shorts.png", z: 31 },
  "cheryln-tights": { label: "Cheryln Set · White Tights", file: "Miko-Cheryln-white-tights.png", z: 29 },
  "cheryln-boots": { label: "Cheryln Set · Boots", file: "Miko-Cheryln-boots.png", z: 39 },
  "lukio-hair-streak": { label: "Lukio Set · Hair Streak", file: "Miko-Lukio-Hair-Streak.png", z: 49 },
  "lukio-hoodie": { label: "Lukio Set · Hoodie", file: "Miko-Lukio-hoodie.png", previewFile: "Miko-Lukio-hoodie-shop.png", z: 34 },
  "lukio-sleeve": { label: "Lukio Set · Sleeve", file: "Miko-lukio-sleeve.png", z: 37 },
  "lukio-shorts": { label: "Lukio Set · Shorts", file: "Miko-Lukio-Shorts.png", z: 31 },
  "lukio-socks": { label: "Lukio Set · Socks", file: "Miko-Lukio-Socks.png", z: 29 },
  "lukio-booties": { label: "Lukio Set · Booties", file: "Miko-Lukio-Booties.png", z: 39 },
  "base": { label: "Body Base", file: "Miko-base.webp", z: 20 },
  "hair-main": { label: "Hair", file: "Miko-hair.webp", z: 15 },
  "bangs": { label: "Bangs", file: "Miko-bangs.webp", z: 48 },
  "bangs-pinned": { label: "Pinned Bangs", file: "Miko-bangs-pinned.webp", z: 48 },
  "arm-base": { label: "Arm Base", file: "Miko-base-arm.webp", z: 35 },
  "top-button": { label: "Button Shirt", file: "Miko-button-shirt.webp", previewFile: "Miko-button-shirt-closet.webp", z: 32 },
  "top-button-sleeve": { label: "Button Sleeve", file: "Miko-button-sleeve.webp", z: 36 },
  "top-hoodie": { label: "Hoodie", file: "Miko-hoodie.webp", previewFile: "Miko-hoodie-closet.webp", z: 34 },
  "top-hoodie-sleeve": { label: "Hoodie Sleeve", file: "Miko-hoodie-sleeve.webp", z: 37 },
  "hoodie-back": { label: "Hoodie Back", file: "Miko-hoodie-back.webp", z: 18 },
  "top-sweater": { label: "Sweater", file: "Miko-sweater.webp", previewFile: "Miko-sweater-closet.webp", z: 34 },
  "top-sweater-sleeve": { label: "Sweater Sleeve", file: "Miko-sweater-sleeve.webp", z: 37 },
  "top-big-shirt": { label: "Big Shirt", file: "Miko-big-shirt.webp", z: 34.6 },
  "shirt-blouse": { label: "Blouse", file: "blouse.webp", z: 32 },
  "outer-black-blazer": { label: "Black Blazer", file: "black-blazer.webp", previewFile: "black-blazer-shop.webp", z: 34 },
  "outer-black-blazer-arm": { label: "Black Blazer Arm", file: "black-blazer-arm-piece.webp", z: 37 },
  "bottom-capris": { label: "Capris", file: "Miko-capri-pants.webp", z: 31 },
  "bottom-jeans": { label: "Jeans", file: "Miko-jeans.webp", z: 31 },
  "bottom-boxers": { label: "Boxers", file: "Miko-Boxers.webp", z: 31 },
  "bottom-shorts": { label: "Shorts", file: "shorts.webp", z: 31 },
  "belt": { label: "Belt", file: "Miko-belt.webp", z: 33 },
  "socks": { label: "Socks", file: "Miko-socks.webp", z: 29 },
  "socks-garter": { label: "White Garter Socks", file: "white-garter-socks.webp", z: 29 },
  "shoes-loafer": { label: "Loafers", file: "Miko-loafers.webp", z: 39 },
  "shoes-fancy-loafers": { label: "Fancy Loafers", file: "fancy-loafers.webp", z: 39 },
  "headband": { label: "Headband", file: "Miko-headband.webp", z: 47 },
  "hairpins-black": { label: "Black Hairpins", file: "black-hairpins.webp", z: 49 },
  "expression-neutral": { label: "Neutral", file: "Miko-neutral.webp", z: 44 },
  "expression-happy": { label: "Happy", file: "Miko-happy.webp", z: 44 },
  "expression-sad": { label: "Sad", file: "Miko-sad.webp", z: 44 },
  "expression-shocked": { label: "Shocked", file: "Miko-shocked.webp", z: 44 },
  "expression-mad": { label: "Angry", file: "Miko-angry.webp", z: 44 },
  "expression-smug": { label: "Smug", file: "Miko-smug.webp", z: 44 },
  "daisy-crown": { label: "Daisy Crown", file: "Daisy-Crown.png", z: 53 },
  "ocean-sunglasses": { label: "Sunglasses", file: "Sunglasses.png", z: 54 },
  "halo": { label: "Halo", file: "Halo.png", z: 55 },
  "candy-hairclip": { label: "Candy Hairclip", file: "Candy-Hairclip.webp", z: 56 },
  "city-crown": { label: "City Crown", file: "City-Crown-Base.png", z: 57 }
};

const IO_THUMB_BOUNDS = {
  "Io-ahoge.webp": [468,681,597,826],
  "Io-angry.webp": [356,946,711,1159],
  "Io-back-school-bow.webp": [330,1302,721,1565],
  "Io-bangs.webp": [272,781,794,1206],
  "Io-body-base.webp": [319,798,761,1794],
  "Io-buns.webp": [168,728,899,1048],
  "Io-crown.webp": [413,713,658,806],
  "Io-happy.webp": [356,937,711,1134],
  "Io-heart-pin.webp": [686,994,770,1041],
  "Io-long-hair.webp": [151,762,908,1510],
  "Io-magical-back-bow.webp": [289,1235,779,1689],
  "Io-magical-boots.webp": [383,1625,685,1810],
  "Io-magical-dress.webp": [238,1219,836,1539],
  "Io-magical-stockings.webp": [390,1552,682,1796],
  "Io-magical-stockings-shop.webp": [390,1552,682,1796],
  "Io-mew-boots.webp": [384,1721,687,1808],
  "Io-mew-collar.webp": [503,1220,566,1255],
  "Io-mew-dress.webp": [386,1223,696,1482],
  "Io-mew-garter.webp": [534,1506,690,1567],
  "Io-mew-jacket.webp": [339,1217,734,1494],
  "Io-mew-jacket-shop.webp": [339,1214,734,1494],
  "Io-neutral.webp": [356,960,711,1130],
  "Io-pigtails.webp": [91,820,975,1599],
  "Io-school-shirt.webp": [407,1219,670,1422],
  "Io-school-shoes.webp": [384,1751,687,1805],
  "Io-school-skirt.webp": [362,1371,725,1515],
  "Io-l-school-sock.webp": [386,1623,504,1794],
  "Io-r-school-sock.webp": [565,1623,683,1794],
  "Io-l-magical-stocking.webp": [390,1552,515,1795],
  "Io-r-magical-stocking.webp": [557,1553,682,1796],
  "Io-school-socks.webp": [386,1623,683,1794],
  "Io-school-socks-shop.webp": [386,1623,683,1794],
  "Io-sheep-ears.webp": [177,878,893,1139],
  "Daisy-Crown.png": [202,770,859,989],
  "Sunglasses.png": [281,747,789,964],
  "Halo.png": [370,525,699,705]
};

const MIHO_THUMB_BOUNDS = {
  "Miho-Ranger-Shirt.png": [355, 1222, 685, 1510],
  "Miho-Ranger-boots.png": [386, 1647, 686, 1802],
  "Miho-Ranger-pants.png": [395, 1411, 678, 1780],
  "Miho-Ranger-bow.png": [299, 706, 890, 976],
  "Miho-Ranger-Sign.png": [681, 1348, 869, 1481],
  "Miho-Ranger-Reference.png": [220, 706, 890, 1802],
  "Miho-Lovell-Hairpins.png": [733, 965, 793, 1044],
  "Miho-Lovell-hoodie.png": [338, 1204, 706, 1513],
  "Miho-Lovell-skirt.png": [373, 1405, 699, 1535],
  "Miho-Lovell-shoes.png": [382, 1732, 690, 1804],
  "Miho-Lovell-socks.png": [385, 1636, 685, 1795],
  "Miho-Lovell-bow.png": [302, 724, 515, 883],
  "Miho-Lovell-Reference.png": [220, 724, 859, 1804],
  "Miho-Collin-Top.png": [341, 1182, 718, 1457],
  "Miho-Collin-Boots.png": [378, 1662, 690, 1812],
  "Miho-Collin-Shorts.png": [381, 1404, 686, 1518],
  "Miho-Collin-Socks.png": [387, 1529, 682, 1795],
  "Miho-Collin-Bow.png": [790, 1046, 975, 1209],
  "Miho-Collin-Reference.png": [139, 747, 975, 1812],
  "Miho-Beau-Dress.png": [309, 1216, 738, 1533],
  "Miho-Beau-Boots.png": [381, 1636, 685, 1800],
  "Miho-Beau-Tights.png": [387, 1404, 685, 1796],
  "Miho-Beau-Bow.png": [336, 669, 741, 813],
  "Miho-Beau-Reference.png": [220, 669, 859, 1800],
  "Miho-Ein-Bow.png": [392, 644, 697, 816],
  "Miho-Ein-Bangs.png": [296, 706, 790, 1272],
  "Miho-Ein-Gloves.png": [339, 1410, 689, 1473],
  "Miho-Ein-Jacket.png": [362, 1200, 687, 1441],
  "Miho-Ein-boots.png": [383, 1744, 689, 1800],
  "Miho-Ein-Short.png": [384, 1407, 688, 1493],
  "Miho-Ein-Stockings.png": [386, 1509, 686, 1793],
  "Miho-Ein-Reference.png": [220, 644, 859, 1800],
  "Miho-Ideno-Top.png": [351, 1221, 704, 1455],
  "Miho-Ideno-loafers.png": [376, 1749, 697, 1803],
  "Miho-Ideno-skirt.png": [389, 1397, 686, 1513],
  "Miho-Ideno-stockings.png": [388, 1419, 694, 1796],
  "Miho-Ideno-bow.png": [354, 662, 718, 839],
  "Miho-Ideno-Reference.png": [220, 662, 859, 1803],
  "Miho-Hinaru-Sweater.png": [323, 1228, 731, 1451],
  "Miho-Hinaru-Heels.png": [382, 1748, 691, 1804],
  "Miho-Hinaru-Skirt.png": [367, 1407, 703, 1510],
  "Miho-Hinaru-Bow.png": [308, 707, 751, 803],
  "Miho-Hinaru-Reference.png": [220, 707, 859, 1804],
  "Miho-angry-v24368.webp": [355, 950, 719, 1149],
  "Miho-bangs.webp": [296,772,790,1272],
  "Miho-base.webp": [319,798,761,1794],
  "Miho-belt.webp": [445,1331,632,1364],
  "Miho-booties.webp": [382,1727,690,1808],
  "Miho-boots.webp": [384,1613,688,1803],
  "Miho-bow-low.webp": [708,758,918,969],
  "Miho-bow.webp": [298,628,829,968],
  "Miho-button-shirt.webp": [393,1216,671,1476],
  "Miho-dress.webp": [339,1221,729,1497],
  "Miho-flustered.webp": [326,922,745,1228],
  "Miho-hair.webp": [220,752,859,1254],
  "Miho-jacket-shop.webp": [379,1218,694,1374],
  "Miho-jacket.webp": [379,1218,694,1374],
  "Miho-long-hair.webp": [139,747,941,1502],
  "Miho-neck-bow.webp": [477,1214,595,1315],
  "Miho-neutral-v24368.webp": [355, 950, 719, 1133],
  "Miho-red-jacket-shop.webp": [327,1231,738,1458],
  "Miho-red-jacket.webp": [327,1232,738,1458],
  "Miho-shirt.webp": [428,1223,645,1385],
  "Miho-shorts.webp": [381,1379,684,1488],
  "Miho-skirt.webp": [334,1344,738,1531],
  "Miho-slit-skirt.webp": [349,1388,747,1533],
  "Miho-stockings-laceup.webp": [388,1414,683,1797],
  "Miho-stockings.webp": [388,1414,683,1797],
  "Daisy-Crown.png": [202,760,859,979],
  "Sunglasses.png": [281,743,789,960],
  "Halo.png": [370,548,699,728],
  "Candy-Hairclip.webp": [319,977,394,1053]
};

const IO_ASSETS = {
  "hair-buns": { label: "Twin Buns", file: "Io-buns.webp", z: 10 },
  "hair-pigtails": { label: "Pigtails", file: "Io-pigtails.webp", z: 10 },
  "hair-long": { label: "Long Hair", file: "Io-long-hair.webp", z: 10 },
  "back-school-bow": { label: "School Back Bow", file: "Io-back-school-bow.webp", z: 11 },
  "back-magical-bow": { label: "Magical Back Bow", file: "Io-magical-back-bow.webp", z: 11 },
  "base": { label: "Body Base", file: "Io-body-base.webp", z: 20 },
  "sock-left-school": { label: "School Sock · Left", file: "Io-l-school-sock.webp", z: 24 },
  "sock-right-school": { label: "School Sock · Right", file: "Io-r-school-sock.webp", z: 24 },
  "sock-left-magical": { label: "Magical Stocking · Left", file: "Io-l-magical-stocking.webp", z: 24 },
  "sock-right-magical": { label: "Magical Stocking · Right", file: "Io-r-magical-stocking.webp", z: 24 },
  "socks-preview-school": { label: "School Socks", file: "Io-school-socks-shop.webp", z: 24 },
  "socks-preview-magical": { label: "Magical Stockings", file: "Io-magical-stockings-shop.webp", z: 24 },
  "mew-garter": { label: "Mew Garter", file: "Io-mew-garter.webp", z: 25 },
  "shoes-school": { label: "School Shoes", file: "Io-school-shoes.webp", z: 26 },
  "shoes-magical": { label: "Magical Boots", file: "Io-magical-boots.webp", z: 26 },
  "shoes-mew": { label: "Mew Boots", file: "Io-mew-boots.webp", z: 26 },
  "bottom-school": { label: "Rainbow School Skirt", file: "Io-school-skirt.webp", z: 28 },
  "top-school": { label: "White Top with Bow", file: "Io-school-shirt.webp", z: 30 },
  "dress-magical": { label: "Magical Dress", file: "Io-magical-dress.webp", z: 29 },
  "dress-mew": { label: "Mew Dress", file: "Io-mew-dress.webp", z: 29 },
  "mew-jacket": { label: "Mew Jacket", file: "Io-mew-jacket.webp", previewFile: "Io-mew-jacket-shop.webp", z: 32 },
  "mew-collar": { label: "Mew Collar", file: "Io-mew-collar.webp", z: 33 },
  "expression-neutral": { label: "Neutral", file: "Io-neutral.webp", z: 40 },
  "expression-happy": { label: "Happy", file: "Io-happy.webp", z: 40 },
  "expression-annoyed": { label: "Annoyed", file: "Io-annoyed.webp", z: 40 },
  "expression-mad": { label: "Angry", file: "Io-angry.webp", z: 40 },
  "expression-sad": { label: "Neutral", file: "Io-neutral.webp", z: 40 },
  "expression-shocked": { label: "Neutral", file: "Io-neutral.webp", z: 40 },
  "ahoge": { label: "Hair Curl", file: "Io-ahoge.webp", z: 42 },
  "sheep-ears": { label: "Sheep Ears", file: "Io-sheep-ears.webp", z: 43 },
  "bangs": { label: "Bangs", file: "Io-bangs.webp", z: 44 },
  "heart-pin": { label: "Heart Hairpin", file: "Io-heart-pin.webp", z: 45 },
  "crown": { label: "Crown", file: "Io-crown.webp", z: 43.5 },
  "daisy-crown": { label: "Daisy Crown", file: "Daisy-Crown.png", z: 53 },
  "ocean-sunglasses": { label: "Sunglasses", file: "Sunglasses.png", z: 54 },
  "halo": { label: "Halo", file: "Halo.png", z: 55 },
  "candy-hairclip": { label: "Candy Hairclip", file: "Candy-Hairclip.webp", z: 56 },
  "city-crown": { label: "City Crown", file: "City-Crown-Base.png", z: 57 }
};

const IO_CLOSET = [
  { id: "hair", label: "Hair", type: "hair", options: ["hair-buns", "hair-pigtails", "hair-long"] },
  { id: "backBow", label: "Back Bows", type: "single", allowNone: true, options: ["back-school-bow", "back-magical-bow"] },
  { id: "top", label: "Tops", type: "single", options: ["top-school"] },
  { id: "bottom", label: "Skirts", type: "single", options: ["bottom-school"] },
  { id: "dress", label: "Dresses", type: "single", allowNone: true, options: ["dress-magical", "dress-mew"] },
  { id: "socks", label: "Socks", type: "socks" },
  { id: "shoes", label: "Shoes", type: "single", allowNone: true, options: ["shoes-school", "shoes-magical", "shoes-mew"] },
  { id: "extras", label: "Extras", type: "multi", options: ["ahoge", "heart-pin", "sheep-ears", "crown", "mew-garter", "mew-jacket", "mew-collar", "daisy-crown", "ocean-sunglasses", "halo", "candy-hairclip", "city-crown"] }
];

const MIHO_ASSETS = {
  "look-ranger-shirt": { label: "Ranger Shirt", file: "Miho-Ranger-Shirt.png", z: 35 },
  "look-ranger-boots": { label: "Ranger boots", file: "Miho-Ranger-boots.png", z: 27 },
  "look-ranger-pants": { label: "Ranger pants", file: "Miho-Ranger-pants.png", z: 31 },
  "look-ranger-bow": { label: "Ranger bow", file: "Miho-Ranger-bow.png", z: 13 },
  "look-ranger-sign": { label: "Ranger Sign", file: "Miho-Ranger-Sign.png", z: 12 },
  "look-preview-ranger": { label: "Ranger Outfit", file: "Miho-Ranger-Reference.png", z: 35 },
  "look-lovell-hairpins": { label: "Lovell Hairpins", file: "Miho-Lovell-Hairpins.png", z: 56 },
  "look-lovell-hoodie": { label: "Lovell hoodie", file: "Miho-Lovell-hoodie.png", z: 35 },
  "look-lovell-skirt": { label: "Lovell skirt", file: "Miho-Lovell-skirt.png", z: 31 },
  "look-lovell-shoes": { label: "Lovell shoes", file: "Miho-Lovell-shoes.png", z: 27 },
  "look-lovell-socks": { label: "Lovell socks", file: "Miho-Lovell-socks.png", z: 25 },
  "look-lovell-bow": { label: "Lovell bow", file: "Miho-Lovell-bow.png", z: 13 },
  "look-preview-lovell": { label: "Lovell Outfit", file: "Miho-Lovell-Reference.png", z: 35 },
  "look-collin-top": { label: "Collin Top", file: "Miho-Collin-Top.png", z: 35 },
  "look-collin-boots": { label: "Collin Boots", file: "Miho-Collin-Boots.png", z: 27 },
  "look-collin-shorts": { label: "Collin Shorts", file: "Miho-Collin-Shorts.png", z: 31 },
  "look-collin-socks": { label: "Collin Socks", file: "Miho-Collin-Socks.png", z: 25 },
  "look-collin-bow": { label: "Collin Bow", file: "Miho-Collin-Bow.png", z: 8 },
  "look-preview-collin": { label: "Collin Outfit", file: "Miho-Collin-Reference.png", z: 35 },
  "look-beau-dress": { label: "Beau Dress", file: "Miho-Beau-Dress.png", z: 35 },
  "look-beau-boots": { label: "Beau Boots", file: "Miho-Beau-Boots.png", z: 27 },
  "look-beau-tights": { label: "Beau Tights", file: "Miho-Beau-Tights.png", z: 25 },
  "look-beau-bow": { label: "Beau Bow", file: "Miho-Beau-Bow.png", z: 8 },
  "look-preview-beau": { label: "Beau Outfit", file: "Miho-Beau-Reference.png", z: 35 },
  "look-ein-bow": { label: "Ein Bow", file: "Miho-Ein-Bow.png", z: 57 },
  "look-ein-bangs": { label: "Ein Bangs", file: "Miho-Ein-Bangs.png", z: 48 },
  "look-ein-gloves": { label: "Ein Gloves", file: "Miho-Ein-Gloves.png", z: 39 },
  "look-ein-jacket": { label: "Ein Jacket", file: "Miho-Ein-Jacket.png", z: 35 },
  "look-ein-boots": { label: "Ein boots", file: "Miho-Ein-boots.png", z: 27 },
  "look-ein-short": { label: "Ein Short", file: "Miho-Ein-Short.png", z: 31 },
  "look-ein-stockings": { label: "Ein Stockings", file: "Miho-Ein-Stockings.png", z: 25 },
  "look-preview-ein": { label: "Ein Outfit", file: "Miho-Ein-Reference.png", z: 35 },
  "look-ideno-top": { label: "Ideno Top", file: "Miho-Ideno-Top.png", z: 35 },
  "look-ideno-loafers": { label: "Ideno loafers", file: "Miho-Ideno-loafers.png", z: 27 },
  "look-ideno-skirt": { label: "Ideno skirt", file: "Miho-Ideno-skirt.png", z: 31 },
  "look-ideno-stockings": { label: "Ideno stockings", file: "Miho-Ideno-stockings.png", z: 25 },
  "look-ideno-bow": { label: "Ideno bow", file: "Miho-Ideno-bow.png", z: 8 },
  "look-preview-ideno": { label: "Ideno Outfit", file: "Miho-Ideno-Reference.png", z: 35 },
  "look-hinaru-sweater": { label: "Hinaru Sweater", file: "Miho-Hinaru-Sweater.png", z: 35 },
  "look-hinaru-heels": { label: "Hinaru Heels", file: "Miho-Hinaru-Heels.png", z: 27 },
  "look-hinaru-skirt": { label: "Hinaru Skirt", file: "Miho-Hinaru-Skirt.png", z: 31 },
  "look-hinaru-bow": { label: "Hinaru Bow", file: "Miho-Hinaru-Bow.png", z: 13 },
  "look-preview-hinaru": { label: "Hinaru Outfit", file: "Miho-Hinaru-Reference.png", z: 35 },
  "hair-main": { label: "Short Hair", file: "Miho-hair.webp", z: 10 },
  "hair-long": { label: "Long Hair", file: "Miho-long-hair.webp", z: 10 },
  "base": { label: "Body Base", file: "Miho-base.webp", z: 20 },
  "legwear-stockings": { label: "Stockings", file: "Miho-stockings.webp", z: 30 },
  "legwear-stockings-laceup": { label: "Lace-Up Stockings", file: "Miho-stockings-laceup.webp", z: 30 },
  "dress-black": { label: "Black Dress", file: "Miho-dress.webp", z: 33 },
  "top-shirt": { label: "White Shirt", file: "Miho-shirt.webp", z: 33 },
  "top-button-shirt": { label: "Button Shirt", file: "Miho-button-shirt.webp", z: 33 },
  "bottom-skirt": { label: "White Skirt", file: "Miho-skirt.webp", z: 32 },
  "bottom-slit-skirt": { label: "Slit Skirt", file: "Miho-slit-skirt.webp", z: 32 },
  "bottom-shorts": { label: "Shorts", file: "Miho-shorts.webp", z: 32 },
  "belt": { label: "Belt", file: "Miho-belt.webp", z: 35 },
  "jacket-black": { label: "Black Jacket", file: "Miho-jacket.webp", previewFile: "Miho-jacket-shop.webp", z: 36 },
  "jacket-red": { label: "Red Jacket", file: "Miho-red-jacket.webp", previewFile: "Miho-red-jacket-shop.webp", z: 36 },
  "shoes-boots": { label: "Boots", file: "Miho-boots.webp", z: 31 },
  "shoes-booties": { label: "Booties", file: "Miho-booties.webp", z: 31 },
  "expression-neutral": { label: "Neutral", file: "Miho-neutral-v24368.webp", z: 46 },
  "expression-happy": { label: "Flustered", file: "Miho-flustered.webp", z: 46 },
  "expression-sad": { label: "Neutral", file: "Miho-neutral-v24368.webp", z: 46 },
  "expression-shocked": { label: "Flustered", file: "Miho-flustered.webp", z: 46 },
  "expression-mad": { label: "Angry", file: "Miho-angry-v24368.webp", z: 46 },
  "bow": { label: "Head Bow", file: "Miho-bow.webp", z: 11 },
  "bow-low": { label: "Low Bow", file: "Miho-bow-low.webp", z: 11 },
  "neck-bow": { label: "Neck Bow", file: "Miho-neck-bow.webp", z: 34 },
  "bangs": { label: "Bangs", file: "Miho-bangs.webp", z: 47 },
  "daisy-crown": { label: "Daisy Crown", file: "Daisy-Crown.png", z: 53 },
  "ocean-sunglasses": { label: "Sunglasses", file: "Sunglasses.png", z: 54 },
  "halo": { label: "Halo", file: "Halo.png", z: 55 },
  "candy-hairclip": { label: "Candy Hairclip", file: "Candy-Hairclip.webp", z: 56 },
  "city-crown": { label: "City Crown", file: "City-Crown-Base.png", z: 57 }
};

// Miho's seven complete outfits. Arrays are strictly BACK → FRONT.
// Existing freeform wardrobe is preserved underneath a selected look.
const MIHO_COMPLETE_LOOKS = {
  "ranger": [
    "@hair",
    "look-ranger-sign",
    "look-ranger-bow",
    "base",
    "look-ranger-pants",
    "look-ranger-boots",
    "look-ranger-shirt",
    "@expression",
    "bangs"
  ],
  "lovell": [
    "@hair",
    "look-lovell-bow",
    "base",
    "look-lovell-socks",
    "look-lovell-shoes",
    "look-lovell-skirt",
    "look-lovell-hoodie",
    "@expression",
    "bangs",
    "look-lovell-hairpins"
  ],
  "collin": [
    "look-collin-bow",
    "@hair",
    "base",
    "look-collin-socks",
    "look-collin-shorts",
    "look-collin-boots",
    "look-collin-top",
    "@expression",
    "bangs"
  ],
  "beau": [
    "look-beau-bow",
    "@hair",
    "base",
    "look-beau-tights",
    "look-beau-boots",
    "look-beau-dress",
    "@expression",
    "bangs"
  ],
  "ein": [
    "@hair",
    "base",
    "look-ein-stockings",
    "look-ein-short",
    "look-ein-boots",
    "look-ein-jacket",
    "look-ein-gloves",
    "@expression",
    "look-ein-bangs",
    "look-ein-bow"
  ],
  "ideno": [
    "look-ideno-bow",
    "@hair",
    "base",
    "look-ideno-stockings",
    "look-ideno-skirt",
    "look-ideno-loafers",
    "look-ideno-top",
    "@expression",
    "bangs"
  ],
  "hinaru": [
    "@hair",
    "look-hinaru-bow",
    "base",
    "look-hinaru-skirt",
    "look-hinaru-heels",
    "look-hinaru-sweater",
    "@expression",
    "bangs"
  ]
};
const MIHO_LOOK_NAMES = ["ranger", "lovell", "collin", "beau", "ein", "ideno", "hinaru"];
const MIHO_PRESET_PIECES = {"ranger": {"top": "look-ranger-shirt", "bottom": "look-ranger-pants", "shoes": "look-ranger-boots", "backBow": "look-ranger-bow", "extras": ["look-ranger-sign"]}, "lovell": {"top": "look-lovell-hoodie", "bottom": "look-lovell-skirt", "shoes": "look-lovell-shoes", "legwear": "look-lovell-socks", "backBow": "look-lovell-bow", "extras": ["look-lovell-hairpins"]}, "collin": {"top": "look-collin-top", "bottom": "look-collin-shorts", "shoes": "look-collin-boots", "legwear": "look-collin-socks", "backBow": "look-collin-bow"}, "beau": {"dress": "look-beau-dress", "shoes": "look-beau-boots", "legwear": "look-beau-tights", "backBow": "look-beau-bow"}, "ein": {"top": null, "outer": "look-ein-jacket", "bottom": "look-ein-short", "shoes": "look-ein-boots", "legwear": "look-ein-stockings", "bangsStyle": "look-ein-bangs", "headBow": "look-ein-bow", "extras": ["look-ein-gloves"]}, "ideno": {"top": "look-ideno-top", "bottom": "look-ideno-skirt", "shoes": "look-ideno-loafers", "legwear": "look-ideno-stockings", "backBow": "look-ideno-bow"}, "hinaru": {"top": "look-hinaru-sweater", "bottom": "look-hinaru-skirt", "shoes": "look-hinaru-heels", "backBow": "look-hinaru-bow"}};


const MIHO_CLOSET = [
  { id: "hair", label: "Hair", type: "hair", options: ["hair-main", "hair-long"] },
  { id: "backBow", label: "Back Bows", type: "single", allowNone: true, options: ["look-ranger-bow", "look-lovell-bow", "look-collin-bow", "look-beau-bow", "look-ideno-bow", "look-hinaru-bow"] },
  { id: "headBow", label: "Head Bows", type: "single", allowNone: true, options: ["bow", "bow-low", "look-ein-bow"] },
  { id: "top", label: "Tops", type: "single", allowNone: true, options: ["top-shirt", "top-button-shirt", "look-ranger-shirt", "look-lovell-hoodie", "look-collin-top", "look-ideno-top", "look-hinaru-sweater"] },
  { id: "outer", label: "Layers", type: "single", allowNone: true, options: ["jacket-black", "jacket-red", "look-ein-jacket"] },
  { id: "bottom", label: "Bottoms", type: "single", allowNone: true, options: ["bottom-skirt", "bottom-slit-skirt", "bottom-shorts", "look-ranger-pants", "look-lovell-skirt", "look-collin-shorts", "look-ein-short", "look-ideno-skirt", "look-hinaru-skirt"] },
  { id: "dress", label: "Dresses", type: "single", allowNone: true, options: ["dress-black", "look-beau-dress"] },
  { id: "legwear", label: "Legwear", type: "single", allowNone: true, options: ["legwear-stockings", "legwear-stockings-laceup", "look-lovell-socks", "look-collin-socks", "look-beau-tights", "look-ein-stockings", "look-ideno-stockings"] },
  { id: "shoes", label: "Shoes", type: "single", allowNone: true, options: ["shoes-boots", "shoes-booties", "look-ranger-boots", "look-lovell-shoes", "look-collin-boots", "look-beau-boots", "look-ein-boots", "look-ideno-loafers", "look-hinaru-heels"] },
  { id: "extras", label: "Extras", type: "multi", options: ["belt", "neck-bow", "daisy-crown", "ocean-sunglasses", "halo", "candy-hairclip", "city-crown", "look-ranger-sign", "look-lovell-hairpins", "look-ein-gloves"] },
  { id: "savedOutfits", label: "Saved Outfits ♡", type: "saved-outfits" }
];

const ANNIKA_THUMB_BOUNDS = {
  "Annika-Casual-Cute-shoes.webp": [382, 1739, 690, 1804],
  "Annika-School-Uniform.webp": [378, 1218, 708, 1489],
  "Annika-School-Hoodie-shop.webp": [310, 1213, 790, 1611],
  "Annika-Casual-Cute-Dress.webp": [310, 1221, 769, 1521],
  "Annika-Casual-Cute-Bow.webp": [340, 710, 724, 838],
  "Annika-School-Socks.webp": [382, 1566, 691, 1792],
  "Annika-School-buns.webp": [187, 757, 883, 969],
  "Annika-School-Hoodie.webp": [310, 1213, 790, 1611],
  "Annika-School-Sneakers.webp": [378, 1708, 699, 1812],
  "Annika-date-Stockings.webp": [384, 1388, 688, 1798],
  "Annika-date-pigtails.webp": [130, 778, 945, 1471],
  "Annika-date-Sweater.webp": [344, 1235, 726, 1454],
  "Annika-date-necklace.webp": [507, 1220, 561, 1245],
  "Annika-date-skirt.webp": [360, 1335, 709, 1513],
  "Annika-date-heels.webp": [382, 1756, 688, 1814],
  "Annika-lingerie-bottoms.webp": [373, 1402, 695, 1470],
  "Annika-lingerie-babydoll.webp": [346, 1220, 722, 1482],
  "Annika-lingerie-stockings.webp": [378, 1513, 693, 1799],
  "Annika-angry.png": [335,934,728,1164],
  "Annika-bangs.png": [293,786,774,1376],
  "Annika-base-body.png": [319,798,761,1794],
  "Annika-black-stockings.png": [386,1402,685,1799],
  "Annika-booties.png": [381,1725,686,1805],
  "Annika-bow-stockings.png": [377,1512,692,1794],
  "Annika-bow-stockings-shop.png": [377,1512,692,1794],
  "Annika-bow-sweater.png": [346,1220,744,1509],
  "Annika-circus-back-bow.png": [190,1274,872,1769],
  "Annika-circus-stockings.png": [386,1401,687,1794],
  "Annika-collared-shirt.png": [404,1217,662,1455],
  "Annika-folded-booties.png": [382,1744,688,1806],
  "Annika-hair-bow-high.png": [321,679,753,868],
  "Annika-hair-ribbon.png": [184,728,904,1274],
  "Annika-happy.png": [280,976,776,1236],
  "Annika-leotard.png": [411,1254,655,1471],
  "Annika-long-hair.png": [193,767,875,1595],
  "Annika-neck-bow.png": [473,1247,591,1347],
  "Annika-neutral.png": [335,957,728,1144],
  "Annika-ponytail.png": [471,724,874,1477],
  "Annika-right-bow-stocking.png": [547,1512,692,1793],
  "Annika-left-bow-stocking.png": [377,1513,522,1794],
  "Annika-sad.png": [335,957,728,1150],
  "Annika-scarf.png": [425,1175,661,1370],
  "Annika-sheer-shirt.png": [406,1229,664,1400],
  "Annika-shorts.png": [383,1400,688,1485],
  "Annika-sneakers.png": [384,1729,688,1811],
  "Annika-sweater.png": [326,1246,735,1465],
  "Daisy-Crown.png": [202,760,859,979],
  "Sunglasses.png": [281,743,789,960],
  "Halo.png": [370,548,699,728],
  "Candy-Hairclip.webp": [307,987,382,1063]
};

const ANNIKA_ASSETS = {
  "annika-casual-bow": {label:"Casual Cute Bow",file:"Annika-Casual-Cute-Bow.webp",z:7},
  "annika-casual-dress": {label:"Casual Cute Dress",file:"Annika-Casual-Cute-Dress.webp",z:32},
  "annika-casual-shoes": {label:"Casual Cute Shoes",file:"Annika-Casual-Cute-shoes.webp",z:25},
  "annika-school-buns": {label:"School Buns",file:"Annika-School-buns.webp",z:8},
  "annika-school-socks": {label:"School Socks",file:"Annika-School-Socks.webp",z:24},
  "annika-school-sneakers": {label:"School Sneakers",file:"Annika-School-Sneakers.webp",z:25},
  "annika-school-uniform": {label:"School Uniform",file:"Annika-School-Uniform.webp",z:31},
  "annika-school-hoodie": {label:"School Hoodie",file:"Annika-School-Hoodie.webp",z:33,previewFile:"Annika-School-Hoodie-shop.webp"},
  "annika-lingerie-stockings": {label:"Annika Lingerie Stockings",file:"Annika-lingerie-stockings.webp",z:23},
  "annika-lingerie-bottoms": {label:"Annika Lingerie Bottoms",file:"Annika-lingerie-bottoms.webp",z:29},
  "annika-lingerie-babydoll": {label:"Annika Lingerie Babydoll",file:"Annika-lingerie-babydoll.webp",z:30},
  "annika-date-pigtails": {label:"Annika Date Pigtails",file:"Annika-date-pigtails.webp",z:10},
  "annika-date-stockings": {label:"Annika Date Stockings",file:"Annika-date-Stockings.webp",z:24},
  "annika-date-heels": {label:"Annika Date Heels",file:"Annika-date-heels.webp",z:25},
  "annika-date-skirt": {label:"Annika Date Skirt",file:"Annika-date-skirt.webp",z:28},
  "annika-date-sweater": {label:"Annika Date Sweater",file:"Annika-date-Sweater.webp",z:31},
  "annika-date-necklace": {label:"Annika Date Necklace",file:"Annika-date-necklace.webp",z:33},
  "back-bow-circus": { label: "Circus Back Bow", file: "Annika-circus-back-bow.png", z: 5 },
  "back-hair-ribbon": { label: "Back Hair Bow", file: "Annika-hair-ribbon.png", z: 7 },
  "hair-long": { label: "Long Hair", file: "Annika-long-hair.png", z: 10 },
  "hair-ponytail": { label: "Ponytail", file: "Annika-ponytail.png", z: 10 },
  "headbow-small": { label: "High Hair Bow", file: "Annika-hair-bow-high.png", z: 15 },
  "base": { label: "Body Base", file: "Annika-base-body.png", z: 20 },
  "legwear-black": { label: "Black Stockings", file: "Annika-black-stockings.png", z: 24 },
  "legwear-bow-left": { label: "Bow Stockings · L", file: "Annika-left-bow-stocking.png", previewFile: "Annika-bow-stockings-shop.png", z: 24 },
  "legwear-bow-right": { label: "Bow Stockings · R", file: "Annika-right-bow-stocking.png", previewFile: "Annika-bow-stockings-shop.png", z: 24 },
  "legwear-bow-both": { label: "Bow Stockings · Both", file: "Annika-bow-stockings.png", previewFile: "Annika-bow-stockings-shop.png", z: 24 },
  "legwear-circus": { label: "Circus Stockings", file: "Annika-circus-stockings.png", z: 24 },
  "shoes-sneakers": { label: "Sneakers", file: "Annika-sneakers.png", z: 25 },
  "shoes-booties": { label: "Booties", file: "Annika-booties.png", z: 25 },
  "shoes-folded-booties": { label: "Folded Booties", file: "Annika-folded-booties.png", z: 25 },
  "bottom-shorts": { label: "Shorts", file: "Annika-shorts.png", z: 28 },
  "shirt-sheer": { label: "Sheer Shirt", file: "Annika-sheer-shirt.png", z: 28.5 },
  "shirt-collared": { label: "Collared Shirt", file: "Annika-collared-shirt.png", z: 29 },
  "dress-leotard": { label: "Leotard", file: "Annika-leotard.png", z: 29 },
  "outer-sweater": { label: "Sweater", file: "Annika-sweater.png", z: 31 },
  "outer-bow-sweater": { label: "Bow Sweater", file: "Annika-bow-sweater.png", z: 31 },
  "scarf": { label: "Scarf", file: "Annika-scarf.png", z: 32 },
  "neck-bow": { label: "Neck Bow", file: "Annika-neck-bow.png", z: 33 },
  "expression-neutral": { label: "Neutral", file: "Annika-neutral.png", z: 45 },
  "expression-happy": { label: "Happy", file: "Annika-happy.png", z: 45 },
  "expression-sad": { label: "Sad", file: "Annika-sad.png", z: 45 },
  "expression-shocked": { label: "Happy", file: "Annika-happy.png", z: 45 },
  "expression-mad": { label: "Angry", file: "Annika-angry.png", z: 45 },
  "bangs": { label: "Bangs", file: "Annika-bangs.png", z: 46 },
  "daisy-crown": { label: "Daisy Crown", file: "Daisy-Crown.png", z: 53 },
  "ocean-sunglasses": { label: "Sunglasses", file: "Sunglasses.png", z: 54 },
  "halo": { label: "Halo", file: "Halo.png", z: 55 },
  "candy-hairclip": { label: "Candy Hairclip", file: "Candy-Hairclip.webp", z: 56 },
  "city-crown": { label: "City Crown", file: "City-Crown-Base.png", z: 57 }
};

const ANNIKA_CLOSET = [
  { id: "hair", label: "Hair", type: "hair", options: ["hair-long", "hair-ponytail"] },
  { id: "backPigtails", label: "Back Pigtails", type: "single", allowNone: true, options: ["annika-date-pigtails"] },
  { id: "schoolBuns", label: "School Buns", type: "single", allowNone: true, options: ["annika-school-buns"] },
  { id: "backHairBow", label: "Back Hair Bow", type: "single", allowNone: true, options: ["back-hair-ribbon", "annika-casual-bow"] },
  { id: "circusBackBow", label: "Circus Back Bow", type: "single", allowNone: true, options: ["back-bow-circus"] },
  { id: "headBow", label: "Head Bows", type: "single", allowNone: true, options: ["headbow-small"] },
  { id: "shirts", label: "Shirts", type: "multi", options: ["shirt-sheer", "shirt-collared"] },
  { id: "outer", label: "Outerwear", type: "single", allowNone: true, options: ["outer-sweater", "outer-bow-sweater", "annika-date-sweater", "annika-school-hoodie"] },
  { id: "bottom", label: "Bottoms", type: "single", allowNone: true, options: ["bottom-shorts", "annika-date-skirt", "annika-lingerie-bottoms"] },
  { id: "dress", label: "Dresses", type: "single", allowNone: true, options: ["dress-leotard", "annika-lingerie-babydoll", "annika-casual-dress", "annika-school-uniform"] },
  { id: "legwear", label: "Legwear", type: "annika-legwear", allowNone: true, options: ["legwear-black", "legwear-circus", "annika-lingerie-stockings", "annika-date-stockings", "annika-school-socks"] },
  { id: "shoes", label: "Shoes", type: "single", allowNone: true, options: ["shoes-sneakers", "shoes-booties", "shoes-folded-booties", "annika-date-heels", "annika-casual-shoes", "annika-school-sneakers"] },
  { id: "extras", label: "Extras", type: "multi", options: ["neck-bow", "scarf", "daisy-crown", "ocean-sunglasses", "halo", "candy-hairclip", "city-crown", "annika-date-necklace"] }
];

const MIKO_CLOSET = [
  {
    id: "hair",
    label: "Hair",
    type: "hair",
    options: ["hair-main", "luka-back-hair", "moriko-hair"]
  },
  { id: "bangsStyle", label: "Bangs", type: "single", options: ["bangs", "bangs-pinned", "luka-bangs", "moriko-bangs"] },
  { id: "shirt", label: "Shirts", type: "single", allowNone: true, options: ["top-button", "shirt-blouse", "top-big-shirt", "westley-top", "quin-shirt", "circe-tank-top", "yuzuru-shirt", "kiri-top", "luka-shirt", "cybil-shirt", "nico-shirt", "nene-shirt", "jenson-top"] },
  { id: "outer", label: "Layers", type: "single", allowNone: true, options: ["top-hoodie", "top-sweater", "outer-black-blazer", "lukio-hoodie", "shino-sweater", "cheryln-sweater", "hibiki-coat", "devlin-vest", "westley-jacket", "circe-sweater", "quin-jacket", "midori-suit", "luka-jacket", "nico-jacket", "nene-sweater", "moriko-hoodie"] },
  { id: "bottom", label: "Bottoms", type: "single", options: ["bottom-capris", "bottom-jeans", "bottom-boxers", "bottom-shorts", "lukio-shorts", "shino-jeans", "cheryln-shorts", "hibiki-shorts", "devlin-pants", "yuzuru-shorts", "westley-pants", "circe-shorts", "quin-shorts", "kiri-capris", "midori-shorts", "luka-jeans", "cybil-shorts", "nico-shorts", "nene-pants", "moriko-pants", "jenson-pants"] },
  { id: "socks", label: "Socks", type: "single", allowNone: true, options: ["socks", "socks-garter", "lukio-socks", "cheryln-tights", "hibiki-stockings", "yuzuru-socks", "circe-stockings", "kiri-socks", "midori-stockings", "cybil-stockings", "nico-socks"] },
  { id: "shoes", label: "Shoes", type: "single", allowNone: true, options: ["shoes-loafer", "shoes-fancy-loafers", "lukio-booties", "shino-boots", "cheryln-boots", "hibiki-boots", "devlin-loafers", "yuzuru-shoes", "westley-boots", "circe-shoes", "quin-boots", "kiri-shoes", "midori-boots", "luka-sneakers", "cybil-boots", "nico-shoes", "nene-shoes", "moriko-shoes", "jenson-shoes"] },
  {
    id: "extras",
    label: "Extras",
    type: "multi",
    options: ["belt", "headband", "hairpins-black", "lukio-hair-streak", "shino-beret", "cheryln-hairpin", "hibiki-ribbon", "westley-face-makeup", "yuzuru-bracelet", "devlin-belt", "devlin-tie", "circe-choker", "quin-hairpins", "kiri-hairpiece", "midori-scarf", "midori-low-ponytail", "cybil-ponytail", "nico-hat", "nico-back-bow", "nene-glasses", "moriko-necklace", "jenson-glasses", "daisy-crown", "ocean-sunglasses", "halo", "candy-hairclip", "city-crown"]
  }
];

const CLOSET = [
  {
    id: "hair",
    label: "Hair",
    type: "hair",
    options: ["hair-short", "hair-low-pigtails", "hair-ponytail", "hair-long-pigtails", "hair-jellyfish"]
  },
  { id: "top", label: "Tops", type: "single", options: ["top-shirt", "top-sweater"] },
  { id: "bottom", label: "Skirts", type: "single", options: ["bottom-fluffy", "bottom-pleated"] },
  { id: "dress", label: "Dresses", type: "single", allowNone: true, options: ["dress-white"] },
  { id: "legwear", label: "Legwear", type: "single", allowNone: true, options: ["legwear-white-lace"] },
  { id: "socks", label: "Socks", type: "socks" },
  { id: "shoes", label: "Shoes", type: "single", allowNone: true, options: ["shoes-loafer", "shoes-sneaker", "shoes-white-mary-jane"] },
  { id: "ears", label: "Ears", type: "single", allowNone: true, options: ["cow-ears", "cat-ears"] },
  { id: "tail", label: "Tails", type: "single", allowNone: true, options: ["tail-cow", "tail-bunny"] },
  {
    id: "extras",
    label: "Extras",
    type: "multi",
    options: ["jacket", "cardigan-white", "collar", "leg-bandage", "horns", "cheek-bandage", "left-bow", "right-bow", "bow-white", "hair-side-ribbon", "large-back-bow", "beret", "daisy-crown", "ocean-sunglasses", "halo", "candy-hairclip", "city-crown"]
  }

];

const WALLPAPERS = Object.freeze([
  { id: "pink-gingham-wallpaper", name: "Pink Gingham", source: "shop", price: 125, value: "linear-gradient(90deg,rgba(255,255,255,.42) 50%,transparent 50%),linear-gradient(rgba(255,255,255,.42) 50%,transparent 50%),#efb8ca", size: "26px 26px", opacity: .60 },
  { id: "strawberry-cream-wallpaper", name: "Strawberry Cream", source: "shop", price: 135, value: "radial-gradient(circle at 8px 8px,#fff6fa 0 3px,transparent 3.5px),linear-gradient(145deg,#f2bfd0,#f9d9e6)", size: "24px 24px,auto", opacity: .58 },
  { id: "mint-checker-wallpaper", name: "Mint Checker", source: "shop", price: 135, value: "conic-gradient(#dff4e7 25%,#bfe1ca 0 50%,#dff4e7 0 75%,#bfe1ca 0)", size: "24px 24px", opacity: .56 },
  { id: "tiny-hearts-wallpaper", name: "Tiny Hearts", source: "shop", price: 145, value: "radial-gradient(circle at 25% 35%,rgba(255,255,255,.95) 0 3px,transparent 3.5px),radial-gradient(circle at 75% 65%,rgba(255,255,255,.95) 0 3px,transparent 3.5px),linear-gradient(135deg,#f4b7cb,#e6c1ef)", size: "28px 28px", opacity: .58 },
  { id: "daisy-picnic-wallpaper", name: "Daisy Picnic", source: "shop", price: 150, value: "radial-gradient(circle at 9px 9px,#fffdf9 0 4px,transparent 4.6px),radial-gradient(circle at 9px 9px,#f5d67a 0 1.4px,transparent 1.7px),#f3b7c9", size: "30px 30px,30px 30px,auto", opacity: .60 },
  { id: "cloudy-blue-wallpaper", name: "Cloudy Blue", source: "shop", price: 155, value: "radial-gradient(ellipse at 20% 35%,rgba(255,255,255,.72) 0 10px,transparent 11px),radial-gradient(ellipse at 74% 62%,rgba(255,255,255,.62) 0 11px,transparent 12px),linear-gradient(145deg,#b8ddf2,#d8edf7)", size: "52px 36px,58px 40px,auto", opacity: .52 },
  { id: "lavender-stripes-wallpaper", name: "Lavender Stripes", source: "shop", price: 155, value: "repeating-linear-gradient(135deg,rgba(255,255,255,.42) 0 10px,transparent 10px 22px),linear-gradient(135deg,#d6c3ee,#c5b0e7)", size: "34px 34px,auto", opacity: .56 },
  { id: "peach-polka-wallpaper", name: "Peach Polka Dots", source: "shop", price: 165, value: "radial-gradient(circle at 8px 8px,#fff8f0 0 3px,transparent 3.6px),#efbea8", size: "24px 24px", opacity: .58 },
  { id: "rose-ribbon-wallpaper", name: "Rose Ribbon", source: "shop", price: 170, value: "repeating-linear-gradient(135deg,rgba(255,255,255,.38) 0 9px,transparent 9px 20px),linear-gradient(145deg,#efb1c8,#f7d6e3)", size: "28px 28px,auto", opacity: .57 },
  { id: "berry-bows-wallpaper", name: "Berry Bows", source: "shop", price: 175, value: "radial-gradient(circle at 8px 8px,rgba(255,255,255,.82) 0 3px,transparent 3.6px),radial-gradient(circle at 20px 20px,rgba(255,219,233,.88) 0 3px,transparent 3.8px),linear-gradient(135deg,#d989a8,#f0bfd2)", size: "28px 28px,28px 28px,auto", opacity: .56 },
  { id: "soft-cloud-check-wallpaper", name: "Soft Cloud Check", source: "shop", price: 175, value: "linear-gradient(90deg,rgba(255,255,255,.38) 50%,transparent 50%),linear-gradient(rgba(255,255,255,.38) 50%,transparent 50%),linear-gradient(145deg,#c8e4f7,#f3d5e5)", size: "26px 26px,26px 26px,auto", opacity: .55 },
  { id: "midnight-starfall-wallpaper", name: "Midnight Starfall", source: "shop", price: 185, value: "radial-gradient(circle at 16% 24%,#fff1b8 0 1.8px,transparent 2.4px),radial-gradient(circle at 74% 32%,#ffffff 0 1.3px,transparent 1.9px),radial-gradient(circle at 48% 78%,#cfd8ff 0 1.5px,transparent 2.1px),linear-gradient(150deg,#6670b7,#8b7cc6,#b9acd9)", size: "28px 28px,34px 34px,24px 24px,auto", opacity: .54 },
  { id: "crown-confetti-wallpaper", name: "Crown Confetti", source: "shop", price: 185, value: "radial-gradient(circle at 18% 28%,rgba(255,255,255,.92) 0 2px,transparent 2.6px),radial-gradient(circle at 72% 38%,rgba(255,239,181,.88) 0 2px,transparent 2.6px),linear-gradient(135deg,#eac6f1,#f2d6df,#c7d8f2)", size: "30px 30px,24px 24px,auto", opacity: .55 },

  { id: "starry-night-wallpaper", name: "Starry Night", source: "quest", rarity: "rare", weight: 1.8, value: "radial-gradient(circle at 18% 22%,#fff6bf 0 2px,transparent 2.6px),radial-gradient(circle at 72% 34%,#fff 0 1.5px,transparent 2px),radial-gradient(circle at 48% 78%,#fff6bf 0 1.5px,transparent 2px),linear-gradient(160deg,#8d97d7,#b9b1ea)", size: "30px 30px,26px 26px,34px 34px,auto", opacity: .54 },
  { id: "petal-dream-wallpaper", name: "Petal Dream", source: "quest", rarity: "rare", weight: 1.05, value: "radial-gradient(circle at 24% 30%,rgba(255,245,252,.92) 0 3px,transparent 3.7px),radial-gradient(circle at 70% 68%,rgba(255,229,239,.9) 0 3px,transparent 3.7px),linear-gradient(145deg,#f0bfd2,#edd7f6)", size: "32px 32px,28px 28px,auto", opacity: .57 },
  { id: "magical-sparkle-wallpaper", name: "Magical Sparkle", source: "quest", rarity: "rare", weight: 1.2, value: "radial-gradient(circle at 15% 20%,#fff 0 1.5px,transparent 2px),radial-gradient(circle at 72% 28%,#ffe9a8 0 1.3px,transparent 1.8px),radial-gradient(circle at 38% 75%,#fff 0 1px,transparent 1.7px),linear-gradient(135deg,#eda9c4,#d995c1,#c5b0ea)", size: "22px 22px,28px 28px,18px 18px,auto", opacity: .58 },
  { id: "rainbow-dream-wallpaper", name: "Rainbow Dream", source: "quest", rarity: "ultra", weight: .7, value: "linear-gradient(90deg,rgba(255,255,255,.36) 50%,transparent 50%),linear-gradient(rgba(255,255,255,.36) 50%,transparent 50%),linear-gradient(135deg,#f1adc4,#f6d299,#cfe4af,#b7ddf1,#cab6ef,#ecbddf)", size: "26px 26px,26px 26px,auto", opacity: .55 },
  { id: "moonlit-hearts-wallpaper", name: "Moonlit Hearts", source: "quest", rarity: "ultra", weight: .45, value: "radial-gradient(circle at 18% 26%,#f8bfdc 0 2.5px,transparent 3.1px),radial-gradient(circle at 72% 39%,#d5c2ff 0 2.4px,transparent 3px),radial-gradient(circle at 44% 79%,#fff3b9 0 1.7px,transparent 2.4px),linear-gradient(150deg,#53538c,#715d9a,#a693d4)", size: "29px 29px,36px 36px,24px 24px,auto", opacity: .50 },
  { id: "royal-celestial-wallpaper", name: "Royal Celestial", source: "quest", rarity: "ultra", weight: .38, value: "radial-gradient(circle at 16% 24%,#fff4bc 0 2px,transparent 2.7px),radial-gradient(circle at 76% 28%,#fff 0 1.6px,transparent 2.2px),radial-gradient(circle at 46% 76%,#ffd7ea 0 1.9px,transparent 2.6px),linear-gradient(150deg,#6a5e9f,#8a76bb,#c8b7e9)", size: "26px 26px,34px 34px,30px 30px,auto", opacity: .52 }
]);

function wallpaperById(id) {
  return WALLPAPERS.find(wallpaper => wallpaper.id === id) || null;
}

const DEFAULT_OUTFIT = {
  hair: "hair-short",
  top: "top-sweater",
  bottom: "bottom-pleated",
  dress: null,
  legwear: null,
  leftSock: "sock-left-rainbow",
  rightSock: "sock-right-rainbow",
  shoes: "shoes-loafer",
  ears: "cat-ears",
  tail: null,
  extras: ["left-bow", "right-bow", "collar"]
};

const DEFAULT_MIKO_OUTFIT = {
  hair: "hair-main",
  bangsStyle: "bangs",
  shirt: "top-button",
  outer: "top-hoodie",
  bottom: "bottom-capris",
  socks: null,
  shoes: "shoes-loafer",
  extras: []
};

const DEFAULT_IO_OUTFIT = {
  hair: "hair-buns",
  backBow: "back-school-bow",
  top: "top-school",
  bottom: "bottom-school",
  dress: null,
  leftSock: "sock-left-school",
  rightSock: "sock-right-school",
  shoes: "shoes-school",
  extras: ["ahoge", "heart-pin"]
};

const DEFAULT_MIHO_OUTFIT = {
  hair: "hair-main",
  headBow: "bow",
  top: "top-shirt",
  outer: "jacket-black",
  bottom: "bottom-skirt",
  dress: null,
  legwear: "legwear-stockings",
  shoes: "shoes-boots",
  extras: ["belt"]
};

// v24.423 Momoko original dress-up artwork, aligned to the existing 1080×1920 layered wardrobe.
const MOMOKO_ASSETS = {
  "hair-default":{label:"Default Hair",file:"Momoko-Default-hair.png",z:8},
  "base":{label:"Body Base",file:"Momoko-base.png",z:20},
  "back-frills":{label:"Back Frills",file:"Momoko-back-frills.png",z:7},
  "cafe-back-bow":{label:"Caf\u00e9 Back Bow",file:"Momoko-Cafe-Uniform-Back-Bow.png",z:10},
  "cat-tail":{label:"Cat Tail",file:"Momoko-Cat-Tail.png",z:11},
  "legwear-stockings":{label:"White Stockings",file:"Momoko-stockings.png",z:22},
  "legwear-fishnets":{label:"Ninja Fishnets",file:"Momoko-fishnets.png",z:22},
  "legwear-cat-stockings":{label:"Cat Stockings",file:"Momoko-cat-stockings.png",z:22},
  "legwear-cafe-socks":{label:"Caf\u00e9 Socks",file:"Momoko-Cafe-Uniform-Socks.png",z:22},
  "shoes-boots":{label:"Brown Boots",file:"Momoko-boots.png",z:24},
  "shoes-pink-boots":{label:"Pink Boots",file:"Momoko-pink-boots.png",z:24},
  "shoes-ninja-boots":{label:"Ninja Boots",file:"Momoko-ninja-boots.png",z:24},
  "shoes-mew-booties":{label:"Mew Booties",file:"Momoko-Mew-booties.png",z:24},
  "shoes-cafe":{label:"Caf\u00e9 Shoes",file:"Momoko-Cafe-Uniform-Shoes.png",z:24},
  "bottom-cafe-bloomers":{label:"Caf\u00e9 Bloomers",file:"Momoko-Cafe-Uniform-Bloomers.png",z:27},
  "bottom-mew-skirt":{label:"Mew Skirt",file:"Momoko-Mew-Skirt.png",z:29},
  "dress-sweet":{label:"Sweet Dress",file:"Momoko-dress.png",z:31},
  "dress-cafe":{label:"Caf\u00e9 Uniform",file:"Momoko-Cafe-Uniform-Dress.png",z:31},
  "top-hoodie":{label:"Pink Hoodie",file:"Momoko-hoodie.png",z:33},
  "top-ninja-hoodie":{label:"Ninja Hoodie",file:"Momoko-ninja-hoodie.png",z:33},
  "top-mew":{label:"Mew Top",file:"Momoko-Mew-Top.png",z:33},
  "front-frills":{label:"Sweet Dress Frills",file:"Momoko-front-frills.png",z:36,previewFile:"Momoko-frills-shop.png"},
  "mew-garter":{label:"Mew Garter",file:"Momoko-Mew-Garter.png",z:37},
  "mew-gloves":{label:"Mew Gloves",file:"Momoko-Mew-gloves.png",z:38},
  "mew-armbands":{label:"Mew Armbands",file:"Momoko-Mew-armbands.png",z:39},
  "mew-choker":{label:"Mew Choker",file:"Momoko-Mew-Choker.png",z:40},
  "pendant":{label:"Blue Pendant",file:"Momoko-pendant.png",z:42},
  "expression-neutral":{label:"Neutral",file:"Momoko-neutral.png",z:45},
  "expression-happy":{label:"Happy",file:"Momoko-happy.png",z:45},
  "expression-mad":{label:"Angry",file:"Momoko-angry.png",z:45},
  "expression-sad":{label:"Neutral",file:"Momoko-neutral.png",z:45},
  "expression-shocked":{label:"Happy",file:"Momoko-happy.png",z:45},
  "bangs":{label:"Default Bangs",file:"Momoko-bangs.png",z:48},
  "cat-ears":{label:"Cat Ears",file:"Momoko-Cat-Ears.png",z:52},
  "cafe-headdress":{label:"Caf\u00e9 Headdress",file:"Momoko-Cafe-Uniform-Headdress.png",z:54},
  "bottom-osamu-shorts":{label:"Osamu's Shorts",file:"Momoko-outfit-Osamu-shorts.png",z:28},
  "dress-minako-yukata":{label:"Minako's Yukata",file:"Momoko-Minako-outfit-yukata.png",z:31},
  "shoes-minako-sandals":{label:"Minako's Sandals",file:"Momoko-Minako-outfit-sandals.png",z:24},
  "top-osamu-sweater":{label:"Osamu's Sweater",file:"Momoko-outfit-Osamu-sweater.png",z:33},
  "minako-hairpin":{label:"Minako's Hairpin",file:"Momoko-Minako-outfit-hairpin.png",z:55},
};
const MOMOKO_MINAKO_WARDROBE=["dress-minako-yukata","minako-hairpin","shoes-minako-sandals"];
const MOMOKO_OSAMU_WARDROBE=["top-osamu-sweater","bottom-osamu-shorts"];
const MOMOKO_STARTER_WARDROBE=["hair-default","bangs","top-hoodie","legwear-stockings","shoes-boots","pendant"];
const MOMOKO_MEW_WARDROBE=["top-mew","bottom-mew-skirt","legwear-cat-stockings","shoes-mew-booties","mew-gloves","mew-garter","mew-armbands","mew-choker","cat-ears","cat-tail"];
const MOMOKO_CAFE_WARDROBE=["dress-cafe","bottom-cafe-bloomers","legwear-cafe-socks","shoes-cafe","cafe-headdress","cafe-back-bow"];
const MOMOKO_CLOSET=[
  {id:"hair",label:"Hair",type:"hair",options:["hair-default"]},
  {id:"top",label:"Tops & Hoodies",type:"single",allowNone:true,options:["top-hoodie","top-ninja-hoodie","top-mew","top-osamu-sweater"]},
  {id:"bottom",label:"Bottoms",type:"single",allowNone:true,options:["bottom-mew-skirt","bottom-cafe-bloomers","bottom-osamu-shorts"]},
  {id:"dress",label:"Dresses",type:"single",allowNone:true,options:["dress-sweet","dress-cafe","dress-minako-yukata"]},
  {id:"legwear",label:"Legwear",type:"single",allowNone:true,options:["legwear-stockings","legwear-fishnets","legwear-cat-stockings","legwear-cafe-socks"]},
  {id:"shoes",label:"Shoes",type:"single",allowNone:true,options:["shoes-boots","shoes-pink-boots","shoes-ninja-boots","shoes-mew-booties","shoes-cafe","shoes-minako-sandals"]},
  {id:"extras",label:"Accessories",type:"multi",options:["pendant","front-frills","mew-garter","mew-gloves","mew-armbands","mew-choker","cat-tail","cat-ears","cafe-headdress","cafe-back-bow","minako-hairpin"]}
];
const DEFAULT_MOMOKO_OUTFIT={hair:"hair-default",top:"top-hoodie",bottom:null,dress:null,legwear:"legwear-stockings",shoes:"shoes-boots",extras:["pendant"]};
function normalizeMomokoOutfit(raw={}){
 const o={...structuredClone(DEFAULT_MOMOKO_OUTFIT),...(raw&&typeof raw==='object'?raw:{})};
 for(const group of MOMOKO_CLOSET.filter(g=>g.type==='single'||g.type==='hair')){
  if(![...(group.type==='hair'?[]:[null]),...group.options].includes(o[group.id]))o[group.id]=DEFAULT_MOMOKO_OUTFIT[group.id];
 }
 o.extras=Array.isArray(o.extras)?[...new Set(o.extras.filter(id=>MOMOKO_CLOSET.find(g=>g.id==='extras').options.includes(id)))]:[...DEFAULT_MOMOKO_OUTFIT.extras];
 return o;
}
function getMomokoEquippedAssetIds(){
 const o=getCharacterOutfit('momoko');
 const ids=[o.hair,'base',o.legwear,o.shoes];
 if(o.dress) ids.push(o.dress);else ids.push(o.bottom,o.top);
 if(o.extras?.includes('front-frills')) ids.push('back-frills');
 ids.push(...(o.extras||[]));
 ids.push(currentExpression||'expression-neutral','bangs'); // Her bangs can never be removed.
 return ids.filter(Boolean);
}
const MOMOKO_THUMB_BOUNDS={"Momoko-Minako-outfit-hairpin.png":[271,887,395,1101],"Momoko-Minako-outfit-sandals.png":[382,1765,690,1806],"Momoko-Minako-outfit-yukata.png":[334,1209,731,1773],"Momoko-outfit-Osamu-shorts.png":[379,1400,692,1504],"Momoko-outfit-Osamu-sweater.png":[301,1226,762,1467],"Momoko-pendant.png":[508,1221,562,1298],"Momoko-cat-stockings.png":[388,1524,682,1793],"Momoko-Mew-armbands.png":[412,1238,658,1304],"Momoko-Cafe-Uniform-Bloomers.png":[368,1354,698,1525],"Momoko-happy.png":[392,997,684,1144],"Momoko-Cat-Tail.png":[591,1392,894,1748],"Momoko-boots.png":[381,1674,687,1809],"Momoko-neutral.png":[374,978,698,1149],"Momoko-ninja-hoodie.png":[325,1213,743,1535],"Momoko-Mew-booties.png":[384,1709,689,1802],"Momoko-ninja-boots.png":[383,1548,690,1804],"Momoko-Default-hair.png":[245,825,831,1273],"Momoko-Mew-Garter.png":[544,1513,686,1585],"Momoko-base.png":[336,855,736,1794],"Momoko-Mew-gloves.png":[335,1397,736,1491],"Momoko-Cafe-Uniform-Back-Bow.png":[311,1293,736,1611],"Momoko-frills-shop.png":[293,1317,791,1676],"Momoko-Mew-Top.png":[451,1245,622,1334],"Momoko-pink-boots.png":[380,1697,689,1809],"Momoko-stockings.png":[387,1580,682,1794],"Momoko-bangs.png":[330,797,749,1285],"Momoko-reference.png":[245,797,831,1809],"Momoko-Cafe-Uniform-Headdress.png":[291,778,790,1077],"Momoko-fishnets.png":[388,1398,683,1797],"Momoko-Cafe-Uniform-Shoes.png":[383,1737,689,1805],"Momoko-Cafe-Uniform-Dress.png":[343,1204,735,1489],"Momoko-Cat-Ears.png":[333,782,748,962],"Momoko-back-frills.png":[293,1332,791,1676],"Momoko-front-frills.png":[310,1317,763,1450],"Momoko-dress.png":[328,1217,743,1515],"Momoko-hoodie.png":[317,1208,749,1540],"Momoko-Mew-Skirt.png":[344,1352,739,1523],"Momoko-angry.png":[374,987,698,1170],"Momoko-Cafe-Uniform-Socks.png":[386,1695,685,1793],"Momoko-Mew-Choker.png":[499,1218,572,1257]};

// v24.406 Shiyu original 1080x1920 layered artwork, back-to-front z-order.
const SHIYU_ASSETS = {
  "cardigan-back":{label:"Cardigan Back",file:"Shiyu-cardigan-back.png",z:3},
  "tail":{label:"Cat Tail (Permanent)",file:"Shiyu-tail.png",z:4},
  "hair-pigtails":{label:"Pigtails",file:"Shiyu-pigtails.png",z:8},
  "hair-short":{label:"Short Hair",file:"Shiyu-short-hair.png",z:8},
  "hair-long":{label:"Long Hair",file:"Shiyu-long-hair.png",z:8},
  "base":{label:"Body Base",file:"Shiyu-base.png",z:20},
  "legwear-bow":{label:"Bow Stockings",file:"Shiyu-bow-stockings.png",z:23},
  "legwear-frill":{label:"Frill Stockings",file:"Shiyu-frill-stockings.png",z:23},
  "shoes-mary-janes":{label:"Mary Janes",file:"Shiyu-mary-janes.png",z:24},
  "shoes-booties":{label:"Booties",file:"Shiyu-booties.png",z:24},
  "bottom-skirt":{label:"Skirt",file:"Shiyu-skirt.png",z:27},
  "top-shirt":{label:"Button-up Shirt",file:"Shiyu-button-up-shirt.png",z:29},
  "dress-babydoll":{label:"Babydoll Outfit",file:"Shiyu-babydoll.png",z:30},
  "dress-yukine":{label:"Yukine Dress",file:"Shiyu-Yukine-dress.png",z:30},
  "outer-yukine-jacket":{label:"Yukine Jacket",file:"Shiyu-Yukine-Jacket.png",previewFile:"Shiyu-Yukine-Jacket-shop.png",z:32},
  "legwear-yukine":{label:"Yukine Stockings",file:"Shiyu-Yukine-Stockings.png",z:23},
  "shoes-yukine":{label:"Yukine Boots",file:"Shiyu-Yukine-Boots.png",z:24},
  "scarf-yukine":{label:"Yukine Scarf",file:"Shiyu-Yukine-Scarf.png",z:35},
  "crown-yukine":{label:"Yukine Crown",file:"Shiyu-Yukine-Crown.png",z:55},
  "outer-cardigan":{label:"Cardigan",file:"Shiyu-cardigan.png",previewFile:"Shiyu-cardigan-shop.png",z:31},
  "neck-bow":{label:"Neck Bow",file:"Shiyu-neck-bow.png",z:33},
  "big-ribbon":{label:"Big Ribbon",file:"Shiyu-big-ribbon.png",z:34},
  "face-shadow":{label:"Face Shadow",file:"Shiyu-face-shadow.png",z:44},
  "expression-neutral":{label:"Neutral",file:"Shiyu-neutral.png",z:45},
  "expression-happy":{label:"Happy",file:"Shiyu-happy.png",z:45},
  "expression-mad":{label:"Angry",file:"Shiyu-angry.png",z:45},
  "expression-sad":{label:"Neutral",file:"Shiyu-neutral.png",z:45},
  "expression-shocked":{label:"Happy",file:"Shiyu-happy.png",z:45},
  "bangs":{label:"Bangs",file:"Shiyu-bangs.png",z:46},
  "ears":{label:"Cat Ears (Permanent)",file:"Shiyu-ears.png",z:43},
  "hair-bows":{label:"Hair Bows",file:"Shiyu-bows.png",z:54}
};
const SHIYU_CLOSET = [
  {id:"hair",label:"Hair",type:"hair",options:["hair-pigtails","hair-short","hair-long"]},
  {id:"dress",label:"Dresses",type:"single",allowNone:true,options:["dress-babydoll","dress-yukine"]},
  {id:"top",label:"Shirts",type:"single",allowNone:true,options:["top-shirt"]},
  {id:"bottom",label:"Skirts",type:"single",allowNone:true,options:["bottom-skirt"]},
  {id:"outer",label:"Cardigans",type:"single",allowNone:true,options:["outer-cardigan","outer-yukine-jacket"]},
  {id:"legwear",label:"Stockings",type:"single",allowNone:true,options:["legwear-bow","legwear-frill","legwear-yukine"]},
  {id:"shoes",label:"Shoes",type:"single",allowNone:true,options:["shoes-mary-janes","shoes-booties","shoes-yukine"]},
  {id:"extras",label:"Accessories",type:"multi",options:["hair-bows","neck-bow","big-ribbon","scarf-yukine","crown-yukine"]}
];
// v24.409 Angel's ORIGINAL full-size layered artwork and approved wardrobe.
const ANGEL_ASSETS={
  "hair-pigtails":{label:"Pigtails",file:"Angel-pigtails.png",z:8},
  "hair-braids":{label:"Braids",file:"Angel-braids.png",z:8},
  "hair-ponytail":{label:"Ponytail",file:"Angel-ponytail.png",z:8},
  "hair-short":{label:"Short Hair",file:"Angel-short-hair.png",z:8},
  "hair-long":{label:"Long Hair",file:"Angel-long-hair.png",z:8},
  "base":{label:"Body Base",file:"Angel-base.png",z:20},
  "legwear-stockings":{label:"White Stockings",file:"Angel-stockings.png",z:22},
  "legwear-tights":{label:"Black Tights",file:"Angel-tights.png",z:22},
  "legwear-demon-socks":{label:"Demon Socks",file:"Angel-demon-socks.png",z:22},
  "shoes-boots":{label:"Black Lace-Up Boots",file:"Angel-boots.png",z:24},
  "shoes-mary-janes":{label:"Mary Janes",file:"Angel-mary-janes.png",z:24},
  "shoes-demon-booties":{label:"Demon Booties",file:"Angel-demon-booties.png",z:24},
  "bottom-pleated":{label:"Pleated Skirt",file:"Angel-pleated-skirt.png",z:27},
  "bottom-shorts":{label:"Shorts",file:"Angel-shorts.png",z:27},
  "bottom-demon-shorts":{label:"Demon Shorts",file:"Angel-demon-shorts.png",z:27},
  "dress-white":{label:"White Dress",file:"Angel-dress.png",z:30},
  "top-sweater":{label:"Sweater",file:"Angel-sweater.png",z:31},
  "top-frill":{label:"Frill Top",file:"Angel-frill-top.png",z:31},
  "top-demon-shirt":{label:"Demon Shirt",file:"Angel-demon-shirt.png",z:31},
  "outer-jacket":{label:"Angel's Jacket",file:"Angel-jacket.png",previewFile:"Angel-jacket-shop.png",z:33},
  "outer-demon-jacket":{label:"Demon Jacket",file:"Angel-demon-jacket.png",previewFile:"Angel-demon-jacket-shop.png",z:34},
  "chest-bow":{label:"Chest Bow",file:"Angel-chest-bow.png",z:36},
  "choker":{label:"Choker",file:"Angel-choker.png",z:37},
  "expression-neutral":{label:"Neutral",file:"Angel-neutral.png",z:45},
  "expression-happy":{label:"Happy",file:"Angel-happy.png",z:45},
  "expression-shocked":{label:"Gasp",file:"Angel-gasp.png",z:45},
  "expression-mad":{label:"Angry",file:"Angel-angrry.png",z:45},
  "expression-sad":{label:"Gasp",file:"Angel-gasp.png",z:45},
  "bangs":{label:"Bangs",file:"Angel-bangs.png",z:48},
  "demon-eye-bandage":{label:"Demon Eye Bandage",file:"Angel-demon-eye-bandage.png",z:49},
  "demon-pendant":{label:"Demon Pendant",file:"Angel-demon-pendant.png",z:50},
  "hair-bows-small":{label:"Small Hair Bows",file:"Angel-hair-bows-small.png",z:12},
  "hair-bow-big":{label:"Big Hair Bow",file:"Angel-hair-bow-big.png",z:12},
  "hair-ribbons-large":{label:"Large Hair Ribbons",file:"Angel-hair-ribbons-large.png",z:7}
};
const ANGEL_STARTER_WARDROBE=["hair-pigtails", "bangs", "dress-white", "outer-jacket", "legwear-stockings", "shoes-boots", "hair-bows-small", "chest-bow", "choker"];
const ANGEL_REUNION_WARDROBE=["demon-eye-bandage", "demon-pendant", "outer-demon-jacket", "top-demon-shirt", "bottom-demon-shorts", "legwear-demon-socks", "shoes-demon-booties"];
const ANGEL_CLOSET=[
  {id:"hair",label:"Hair",type:"hair",options:["hair-pigtails","hair-braids","hair-ponytail","hair-short","hair-long"]},
  {id:"bangs",label:"Bangs",type:"single",allowNone:true,options:["bangs"]},
  {id:"dress",label:"Dresses",type:"single",allowNone:true,options:["dress-white"]},
  {id:"top",label:"Tops",type:"single",allowNone:true,options:["top-sweater","top-frill","top-demon-shirt"]},
  {id:"bottom",label:"Bottoms",type:"single",allowNone:true,options:["bottom-pleated","bottom-shorts","bottom-demon-shorts"]},
  {id:"outer",label:"Jackets",type:"single",allowNone:true,options:["outer-jacket","outer-demon-jacket"]},
  {id:"legwear",label:"Stockings & Socks",type:"single",allowNone:true,options:["legwear-stockings","legwear-tights","legwear-demon-socks"]},
  {id:"shoes",label:"Shoes",type:"single",allowNone:true,options:["shoes-boots","shoes-mary-janes","shoes-demon-booties"]},
  {id:"extras",label:"Accessories",type:"multi",options:["hair-bows-small","chest-bow","choker","hair-bow-big","hair-ribbons-large","demon-eye-bandage","demon-pendant"]}
];
const DEFAULT_ANGEL_OUTFIT={hair:"hair-pigtails",bangs:"bangs",dress:"dress-white",top:null,bottom:null,outer:"outer-jacket",legwear:"legwear-stockings",shoes:"shoes-boots",extras:["hair-bows-small","chest-bow","choker"]};
function normalizeAngelOutfit(raw={}){
 const o={...structuredClone(DEFAULT_ANGEL_OUTFIT),...(raw&&typeof raw==="object"?raw:{})};
 for(const [slot,allowed] of Object.entries({
 hair:["hair-pigtails","hair-braids","hair-ponytail","hair-short","hair-long"],
 bangs:[null,"bangs"],dress:[null,"dress-white"],top:[null,"top-sweater","top-frill","top-demon-shirt"],
 bottom:[null,"bottom-pleated","bottom-shorts","bottom-demon-shorts"],
 outer:[null,"outer-jacket","outer-demon-jacket"],legwear:[null,"legwear-stockings","legwear-tights","legwear-demon-socks"],
 shoes:[null,"shoes-boots","shoes-mary-janes","shoes-demon-booties"]}))if(!allowed.includes(o[slot]))o[slot]=DEFAULT_ANGEL_OUTFIT[slot];
 o.extras=Array.isArray(o.extras)?o.extras.filter(id=>ANGEL_CLOSET.find(g=>g.id==='extras').options.includes(id)):[...DEFAULT_ANGEL_OUTFIT.extras];
 return o;
}
function getAngelEquippedAssetIds(){
 const o=getCharacterOutfit('angel');
 const ids=[o.hair,'base',o.legwear,o.shoes];
 if(o.dress)ids.push(o.dress);else ids.push(o.bottom,o.top);
 if(o.outer)ids.push(o.outer);
 ids.push(...(o.extras||[]));
 ids.push(currentExpression||'expression-neutral',o.bangs);
 return ids.filter(Boolean);
}

const DEFAULT_SHIYU_OUTFIT={hair:"hair-pigtails",dress:null,top:"top-shirt",bottom:"bottom-skirt",outer:"outer-cardigan",legwear:"legwear-bow",shoes:"shoes-mary-janes",extras:["hair-bows","neck-bow"]};
function normalizeShiyuOutfit(raw={}){
  const o={...structuredClone(DEFAULT_SHIYU_OUTFIT),...(raw&&typeof raw==="object"?raw:{})};
  for(const [key,allowed] of Object.entries({hair:["hair-pigtails","hair-short","hair-long"],dress:[null,"dress-babydoll","dress-yukine"],top:[null,"top-shirt"],bottom:[null,"bottom-skirt"],outer:[null,"outer-cardigan","outer-yukine-jacket"],legwear:[null,"legwear-bow","legwear-frill","legwear-yukine"],shoes:[null,"shoes-mary-janes","shoes-booties","shoes-yukine"]})){
    if(!allowed.includes(o[key]))o[key]=DEFAULT_SHIYU_OUTFIT[key];
  }
  o.extras=Array.isArray(o.extras)?o.extras.filter(id=>["hair-bows","neck-bow","big-ribbon","scarf-yukine","crown-yukine"].includes(id)):[...DEFAULT_SHIYU_OUTFIT.extras];
  return o;
}
function getShiyuEquippedAssetIds(){
  const outfit=getCharacterOutfit("shiyu");
  const ids=["tail",outfit.hair,"base",outfit.legwear,outfit.shoes];
  // v24.408: Cardigans are outerwear and stay on over ALL Shiyu dresses.
  if(outfit.outer==="outer-cardigan") ids.push("cardigan-back");
  if(outfit.dress) ids.push(outfit.dress);
  else ids.push(outfit.bottom,outfit.top);
  if(outfit.outer) ids.push(outfit.outer);
  ids.push(...(outfit.extras||[]));
  // Neutral is Shiyu's genuine idle face; Happy only appears on ordinary taps.
  const expression=currentExpression || "expression-neutral";
  if(shiyuFaceShadowActive)ids.push("face-shadow");
  ids.push(expression,"bangs","ears");
  return ids.filter(Boolean);
}
let shiyuFaceShadowActive=false;

const DEFAULT_ANNIKA_OUTFIT = {
  hair: "hair-long",
  backHairBow: "back-hair-ribbon",
  circusBackBow: null,
  headBow: null,
  shirts: ["shirt-collared"],
  outer: "outer-sweater",
  bottom: "bottom-shorts",
  dress: null,
  legwear: "legwear-bow-both",
  shoes: "shoes-sneakers",
  extras: ["neck-bow"]
};

function normalizeMihoOutfit(rawOutfit = {}) {
  const incoming = rawOutfit && typeof rawOutfit === "object" ? rawOutfit : {};
  const looksLikeLegacyDefault =
    !incoming.mihoLook &&
    incoming.hair === "hair-main" &&
    (incoming.dress === "dress-black" || incoming.dress === undefined) &&
    (incoming.top == null || incoming.top === undefined) &&
    (incoming.bottom == null || incoming.bottom === undefined) &&
    (incoming.outer === "jacket-black" || incoming.outer === undefined);

  const normalized = looksLikeLegacyDefault
    ? structuredClone(DEFAULT_MIHO_OUTFIT)
    : { ...structuredClone(DEFAULT_MIHO_OUTFIT), ...incoming };

  // Migration from v24.361's complete-look switch into independently equipped pieces.
  if (MIHO_LOOK_NAMES.includes(normalized.mihoLook)) {
    const ownedLook = incoming.mihoLook;
    const pieces = MIHO_PRESET_PIECES[ownedLook] || {};
    Object.assign(normalized, structuredClone(pieces));
    normalized.mihoLook = null;
  }
  if (!MIHO_LOOK_NAMES.includes(normalized.mihoLook)) normalized.mihoLook = null;
  if (!["hair-main", "hair-long"].includes(normalized.hair)) normalized.hair = "hair-main";
  if (![null, "bow", "bow-low", "look-ein-bow"].includes(normalized.headBow)) normalized.headBow = "bow";
  if (![null, "top-shirt", "top-button-shirt", "look-ranger-shirt", "look-lovell-hoodie", "look-collin-top", "look-ideno-top", "look-hinaru-sweater"].includes(normalized.top)) normalized.top = "top-shirt";
  if (![null, "jacket-black", "jacket-red", "look-ein-jacket"].includes(normalized.outer)) normalized.outer = "jacket-black";
  if (![null, "bottom-skirt", "bottom-slit-skirt", "bottom-shorts", "look-ranger-pants", "look-lovell-skirt", "look-collin-shorts", "look-ein-short", "look-ideno-skirt", "look-hinaru-skirt"].includes(normalized.bottom)) normalized.bottom = "bottom-skirt";
  if (![null, "dress-black", "look-beau-dress"].includes(normalized.dress)) normalized.dress = null;
  if (![null, "legwear-stockings", "legwear-stockings-laceup", "look-lovell-socks", "look-collin-socks", "look-beau-tights", "look-ein-stockings", "look-ideno-stockings"].includes(normalized.legwear)) normalized.legwear = "legwear-stockings";
  if (![null, "shoes-boots", "shoes-booties", "look-ranger-boots", "look-lovell-shoes", "look-collin-boots", "look-beau-boots", "look-ein-boots", "look-ideno-loafers", "look-hinaru-heels"].includes(normalized.shoes)) normalized.shoes = "shoes-boots";
  normalized.backBow = [null, "look-ranger-bow", "look-lovell-bow", "look-collin-bow", "look-beau-bow", "look-ideno-bow", "look-hinaru-bow"].includes(normalized.backBow) ? normalized.backBow : null;
  normalized.bangsStyle = [null, "bangs", "look-ein-bangs"].includes(normalized.bangsStyle) ? normalized.bangsStyle : "bangs";
  normalized.extras = Array.isArray(normalized.extras)
    ? normalized.extras.filter(id => ["belt", "neck-bow", "daisy-crown", "ocean-sunglasses", "halo", "candy-hairclip", "city-crown", "look-ranger-sign", "look-lovell-hairpins", "look-ein-gloves"].includes(id))
    : [...DEFAULT_MIHO_OUTFIT.extras];
  return normalized;
}

function normalizeAnnikaOutfit(rawOutfit = {}) {
  const incoming = rawOutfit && typeof rawOutfit === "object" ? rawOutfit : {};
  const normalized = { ...structuredClone(DEFAULT_ANNIKA_OUTFIT), ...incoming };
  // Carry forward saves where Date Pigtails were previously the hair choice.
  if (normalized.hair === "annika-date-pigtails") {
    normalized.hair="hair-long";
    normalized.backPigtails="annika-date-pigtails";
  }
  if (!["hair-long", "hair-ponytail"].includes(normalized.hair)) normalized.hair = "hair-long";
  if (![null, "annika-date-pigtails"].includes(normalized.backPigtails)) normalized.backPigtails=null;
  if (![null, "annika-school-buns"].includes(normalized.schoolBuns)) normalized.schoolBuns=null;

  // v24.122 migration: older Annika saves stored both back bows in one slot.
  const legacyBack = incoming.back;
  normalized.backHairBow = [null, "back-hair-ribbon", "annika-casual-bow"].includes(incoming.backHairBow)
    ? incoming.backHairBow
    : (legacyBack === "back-hair-ribbon" ? "back-hair-ribbon" : DEFAULT_ANNIKA_OUTFIT.backHairBow);
  normalized.circusBackBow = [null, "back-bow-circus"].includes(incoming.circusBackBow)
    ? incoming.circusBackBow
    : (legacyBack === "back-bow-circus" ? "back-bow-circus" : null);

  if (![null, "headbow-small"].includes(normalized.headBow)) normalized.headBow = null;
  const legacyShirt = incoming.shirt;
  const legacySheer = incoming.outer === "outer-sheer";
  normalized.shirts = Array.isArray(incoming.shirts)
    ? incoming.shirts.filter(id => ["shirt-sheer", "shirt-collared"].includes(id))
    : [legacySheer ? "shirt-sheer" : null, legacyShirt === "shirt-collared" || legacyShirt === undefined ? "shirt-collared" : null].filter(Boolean);
  if (![null, "outer-sweater", "outer-bow-sweater", "annika-date-sweater", "annika-school-hoodie"].includes(normalized.outer)) {
    normalized.outer = legacySheer ? null : "outer-sweater";
  }
  if (![null, "bottom-shorts", "annika-date-skirt", "annika-lingerie-bottoms"].includes(normalized.bottom)) normalized.bottom = "bottom-shorts";
  if (![null, "dress-leotard", "annika-lingerie-babydoll", "annika-casual-dress", "annika-school-uniform"].includes(normalized.dress)) normalized.dress = null;
  if (normalized.legwear === "legwear-bow") normalized.legwear = "legwear-bow-both";
  if (![null, "legwear-black", "legwear-bow-left", "legwear-bow-right", "legwear-bow-both", "legwear-circus", "annika-date-stockings", "annika-lingerie-stockings", "annika-school-socks"].includes(normalized.legwear)) normalized.legwear = "legwear-bow-both";
  if (![null, "shoes-sneakers", "shoes-booties", "shoes-folded-booties", "annika-date-heels", "annika-casual-shoes", "annika-school-sneakers"].includes(normalized.shoes)) normalized.shoes = "shoes-sneakers";
  normalized.extras = Array.isArray(normalized.extras)
    ? normalized.extras.filter(id => ["neck-bow", "scarf", "daisy-crown", "ocean-sunglasses", "halo", "candy-hairclip", "city-crown", "annika-date-necklace"].includes(id))
    : [...DEFAULT_ANNIKA_OUTFIT.extras];
  delete normalized.back;
  delete normalized.shirt;
  return normalized;
}

function normalizeIoOutfit(rawOutfit = {}) {
  const incoming = rawOutfit && typeof rawOutfit === "object" ? rawOutfit : {};
  const normalized = { ...structuredClone(DEFAULT_IO_OUTFIT), ...incoming };
  if (!["hair-buns", "hair-pigtails", "hair-long"].includes(normalized.hair)) normalized.hair = "hair-buns";
  if (![null, "back-school-bow", "back-magical-bow"].includes(normalized.backBow)) normalized.backBow = "back-school-bow";
  if (normalized.top !== "top-school") normalized.top = "top-school";
  if (normalized.bottom !== "bottom-school") normalized.bottom = "bottom-school";
  if (![null, "dress-magical", "dress-mew"].includes(normalized.dress)) normalized.dress = null;
  // Migrate the brief combined-legwear draft into the split left/right system.
  if (incoming.legwear === "legwear-magical") {
    normalized.leftSock = "sock-left-magical";
    normalized.rightSock = "sock-right-magical";
  } else if (incoming.legwear === "legwear-school") {
    normalized.leftSock = "sock-left-school";
    normalized.rightSock = "sock-right-school";
  }
  delete normalized.legwear;
  const validLeftSocks = [null, "sock-left-school", "sock-left-magical"];
  const validRightSocks = [null, "sock-right-school", "sock-right-magical"];
  if (!validLeftSocks.includes(normalized.leftSock)) normalized.leftSock = "sock-left-school";
  if (!validRightSocks.includes(normalized.rightSock)) normalized.rightSock = "sock-right-school";
  if (![null, "shoes-school", "shoes-magical", "shoes-mew"].includes(normalized.shoes)) normalized.shoes = "shoes-school";
  normalized.extras = Array.isArray(normalized.extras)
    ? normalized.extras.filter(id => ["ahoge", "heart-pin", "sheep-ears", "crown", "mew-garter", "mew-jacket", "mew-collar", "daisy-crown", "ocean-sunglasses", "halo", "candy-hairclip", "city-crown"].includes(id))
    : ["heart-pin"];
  return normalized;
}

function sameIoOutfit(a = {}, b = {}) {
  return JSON.stringify(normalizeIoOutfit(a)) === JSON.stringify(normalizeIoOutfit(b));
}

function isDefaultIoOutfit(outfit = {}) {
  return sameIoOutfit(outfit, DEFAULT_IO_OUTFIT);
}

function refreshIoOutfitBackup() {
  if (!save || typeof save !== "object") return;
  if (!save.ioOutfitBackup || typeof save.ioOutfitBackup !== "object") {
    save.ioOutfitBackup = structuredClone(DEFAULT_IO_OUTFIT);
  }
  const current = normalizeIoOutfit(save.characterOutfits?.io || {});
  const backup = normalizeIoOutfit(save.ioOutfitBackup || {});

  if (isDefaultIoOutfit(current) && !isDefaultIoOutfit(backup)) {
    save.characterOutfits.io = structuredClone(backup);
    return;
  }

  if (!isDefaultIoOutfit(current)) {
    save.ioOutfitBackup = structuredClone(current);
  }
}


function normalizeMikoOutfit(rawOutfit = {}) {
  const incoming = rawOutfit && typeof rawOutfit === "object" ? rawOutfit : {};
  const hadOuterField = Object.prototype.hasOwnProperty.call(incoming, "outer");
  const hadShirtField = Object.prototype.hasOwnProperty.call(incoming, "shirt");
  let outer = hadOuterField ? incoming.outer : undefined;
  let shirt = hadShirtField ? incoming.shirt : undefined;

  // Migrate the older mutually-exclusive `top` field into the newer
  // independent Shirt + outer-layer system. Existing players keep the
  // Button Shirt equipped unless they explicitly remove it in the Closet.
  if (!hadOuterField) {
    if (incoming.top === "top-sweater") outer = "top-sweater";
    else if (incoming.top === "top-button") outer = null;
    else outer = "top-hoodie";
  }

  if (!hadShirtField) shirt = "top-button";

  // v24.252: Big Shirt and Yuzuru Shirt moved from Layers to Shirts. Preserve
  // any existing equipped look by migrating the old outer selection.
  if (outer === "top-big-shirt" || outer === "yuzuru-shirt") {
    shirt = outer;
    outer = null;
  }

  if (![null, "top-button", "shirt-blouse", "top-big-shirt", "westley-top", "quin-shirt", "circe-tank-top", "yuzuru-shirt", "kiri-top", "luka-shirt", "cybil-shirt", "nico-shirt", "nene-shirt", "jenson-top"].includes(shirt)) shirt = "top-button";
  if (![null, "top-hoodie", "top-sweater", "outer-black-blazer", "lukio-hoodie", "shino-sweater", "cheryln-sweater", "hibiki-coat", "devlin-vest", "westley-jacket", "circe-sweater", "quin-jacket", "midori-suit", "luka-jacket", "nico-jacket", "nene-sweater", "moriko-hoodie"].includes(outer)) outer = "top-hoodie";

  const hair = ["hair-main", "luka-back-hair", "moriko-hair"].includes(incoming.hair) ? incoming.hair : "hair-main";
  const bangsStyle = ["bangs", "bangs-pinned", "luka-bangs", "moriko-bangs"].includes(incoming.bangsStyle)
    ? incoming.bangsStyle
    : "bangs";
  const bottom = ["bottom-capris", "bottom-jeans", "bottom-boxers", "bottom-shorts", "lukio-shorts", "shino-jeans", "cheryln-shorts", "hibiki-shorts", "devlin-pants", "yuzuru-shorts", "westley-pants", "circe-shorts", "quin-shorts", "kiri-capris", "midori-shorts", "luka-jeans", "cybil-shorts", "nico-shorts", "nene-pants", "moriko-pants", "jenson-pants"].includes(incoming.bottom)
    ? incoming.bottom
    : "bottom-capris";
  const socks = [null, "socks", "socks-garter", "lukio-socks", "cheryln-tights", "hibiki-stockings", "yuzuru-socks", "circe-stockings", "kiri-socks", "midori-stockings", "cybil-stockings", "nico-socks"].includes(incoming.socks) ? incoming.socks : null;
  const shoes = [null, "shoes-loafer", "shoes-fancy-loafers", "lukio-booties", "shino-boots", "cheryln-boots", "hibiki-boots", "devlin-loafers", "yuzuru-shoes", "westley-boots", "circe-shoes", "quin-boots", "kiri-shoes", "midori-boots", "luka-sneakers", "cybil-boots", "nico-shoes", "nene-shoes", "moriko-shoes", "jenson-shoes"].includes(incoming.shoes)
    ? incoming.shoes
    : "shoes-loafer";

  const extras = Array.isArray(incoming.extras)
    ? incoming.extras.filter(id => ["belt", "headband", "hairpins-black", "lukio-hair-streak", "shino-beret", "cheryln-hairpin", "hibiki-ribbon", "westley-face-makeup", "yuzuru-bracelet", "devlin-belt", "devlin-tie", "circe-choker", "quin-hairpins", "kiri-hairpiece", "midori-scarf", "midori-low-ponytail", "cybil-ponytail", "nico-hat", "nico-back-bow", "nene-glasses", "moriko-necklace", "jenson-glasses", "daisy-crown", "ocean-sunglasses", "halo", "candy-hairclip", "city-crown"].includes(id))
    : [];

  const normalized = {
    ...structuredClone(DEFAULT_MIKO_OUTFIT),
    ...incoming,
    hair,
    bangsStyle,
    shirt,
    outer,
    bottom,
    socks,
    shoes,
    extras
  };
  delete normalized.top;
  return normalized;
}

const MAX_CHARACTER_LEVEL = 100;
const LEGACY_MAX_CHARACTER_HAPPINESS = 100;
const MAIN_ROOM_STORAGE_ID = "__main-room__";

function getHappinessRequirementForLevel(level) {
  const safeLevel = Math.max(1, Math.min(MAX_CHARACTER_LEVEL - 1, Number(level) || 1));
  return 10 + Math.floor((safeLevel - 1) / 5);
}

function getTotalHappinessRequiredForLevel(level) {
  const cappedLevel = Math.max(1, Math.min(MAX_CHARACTER_LEVEL, Number(level) || 1));
  let total = 0;
  for (let currentLevel = 1; currentLevel < cappedLevel; currentLevel += 1) {
    total += getHappinessRequirementForLevel(currentLevel);
  }
  return total;
}

const MAX_CHARACTER_HAPPINESS_TOTAL = getTotalHappinessRequiredForLevel(MAX_CHARACTER_LEVEL);

function clampCharacterHappinessTotal(value) {
  return Math.max(0, Math.min(MAX_CHARACTER_HAPPINESS_TOTAL, Math.round(Number(value) || 0)));
}

function migrateLegacyHappinessValue(value) {
  const legacy = Math.max(0, Math.min(LEGACY_MAX_CHARACTER_HAPPINESS, Number(value) || 0));
  return clampCharacterHappinessTotal(Math.round((legacy / LEGACY_MAX_CHARACTER_HAPPINESS) * MAX_CHARACTER_HAPPINESS_TOTAL));
}

function normalizeLoadedCharacterProgress(progress, legacyFallback = 0) {
  if (progress && typeof progress === "object" && Number.isFinite(Number(progress.happinessTotal))) {
    return { happinessTotal: clampCharacterHappinessTotal(progress.happinessTotal) };
  }

  const legacyValue = progress && typeof progress === "object"
    ? (progress.happiness ?? legacyFallback ?? 0)
    : (legacyFallback ?? 0);

  return { happinessTotal: migrateLegacyHappinessValue(legacyValue) };
}

function getCharacterHappinessInfo(characterId = save.selectedCharacter) {
  const progress = getCharacterProgress(characterId);
  const total = clampCharacterHappinessTotal(progress.happinessTotal);
  let remaining = total;
  let level = 1;

  while (level < MAX_CHARACTER_LEVEL) {
    const pointsForNextLevel = getHappinessRequirementForLevel(level);
    if (remaining < pointsForNextLevel) {
      return {
        total,
        level,
        nextLevel: level + 1,
        currentLevelPoints: remaining,
        pointsForNextLevel,
        pointsToNextLevel: pointsForNextLevel - remaining,
        progressPercent: pointsForNextLevel > 0 ? (remaining / pointsForNextLevel) * 100 : 100,
        atMax: false
      };
    }
    remaining -= pointsForNextLevel;
    level += 1;
  }

  return {
    total,
    level: MAX_CHARACTER_LEVEL,
    nextLevel: MAX_CHARACTER_LEVEL,
    currentLevelPoints: 0,
    pointsForNextLevel: 0,
    pointsToNextLevel: 0,
    progressPercent: 100,
    atMax: true
  };
}

const BUDDY_SLOT_COUNT = 6;

function emptyBuddySlots() {
  return Array(BUDDY_SLOT_COUNT).fill(null);
}

function emptyBuddyPersonalizationSlots() {
  return Array(BUDDY_SLOT_COUNT).fill(null);
}

function normalizeBuddyPersonalization(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const nickname = String(value.nickname || "").trim().slice(0, 20);
  const gender = ["female", "male", "nonbinary"].includes(value.gender) ? value.gender : "";
  return nickname || gender ? { nickname, gender } : null;
}

function normalizeBuddyRecord(record, fallbackKey = "") {
  if (!record || typeof record !== "object" || Array.isArray(record)) return null;
  const key = String(record.key || fallbackKey || "").trim();
  if (!key) return null;

  const quantity = Math.max(1, Math.floor(Number(record.quantity) || 1));
  const capturedAt = Math.max(0, Number(record.capturedAt) || 0);

  // v24.284: canonical Mimic identity comes from its key.
  // This strips stale Lucky/Healthy metadata from mimic:base on page load.
  const mimicForms = {
    "mimic:base": {
      enemyId: "mimic",
      variantId: "base",
      name: "Mimic",
      image: "duck-quest/assets/enemies/mimic/base/open-1.webp",
      shiny: false,
      boss: false
    },
    "mimic:lucky": {
      enemyId: "mimic",
      variantId: "lucky",
      name: "Lucky Mimic",
      image: "duck-quest/assets/enemies/mimic/lucky/open.webp",
      shiny: false,
      boss: false
    },
    "mimic:healthy": {
      enemyId: "mimic",
      variantId: "healthy",
      name: "Healthy Mimic",
      image: "duck-quest/assets/enemies/mimic/healthy/open.webp",
      shiny: false,
      boss: false
    },
    "mimic:shiny": {
      enemyId: "mimic",
      variantId: "shiny",
      name: "Amethyst Mimic",
      image: "duck-quest/assets/shinies/amethyst-mimic-idle-1.webp",
      shiny: true,
      boss: false
    },
    "mimic:amethyst": {
      enemyId: "mimic",
      variantId: "shiny",
      name: "Amethyst Mimic",
      image: "duck-quest/assets/shinies/amethyst-mimic-idle-1.webp",
      shiny: true,
      boss: false
    }
  };

  if (mimicForms[key]) {
    return {
      key,
      ...mimicForms[key],
      quantity,
      capturedAt
    };
  }

  const image = String(record.image || "").trim();
  const name = String(record.name || "Lil Guy").trim() || "Lil Guy";

  return {
    key,
    enemyId: String(record.enemyId || "").trim(),
    variantId: String(record.variantId || "base").trim() || "base",
    name,
    image,
    shiny: Boolean(record.shiny),
    boss: Boolean(record.boss),
    quantity,
    capturedAt
  };
}

function normalizeBuddySave(raw) {
  const collection = {};
  const rawCollection = raw?.collection && typeof raw.collection === "object" && !Array.isArray(raw.collection)
    ? raw.collection
    : {};

  for (const [fallbackKey, value] of Object.entries(rawCollection)) {
    const buddy = normalizeBuddyRecord(value, fallbackKey);
    if (buddy) collection[buddy.key] = buddy;
  }

  const equippedByCharacter = {};
  const personalizationByCharacter = {};
  const usedCounts = {};
  for (const characterId of Object.keys(CHARACTERS)) {
    const source = Array.isArray(raw?.equippedByCharacter?.[characterId])
      ? raw.equippedByCharacter[characterId]
      : [];
    const personalSource = Array.isArray(raw?.personalizationByCharacter?.[characterId])
      ? raw.personalizationByCharacter[characterId]
      : [];
    equippedByCharacter[characterId] = Array.from({ length: BUDDY_SLOT_COUNT }, (_, index) => {
      const key = typeof source[index] === "string" ? source[index] : null;
      const buddy = key ? collection[key] : null;
      if (!buddy) return null;
      const used = Math.max(0, Number(usedCounts[key]) || 0);
      if (used >= buddy.quantity) return null;
      usedCounts[key] = used + 1;
      return key;
    });
    personalizationByCharacter[characterId] = Array.from({ length: BUDDY_SLOT_COUNT }, (_, index) =>
      equippedByCharacter[characterId][index] ? normalizeBuddyPersonalization(personalSource[index]) : null
    );
  }

  return { collection, equippedByCharacter, personalizationByCharacter };
}

const DEFAULT_SAVE = {
  version: SAVE_VERSION,
  coins: 0,
  room: "cream",
  roomsByCharacter: {
    peep: "cream",
    miko: "cream",
    io: "cream",
    miho: "cream",
    annika: "cream",
    shiyu: "cream",
    angel: "cream",
    momoko: "cream"
  },
  selectedCharacter: "peep",
  roomWallpapersByCharacter: {
    peep: null,
    miko: null,
    io: null,
    miho: null,
    annika: null,
    shiyu: null,
    angel: null,
    momoko: null
  },
  unlockedCharacters: ["peep"],
  unlockedRooms: ["cream"],
  unlockedWallpapers: [],
  unlockedItems: ["hair-short", "cat-ears", "left-bow", "right-bow", "top-sweater", "bottom-pleated", "sock-left-rainbow", "sock-right-rainbow", "shoes-loafer", "collar", "cheek-bandage", "tail-bunny"],
  characterUnlockedItems: {
    peep: ["hair-short", "cat-ears", "left-bow", "right-bow", "top-sweater", "bottom-pleated", "sock-left-rainbow", "sock-right-rainbow", "shoes-loafer", "collar", "cheek-bandage", "tail-bunny"],
    miko: ["hair-main", "top-hoodie", "top-button", "bottom-capris", "shoes-loafer"],
    io: ["hair-buns", "back-school-bow", "top-school", "bottom-school", "sock-left-school", "sock-right-school", "shoes-school", "ahoge", "heart-pin"],
    miho: ["hair-main", "bow", "top-shirt", "bottom-skirt", "jacket-black", "legwear-stockings", "shoes-boots", "belt"],
    annika: ["hair-long", "back-hair-ribbon", "shirt-collared", "outer-sweater", "bottom-shorts", "legwear-bow-left", "legwear-bow-right", "legwear-bow-both", "shoes-sneakers", "neck-bow"],
    shiyu: ["hair-pigtails","bangs","ears","tail","cardigan-back","top-shirt","bottom-skirt","outer-cardigan","legwear-bow","shoes-mary-janes","hair-bows","neck-bow"],
    angel: [...ANGEL_STARTER_WARDROBE],
    momoko: [...MOMOKO_STARTER_WARDROBE]
  },
  wardrobeResetV1261: true,
  wardrobeResetV1262: false,
  mikoNewOutfitShopMigrationV2413: false,
  paintablePetBedMigrationV2418: false,
  ioAhogeClosetMigrationV2483: false,
  ioWardrobePurchaseRecoveryV24117: false,
  ioOutfitBackup: structuredClone(DEFAULT_IO_OUTFIT),
  progressRecoveryV1431: true,
  ocShopGateRepairV242: false,
  peepPokes: 0,
  tinyDuckSightings: 0,
  outfit: structuredClone(DEFAULT_OUTFIT),
  characterOutfits: {
    peep: structuredClone(DEFAULT_OUTFIT),
    miko: structuredClone(DEFAULT_MIKO_OUTFIT),
    io: structuredClone(DEFAULT_IO_OUTFIT),
    miho: structuredClone(DEFAULT_MIHO_OUTFIT),
    annika: structuredClone(DEFAULT_ANNIKA_OUTFIT),
    shiyu: structuredClone(DEFAULT_SHIYU_OUTFIT),
    angel: structuredClone(DEFAULT_ANGEL_OUTFIT),
    momoko: structuredClone(DEFAULT_MOMOKO_OUTFIT)
  },
  characterProgress: {
    peep: { happinessTotal: 0 },
    miko: { happinessTotal: 0 },
    io: { happinessTotal: 0 },
    miho: { happinessTotal: 0 },
    annika: { happinessTotal: 0 },
    shiyu: { happinessTotal: 0 },
    angel: { happinessTotal: 0 },
    momoko: { happinessTotal: 0 }
  },
  tasks: [],
  savedTaskTemplates: [],
  completedTaskHistory: [],
  unlockedDucks: [],
  duckDisplays: {
    headByCharacter: {},
    secondHeadByCharacter: {},
    floorByRoom: {},
    furnitureByRoom: {}
  },
  roomFurniture: {},
  roomExpansion: {
    unlocked: false,
    byCharacter: {
      peep: { accentRoom: null, shelfStyle: "cream", duckSlots: Array(24).fill(null) },
      miko: { accentRoom: null, shelfStyle: "cream", duckSlots: Array(24).fill(null) },
      io: { accentRoom: null, shelfStyle: "cream", duckSlots: Array(24).fill(null) },
      miho: { accentRoom: null, shelfStyle: "cream", duckSlots: Array(24).fill(null) },
      annika: { accentRoom: null, shelfStyle: "cream", duckSlots: Array(24).fill(null) },
      shiyu: { accentRoom: null, shelfStyle: "cream", duckSlots: Array(24).fill(null) },
      angel: { accentRoom: null, shelfStyle: "cream", duckSlots: Array(24).fill(null) },
      momoko: { accentRoom: null, shelfStyle: "cream", duckSlots: Array(24).fill(null) }
    }
  },
  buddies: {
    collection: {},
    equippedByCharacter: {
      peep: emptyBuddySlots(),
      miko: emptyBuddySlots(),
      io: emptyBuddySlots(),
      miho: emptyBuddySlots(),
      annika: emptyBuddySlots(),
      shiyu: emptyBuddySlots(),
      angel: emptyBuddySlots(),
      momoko: emptyBuddySlots()
    },
    personalizationByCharacter: {
      peep: emptyBuddyPersonalizationSlots(),
      miko: emptyBuddyPersonalizationSlots(),
      io: emptyBuddyPersonalizationSlots(),
      miho: emptyBuddyPersonalizationSlots(),
      annika: emptyBuddyPersonalizationSlots(),
      shiyu: emptyBuddyPersonalizationSlots(),
      angel: emptyBuddyPersonalizationSlots(),
      momoko: emptyBuddyPersonalizationSlots()
    }
  },
  achievements: {
    completed: [],
    rewarded: [],
    completedAt: {}
  },
  inventory: {},
  dailies: {
    shopping: {
      dayKey: "",
      usedToday: 0,
      activeUntil: null,
      activeCharacter: null,
      pendingReward: null
    },
    paintMixing: {
      dayKey: "",
      usedToday: 0,
      activeUntil: null,
      pendingReward: null,
      lastReward: null
    },
    friendshipDate: {
      dayKey: "",
      usedToday: 0,
      activeUntil: null,
      activeCharacterId: null,
      pendingHappiness: false,
      lastCharacterId: null,
      lastGain: 0
    }
  },
  stats: {
    tasksCompleted: 0,
    taskCoinsEarned: 0,
    coinsEarnedTotal: 0,
    xp: 0,
    happiness: 0,
    bakeryWins: 0,
    cranePrizes: 0,
    memoryWins: 0,
    memoryWins6: 0,
    memoryWins8: 0,
    memoryWins10: 0,
    furnitureCraftedIds: []
  }
};

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_SAVE);
    const saved = JSON.parse(raw);

    const merged = {
      ...structuredClone(DEFAULT_SAVE),
      ...saved,
      version: SAVE_VERSION,
      selectedCharacter: CHARACTERS[saved.selectedCharacter] ? saved.selectedCharacter : "peep",
      roomsByCharacter: {
        peep: ROOMS.some(room => room.id === saved.roomsByCharacter?.peep)
          ? saved.roomsByCharacter.peep
          : (ROOMS.some(room => room.id === saved.room) ? saved.room : "cream"),
        miko: ROOMS.some(room => room.id === saved.roomsByCharacter?.miko)
          ? saved.roomsByCharacter.miko
          : "cream",
        io: ROOMS.some(room => room.id === saved.roomsByCharacter?.io)
          ? saved.roomsByCharacter.io
          : "cream",
        miho: ROOMS.some(room => room.id === saved.roomsByCharacter?.miho)
          ? saved.roomsByCharacter.miho
          : "cream",
        annika: ROOMS.some(room => room.id === saved.roomsByCharacter?.annika) ? saved.roomsByCharacter.annika : "cream",
        shiyu: ROOMS.some(room => room.id === saved.roomsByCharacter?.shiyu) ? saved.roomsByCharacter.shiyu : "cream",
        angel: ROOMS.some(room => room.id === saved.roomsByCharacter?.angel) ? saved.roomsByCharacter.angel : "cream",
        momoko: ROOMS.some(room => room.id === saved.roomsByCharacter?.momoko) ? saved.roomsByCharacter.momoko : "cream"
      },
      unlockedCharacters: Array.isArray(saved.unlockedCharacters) ? saved.unlockedCharacters : ["peep"],
      unlockedRooms: Array.isArray(saved.unlockedRooms) ? saved.unlockedRooms : ["cream"],
      unlockedItems: Array.isArray(saved.unlockedItems) ? saved.unlockedItems : ["hair-short", "hair-low-pigtails"],
      characterUnlockedItems: {
        peep: Array.isArray(saved.characterUnlockedItems?.peep)
          ? [...new Set(saved.characterUnlockedItems.peep)]
          : Array.isArray(saved.unlockedItems)
            ? [...new Set(saved.unlockedItems)]
            : [...structuredClone(DEFAULT_SAVE.characterUnlockedItems.peep)],
        miko: Array.isArray(saved.characterUnlockedItems?.miko)
          ? [...new Set(saved.characterUnlockedItems.miko)]
          : [...structuredClone(DEFAULT_SAVE.characterUnlockedItems.miko)],
        io: Array.isArray(saved.characterUnlockedItems?.io)
          ? [...new Set(saved.characterUnlockedItems.io)]
          : [...structuredClone(DEFAULT_SAVE.characterUnlockedItems.io)],
        miho: Array.isArray(saved.characterUnlockedItems?.miho)
          ? [...new Set(saved.characterUnlockedItems.miho)]
          : [...structuredClone(DEFAULT_SAVE.characterUnlockedItems.miho)],
        annika: Array.isArray(saved.characterUnlockedItems?.annika)
          ? [...new Set(saved.characterUnlockedItems.annika)]
          : [...structuredClone(DEFAULT_SAVE.characterUnlockedItems.annika)],
        shiyu: Array.isArray(saved.characterUnlockedItems?.shiyu) ? [...new Set(saved.characterUnlockedItems.shiyu)] : [...structuredClone(DEFAULT_SAVE.characterUnlockedItems.shiyu)],
        angel: Array.isArray(saved.characterUnlockedItems?.angel) ? [...new Set(saved.characterUnlockedItems.angel)] : [...structuredClone(DEFAULT_SAVE.characterUnlockedItems.angel)],
        momoko: Array.isArray(saved.characterUnlockedItems?.momoko) ? [...new Set(saved.characterUnlockedItems.momoko)] : [...structuredClone(DEFAULT_SAVE.characterUnlockedItems.momoko)]
      },
      outfit: { ...structuredClone(DEFAULT_OUTFIT), ...(saved.outfit || {}) },
      characterOutfits: {
        peep: {
          ...structuredClone(DEFAULT_OUTFIT),
          ...(saved.characterOutfits?.peep || saved.outfit || {})
        },
        miko: normalizeMikoOutfit(saved.characterOutfits?.miko || {}),
        io: normalizeIoOutfit(saved.characterOutfits?.io || {}),
        miho: normalizeMihoOutfit(saved.characterOutfits?.miho || {}),
        annika: normalizeAnnikaOutfit(saved.characterOutfits?.annika || {}),
        shiyu: normalizeShiyuOutfit(saved.characterOutfits?.shiyu || {}),
        angel: normalizeAngelOutfit(saved.characterOutfits?.angel || {}),
        momoko: normalizeMomokoOutfit(saved.characterOutfits?.momoko || {})
      },
      ioOutfitBackup: normalizeIoOutfit(saved.ioOutfitBackup || saved.characterOutfits?.io || {}),
      characterProgress: {
        peep: normalizeLoadedCharacterProgress(
          saved.characterProgress?.peep,
          Number(saved.stats?.happiness) || 0
        ),
        miko: normalizeLoadedCharacterProgress(saved.characterProgress?.miko, 0),
        io: normalizeLoadedCharacterProgress(saved.characterProgress?.io, 0),
        miho: normalizeLoadedCharacterProgress(saved.characterProgress?.miho, 0),
        annika: normalizeLoadedCharacterProgress(saved.characterProgress?.annika, 0),
        shiyu: normalizeLoadedCharacterProgress(saved.characterProgress?.shiyu, 0),
        angel: normalizeLoadedCharacterProgress(saved.characterProgress?.angel, 0),
        momoko: normalizeLoadedCharacterProgress(saved.characterProgress?.momoko, 0)
      },
      tasks: Array.isArray(saved.tasks) ? saved.tasks : [],
      savedTaskTemplates: Array.isArray(saved.savedTaskTemplates) ? saved.savedTaskTemplates : [],
      completedTaskHistory: Array.isArray(saved.completedTaskHistory) ? saved.completedTaskHistory : [],
      unlockedDucks: Array.isArray(saved.unlockedDucks) ? saved.unlockedDucks : [],
      tinyDuckSightings: Math.max(0, Number(saved.tinyDuckSightings) || 0),
      duckDisplays: {
        headByCharacter: {
          ...structuredClone(DEFAULT_SAVE.duckDisplays.headByCharacter),
          ...(saved.duckDisplays?.headByCharacter || {})
        },
        secondHeadByCharacter: {
          ...structuredClone(DEFAULT_SAVE.duckDisplays.secondHeadByCharacter),
          ...(saved.duckDisplays?.secondHeadByCharacter && typeof saved.duckDisplays.secondHeadByCharacter === "object" && !Array.isArray(saved.duckDisplays.secondHeadByCharacter)
             ? saved.duckDisplays.secondHeadByCharacter : {})
        },
        floorByRoom: {
          ...structuredClone(DEFAULT_SAVE.duckDisplays.floorByRoom),
          ...(saved.duckDisplays?.floorByRoom || {})
        },
        furnitureByRoom: {
          ...structuredClone(DEFAULT_SAVE.duckDisplays.furnitureByRoom),
          ...(saved.duckDisplays?.furnitureByRoom || {})
        }
      },
      roomFurniture: {
        ...structuredClone(DEFAULT_SAVE.roomFurniture),
        ...(saved.roomFurniture || {})
      },
      roomExpansion: {
        unlocked: Boolean(saved.roomExpansion?.unlocked),
        byCharacter: Object.fromEntries(Object.keys(CHARACTERS).map(characterId => {
          const modern = saved.roomExpansion?.byCharacter?.[characterId];
          const useLegacy = !modern && characterId === "peep";
          const source = modern || (useLegacy ? saved.roomExpansion : null) || {};
          return [characterId, {
            accentRoom: typeof source.accentRoom === "string" ? source.accentRoom : null,
            shelfStyle: typeof source.shelfStyle === "string" ? source.shelfStyle : "cream",
            duckSlots: Array.from({ length: 24 }, (_, index) => {
              const value = source.duckSlots?.[index];
              return typeof value === "string" ? value : null;
            })
          }];
        }))
      },
      buddies: normalizeBuddySave(saved.buddies),
      achievements: {
        completed: Array.isArray(saved.achievements?.completed)
          ? [...new Set(saved.achievements.completed)]
          : [],
        rewarded: Array.isArray(saved.achievements?.rewarded)
          ? [...new Set(saved.achievements.rewarded)]
          : [],
        completedAt: { ...(saved.achievements?.completedAt || {}) }
      },
      inventory: migrateLegacyInventory(saved),
      dailies: {
        shopping: {
          ...structuredClone(DEFAULT_SAVE.dailies.shopping),
          ...(saved.dailies?.shopping || {})
        },
        paintMixing: {
          ...structuredClone(DEFAULT_SAVE.dailies.paintMixing),
          ...(saved.dailies?.paintMixing || {})
        },
        friendshipDate: {
          ...structuredClone(DEFAULT_SAVE.dailies.friendshipDate),
          ...(saved.dailies?.friendshipDate || {})
        }
      },
      stats: {
        ...structuredClone(DEFAULT_SAVE.stats),
        ...(saved.stats || {})
      }
    };

    // v24.55: start a lifetime coin counter. Older saves did not track every
    // earning source, so seed a conservative historical floor from the data we do have.
    if (!Number.isFinite(Number(saved.stats?.coinsEarnedTotal))) {
      const knownTasks = Math.max(0, Number(merged.stats.taskCoinsEarned) || 0);
      const knownQuest = Math.max(0, Number(saved.duckQuest?.totalCoinsEarned) || 0);
      const knownCrane = Math.max(0, Number(merged.stats.cranePrizes) || 0) * 3;
      const knownBakery = Math.max(0, Number(merged.stats.bakeryWins) || 0) * 50;
      const knownMemory = Math.max(0, Number(merged.stats.memoryWins) || 0) * 12;
      merged.stats.coinsEarnedTotal = Math.max(
        Math.max(0, Number(merged.coins) || 0),
        knownTasks + knownQuest + knownCrane + knownBakery + knownMemory
      );
    } else {
      merged.stats.coinsEarnedTotal = Math.max(0, Number(saved.stats.coinsEarnedTotal) || 0);
    }

    if (Array.isArray(saved.stats?.furnitureCraftedIds)) {
      merged.stats.furnitureCraftedIds = [...new Set(
        saved.stats.furnitureCraftedIds.filter(itemId =>
          ITEMS[itemId]?.customizableFurniture && ITEMS[itemId]?.furnitureColor !== "white"
        )
      )];
    } else {
      // Older saves did not track this statistic. Seed it from currently-owned
      // crafted color variants so existing progress is not completely lost.
      merged.stats.furnitureCraftedIds = Object.entries(merged.inventory || {})
        .filter(([itemId, quantity]) =>
          Number(quantity) > 0
          && ITEMS[itemId]?.customizableFurniture
          && ITEMS[itemId]?.furnitureColor !== "white"
        )
        .map(([itemId]) => itemId);
    }

    // Saves from the original pre-V2 prototype used a different closet shape.
    // Only those very old saves adopt Peep's approved default outfit.
    if (!saved.version || saved.version < 2) {
      merged.outfit = structuredClone(DEFAULT_OUTFIT);
      merged.characterOutfits.peep = structuredClone(DEFAULT_OUTFIT);
    }

    const selectedRoom = merged.roomsByCharacter?.[merged.selectedCharacter];
    merged.room = ROOMS.some(room => room.id === selectedRoom) ? selectedRoom : "cream";

    delete merged.craftingInventory;
    return merged;
  } catch {
    return structuredClone(DEFAULT_SAVE);
  }
}
function ensureDuckipediaRoseGoldShimmerCharm(options = {}) {
  if (!Array.isArray(save?.unlockedDucks)) return false;
  const discovered = new Set(save.unlockedDucks.map(normalizeDuckId).filter(id => id && DUCKS[id]));
  if (discovered.size < DUCK_TOTAL) return false;
  if (!save.duckQuest || typeof save.duckQuest !== "object" || Array.isArray(save.duckQuest)) save.duckQuest = {};
  if (!save.duckQuest.charms || typeof save.duckQuest.charms !== "object" || Array.isArray(save.duckQuest.charms)) {
    save.duckQuest.charms = { owned: {}, equippedByCharacter: {} };
  }
  if (!save.duckQuest.charms.owned || typeof save.duckQuest.charms.owned !== "object" || Array.isArray(save.duckQuest.charms.owned)) {
    save.duckQuest.charms.owned = {};
  }
  if (save.duckQuest.charms.owned["shimmer-rose-gold"]) return false;
  save.duckQuest.charms.owned["shimmer-rose-gold"] = true;
  if (options.persistNow !== false) persist();
  if (options.notify !== false) showToast("Duckipedia complete! Rose-Gold Shimmer Charm unlocked! ✨");
  return true;
}

let save = loadSave();
ensureDuckipediaRoseGoldShimmerCharm({ notify: false });

const DUCK_QUEST_UI_THEME_META = Object.freeze({
  "classic-cream": { themeColor: "#f6c6d6" },
  "peep-picnic": { themeColor: "#f4c6d6" },
  "miko-moonlight": { themeColor: "#ded5bd" },
  "io-sweetheart": { themeColor: "#f4bfd1" },
  "miho-tea-room": { themeColor: "#5a2b34" },
  "annika-crimson": { themeColor: "#b14b60" },
  "meadow-bloom": { themeColor: "#d8e7c3" },
  "ocean-breeze": { themeColor: "#c9e5ef" },
  "candy-pop": { themeColor: "#f4c8e1" },
  "cloud-dream": { themeColor: "#d9e8f5" },
  "rose-arcade": { themeColor: "#eaa2bd" },
  "mint-circuit": { themeColor: "#a8ded2" },
  "midnight-pixel": { themeColor: "#262b52" },
  "peach-sunset": { themeColor: "#eead98" },
  "rose-gold-royale": { themeColor: "#b56b78" }
});
const DUCK_QUEST_UI_THEME_IDS = new Set(Object.keys(DUCK_QUEST_UI_THEME_META));

function currentQuestUiThemeIdFromSave(source = save) {
  const id = source?.duckQuest?.uiTheme;
  return DUCK_QUEST_UI_THEME_IDS.has(id) ? id : "classic-cream";
}

function applyQuestThemeToHub(source = save) {
  const themeId = currentQuestUiThemeIdFromSave(source);
  const meta = DUCK_QUEST_UI_THEME_META[themeId] || DUCK_QUEST_UI_THEME_META["classic-cream"];
  document.body.dataset.questTheme = themeId;
  document.querySelectorAll('meta[name="theme-color"]').forEach(node => node.setAttribute('content', meta.themeColor));
}

applyQuestThemeToHub();
window.addEventListener("pageshow", () => {
  save = loadSave();
  applyQuestThemeToHub();
});
window.addEventListener("storage", event => {
  if (event.key && event.key !== STORAGE_KEY) return;
  save = loadSave();
  applyQuestThemeToHub();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) return;
  save = loadSave();
  applyQuestThemeToHub();
});

const GACHA_PULL_COST = 100;
const GACHA_TEN_PULL_COST = 900;
const GACHA_RARITY_ORDER = Object.freeze(["common", "uncommon", "rare", "super"]);
const GACHA_RARITY_LABELS = Object.freeze({
  common: "COMMON",
  uncommon: "UNCOMMON",
  rare: "RARE",
  super: "SUPER RARE"
});
const GACHA_RARITY_WEIGHTS = Object.freeze({
  common: 60,
  uncommon: 25,
  rare: 12,
  super: 3
});
const GACHA_SUPER_DUCKS = new Set(["peep-duck", "miko-duck", "io-duck", "miho-duck", "annika-duck", "shiyu-duck", "angel-character-duck", "momoko-duck", "goose", "rainbow-duck"]);
const GACHA_GATED_SUPER_DUCKS = new Set(["peep-duck", "miko-duck", "io-duck", "miho-duck", "annika-duck", "shiyu-duck", "angel-character-duck", "momoko-duck", "goose"]);
const GACHA_EXCLUDED_DUCKS = new Set(["tiny-duck", "tiny-duck-stack", "pile-of-tiny-ducks", "lukio-duck", "shinobu-duck", "cheryln-duck", "hibiki-duck", "devlin-duck", "yuzuru-duck", "westley-duck", "circe-duck", "quin-duck", "kiri-duck", "midori-duck", "luka-duck", "cybil-duck", "nico-duck", "nene-duck", "moriko-duck", "jenson-duck", "shin-duck", "bubble-duck", "lain-duck", "tamao-duck", "ranger-duck", "lovell-duck", "collin-duck", "beau-duck", "ein-duck", "ideno-duck", "hinaru-duck", "yukine-duck", "minako-duck", "osamu-duck"]);
const DUCK_TROPHY_MILESTONES = Object.freeze([
  { count: 1, tier: "bronze", label: "Bronze" },
  { count: 25, tier: "silver", label: "Silver" },
  { count: 50, tier: "gold", label: "Gold" },
  { count: 100, tier: "rose-gold", label: "Rose Gold" }
]);

function ensureDuckCollectionState() {
  if (!save.duckCollectionCounts || typeof save.duckCollectionCounts !== "object" || Array.isArray(save.duckCollectionCounts)) {
    save.duckCollectionCounts = {};
  }
  for (const [duckId, quantity] of Object.entries(save.duckCollectionCounts)) {
    if (!DUCKS[duckId]) {
      delete save.duckCollectionCounts[duckId];
      continue;
    }
    save.duckCollectionCounts[duckId] = Math.max(0, Math.floor(Number(quantity) || 0));
  }
  for (const duckId of Array.isArray(save.unlockedDucks) ? save.unlockedDucks : []) {
    if (DUCKS[duckId]) save.duckCollectionCounts[duckId] = Math.max(1, Number(save.duckCollectionCounts[duckId]) || 0);
  }

  if (!save.gacha || typeof save.gacha !== "object" || Array.isArray(save.gacha)) save.gacha = {};
  save.gacha.totalPulls = Math.max(0, Math.floor(Number(save.gacha.totalPulls) || 0));
  save.gacha.rareMisses = Math.max(0, Math.floor(Number(save.gacha.rareMisses) || 0));
  save.gacha.superMisses = Math.max(0, Math.floor(Number(save.gacha.superMisses) || 0));
}

function duckCollectionCount(duckId) {
  ensureDuckCollectionState();
  return Math.max(0, Math.floor(Number(save.duckCollectionCounts[duckId]) || 0));
}

function duckTrophyInfoForCount(count) {
  const safe = Math.max(0, Math.floor(Number(count) || 0));
  let earned = null;
  for (const milestone of DUCK_TROPHY_MILESTONES) {
    if (safe >= milestone.count) earned = milestone;
  }
  const next = DUCK_TROPHY_MILESTONES.find(milestone => safe < milestone.count) || null;
  return { count: safe, earned, next };
}

function incrementDuckCollection(duckId, amount = 1, options = {}) {
  const id = normalizeDuckId(duckId);
  if (!id || !DUCKS[id]) return { before: 0, after: 0, upgraded: null };
  ensureDuckCollectionState();

  const before = duckCollectionCount(id);
  const after = before + Math.max(0, Math.floor(Number(amount) || 0));
  save.duckCollectionCounts[id] = after;

  const beforeTier = duckTrophyInfoForCount(before).earned?.tier || null;
  const afterInfo = duckTrophyInfoForCount(after);
  const afterTier = afterInfo.earned?.tier || null;
  const upgraded = beforeTier !== afterTier ? afterInfo.earned : null;

  if (options.persistNow !== false) persist();
  return { before, after, upgraded };
}

ensureDuckCollectionState();


function getCharacterAssetMap(characterId = save.selectedCharacter) {
  if (characterId === "miko") return MIKO_ASSETS;
  if (characterId === "io") return IO_ASSETS;
  if (characterId === "miho") return MIHO_ASSETS;
  if (characterId === "annika") return ANNIKA_ASSETS;
  if (characterId === "shiyu") return SHIYU_ASSETS;
  if (characterId === "angel") return ANGEL_ASSETS;
  if (characterId === "momoko") return MOMOKO_ASSETS;
  return ASSETS;
}

function getCharacterCloset(characterId = save.selectedCharacter) {
  if (characterId === "miko") return [...MIKO_CLOSET, { id: "savedOutfits", label: "Saved Outfits ♡", type: "saved-outfits" }];
  if (characterId === "io") return [...IO_CLOSET, { id: "savedOutfits", label: "Saved Outfits ♡", type: "saved-outfits" }];
  if (characterId === "miho") return MIHO_CLOSET;
  if (characterId === "annika") return [...ANNIKA_CLOSET, { id: "savedOutfits", label: "Saved Outfits ♡", type: "saved-outfits" }];
  if (characterId === "shiyu") return [...SHIYU_CLOSET, {id:"savedOutfits",label:"Saved Outfits ♡",type:"saved-outfits"}];
  if (characterId === "angel") return [...ANGEL_CLOSET, {id:"savedOutfits",label:"Saved Outfits ♡",type:"saved-outfits"}];
  if (characterId === "momoko") return [...MOMOKO_CLOSET, {id:"savedOutfits",label:"Saved Outfits ♡",type:"saved-outfits"}];
  return [...CLOSET, { id: "savedOutfits", label: "Saved Outfits ♡", type: "saved-outfits" }];
}

function getCharacterThumbBounds(characterId = save.selectedCharacter) {
  if (characterId === "miko") return MIKO_THUMB_BOUNDS;
  if (characterId === "io") return IO_THUMB_BOUNDS;
  if (characterId === "miho") return MIHO_THUMB_BOUNDS;
  if (characterId === "annika") return ANNIKA_THUMB_BOUNDS;
  if (characterId === "shiyu") return SHIYU_THUMB_BOUNDS;
  if (characterId === "angel") return ANGEL_THUMB_BOUNDS;
  if (characterId === "momoko") return MOMOKO_THUMB_BOUNDS;
  return THUMB_BOUNDS;
}

const ANGEL_THUMB_BOUNDS={"Angel-neutral.png":[366,1020,709,1198],"Angel-demon-eye-bandage.png":[345,906,733,1255],"Angel-demon-jacket-shop.png":[320,1263,741,1475],"Angel-happy.png":[366,1020,709,1224],"Angel-demon-booties.png":[385,1728,687,1806],"Angel-dress.png":[334,1290,743,1540],"Angel-stockings.png":[384,1535,683,1793],"Angel-demon-shorts.png":[376,1405,696,1552],"Angel-pleated-skirt.png":[364,1360,708,1529],"Angel-braids.png":[216,866,870,1605],"Angel-boots.png":[379,1646,690,1806],"Angel-chest-bow.png":[468,1310,604,1419],"Angel-gasp.png":[366,1013,709,1210],"Angel-demon-shirt.png":[409,1268,672,1415],"Angel-frill-top.png":[399,1284,682,1428],"Angel-pigtails.png":[127,894,942,1606],"Angel-shorts.png":[382,1393,694,1518],"Angel-bangs.png":[295,829,785,1316],"Angel-jacket.png":[269,1271,802,1565],"Angel-hair-bows-small.png":[295,841,780,985],"Angel-angrry.png":[366,1016,709,1202],"Angel-tights.png":[386,1416,683,1796],"Angel-choker.png":[510,1265,561,1294],"Angel-demon-jacket.png":[320,1263,741,1475],"Angel-sweater.png":[279,1261,787,1529],"Angel-hair-ribbons-large.png":[215,884,863,1200],"Angel-jacket-shop.png":[269,1271,802,1577],"Angel-hair-bow-big.png":[253,792,822,1116],"Angel-long-hair.png":[145,864,931,1604],"Angel-mary-janes.png":[371,1752,699,1812],"Angel-reference.png":[127,829,942,1806],"Angel-base.png":[298,894,773,1794],"Angel-short-hair.png":[176,868,903,1314],"Angel-demon-socks.png":[387,1583,682,1791],"Angel-demon-pendant.png":[507,1267,561,1362],"Angel-ponytail.png":[446,783,831,1574]};
const SHIYU_THUMB_BOUNDS={"Shiyu-big-ribbon.png":[172,697,894,1043],"Shiyu-long-hair.png":[91,774,978,1669],"Shiyu-happy.png":[389,996,682,1150],"Shiyu-cardigan-shop.png":[256,1243,813,1533],"Shiyu-skirt.png":[368,1333,719,1504],"Shiyu-pigtails.png":[131,921,942,1526],"Shiyu-short-hair.png":[187,769,886,1285],"Shiyu-booties.png":[383,1727,688,1803],"Shiyu-mary-janes.png":[379,1753,693,1807],"Shiyu-ears.png":[263,780,818,934],"Shiyu-neck-bow.png":[480,1242,585,1326],"Shiyu-neutral.png":[382,967,695,1150],"Shiyu-button-up-shirt.png":[410,1218,666,1443],"Shiyu-base.png":[319,798,761,1794],"Shiyu-angry.png":[382,982,695,1158],"Shiyu-bows.png":[279,894,832,1017],"Shiyu-face-shadow.png":[324,852,730,1154],"Shiyu-babydoll.png":[311,1225,764,1511],"Shiyu-cardigan-back.png":[427,1247,654,1533],"Shiyu-bangs.png":[290,793,790,1405],"Shiyu-tail.png":[633,1427,883,1740],"Shiyu-cardigan.png":[256,1243,813,1529],"Shiyu-bow-stockings.png":[386,1516,686,1793],"Shiyu-frill-stockings.png":[386,1504,684,1794],"Shiyu-Yukine-Boots.png":[380,1668,688,1806],"Shiyu-Yukine-Jacket.png":[317,1211,758,1512],"Shiyu-Yukine-Crown.png":[481,688,599,744],"Shiyu-Yukine-Stockings.png":[389,1508,678,1794],"Shiyu-Yukine-Scarf.png":[441,1175,638,1397],"Shiyu-Yukine-dress.png":[375,1217,693,1492],"Shiyu-Yukine-reference.png":[131,688,942,1806],"Shiyu-Yukine-Jacket-shop.png":[317,1199,758,1512]};
function getCharacterStarterWardrobe(characterId = save.selectedCharacter) {
  if(characterId==="angel") return ANGEL_STARTER_WARDROBE.slice();
  if(characterId==="momoko") return MOMOKO_STARTER_WARDROBE.slice();
  if(characterId==="shiyu") return ["hair-pigtails","bangs","ears","tail","cardigan-back","top-shirt","bottom-skirt","outer-cardigan","legwear-bow","shoes-mary-janes","hair-bows","neck-bow"];
  if (characterId === "miko") {
    return [
      "hair-main", "bangs",
      "top-hoodie", "top-button",
      "bottom-capris", "shoes-loafer",
      "belt"
    ];
  }
  if (characterId === "io") {
    return [
      "hair-buns", "back-school-bow",
      "top-school", "bottom-school",
      "sock-left-school", "sock-right-school", "shoes-school", "ahoge", "heart-pin"
    ];
  }
  if (characterId === "miho") {
    return [
      "hair-main", "bangs", "bow", "top-shirt", "bottom-skirt", "jacket-black",
      "legwear-stockings", "shoes-boots", "belt", "dress-black"
    ];
  }
  if (characterId === "annika") {
    return [
      "hair-long", "back-hair-ribbon", "shirt-collared", "outer-sweater", "bottom-shorts",
      "legwear-bow-left", "legwear-bow-right", "legwear-bow-both", "shoes-sneakers", "neck-bow"
    ];
  }

  return [
    "hair-short",
    "cat-ears",
    "left-bow",
    "right-bow",
    "top-sweater",
    "bottom-pleated",
    "sock-left-rainbow",
    "sock-right-rainbow",
    "shoes-loafer",
    "collar",
    "cheek-bandage",
    "tail-bunny"
  ];
}

function getCharacterDefaultOutfit(characterId = save.selectedCharacter) {
  if (characterId === "miko") return DEFAULT_MIKO_OUTFIT;
  if (characterId === "io") return DEFAULT_IO_OUTFIT;
  if (characterId === "miho") return DEFAULT_MIHO_OUTFIT;
  if (characterId === "annika") return DEFAULT_ANNIKA_OUTFIT;
  if (characterId === "shiyu") return DEFAULT_SHIYU_OUTFIT;
  if (characterId === "angel") return DEFAULT_ANGEL_OUTFIT;
  if (characterId === "momoko") return DEFAULT_MOMOKO_OUTFIT;
  return DEFAULT_OUTFIT;
}

function normalizeCharacterState() {
  if (!save.characterOutfits || typeof save.characterOutfits !== "object") save.characterOutfits = {};
  if (!save.characterUnlockedItems || typeof save.characterUnlockedItems !== "object") save.characterUnlockedItems = {};
  if (!save.characterProgress || typeof save.characterProgress !== "object") save.characterProgress = {};

  save.characterOutfits.peep = {
    ...structuredClone(DEFAULT_OUTFIT),
    ...(save.characterOutfits.peep || save.outfit || {})
  };
  save.characterOutfits.miko = normalizeMikoOutfit(save.characterOutfits.miko || {});
  save.characterOutfits.io = normalizeIoOutfit(save.characterOutfits.io || {});
  save.characterOutfits.miho = normalizeMihoOutfit(save.characterOutfits.miho || {});
  save.characterOutfits.annika = normalizeAnnikaOutfit(save.characterOutfits.annika || {});
  save.characterOutfits.shiyu = normalizeShiyuOutfit(save.characterOutfits.shiyu || {});
  save.characterOutfits.angel = normalizeAngelOutfit(save.characterOutfits.angel || {});
  save.characterOutfits.momoko = normalizeMomokoOutfit(save.characterOutfits.momoko || {});
  if (!save.annikaDefaultFixV24121) {
    const annika = save.characterOutfits.annika || {};
    const looksLikeV120Default = annika.hair === "hair-long" &&
      annika.headBow === "headbow-small" && annika.outer === "outer-sweater" &&
      annika.bottom === "bottom-shorts" && annika.legwear === "legwear-black" &&
      annika.shoes === "shoes-sneakers" && !annika.shirt && !annika.back;
    if (looksLikeV120Default) save.characterOutfits.annika = structuredClone(DEFAULT_ANNIKA_OUTFIT);
    save.annikaDefaultFixV24121 = true;
  }

  const peepUnlocks = new Set([
    ...(Array.isArray(save.characterUnlockedItems.peep) ? save.characterUnlockedItems.peep : []),
    ...(Array.isArray(save.unlockedItems) ? save.unlockedItems : []),
    ...getCharacterStarterWardrobe("peep")
  ]);
  const mikoUnlocks = new Set([
    ...(Array.isArray(save.characterUnlockedItems.miko) ? save.characterUnlockedItems.miko : []),
    ...getCharacterStarterWardrobe("miko")
  ]);
  const ioUnlocks = new Set([
    ...(Array.isArray(save.characterUnlockedItems.io) ? save.characterUnlockedItems.io : []),
    ...getCharacterStarterWardrobe("io")
  ]);
  const mihoUnlocks = new Set([
    ...(Array.isArray(save.characterUnlockedItems.miho) ? save.characterUnlockedItems.miho : []),
    ...getCharacterStarterWardrobe("miho")
  ]);
  // v24.362: repair Miho love-interest reward items mistakenly credited to Miko in v24.361.
  if (save.loveInterests && typeof save.loveInterests === "object") {
    for (const name of MIHO_LOOK_NAMES) {
      if (save.loveInterests[name]?.outfitUnlocked) {
        for (const item of MIHO_COMPLETE_LOOKS[name] || []) {
          if (typeof item === "string" && item.startsWith("look-") && !item.startsWith("look-preview-")) mihoUnlocks.add(item);
        }
      }
    }
  }
  const annikaUnlocks = new Set([
    ...(Array.isArray(save.characterUnlockedItems.annika) ? save.characterUnlockedItems.annika : []),
    ...getCharacterStarterWardrobe("annika")
  ]);
  // v24.123: v24.121 sold the Sheer Shirt under the old asset id "outer-sheer".
  // Preserve that paid ownership when the item moved into the Shirts section as "shirt-sheer".
  if (annikaUnlocks.has("outer-sheer")) annikaUnlocks.add("shirt-sheer");
  save.characterUnlockedItems.peep = [...peepUnlocks];
  save.characterUnlockedItems.miko = [...mikoUnlocks];
  save.characterUnlockedItems.io = [...ioUnlocks];
  save.characterUnlockedItems.miho = [...mihoUnlocks];
  save.characterUnlockedItems.annika = [...annikaUnlocks];
  save.characterUnlockedItems.shiyu = [...new Set([...(Array.isArray(save.characterUnlockedItems.shiyu)?save.characterUnlockedItems.shiyu:[]),...getCharacterStarterWardrobe("shiyu")])];
  save.characterUnlockedItems.angel = [...new Set([...(Array.isArray(save.characterUnlockedItems.angel)?save.characterUnlockedItems.angel:[]),...getCharacterStarterWardrobe("angel")])];
  // Level 40 unlocks Momoko's Mew outfit. Five completed Bao Café orders unlock her Café uniform.
  const momokoUnlocks = new Set([...(Array.isArray(save.characterUnlockedItems.momoko)?save.characterUnlockedItems.momoko:[]),...MOMOKO_STARTER_WARDROBE]);
  if(Math.max(1,Number(save.duckQuest?.momoko?.level)||1)>=40) MOMOKO_MEW_WARDROBE.forEach(id=>momokoUnlocks.add(id));
  if(Math.max(0,Number(save.momokoCafeOrders)||0)>=5) MOMOKO_CAFE_WARDROBE.forEach(id=>momokoUnlocks.add(id));
  if(save.loveInterests?.minako?.outfitUnlocked===true) MOMOKO_MINAKO_WARDROBE.forEach(id=>momokoUnlocks.add(id));
  if(save.loveInterests?.osamu?.outfitUnlocked===true) MOMOKO_OSAMU_WARDROBE.forEach(id=>momokoUnlocks.add(id));
  save.characterUnlockedItems.momoko=[...momokoUnlocks];
  if(window.DuckieCompanions) window.DuckieCompanions.ensure(save);
  // v24.83: Io's ahoge used to be forced on every render. Preserve the
  // existing look once, then let the player remove/add the now-free Closet piece.
  if (!save.ioAhogeClosetMigrationV2483) {
    if (!save.characterUnlockedItems.io.includes("ahoge")) save.characterUnlockedItems.io.push("ahoge");
    if (!Array.isArray(save.characterOutfits.io.extras)) save.characterOutfits.io.extras = [];
    if (!save.characterOutfits.io.extras.includes("ahoge")) save.characterOutfits.io.extras.unshift("ahoge");
    save.ioAhogeClosetMigrationV2483 = true;
  }

  refreshIoOutfitBackup();

  save.characterProgress.peep = normalizeLoadedCharacterProgress(
    save.characterProgress.peep,
    save.stats?.happiness ?? 0
  );
  save.characterProgress.miko = normalizeLoadedCharacterProgress(save.characterProgress.miko, 0);
  save.characterProgress.io = normalizeLoadedCharacterProgress(save.characterProgress.io, 0);
  save.characterProgress.miho = normalizeLoadedCharacterProgress(save.characterProgress.miho, 0);
  save.characterProgress.annika = normalizeLoadedCharacterProgress(save.characterProgress.annika, 0);
  save.characterProgress.shiyu = normalizeLoadedCharacterProgress(save.characterProgress.shiyu, 0);
  save.characterProgress.angel = normalizeLoadedCharacterProgress(save.characterProgress.angel, 0);
  save.characterProgress.momoko = normalizeLoadedCharacterProgress(save.characterProgress.momoko, 0);

  if (!save.stats || typeof save.stats !== "object") save.stats = structuredClone(DEFAULT_SAVE.stats);
  save.stats.happiness = save.characterProgress.peep.happinessTotal;

  if (!Array.isArray(save.unlockedCharacters)) save.unlockedCharacters = ["peep"];
  if (!save.unlockedCharacters.includes("peep")) save.unlockedCharacters.unshift("peep");
  // TEMP test-only: unlock every playable OC on the test site. Remove before release.
  if (isTestUnlockAllSite()) {
    save.unlockedCharacters = [...new Set([...save.unlockedCharacters, ...Object.keys(CHARACTERS)])];
  }

  if (!CHARACTERS[save.selectedCharacter] || !save.unlockedCharacters.includes(save.selectedCharacter)) {
    save.selectedCharacter = "peep";
  }

  // Keep legacy fields in sync so older helper code and save backups remain safe.
  save.outfit = structuredClone(save.characterOutfits.peep);
  save.unlockedItems = [...save.characterUnlockedItems.peep];
}

function getCharacterOutfit(characterId = save.selectedCharacter) {
  normalizeCharacterState();
  if (!save.characterOutfits[characterId]) {
    save.characterOutfits[characterId] = structuredClone(getCharacterDefaultOutfit(characterId));
  }
  return save.characterOutfits[characterId];
}

function getCurrentOutfit() {
  return getCharacterOutfit(save.selectedCharacter);
}

function getCharacterUnlockedItems(characterId = save.selectedCharacter) {
  normalizeCharacterState();
  if (!Array.isArray(save.characterUnlockedItems[characterId])) {
    save.characterUnlockedItems[characterId] = [...getCharacterStarterWardrobe(characterId)];
  }
  return save.characterUnlockedItems[characterId];
}

function getCharacterProgress(characterId = save.selectedCharacter) {
  normalizeCharacterState();
  if (!save.characterProgress[characterId]) {
    save.characterProgress[characterId] = { happinessTotal: 0 };
  }

  if (!Number.isFinite(Number(save.characterProgress[characterId].happinessTotal))) {
    save.characterProgress[characterId] = normalizeLoadedCharacterProgress(save.characterProgress[characterId], 0);
  }

  save.characterProgress[characterId].happinessTotal = clampCharacterHappinessTotal(save.characterProgress[characterId].happinessTotal);
  return save.characterProgress[characterId];
}

function getCharacterHappinessDuckReward(characterId) {
  return Object.entries(DUCKS).find(([, duck]) =>
    duck.acquisition === "character-happiness-100" && duck.characterId === characterId
  ) || null;
}

// TEMP test-only: unlock everything on the test site (path contains duck-habit-hub-test). Remove before release.
function isTestUnlockAllSite() {
  return window.location.pathname.includes("duck-habit-hub-test");
}

function isCharacterUnlocked(characterId) {
  const id = String(characterId || "");
  if (!CHARACTERS[id]) return false;
  if (id === "peep" || isTestUnlockAllSite()) return true;
  return Array.isArray(save.unlockedCharacters) && save.unlockedCharacters.includes(id);
}

function evaluateCharacterHappinessDuckReward(characterId = save.selectedCharacter, options = {}) {
  const rewardEntry = getCharacterHappinessDuckReward(characterId);
  if (!rewardEntry) return false;

  const [duckId, duck] = rewardEntry;
  const happiness = getCharacterHappinessInfo(characterId);
  if (!happiness.atMax || happiness.level < MAX_CHARACTER_LEVEL) return false;
  if (isDuckUnlocked(duckId)) return false;

  const unlocked = unlockDuck(duckId, {
    notify: false,
    persistNow: options.persistNow !== false
  });

  if (unlocked && options.notify !== false) {
    const characterName = CHARACTERS[characterId]?.name || characterId;
    setTimeout(() => showToast(`${characterName} reached Happiness Level 100! ${duck.name} unlocked! 🦆✨`), 650);
  }
  return unlocked;
}

function addCharacterHappiness(amount, characterId = save.selectedCharacter) {
  const progress = getCharacterProgress(characterId);
  const before = progress.happinessTotal;
  progress.happinessTotal = clampCharacterHappinessTotal(before + Number(amount || 0));
  if (characterId === "peep") save.stats.happiness = progress.happinessTotal;

  const gained = progress.happinessTotal - before;
  if (gained > 0 || progress.happinessTotal >= MAX_CHARACTER_HAPPINESS_TOTAL) {
    // This runs during normal gameplay, after the UI has fully initialized.
    // The max check also repairs a missing Level-100 duck for an already-maxed OC.
    evaluateCharacterHappinessDuckReward(characterId, { persistNow: false, notify: true });
  }
  return gained;
}

function getCharacterRoomId(characterId = save.selectedCharacter) {
  if (!save.roomsByCharacter || typeof save.roomsByCharacter !== "object") {
    save.roomsByCharacter = structuredClone(DEFAULT_SAVE.roomsByCharacter);
  }
  const safeCharacterId = CHARACTERS[characterId] ? characterId : "peep";
  const roomId = save.roomsByCharacter[safeCharacterId];
  return ROOMS.some(room => room.id === roomId) ? roomId : "cream";
}

function setCharacterRoomId(roomId, characterId = save.selectedCharacter) {
  if (!ROOMS.some(room => room.id === roomId)) return false;
  if (!save.roomsByCharacter || typeof save.roomsByCharacter !== "object") {
    save.roomsByCharacter = structuredClone(DEFAULT_SAVE.roomsByCharacter);
  }
  const safeCharacterId = CHARACTERS[characterId] ? characterId : "peep";
  save.roomsByCharacter[safeCharacterId] = roomId;
  if (safeCharacterId === save.selectedCharacter) save.room = roomId;
  return true;
}

function syncSelectedCharacterRoom() {
  save.room = getCharacterRoomId(save.selectedCharacter);
}

function mainRoomStorageId(roomId = save.room, characterId = save.selectedCharacter) {
  const safeCharacterId = CHARACTERS[characterId] ? characterId : "peep";
  return `${MAIN_ROOM_STORAGE_ID}:${safeCharacterId}`;
}

function migrateLegacyMainRoomDecor() {
  normalizeRoomFurniture();
  normalizeDuckDisplays();

  // The old shared Hub room was Peep's original room. Preserve that decor
  // for Peep while Miko and Io start with their own clean rooms.
  const characterId = "peep";
  const sharedKey = mainRoomStorageId(getCharacterRoomId("peep"), characterId);
  const legacySharedKey = MAIN_ROOM_STORAGE_ID;
  const currentRoomId = getCharacterRoomId("peep");

  if (!save.roomFurniture[sharedKey]) {
    const source = save.roomFurniture[legacySharedKey]
      || save.roomFurniture[currentRoomId]
      || Object.entries(save.roomFurniture)
        .find(([key, value]) => !String(key).startsWith(`${MAIN_ROOM_STORAGE_ID}:`) && value && typeof value === "object")?.[1];
    if (source) save.roomFurniture[sharedKey] = { ...EMPTY_ROOM_FURNITURE, ...source };
  }

  if (!(sharedKey in save.duckDisplays.floorByRoom)) {
    const floorSource = save.duckDisplays.floorByRoom[legacySharedKey]
      ?? save.duckDisplays.floorByRoom[currentRoomId]
      ?? Object.entries(save.duckDisplays.floorByRoom)
        .find(([key, value]) => !String(key).startsWith(`${MAIN_ROOM_STORAGE_ID}:`) && value)?.[1];
    if (floorSource) save.duckDisplays.floorByRoom[sharedKey] = floorSource;
  }

  if (!save.duckDisplays.furnitureByRoom[sharedKey]) {
    const furnitureSource = save.duckDisplays.furnitureByRoom[legacySharedKey]
      || save.duckDisplays.furnitureByRoom[currentRoomId]
      || Object.entries(save.duckDisplays.furnitureByRoom)
        .find(([key, value]) => !String(key).startsWith(`${MAIN_ROOM_STORAGE_ID}:`) && value && typeof value === "object")?.[1];
    if (furnitureSource) save.duckDisplays.furnitureByRoom[sharedKey] = structuredClone(furnitureSource);
  }
}

function normalizeDuckId(value) {
  if (!value) return null;
  const raw = String(value).trim();
  if (DUCKS[raw]) return raw;
  const lower = raw.toLowerCase();
  if (DUCKS[lower]) return lower;
  return DUCK_NAME_TO_ID[lower] || null;
}

function sanitizeUnlockedDucks() {
  const normalized = [];
  for (const value of Array.isArray(save.unlockedDucks) ? save.unlockedDucks : []) {
    const id = normalizeDuckId(value);
    if (id && !normalized.includes(id)) normalized.push(id);
  }

  // Standard Duck is a special entry: finding or buying one counts as discovery.
  if ((Number(save.inventory?.["standard-duck"]) || 0) > 0 && !normalized.includes("standard-duck")) {
    normalized.push("standard-duck");
  }

  save.unlockedDucks = normalized;
}

sanitizeUnlockedDucks();
normalizeDuckDisplays();
normalizeRoomFurniture();
let currentClosetTab = "hair";
let currentExpression = "expression-neutral";
let reactionTimer = null;
let pokeTimes = [];
let pokeLocked = false;
let openSockStyleId = null;
let currentTaskTab = "today";
let currentInventoryTab = "crafting";
let selectedInventoryItemId = null;
let selectedFurnitureColorId = null;
let selectedGiftQuantity = 1;
let currentShopTab = "supplies";
let selectedShopItemId = null;
let selectedShopQuantity = 1;
let currentDuckipediaFilter = "all";
let selectedDuckId = null;
let selectedProfileCharacterId = null;
let selectedBuddySlotIndex = null;
let currentAchievementTab = "all";
let selectedAchievementId = null;
let achievementUnlockQueue = [];
let achievementUnlockTimer = null;
let achievementEvaluationInProgress = false;
let currentRoomView = "main";
let selectedWingDuckSlot = null;
let currentCrafterTab = "ducks";
let crafterMissingOnly = false;
let selectedCraftTarget = null;
let dailyTimerInterval = null;
let toastTimer;

const stage = document.querySelector("#stage");
const roomImage = document.querySelector("#roomImage");
const roomWallpaperOverlay = document.querySelector("#roomWallpaperOverlay");
const roomMirrorImage = document.querySelector("#roomMirrorImage");
const roomBookImage = document.querySelector("#roomBookImage");
const bookHotspot = document.querySelector("#bookHotspot");
const roomWingButton = document.querySelector("#roomWingButton");
const roomWingArrow = document.querySelector("#roomWingArrow");
const duckDisplayWing = document.querySelector("#duckDisplayWing");
const wingShelfImage = document.querySelector("#wingShelfImage");
const wingDuckSlots = document.querySelector("#wingDuckSlots");
const wingDuckPicker = document.querySelector("#wingDuckPicker");
const wingDuckPickerGrid = document.querySelector("#wingDuckPickerGrid");
const clearWingDuckSlot = document.querySelector("#clearWingDuckSlot");
const peepWrap = document.querySelector("#peepWrap");
const peepLayers = document.querySelector("#peepLayers");
const headDuckDisplay = document.querySelector("#headDuckDisplay");
const floorDuckDisplay = document.querySelector("#floorDuckDisplay");
const rugFurnitureDisplay = document.querySelector("#rugFurnitureDisplay");
const leftFurnitureDisplay = document.querySelector("#leftFurnitureDisplay");
const petBedFurnitureDisplay = document.querySelector("#petBedFurnitureDisplay");
const lightsFurnitureDisplay = document.querySelector("#lightsFurnitureDisplay");
const bookShelfFurnitureDisplay = document.querySelector("#bookShelfFurnitureDisplay");
const furnitureDuckLayer = document.querySelector("#furnitureDuckLayer");
const roomPickerButton = document.querySelector("#roomPickerButton");
const roomPickerSwatch = document.querySelector("#roomPickerSwatch");
const roomPickerText = document.querySelector("#roomPickerText");
const roomPicker = document.querySelector("#roomPicker");
const coinCount = document.querySelector("#coinCount");
const closetPanel = document.querySelector("#closetPanel");
const bookPanel = document.querySelector("#bookPanel");
const saveDataPanel = document.querySelector("#saveDataPanel");
const downloadSaveBackupButton = document.querySelector("#downloadSaveBackup");
const importSaveBackupButton = document.querySelector("#importSaveBackup");
const saveBackupFileInput = document.querySelector("#saveBackupFileInput");
const resetSaveDataButton = document.querySelector("#resetSaveData");
const profilesPanel = document.querySelector("#profilesPanel");
const achievementsPanel = document.querySelector("#achievementsPanel");
const achievementsGrid = document.querySelector("#achievementsGrid");
const duckTrophyCase = document.querySelector("#duckTrophyCase");
const achievementCompletedCount = document.querySelector("#achievementCompletedCount");
const achievementSummaryFill = document.querySelector("#achievementSummaryFill");
const achievementDetailSheet = document.querySelector("#achievementDetailSheet");
const achievementDetailTrophy = document.querySelector("#achievementDetailTrophy");
const achievementDetailLock = document.querySelector("#achievementDetailLock");
const achievementDetailTier = document.querySelector("#achievementDetailTier");
const achievementDetailTitle = document.querySelector("#achievementDetailTitle");
const achievementDetailDescription = document.querySelector("#achievementDetailDescription");
const achievementDetailProgressText = document.querySelector("#achievementDetailProgressText");
const achievementDetailProgressFill = document.querySelector("#achievementDetailProgressFill");
const achievementDetailSecondary = document.querySelector("#achievementDetailSecondary");
const achievementDetailReward = document.querySelector("#achievementDetailReward");
const achievementDetailState = document.querySelector("#achievementDetailState");
const achievementUnlockToast = document.querySelector("#achievementUnlockToast");
const achievementUnlockTrophy = document.querySelector("#achievementUnlockTrophy");
const achievementUnlockTitle = document.querySelector("#achievementUnlockTitle");
const achievementUnlockReward = document.querySelector("#achievementUnlockReward");
const profilesGrid = document.querySelector("#profilesGrid");
const profilesCount = document.querySelector("#profilesCount");
const profileDetailSheet = document.querySelector("#profileDetailSheet");
const profileDetailAvatar = document.querySelector("#profileDetailAvatar");
const profileDetailName = document.querySelector("#profileDetailName");
const profileInfoHeight = document.querySelector("#profileInfoHeight");
const profileInfoFavorite = document.querySelector("#profileInfoFavorite");
const profileInfoLikes = document.querySelector("#profileInfoLikes");
const profileInfoDislikes = document.querySelector("#profileInfoDislikes");
const profileInfoDescription = document.querySelector("#profileInfoDescription");
const profileBuddySlots = document.querySelector("#profileBuddySlots");
const profileBuddyCount = document.querySelector("#profileBuddyCount");
const profileBuddyPicker = document.querySelector("#profileBuddyPicker");
const profileBuddyPickerTitle = document.querySelector("#profileBuddyPickerTitle");
const profileBuddyPickerGrid = document.querySelector("#profileBuddyPickerGrid");
const closeProfileBuddyPickerButton = document.querySelector("#closeProfileBuddyPicker");
const profileIconPickerButton = document.querySelector("#profileIconPickerButton");
const profileIconPickerSwatch = document.querySelector("#profileIconPickerSwatch");
const profileIconPickerText = document.querySelector("#profileIconPickerText");
const profileIconPicker = document.querySelector("#profileIconPicker");
const profileBorderStyleButton = document.querySelector("#profileBorderStyleButton");
const profileBorderStylePreview = document.querySelector("#profileBorderStylePreview");
const profileBorderStyleText = document.querySelector("#profileBorderStyleText");
const profileBorderStylePicker = document.querySelector("#profileBorderStylePicker");
const profileBorderColorButton = document.querySelector("#profileBorderColorButton");
const profileBorderColorSwatch = document.querySelector("#profileBorderColorSwatch");
const profileBorderColorText = document.querySelector("#profileBorderColorText");
const profileBorderColorPicker = document.querySelector("#profileBorderColorPicker");
const switchProfileCharacter = document.querySelector("#switchProfileCharacter");
const tasksPanel = document.querySelector("#tasksPanel");
const taskFormPanel = document.querySelector("#taskFormPanel");
const statusPanel = document.querySelector("#statusPanel");
const statusPeepPreview = document.querySelector("#statusPeepPreview");
const statusCharacterName = document.querySelector("#statusCharacterName");
const statusLevelBadge = document.querySelector("#statusLevelBadge");
const statusProgressLabel = document.querySelector("#statusProgressLabel");
const statusXpText = document.querySelector("#statusXpText");
const statusXpFill = document.querySelector("#statusXpFill");
const statusQuestLevelLabel = document.querySelector("#statusQuestLevelLabel");
const statusQuestXpText = document.querySelector("#statusQuestXpText");
const statusQuestXpFill = document.querySelector("#statusQuestXpFill");
const statusCoins = document.querySelector("#statusCoins");
const statusTasksCompleted = document.querySelector("#statusTasksCompleted");
const statusDucks = document.querySelector("#statusDucks");
const statusCoinsEarnedTotal = document.querySelector("#statusCoinsEarnedTotal");
const statusBuddies = document.querySelector("#statusBuddies");
const statusMeadowRank = document.querySelector("#statusMeadowRank");
const statusOceanRank = document.querySelector("#statusOceanRank");
const statusCandyRank = document.querySelector("#statusCandyRank");
const statusCloudRank = document.querySelector("#statusCloudRank");
const dailiesPanel = document.querySelector("#dailiesPanel");
const shoppingUsesBadge = document.querySelector("#shoppingUsesBadge");
const shoppingState = document.querySelector("#shoppingState");
const shoppingActionButton = document.querySelector("#shoppingActionButton");
const paintMixUsesBadge = document.querySelector("#paintMixUsesBadge");
const paintMixState = document.querySelector("#paintMixState");
const paintMixActionButton = document.querySelector("#paintMixActionButton");
const friendshipUsesBadge = document.querySelector("#friendshipUsesBadge");
const friendshipState = document.querySelector("#friendshipState");
const friendshipActionButton = document.querySelector("#friendshipActionButton");
const friendshipChooser = document.querySelector("#friendshipChooser");
const friendshipCharacterList = document.querySelector("#friendshipCharacterList");
const friendshipChooserBackdrop = document.querySelector("#friendshipChooserBackdrop");
const closeFriendshipChooserButton = document.querySelector("#closeFriendshipChooser");
const inventoryPanel = document.querySelector("#inventoryPanel");
const inventoryGrid = document.querySelector("#inventoryGrid");
const inventoryCategoryTitle = document.querySelector("#inventoryCategoryTitle");
const inventoryCategorySubtitle = document.querySelector("#inventoryCategorySubtitle");
const inventoryCategoryCount = document.querySelector("#inventoryCategoryCount");
const inventoryItemSheet = document.querySelector("#inventoryItemSheet");
const inventorySheetIcon = document.querySelector("#inventorySheetIcon");
const inventorySheetCategory = document.querySelector("#inventorySheetCategory");
const inventorySheetName = document.querySelector("#inventorySheetName");
const inventorySheetQuantity = document.querySelector("#inventorySheetQuantity");
const inventoryGiftPreference = document.querySelector("#inventoryGiftPreference");
const inventorySheetActions = document.querySelector("#inventorySheetActions");

const shopPanel = document.querySelector("#shopPanel");
const shopCoinCount = document.querySelector("#shopCoinCount");
const shopGrid = document.querySelector("#shopGrid");
const shopItemSheet = document.querySelector("#shopItemSheet");
const shopSheetIcon = document.querySelector("#shopSheetIcon");
const shopSheetCategory = document.querySelector("#shopSheetCategory");
const shopSheetName = document.querySelector("#shopSheetName");
const shopSheetUnitPrice = document.querySelector("#shopSheetUnitPrice");
const shopPriceLabel = document.querySelector("#shopPriceLabel");
const shopQuantityBlock = document.querySelector("#shopQuantityBlock");
const shopSheetOwned = document.querySelector("#shopSheetOwned");
const shopQtyMinus = document.querySelector("#shopQtyMinus");
const shopQtyValue = document.querySelector("#shopQtyValue");
const shopQtyPlus = document.querySelector("#shopQtyPlus");
const shopSheetTotal = document.querySelector("#shopSheetTotal");
const shopAffordMessage = document.querySelector("#shopAffordMessage");
const shopBuyButton = document.querySelector("#shopBuyButton");

const duckipediaPanel = document.querySelector("#duckipediaPanel");
const duckipediaProgressText = document.querySelector("#duckipediaProgressText");
const duckipediaPercent = document.querySelector("#duckipediaPercent");
const duckipediaProgressFill = document.querySelector("#duckipediaProgressFill");
const duckipediaGrid = document.querySelector("#duckipediaGrid");
const duckipediaBottomCount = document.querySelector("#duckipediaBottomCount");
const duckDetailSheet = document.querySelector("#duckDetailSheet");
const duckDetailArt = document.querySelector("#duckDetailArt");
const duckDetailState = document.querySelector("#duckDetailState");
const duckDetailName = document.querySelector("#duckDetailName");
const duckDetailHint = document.querySelector("#duckDetailHint");
const duckDetailActions = document.querySelector("#duckDetailActions");
const assignDuckToOc = document.querySelector("#assignDuckToOc");
const assignDuckToFloor = document.querySelector("#assignDuckToFloor");
const assignDuckToShelf = document.querySelector("#assignDuckToShelf");
const assignDuckToDresser = document.querySelector("#assignDuckToDresser");
const assignDuckToPetBed = document.querySelector("#assignDuckToPetBed");
const duckShelfPicker = document.querySelector("#duckShelfPicker");
const assignDuckToOcNote = document.querySelector("#assignDuckToOcNote");
const assignDuckToFloorNote = document.querySelector("#assignDuckToFloorNote");
const assignDuckToShelfNote = document.querySelector("#assignDuckToShelfNote");
const assignDuckToDresserNote = document.querySelector("#assignDuckToDresserNote");
const assignDuckToPetBedNote = document.querySelector("#assignDuckToPetBedNote");
const currentHeadDuckText = document.querySelector("#currentHeadDuckText");
const currentFloorDuckText = document.querySelector("#currentFloorDuckText");
const currentShelfDuckText = document.querySelector("#currentShelfDuckText");
const currentDresserDuckText = document.querySelector("#currentDresserDuckText");
const currentPetBedDuckText = document.querySelector("#currentPetBedDuckText");


const gamesPanel = document.querySelector("#gamesPanel");
const openBakeryGameButton = document.querySelector("#openBakeryGame");
const openDuckSortGameButton = document.querySelector("#openDuckSortGame");
const openCraneGameButton = document.querySelector("#openCraneGame");
const openMemoryGameButton = document.querySelector("#openMemoryGame");
const openBaoCafeGameButton = document.querySelector("#openBaoCafeGame");
const openDuckQuestGameButton = document.querySelector("#openDuckQuestGame");

const crafterPanel = document.querySelector("#crafterPanel");
const crafterContent = document.querySelector("#crafterContent");
const craftSheet = document.querySelector("#craftSheet");
const craftSheetArt = document.querySelector("#craftSheetArt");
const craftSheetEyebrow = document.querySelector("#craftSheetEyebrow");
const craftSheetName = document.querySelector("#craftSheetName");
const craftSheetNote = document.querySelector("#craftSheetNote");
const craftReadyBadge = document.querySelector("#craftReadyBadge");
const craftRequirements = document.querySelector("#craftRequirements");
const craftActionButton = document.querySelector("#craftActionButton");



const tasksContent = document.querySelector("#tasksContent");
const todayTab = document.querySelector("#todayTab");
const tomorrowTab = document.querySelector("#tomorrowTab");
const futureTab = document.querySelector("#futureTab");
const anytimeTab = document.querySelector("#anytimeTab");
const completedTab = document.querySelector("#completedTab");
const taskForm = document.querySelector("#taskForm");
const taskSource = document.querySelector("#taskSource");
const savedTaskPicker = document.querySelector("#savedTaskPicker");
const savedTaskSelect = document.querySelector("#savedTaskSelect");
const deleteSavedTaskButton = document.querySelector("#deleteSavedTaskButton");
const savedTaskEmptyNote = document.querySelector("#savedTaskEmptyNote");
const newTaskNameField = document.querySelector("#newTaskNameField");
const taskName = document.querySelector("#taskName");
const taskRepeat = document.querySelector("#taskRepeat");
let specificDateOptions = document.querySelector("#specificDateOptions");
let taskSpecificDate = document.querySelector("#taskSpecificDate");
const weekdayOptions = document.querySelector("#weekdayOptions");
const monthlyDayOptions = document.querySelector("#monthlyDayOptions");
const monthlyDay = document.querySelector("#monthlyDay");
const intervalOptions = document.querySelector("#intervalOptions");
const intervalDays = document.querySelector("#intervalDays");
const customReward = document.querySelector("#customReward");
const customRewardRadio = document.querySelector("#customRewardRadio");
const saveAsTemplate = document.querySelector("#saveAsTemplate");
const saveTemplateToggle = document.querySelector("#saveTemplateToggle");
const taskConfirmPanel = document.querySelector("#taskConfirmPanel");
const taskConfirmText = document.querySelector("#taskConfirmText");
const taskConfirmNo = document.querySelector("#taskConfirmNo");
const taskConfirmYes = document.querySelector("#taskConfirmYes");
let pendingTaskRemoval = null;
const closetCategoryButton = document.querySelector("#closetCategoryButton");
const closetCategoryLabel = document.querySelector("#closetCategoryLabel");
const closetCategoryMenu = document.querySelector("#closetCategoryMenu");
const closetOptions = document.querySelector("#closetOptions");
const toast = document.querySelector("#toast");

function persist() {
  refreshIoOutfitBackup();
  mergeDuckQuestOwnedFields();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
}

// Duck Quest writes rewards straight to localStorage while this page keeps an
// in-memory copy. Fold those monotonic fields in so a stale write can't undo them.
function mergeDuckQuestOwnedFields() {
  let stored = null;
  try { stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); } catch (_) {}
  if (!stored || typeof stored !== "object") return;
  if (window.DuckieCompanions) save.companions = window.DuckieCompanions.merge(stored.companions, save.companions);
  if (stored.loveInterests && typeof stored.loveInterests === "object") {
    save.loveInterests = save.loveInterests && typeof save.loveInterests === "object" ? save.loveInterests : {};
    for (const [id, theirs] of Object.entries(stored.loveInterests)) {
      if (!theirs || typeof theirs !== "object") continue;
      const mine = save.loveInterests[id] && typeof save.loveInterests[id] === "object" ? save.loveInterests[id] : {};
      const out = { ...theirs, ...mine };
      for (const [k, v] of Object.entries(theirs)) {
        if (v === true) out[k] = true;
        else if (typeof v === "number" && typeof mine[k] === "number") out[k] = Math.max(v, mine[k]);
      }
      save.loveInterests[id] = out;
    }
  }
  const theirItems = stored.characterUnlockedItems?.momoko;
  if (Array.isArray(theirItems)) {
    save.characterUnlockedItems = save.characterUnlockedItems || {};
    save.characterUnlockedItems.momoko = [...new Set([...(save.characterUnlockedItems.momoko || []), ...theirItems])];
  }
}

// V24.423 — synchronize Momoko's café uniform unlock from the Bao Café iframe.
window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.data?.type!=='duckie-days:momoko-cafe-served')return;
  const orders=Math.max(0,Math.floor(Number(event.data.count)||0));
  if(orders<=Number(save.momokoCafeOrders||0))return;
  const wasLocked=Number(save.momokoCafeOrders||0)<5;
  save.momokoCafeOrders=orders;
  if(orders>=5){
    save.characterUnlockedItems=save.characterUnlockedItems||{};
    const owned=new Set(save.characterUnlockedItems.momoko||[]);
    MOMOKO_CAFE_WARDROBE.forEach(id=>owned.add(id));
    save.characterUnlockedItems.momoko=[...owned];
  }
  persist();
  if(wasLocked&&orders>=5)showToast("Momoko's Café Uniform is unlocked! ♡");
});
function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.remove("hidden");
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 1800);
}

function isPaintableFurnitureItem(itemOrId) {
  const item = typeof itemOrId === "string" ? ITEMS[itemOrId] : itemOrId;
  return Boolean(item?.category === "furniture" && item.customizableFurniture && item.furnitureFamily);
}

function getPaintableFurnitureFamily(familyId) {
  return PAINTABLE_FURNITURE_FAMILIES[familyId] || null;
}

function furnitureColorOption(colorId) {
  return FURNITURE_COLOR_OPTIONS.find(color => color.id === colorId) || FURNITURE_COLOR_OPTIONS[0];
}

function furnitureFamilyItemId(familyId, colorId = "white") {
  const family = getPaintableFurnitureFamily(familyId);
  return family?.itemPrefix ? `${family.itemPrefix}${colorId}` : null;
}

function furnitureFamilyItemIds(familyId) {
  return FURNITURE_COLOR_OPTIONS
    .map(color => furnitureFamilyItemId(familyId, color.id))
    .filter(itemId => itemId && ITEMS[itemId]?.furnitureFamily === familyId);
}

function furnitureFamilyTotalOwned(familyId) {
  return furnitureFamilyItemIds(familyId).reduce((sum, itemId) => sum + inventoryQuantity(itemId), 0);
}

function furnitureFamilyOwnedColors(familyId) {
  return FURNITURE_COLOR_OPTIONS.filter(color => {
    const itemId = furnitureFamilyItemId(familyId, color.id);
    return itemId && inventoryQuantity(itemId) > 0;
  });
}

function furnitureFamilyRemainingCapacity(familyId) {
  const family = getPaintableFurnitureFamily(familyId);
  if (!family) return 0;
  return Math.max(0, Number(family.maxOwned || FURNITURE_COLOR_OPTIONS.length) - furnitureFamilyTotalOwned(familyId));
}

function furnitureVariantAlreadyOwned(itemId) {
  return isPaintableFurnitureItem(itemId) && inventoryQuantity(itemId) > 0;
}

function migrateLegacyPetBedsOnce() {
  if (save.paintablePetBedMigrationV2418) return false;
  if (!save.inventory || typeof save.inventory !== "object") save.inventory = {};

  let changed = false;
  const legacyMap = {
    "petbed-gray": "petbed-grey",
    "petbed-cream": "petbed-white"
  };

  for (const [legacyId, targetId] of Object.entries(legacyMap)) {
    const quantity = Math.max(0, Number(save.inventory[legacyId]) || 0);
    if (quantity > 0) {
      save.inventory[targetId] = inventoryQuantity(targetId) + quantity;
      delete save.inventory[legacyId];
      changed = true;
    }
  }

  if (save.roomFurniture && typeof save.roomFurniture === "object") {
    for (const roomFurniture of Object.values(save.roomFurniture)) {
      if (!roomFurniture || typeof roomFurniture !== "object") continue;
      if (legacyMap[roomFurniture.petBed]) {
        const targetId = legacyMap[roomFurniture.petBed];
        roomFurniture.petBed = targetId;
        if (inventoryQuantity(targetId) <= 0) save.inventory[targetId] = 1;
        changed = true;
      }
    }
  }

  save.paintablePetBedMigrationV2418 = true;
  return changed;
}

const HONK_OF_APPROVAL_REQUIREMENTS = Object.freeze({
  tasks: 50,
  bakeryWins: 10,
  ducks: 20,
  rooms: 3,
  furniture: 5
});

function ownedFurnitureCount() {
  const countedFamilies = new Set();
  let count = 0;

  for (const [itemId, item] of Object.entries(ITEMS)) {
    if (item?.category !== "furniture" || !isFurnitureOwned(itemId)) continue;
    if (isPaintableFurnitureItem(item)) {
      if (countedFamilies.has(item.furnitureFamily)) continue;
      countedFamilies.add(item.furnitureFamily);
    }
    count += 1;
  }

  return count;
}

function honkOfApprovalProgress() {
  const ducksWithoutGoose = save.unlockedDucks.filter(id => id !== "goose").length;
  const unlockedRoomCount = ROOMS.filter(room => isRoomUnlocked(room.id)).length;

  return {
    tasks: Math.max(0, Number(save.stats?.tasksCompleted) || 0),
    bakeryWins: Math.max(0, Number(save.stats?.bakeryWins) || 0),
    ducks: ducksWithoutGoose,
    rooms: unlockedRoomCount,
    furniture: ownedFurnitureCount()
  };
}

function honkOfApprovalComplete() {
  const progress = honkOfApprovalProgress();
  const req = HONK_OF_APPROVAL_REQUIREMENTS;

  return progress.tasks >= req.tasks
    && progress.bakeryWins >= req.bakeryWins
    && progress.ducks >= req.ducks
    && progress.rooms >= req.rooms
    && progress.furniture >= req.furniture;
}

function honkOfApprovalProgressText() {
  const p = honkOfApprovalProgress();
  const r = HONK_OF_APPROVAL_REQUIREMENTS;

  return `Honk of Approval — Tasks ${Math.min(p.tasks, r.tasks)}/${r.tasks} · Bakery ${Math.min(p.bakeryWins, r.bakeryWins)}/${r.bakeryWins} · Ducks ${Math.min(p.ducks, r.ducks)}/${r.ducks} · Rooms ${Math.min(p.rooms, r.rooms)}/${r.rooms} · Furniture ${Math.min(p.furniture, r.furniture)}/${r.furniture}.`;
}

function evaluateHonkOfApproval(options = {}) {
  if (isDuckUnlocked("goose")) return false;
  if (!honkOfApprovalComplete()) return false;

  const unlocked = unlockDuck("goose", {
    notify: false,
    persistNow: false,
    skipMilestoneCheck: true
  });

  if (!unlocked) return false;

  persist();

  if (options.notify !== false) {
    showToast("Honk of Approval! Goose unlocked!");
  }

  return true;
}


// -------------------- ROOM TO GROW --------------------

function emptyRoomExpansionCharacterState() {
  return { accentRoom: null, shelfStyle: "cream", duckSlots: Array(24).fill(null) };
}

function normalizeRoomExpansion() {
  if (!save.roomExpansion || typeof save.roomExpansion !== "object") {
    save.roomExpansion = structuredClone(DEFAULT_SAVE.roomExpansion);
  }

  save.roomExpansion.unlocked = Boolean(save.roomExpansion.unlocked);
  if (!save.roomExpansion.byCharacter || typeof save.roomExpansion.byCharacter !== "object") {
    save.roomExpansion.byCharacter = {};
  }

  const validShelfStyles = new Set(["cream", "brown", "dark-brown"]);
  for (const characterId of Object.keys(CHARACTERS)) {
    const incoming = save.roomExpansion.byCharacter[characterId];
    const state = incoming && typeof incoming === "object" ? incoming : emptyRoomExpansionCharacterState();
    if (!validShelfStyles.has(state.shelfStyle)) state.shelfStyle = "cream";

    const characterRoom = getCharacterRoomId(characterId);
    if (!ROOMS.some(room => room.id === state.accentRoom && isRoomUnlocked(room.id))) {
      state.accentRoom = characterRoom;
    }

    const slots = Array.isArray(state.duckSlots) ? state.duckSlots : [];
    state.duckSlots = Array.from({ length: 24 }, (_, index) => {
      const id = normalizeDuckId(slots[index]);
      return id && isDuckUnlocked(id) ? id : null;
    });
    save.roomExpansion.byCharacter[characterId] = state;
  }
}

function currentRoomExpansionState(characterId = save.selectedCharacter) {
  normalizeRoomExpansion();
  const safeCharacterId = CHARACTERS[characterId] ? characterId : "peep";
  return save.roomExpansion.byCharacter[safeCharacterId];
}

function allCurrentRoomsUnlocked() {
  return ROOMS.every(room => isRoomUnlocked(room.id));
}

function evaluateRoomToGrow(options = {}) {
  normalizeRoomExpansion();
  if (save.roomExpansion.unlocked) {
    renderRoomWingToggle();
    return false;
  }
  if (!allCurrentRoomsUnlocked()) {
    renderRoomWingToggle();
    return false;
  }

  save.roomExpansion.unlocked = true;
  currentRoomExpansionState().accentRoom = getCharacterRoomId();
  persist();
  renderRoomWingToggle();

  if (options.notify !== false) showToast("Room to Grow! A new part of the room unlocked!");
  return true;
}

function currentDisplayedRoomId() {
  if (currentRoomView === "wing" && save.roomExpansion?.unlocked) {
    return currentRoomExpansionState().accentRoom || getCharacterRoomId();
  }
  return getCharacterRoomId();
}

function renderRoomWingToggle() {
  const unlocked = Boolean(save.roomExpansion?.unlocked);
  roomWingButton.classList.toggle("hidden", !unlocked);
  if (!unlocked && currentRoomView === "wing") currentRoomView = "main";

  const inWing = currentRoomView === "wing" && unlocked;
  stage.classList.toggle("room-wing-view", inWing);
  duckDisplayWing.classList.toggle("hidden", !inWing);
  roomWingArrow.textContent = inWing ? "›" : "‹";
  roomWingButton.setAttribute("aria-label", inWing ? "Return to the main room" : "Visit Shelf of Ducks area");
  roomPickerText.textContent = "Wallpaper";
  if (inWing) renderWingShelfStyle();
}

const WING_SHELF_FILES = Object.freeze({
  cream: "assets/room-expansion/shelves/shelf-cream.webp",
  brown: "assets/room-expansion/shelves/shelf-brown.webp",
  "dark-brown": "assets/room-expansion/shelves/shelf-dark-brown.webp"
});

function renderWingShelfStyle() {
  normalizeRoomExpansion();

  const styleId = currentRoomExpansionState().shelfStyle || "cream";
  wingShelfImage.src = WING_SHELF_FILES[styleId] || WING_SHELF_FILES.cream;

  document.querySelectorAll("[data-wing-shelf-style]").forEach(button => {
    const active = button.dataset.wingShelfStyle === styleId;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function setWingShelfStyle(styleId) {
  if (!WING_SHELF_FILES[styleId]) return;

  currentRoomExpansionState().shelfStyle = styleId;
  persist();
  renderWingShelfStyle();
}

function closeWingDuckPicker() {
  selectedWingDuckSlot = null;
  wingDuckPicker.classList.add("hidden");
  wingDuckPicker.setAttribute("aria-hidden", "true");
}

function chooseWingDuck(duckId) {
  if (!Number.isInteger(selectedWingDuckSlot)) return;
  if (!isDuckUnlocked(duckId)) return;

  const slots = currentRoomExpansionState().duckSlots;

  // A duck can occupy one spot on this display shelf at a time.
  slots.forEach((id, index) => {
    if (id === duckId) slots[index] = null;
  });

  slots[selectedWingDuckSlot] = duckId;
  persist();
  closeWingDuckPicker();
  renderWingDuckShelf();
}

function clearSelectedWingDuckSlot() {
  if (!Number.isInteger(selectedWingDuckSlot)) return;
  currentRoomExpansionState().duckSlots[selectedWingDuckSlot] = null;
  persist();
  closeWingDuckPicker();
  renderWingDuckShelf();
}

function renderWingDuckPicker() {
  wingDuckPickerGrid.innerHTML = "";

  const unlocked = sortedDuckEntries()
    .filter(([id]) => isDuckUnlocked(id))
    .sort(([idA, duckA], [idB, duckB]) => {
      const slots = currentRoomExpansionState().duckSlots;
      const aPlaced = slots.includes(idA);
      const bPlaced = slots.includes(idB);
      if (aPlaced !== bPlaced) return aPlaced ? 1 : -1;
      return duckA.name.localeCompare(duckB.name);
    });

  if (!unlocked.length) {
    const empty = document.createElement("p");
    empty.className = "wing-duck-empty";
    empty.textContent = "Only unlocked ducks can be used here.";
    wingDuckPickerGrid.append(empty);
    return;
  }

  unlocked.forEach(([id, duck], index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "wing-duck-choice";

    const placedSlot = currentRoomExpansionState().duckSlots.findIndex(slotDuckId => slotDuckId === id);
    const alreadyPlaced = placedSlot !== -1;
    button.setAttribute("aria-label", alreadyPlaced
      ? `Place ${duck.name}. Already on shelf slot ${placedSlot + 1}`
      : `Place ${duck.name}`);

    const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "eager";
    img.fetchPriority = index < 4 ? "high" : "auto";
    img.src = duckThumbFile(duck);
    img.alt = "";
    img.loading = "lazy";

    const name = document.createElement("span");
    name.textContent = duck.name;

    button.append(img, name);

    if (alreadyPlaced) {
      const badge = document.createElement("small");
      badge.textContent = `✓ On shelf ${placedSlot + 1}`;
      button.append(badge);
    }

    button.addEventListener("click", () => chooseWingDuck(id));
    wingDuckPickerGrid.append(button);
  });
}

function openWingDuckPicker(slotIndex) {
  if (!save.roomExpansion?.unlocked) return;

  selectedWingDuckSlot = slotIndex;
  renderWingDuckPicker();

  const current = currentRoomExpansionState().duckSlots[slotIndex];
  clearWingDuckSlot.textContent = current
    ? "Remove Duck From This Spot"
    : "Leave This Spot Empty";
  clearWingDuckSlot.disabled = !current;

  wingDuckPicker.classList.remove("hidden");
  wingDuckPicker.setAttribute("aria-hidden", "false");
}

function renderWingDuckShelf() {
  wingDuckSlots.innerHTML = "";

  currentRoomExpansionState().duckSlots.forEach((duckId, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `wing-duck-slot${duckId ? " occupied" : ""}`;
    button.setAttribute(
      "aria-label",
      duckId && DUCKS[duckId]
        ? `Shelf spot ${index + 1}: ${DUCKS[duckId].name}`
        : `Shelf spot ${index + 1}: empty`
    );

    if (duckId && DUCKS[duckId]) {
      const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "lazy";
      img.src = DUCKS[duckId].file;
      img.alt = "";
      button.append(img);
    } else {
      const plus = document.createElement("span");
      plus.textContent = "+";
      button.append(plus);
    }

    button.addEventListener("click", () => openWingDuckPicker(index));
    wingDuckSlots.append(button);
  });
}

function switchRoomView() {
  if (!save.roomExpansion?.unlocked) return;
  if (!isHomeRoomInteractive() && currentRoomView === "main") return;

  hideTinyDuckSecret();
  closeWingDuckPicker();
  currentRoomView = currentRoomView === "main" ? "wing" : "main";
  closeRoomPicker();
  renderRoom();
  renderRoomPicker();
  renderRoomWingToggle();
  renderWingDuckShelf();
}

const ACHIEVEMENT_TROPHIES = Object.freeze({
  bronze: "assets/achievements/trophies/trophy-bronze.webp",
  silver: "assets/achievements/trophies/trophy-silver.webp",
  gold: "assets/achievements/trophies/trophy-gold.webp",
  "rose-gold": "assets/achievements/trophies/trophy-rose-gold.webp"
});

const ACHIEVEMENT_TIER_LABELS = Object.freeze({
  bronze: "Bronze",
  silver: "Silver",
  gold: "Gold",
  "rose-gold": "Rose-Gold"
});

const ACHIEVEMENTS = Object.freeze([
  { id:"tasks-5", title:"First Things First", category:"tasks", tier:"bronze", description:"Complete 5 Tasks.", metric:"tasks", target:5, reward:{type:"coins",amount:20,label:"20 Pink Coins"} },
  { id:"tasks-25", title:"On a Roll!", category:"tasks", tier:"silver", description:"Complete 25 Tasks.", metric:"tasks", target:25, reward:{type:"coins",amount:40,label:"40 Pink Coins"} },
  { id:"tasks-100", title:"Taskmaster", category:"tasks", tier:"gold", description:"Complete 100 Tasks.", metric:"tasks", target:100, reward:{type:"coins",amount:100,label:"100 Pink Coins"} },
  { id:"tasks-500", title:"Seriously Productive", category:"tasks", tier:"rose-gold", description:"Complete 500 Tasks. That is a LOT of checkmarks.", metric:"tasks", target:500, reward:{type:"coins",amount:250,label:"250 Pink Coins"} },

  { id:"ducks-10", title:"Duck, Duck...", category:"ducks", tier:"bronze", description:"Discover 10 Ducks.", metric:"ducks", target:10, reward:{type:"coins",amount:20,label:"20 Pink Coins"} },
  { id:"ducks-25", title:"Quite the Flock", category:"ducks", tier:"silver", description:"Discover 25 Ducks.", metric:"ducks", target:25, reward:{type:"coins",amount:40,label:"40 Pink Coins"} },
  { id:"ducks-50", title:"Duck Enthusiast", category:"ducks", tier:"gold", description:"Discover 50 Ducks.", metric:"ducks", target:50, reward:{type:"coins",amount:100,label:"100 Pink Coins"} },

  { id:"tiny-1", title:"Tiny Discovery", category:"special", tier:"bronze", description:"Find Tiny Duck for the first time.", metric:"tiny", target:1, reward:{type:"duck",duckId:"tiny-duck",label:"Tiny Duck"} },
  { id:"tiny-4", title:"Tiny Tower", category:"special", tier:"silver", description:"Find Tiny Duck 4 times.", metric:"tiny", target:4, reward:{type:"duck",duckId:"tiny-duck-stack",label:"Tiny Duck Stack"} },
  { id:"tiny-100", title:"Tiny Obsession", category:"special", tier:"gold", description:"Find Tiny Duck 100 times.", metric:"tiny", target:100, reward:{type:"duck",duckId:"pile-of-tiny-ducks",label:"Pile of Tiny Ducks"} },
  { id:"tiny-500", title:"Tiny Apocalypse", category:"special", tier:"rose-gold", description:"Find Tiny Duck 500 times. There may be no going back.", metric:"tiny", target:500, reward:{type:"coins",amount:500,label:"500 Pink Coins"} },

  { id:"bakery-25", title:"Freshly Baked", category:"bakery", tier:"bronze", description:"Win 25 Bakery rounds.", metric:"bakery", target:25, reward:{type:"coins",amount:25,label:"25 Pink Coins"} },
  { id:"bakery-75", title:"Regular Customer", category:"bakery", tier:"silver", description:"Win 75 Bakery rounds.", metric:"bakery", target:75, reward:{type:"coins",amount:50,label:"50 Pink Coins"} },
  { id:"bakery-150", title:"Master Baker", category:"bakery", tier:"gold", description:"Win 150 Bakery rounds.", metric:"bakery", target:150, reward:{type:"coins",amount:100,label:"100 Pink Coins"} },
  { id:"bakery-500", title:"Bakery Legend", category:"bakery", tier:"rose-gold", description:"Win 500 Bakery rounds.", metric:"bakery", target:500, reward:{type:"coins",amount:250,label:"250 Pink Coins"} },

  { id:"furniture-3", title:"Making It Homey", category:"collection", tier:"bronze", description:"Own 3 different Furniture pieces.", metric:"furniture", target:3, reward:{type:"coins",amount:20,label:"20 Pink Coins"} },
  { id:"furniture-5", title:"Interior Ducksigner", category:"collection", tier:"silver", description:"Own 5 different Furniture pieces.", metric:"furniture", target:5, reward:{type:"coins",amount:35,label:"35 Pink Coins"} },
  { id:"rooms-3", title:"A Splash of Color", category:"collection", tier:"bronze", description:"Unlock 3 Room colors.", metric:"rooms", target:3, reward:{type:"coins",amount:20,label:"20 Pink Coins"} },
  { id:"room-to-grow", title:"Room to Grow", category:"collection", tier:"gold", description:"Unlock every currently available Room color.", metric:"all-rooms", target:1, reward:{type:"room-expansion",label:"Shelf of Ducks + Wallpaper"} },
  { id:"honk-of-approval", title:"Honk of Approval", category:"special", tier:"gold", description:"Complete 50 Tasks, win 10 Bakery rounds, discover 20 Ducks, unlock 3 Rooms, and own 5 Furniture pieces.", metric:"honk", target:1, reward:{type:"duck",duckId:"goose",label:"Goose"} },
  { id:"little-bit-of-everything", title:"A Little Bit of Everything", category:"special", tier:"rose-gold", description:"Earn 5 Gold trophies spanning at least 4 different achievement categories.", metric:"gold-diversity", target:5, reward:{type:"coins",amount:300,label:"300 Pink Coins"} },

  { id:"quest-battles-25", title:"First Encounters", category:"games", tier:"bronze", description:"Defeat 25 enemies in Duck Quest.", metric:"quest-battles", target:25, reward:{type:"coins",amount:25,label:"25 Pink Coins"} },
  { id:"quest-battles-75", title:"Battle Collector", category:"games", tier:"silver", description:"Defeat 75 enemies in Duck Quest.", metric:"quest-battles", target:75, reward:{type:"coins",amount:50,label:"50 Pink Coins"} },
  { id:"quest-battles-151", title:"Gotta Catch 'Em All", category:"games", tier:"gold", description:"Defeat 151 enemies in Duck Quest.", metric:"quest-battles", target:151, reward:{type:"coins",amount:100,label:"100 Pink Coins"} },

  { id:"quest-level-25", title:"Leveling Up!", category:"games", tier:"bronze", description:"Reach Level 25 with any OC in Duck Quest.", metric:"quest-max-level", target:25, reward:{type:"coins",amount:25,label:"25 Pink Coins"} },
  { id:"quest-level-50", title:"Halfway There!", category:"games", tier:"silver", description:"Reach Level 50 with any OC in Duck Quest.", metric:"quest-max-level", target:50, reward:{type:"coins",amount:50,label:"50 Pink Coins"} },
  { id:"quest-level-100", title:"Level 100!", category:"games", tier:"gold", description:"Reach Level 100 with any OC in Duck Quest.", metric:"quest-max-level", target:100, reward:{type:"coins",amount:125,label:"125 Pink Coins"} },

  { id:"all-oc-level-25", title:"Growing Together", category:"games", tier:"bronze", description:"Reach Level 25 with every OC in Duck Quest.", metric:"all-oc-rpg-level", target:25, reward:{type:"coins",amount:35,label:"35 Pink Coins"} },
  { id:"all-oc-level-50", title:"Best Friends", category:"games", tier:"silver", description:"Reach Level 50 with every OC in Duck Quest.", metric:"all-oc-rpg-level", target:50, reward:{type:"coins",amount:75,label:"75 Pink Coins"} },
  { id:"all-oc-level-100", title:"Power of Friendship!", category:"games", tier:"gold", description:"Reach Level 100 with every OC in Duck Quest.", metric:"all-oc-rpg-level", target:100, reward:{type:"coins",amount:150,label:"150 Pink Coins"} },

  { id:"boss-10", title:"Boss Beginner", category:"games", tier:"bronze", description:"Defeat 10 Duck Quest bosses.", metric:"quest-bosses", target:10, reward:{type:"coins",amount:25,label:"25 Pink Coins"} },
  { id:"boss-50", title:"Boss Hunter", category:"games", tier:"silver", description:"Defeat 50 Duck Quest bosses.", metric:"quest-bosses", target:50, reward:{type:"coins",amount:50,label:"50 Pink Coins"} },
  { id:"boss-100", title:"Big Boss", category:"games", tier:"gold", description:"Defeat 100 Duck Quest bosses.", metric:"quest-bosses", target:100, reward:{type:"coins",amount:100,label:"100 Pink Coins"} },

  { id:"furniture-crafted-10", title:"Handmade Home", category:"collection", tier:"bronze", description:"Craft 10 different Furniture variants.", metric:"furniture-crafted-different", target:10, reward:{type:"coins",amount:25,label:"25 Pink Coins"} },
  { id:"furniture-crafted-25", title:"DIY Enthusiast", category:"collection", tier:"silver", description:"Craft 25 different Furniture variants.", metric:"furniture-crafted-different", target:25, reward:{type:"coins",amount:50,label:"50 Pink Coins"} },
  { id:"furniture-crafted-50", title:"DIY Master", category:"collection", tier:"gold", description:"Craft 50 different Furniture variants.", metric:"furniture-crafted-different", target:50, reward:{type:"coins",amount:100,label:"100 Pink Coins"} },

  { id:"crane-25", title:"Lucky Grab", category:"games", tier:"bronze", description:"Win 25 prizes in Duck Crane.", metric:"crane-prizes", target:25, reward:{type:"coins",amount:25,label:"25 Pink Coins"} },
  { id:"crane-50", title:"Claw Pro", category:"games", tier:"silver", description:"Win 50 prizes in Duck Crane.", metric:"crane-prizes", target:50, reward:{type:"coins",amount:50,label:"50 Pink Coins"} },
  { id:"crane-100", title:"Crane Game Master", category:"games", tier:"gold", description:"Win 100 prizes in Duck Crane.", metric:"crane-prizes", target:100, reward:{type:"coins",amount:100,label:"100 Pink Coins"} },

  { id:"memory-10-25", title:"Good Memory", category:"games", tier:"bronze", description:"Win 25 Memory Match games on the 10-pair board.", metric:"memory-wins-10", target:25, reward:{type:"coins",amount:25,label:"25 Pink Coins"} },
  { id:"memory-10-50", title:"Great Memory", category:"games", tier:"silver", description:"Win 50 Memory Match games on the 10-pair board.", metric:"memory-wins-10", target:50, reward:{type:"coins",amount:50,label:"50 Pink Coins"} },
  { id:"memory-10-100", title:"Long Term Memory", category:"games", tier:"gold", description:"Win 100 Memory Match games on the 10-pair board.", metric:"memory-wins-10", target:100, reward:{type:"coins",amount:100,label:"100 Pink Coins"} },

  { id:"memory-6-25", title:"Quick Recall", category:"games", tier:"bronze", description:"Win 25 Memory Match games on the 6-pair board.", metric:"memory-wins-6", target:25, reward:{type:"coins",amount:25,label:"25 Pink Coins"} },
  { id:"memory-6-50", title:"Fast Recall", category:"games", tier:"silver", description:"Win 50 Memory Match games on the 6-pair board.", metric:"memory-wins-6", target:50, reward:{type:"coins",amount:50,label:"50 Pink Coins"} },
  { id:"memory-6-100", title:"Short Term Memory", category:"games", tier:"gold", description:"Win 100 Memory Match games on the 6-pair board.", metric:"memory-wins-6", target:100, reward:{type:"coins",amount:100,label:"100 Pink Coins"} },

  { id:"memory-8-25", title:"Memory Lane", category:"games", tier:"bronze", description:"Win 25 Memory Match games on the 8-pair board.", metric:"memory-wins-8", target:25, reward:{type:"coins",amount:25,label:"25 Pink Coins"} },
  { id:"memory-8-50", title:"Duck Recall", category:"games", tier:"silver", description:"Win 50 Memory Match games on the 8-pair board.", metric:"memory-wins-8", target:50, reward:{type:"coins",amount:50,label:"50 Pink Coins"} },
  { id:"memory-8-100", title:"Memories of Ducks Past", category:"games", tier:"gold", description:"Win 100 Memory Match games on the 8-pair board.", metric:"memory-wins-8", target:100, reward:{type:"coins",amount:100,label:"100 Pink Coins"} },

  { id:"achievements-25pct", title:"Achievement Starter", category:"special", tier:"bronze", description:"Complete at least 25% of all achievements currently possible.", metric:"achievement-completion-rate", target:0.25, reward:{type:"coins",amount:50,label:"50 Pink Coins"} },
  { id:"achievements-60pct", title:"Trophy Collector", category:"special", tier:"silver", description:"Complete at least 60% of all achievements currently possible.", metric:"achievement-completion-rate", target:0.60, reward:{type:"coins",amount:100,label:"100 Pink Coins"} },
  { id:"achievements-all", title:"Over Achiever", category:"special", tier:"gold", description:"Complete every achievement currently possible.", metric:"achievement-completion-rate", target:1, reward:{type:"coins",amount:250,label:"250 Pink Coins"} }
]);

const ACHIEVEMENT_BY_ID = Object.freeze(Object.fromEntries(ACHIEVEMENTS.map(a => [a.id, a])));

function normalizeAchievementState() {
  if (!save.achievements || typeof save.achievements !== "object") save.achievements = structuredClone(DEFAULT_SAVE.achievements);
  save.achievements.completed = Array.isArray(save.achievements.completed) ? [...new Set(save.achievements.completed.filter(id => ACHIEVEMENT_BY_ID[id]))] : [];
  save.achievements.rewarded = Array.isArray(save.achievements.rewarded) ? [...new Set(save.achievements.rewarded.filter(id => ACHIEVEMENT_BY_ID[id]))] : [];
  if (!save.achievements.completedAt || typeof save.achievements.completedAt !== "object") save.achievements.completedAt = {};
}
function isAchievementCompleted(id){ normalizeAchievementState(); return save.achievements.completed.includes(id); }
function isAchievementRewarded(id){ normalizeAchievementState(); return save.achievements.rewarded.includes(id); }

function achievementMetricValue(metric){
  switch(metric){
    case "tasks": return Math.max(0, Number(save.stats?.tasksCompleted)||0);
    case "bakery": return Math.max(0, Number(save.stats?.bakeryWins)||0);
    case "ducks": return save.unlockedDucks.length;
    case "tiny": return Math.max(0, Number(save.tinyDuckSightings)||0);
    case "rooms": return ROOMS.filter(room => isRoomUnlocked(room.id)).length;
    case "furniture": return ownedFurnitureCount();
    case "quest-battles": return Math.max(0, Number(save.duckQuest?.totalBattlesWon) || 0);
    case "quest-max-level": {
      const levels = Object.values(save.duckQuest || {})
        .filter(value => value && typeof value === "object" && Number.isFinite(Number(value.level)))
        .map(value => Math.max(0, Number(value.level) || 0));
      return levels.length ? Math.max(...levels) : 0;
    }
    case "quest-bosses": return Math.max(0, Number(save.duckQuest?.bossWins ?? save.duckQuest?.completedRuns) || 0);
    case "furniture-crafted-different": return Array.isArray(save.stats?.furnitureCraftedIds) ? new Set(save.stats.furnitureCraftedIds).size : 0;
    case "crane-prizes": return Math.max(0, Number(save.stats?.cranePrizes) || 0);
    case "memory-wins-6": return Math.max(0, Number(save.stats?.memoryWins6) || 0);
    case "memory-wins-8": return Math.max(0, Number(save.stats?.memoryWins8) || 0);
    case "memory-wins-10": return Math.max(0, Number(save.stats?.memoryWins10) || 0);
    default: return 0;
  }
}

function completedGoldAchievementInfo(){
  const list = ACHIEVEMENTS.filter(a => a.tier === "gold" && isAchievementCompleted(a.id));
  return { count:list.length, categories:new Set(list.map(a=>a.category)).size };
}

function maxCurrentlyCraftableFurnitureVariants(){
  return Object.values(ITEMS).filter(item =>
    item?.customizableFurniture && item.furnitureColor !== "white"
  ).length;
}

function normalizeDuckQuestCharacterProgress(characterId = save.selectedCharacter) {
  const id = CHARACTERS[characterId] ? characterId : "peep";
  if (!save.duckQuest || typeof save.duckQuest !== "object") save.duckQuest = {};
  const quest = save.duckQuest;

  const existing = quest[id] && typeof quest[id] === "object" ? quest[id] : {};
  const legacyAreas = id === "peep" && quest.areas && typeof quest.areas === "object" ? quest.areas : {};

  const rawMeadowUnlocked = Number(existing.areas?.meadow?.unlockedRank ?? legacyAreas.meadow?.unlockedRank ?? (id === "peep" ? quest.unlockedRank : 1)) || 1;
  const rawMeadowLast = Number(existing.areas?.meadow?.lastRank ?? legacyAreas.meadow?.lastRank ?? (id === "peep" ? quest.lastRank : 1)) || 1;
  const rawOceanUnlocked = Number(existing.areas?.ocean?.unlockedRank ?? legacyAreas.ocean?.unlockedRank) || 1;
  const rawOceanLast = Number(existing.areas?.ocean?.lastRank ?? legacyAreas.ocean?.lastRank) || 1;
  const rawCandyUnlocked = Number(existing.areas?.candy?.unlockedRank ?? legacyAreas.candy?.unlockedRank) || 1;
  const rawCandyLast = Number(existing.areas?.candy?.lastRank ?? legacyAreas.candy?.lastRank) || 1;
  const rawCloudUnlocked = Number(existing.areas?.cloud?.unlockedRank ?? legacyAreas.cloud?.unlockedRank) || 1;
  const rawCloudLast = Number(existing.areas?.cloud?.lastRank ?? legacyAreas.cloud?.lastRank) || 1;
  const rawCityUnlocked = Number(existing.areas?.city?.unlockedRank ?? legacyAreas.city?.unlockedRank) || 1;
  const rawCityLast = Number(existing.areas?.city?.lastRank ?? legacyAreas.city?.lastRank) || 1;

  const meadowUnlocked = Math.max(1, Math.min(40, rawMeadowUnlocked));
  const meadowLast = Math.max(1, Math.min(meadowUnlocked, rawMeadowLast));
  const oceanUnlocked = Math.max(1, Math.min(80, rawOceanUnlocked));
  const oceanLast = Math.max(1, Math.min(oceanUnlocked, rawOceanLast));
  const candyUnlocked = Math.max(1, Math.min(120, rawCandyUnlocked));
  const candyLast = Math.max(1, Math.min(candyUnlocked, rawCandyLast));
  const cloudUnlocked = Math.max(1, Math.min(160, rawCloudUnlocked));
  const cloudLast = Math.max(1, Math.min(cloudUnlocked, rawCloudLast));
  const cityUnlocked = Math.max(1, Math.min(200, Math.floor(rawCityUnlocked)));
  const cityLast = Math.max(1, Math.min(cityUnlocked, Math.floor(rawCityLast)));

  const inheritedIcon = id === "peep" ? quest.iconBackground : null;
  const iconId = PROFILE_ICON_BACKGROUNDS.some(background => background.id === existing.iconBackground)
    ? existing.iconBackground
    : PROFILE_ICON_BACKGROUNDS.some(background => background.id === inheritedIcon)
      ? inheritedIcon
      : "white";

  const requestedLastArea = existing.lastArea ?? (id === "peep" ? quest.lastArea : null);
  const validAreas = ["meadow", "ocean", "candy", "cloud", "city"];

  quest[id] = {
    ...existing,
    level: Math.max(1, Math.min(999, Math.floor(Number(existing.level) || 1))),
    exp: Math.max(0, Number(existing.exp) || 0),
    iconBackground: iconId,
    lastArea: validAreas.includes(requestedLastArea) ? requestedLastArea : "meadow",
    areas: {
      meadow: { unlockedRank: meadowUnlocked, lastRank: meadowLast },
      ocean: { unlockedRank: oceanUnlocked, lastRank: oceanLast },
      candy: { unlockedRank: candyUnlocked, lastRank: candyLast },
      cloud: { unlockedRank: cloudUnlocked, lastRank: cloudLast },
      city: { unlockedRank: cityUnlocked, lastRank: cityLast }
    },
    clearedAreas: {
      meadow: Boolean(existing.clearedAreas?.meadow || rawMeadowLast >= 40 || rawMeadowUnlocked >= 40),
      // Ocean/Cloud used larger legacy caps. Preserve only true old clears here;
      // new clears are written by Duck Quest itself at 80/160.
      ocean: Boolean(existing.clearedAreas?.ocean || rawOceanLast >= 100 || rawOceanUnlocked >= 100),
      candy: Boolean(existing.clearedAreas?.candy),
      cloud: Boolean(existing.clearedAreas?.cloud || rawCloudLast >= 150 || rawCloudUnlocked >= 150),
      city: Boolean(existing.clearedAreas?.city)
    },
    endless: {
      record: Math.max(0, Math.floor(Number(existing.endless?.record) || 0)),
      checkpoint: Math.max(1, Math.floor(Number(existing.endless?.checkpoint) || 1))
    }
  };

  if (!Array.isArray(quest.iconBackgroundsUnlocked)) quest.iconBackgroundsUnlocked = ["white"];
  quest.iconBackgroundsUnlocked = [...new Set(["white", ...quest.iconBackgroundsUnlocked])]
    .filter(bgId => PROFILE_ICON_BACKGROUNDS.some(background => background.id === bgId));

  // Keep the older Peep mirrors intact for old backups/older code without
  // stripping Candyland or Cloud Garden from the per-character save.
  if (id === "peep") {
    quest.areas = structuredClone(quest.peep.areas);
    quest.lastArea = quest.peep.lastArea;
    quest.unlockedRank = quest.peep.areas.meadow.unlockedRank;
    quest.lastRank = quest.peep.areas.meadow.lastRank;
    quest.iconBackground = quest.peep.iconBackground;
  }

  return quest[id];
}

function rpgLevelForCharacter(characterId){
  if (!save.unlockedCharacters?.includes(characterId) && characterId !== "peep") return 0;
  return normalizeDuckQuestCharacterProgress(characterId).level;
}

function allRpgCharactersHaveLevelData(){
  const ids = Object.keys(CHARACTERS).filter(characterId =>
    characterId === "peep" || save.unlockedCharacters?.includes(characterId)
  );
  return ids.every(characterId => Number.isFinite(Number(normalizeDuckQuestCharacterProgress(characterId).level)));
}

function isAchievementCurrentlyPossible(a){
  if(!a || a.metric === "achievement-completion-rate") return false;

  if(a.metric === "furniture-crafted-different"){
    return Number(a.target) <= maxCurrentlyCraftableFurnitureVariants();
  }

  if(a.metric === "all-oc-rpg-level"){
    return allRpgCharactersHaveLevelData();
  }

  return true;
}

function possibleAchievementInfo(){
  const possible = ACHIEVEMENTS.filter(isAchievementCurrentlyPossible);
  const completed = possible.filter(a => isAchievementCompleted(a.id));
  return { possible, completed };
}

function achievementProgressInfo(a){
  if(!a) return {current:0,target:1,percent:0,complete:false,text:"0 / 1",secondary:""};
  if(a.metric === "all-rooms"){
    const owned = ROOMS.filter(room=>isRoomUnlocked(room.id)).length;
    const complete = Boolean(save.roomExpansion?.unlocked || allCurrentRoomsUnlocked());
    return {current:complete?1:0,target:1,percent:complete?100:Math.min(99,(owned/ROOMS.length)*100),complete,text:`${owned} / ${ROOMS.length} Rooms`,secondary:"Unlock every available room color."};
  }
  if(a.metric === "honk"){
    const p=honkOfApprovalProgress(), r=HONK_OF_APPROVAL_REQUIREMENTS;
    const checks=[p.tasks>=r.tasks,p.bakeryWins>=r.bakeryWins,p.ducks>=r.ducks,p.rooms>=r.rooms,p.furniture>=r.furniture];
    const current=checks.filter(Boolean).length;
    return {current,target:5,percent:(current/5)*100,complete:honkOfApprovalComplete()||isDuckUnlocked("goose"),text:`${current} / 5 goals`,secondary:`Tasks ${Math.min(p.tasks,r.tasks)}/${r.tasks} · Bakery ${Math.min(p.bakeryWins,r.bakeryWins)}/${r.bakeryWins} · Ducks ${Math.min(p.ducks,r.ducks)}/${r.ducks} · Rooms ${Math.min(p.rooms,r.rooms)}/${r.rooms} · Furniture ${Math.min(p.furniture,r.furniture)}/${r.furniture}`};
  }
  if(a.metric === "gold-diversity"){
    const info=completedGoldAchievementInfo();
    return {current:info.count,target:5,percent:Math.min(Math.min(1,info.count/5),Math.min(1,info.categories/4))*100,complete:info.count>=5&&info.categories>=4,text:`${Math.min(info.count,5)} / 5 Gold trophies`,secondary:`${Math.min(info.categories,4)} / 4 different categories`};
  }
  if(a.metric === "all-oc-rpg-level"){
    const target = Math.max(1, Number(a.target) || 1);
    const ids = Object.keys(CHARACTERS);
    const levels = ids.map(id => ({ id, name:CHARACTERS[id].name, level:rpgLevelForCharacter(id) }));
    const reached = levels.filter(entry => entry.level >= target).length;
    const complete = levels.length > 0 && reached === levels.length;
    const minLevel = levels.length ? Math.min(...levels.map(entry => entry.level)) : 0;
    return {
      current:reached,
      target:levels.length,
      percent:levels.length ? (reached/levels.length)*100 : 0,
      complete,
      text:`${reached} / ${levels.length} OCs at Lv. ${target}`,
      secondary:levels.map(entry => `${entry.name} Lv. ${entry.level}`).join(" · ")
    };
  }

  if(a.metric === "achievement-completion-rate"){
    const info = possibleAchievementInfo();
    const possibleCount = info.possible.length;
    const completedCount = info.completed.length;
    const fraction = Math.max(0, Math.min(1, Number(a.target) || 0));
    const needed = fraction >= 1
      ? possibleCount
      : Math.max(1, Math.ceil(possibleCount * fraction));
    const complete = possibleCount > 0 && completedCount >= needed;
    return {
      current:completedCount,
      target:needed,
      percent:needed > 0 ? Math.min(100,(completedCount/needed)*100) : 0,
      complete,
      text:`${Math.min(completedCount,needed)} / ${needed}`,
      secondary:`${completedCount} / ${possibleCount} achievements currently possible`
    };
  }

  const current=achievementMetricValue(a.metric), target=Math.max(1,Number(a.target)||1);
  return {current,target,percent:Math.min(100,(current/target)*100),complete:current>=target,text:`${Math.min(current,target).toLocaleString()} / ${target.toLocaleString()}`,secondary:""};
}

function recordCoinsEarned(amount) {
  const earned = Math.max(0, Number(amount) || 0);
  if (!earned) return;
  if (!save.stats || typeof save.stats !== "object") save.stats = structuredClone(DEFAULT_SAVE.stats);
  save.stats.coinsEarnedTotal = Math.max(0, Number(save.stats.coinsEarnedTotal) || 0) + earned;
}

function applyAchievementReward(a){
  if(!a || isAchievementRewarded(a.id)) return false;
  const reward=a.reward||{type:"none",label:"Trophy"};
  if(reward.type === "coins") {
    const earned = Math.max(0,Number(reward.amount)||0);
    save.coins += earned;
    recordCoinsEarned(earned);
  }
  else if(reward.type === "duck" && reward.duckId) unlockDuck(reward.duckId,{notify:false,persistNow:false,skipMilestoneCheck:true,skipAchievementCheck:true});
  else if(reward.type === "room-expansion") evaluateRoomToGrow({notify:false});
  save.achievements.rewarded.push(a.id);
  return true;
}

function showNextAchievementUnlock(){
  clearTimeout(achievementUnlockTimer);
  const a=achievementUnlockQueue.shift();
  if(!a){ achievementUnlockToast.classList.add("hidden"); return; }
  achievementUnlockTrophy.src=ACHIEVEMENT_TROPHIES[a.tier];
  achievementUnlockTrophy.alt="";
  achievementUnlockTitle.textContent=a.title;
  achievementUnlockReward.textContent=`Reward: ${a.reward?.label||"Trophy"}`;
  achievementUnlockToast.classList.remove("hidden");
  requestAnimationFrame(()=>achievementUnlockToast.classList.add("show"));
  achievementUnlockTimer=setTimeout(()=>{
    achievementUnlockToast.classList.remove("show");
    setTimeout(()=>{ achievementUnlockToast.classList.add("hidden"); showNextAchievementUnlock(); },260);
  },2600);
}
function queueAchievementUnlocks(list){
  const fresh=list.filter(Boolean); if(!fresh.length)return;
  achievementUnlockQueue.push(...fresh);
  if(achievementUnlockToast.classList.contains("hidden")) showNextAchievementUnlock();
}

function evaluateAchievements(options={}){
  if(achievementEvaluationInProgress) return [];
  achievementEvaluationInProgress=true;
  normalizeAchievementState();
  const unlockedNow=[];
  try{
    let changed=true;
    while(changed){
      changed=false;
      for(const a of ACHIEVEMENTS){
        if(isAchievementCompleted(a.id)) continue;
        if(!achievementProgressInfo(a).complete) continue;
        save.achievements.completed.push(a.id);
        save.achievements.completedAt[a.id]=new Date().toISOString();
        applyAchievementReward(a);
        unlockedNow.push(a);
        changed=true;
      }
    }
    if(unlockedNow.length){
      persist();
      coinCount.textContent=save.coins.toLocaleString();
      if(!achievementsPanel.classList.contains("hidden")) renderAchievements();
    }
  } finally { achievementEvaluationInProgress=false; }
  if(options.notify !== false && unlockedNow.length) queueAchievementUnlocks(unlockedNow);
  return unlockedNow;
}

function achievementEntriesForTab(){ return currentAchievementTab === "all" ? ACHIEVEMENTS : ACHIEVEMENTS.filter(a=>a.category===currentAchievementTab); }
function closeAchievementDetail(){ selectedAchievementId=null; achievementDetailSheet.classList.add("hidden"); achievementDetailSheet.setAttribute("aria-hidden","true"); }
function openAchievementDetail(id){
  const a=ACHIEVEMENT_BY_ID[id]; if(!a)return;
  selectedAchievementId=id;
  const completed=isAchievementCompleted(id), p=achievementProgressInfo(a);
  achievementDetailTrophy.src=ACHIEVEMENT_TROPHIES[a.tier]; achievementDetailTrophy.alt=""; achievementDetailTrophy.classList.toggle("locked",!completed);
  achievementDetailLock.classList.toggle("hidden",completed);
  achievementDetailTier.textContent=ACHIEVEMENT_TIER_LABELS[a.tier]; achievementDetailTier.dataset.tier=a.tier;
  achievementDetailTitle.textContent=a.title; achievementDetailDescription.textContent=a.description;
  achievementDetailProgressText.textContent=p.text; achievementDetailProgressFill.style.width=`${p.percent}%`;
  achievementDetailSecondary.textContent=p.secondary; achievementDetailSecondary.classList.toggle("hidden",!p.secondary);
  achievementDetailReward.textContent=a.reward?.label||"Trophy";
  achievementDetailState.textContent=completed?"✓ Completed! Trophy earned.":"Keep going! ♡"; achievementDetailState.classList.toggle("completed",completed);
  achievementDetailSheet.classList.remove("hidden"); achievementDetailSheet.setAttribute("aria-hidden","false");
}
function renderAchievements(){
  normalizeAchievementState();
  const done=ACHIEVEMENTS.filter(a=>isAchievementCompleted(a.id)).length;
  achievementCompletedCount.textContent=`${done} / ${ACHIEVEMENTS.length}`; achievementSummaryFill.style.width=`${(done/ACHIEVEMENTS.length)*100}%`;
  document.querySelectorAll("[data-achievement-tab]").forEach(b=>{const active=b.dataset.achievementTab===currentAchievementTab;b.classList.toggle("active",active);b.setAttribute("aria-selected",String(active));});

  const showingDuckTrophies=currentAchievementTab==="duck-trophies";
  achievementsGrid.classList.toggle("hidden",showingDuckTrophies);
  duckTrophyCase?.classList.toggle("hidden",!showingDuckTrophies);
  if(showingDuckTrophies){
    renderGachaTrophies();
    return;
  }

  achievementsGrid.innerHTML="";
  for(const a of achievementEntriesForTab()){
    const completed=isAchievementCompleted(a.id), p=achievementProgressInfo(a);
    const button=document.createElement("button"); button.type="button"; button.className=`achievement-card${completed?" completed":" locked"}`;
    const wrap=document.createElement("div"); wrap.className="achievement-card-trophy-wrap";
    const trophy=document.createElement("img"); trophy.className="achievement-card-trophy"; trophy.src=ACHIEVEMENT_TROPHIES[a.tier]; trophy.alt=""; trophy.loading="lazy"; if(!completed)trophy.classList.add("locked");
    const lock=document.createElement("span"); lock.className=`achievement-card-lock${completed?" hidden":""}`; lock.textContent="🔒"; lock.setAttribute("aria-hidden","true"); wrap.append(trophy,lock);
    const copy=document.createElement("div"); copy.className="achievement-card-copy";
    const tier=document.createElement("span"); tier.className="achievement-card-tier"; tier.dataset.tier=a.tier; tier.textContent=ACHIEVEMENT_TIER_LABELS[a.tier];
    const title=document.createElement("strong"); title.textContent=a.title;
    const pt=document.createElement("small"); pt.textContent=completed?"Completed ✓":p.text;
    const bar=document.createElement("div"); bar.className="achievement-card-progress"; const fill=document.createElement("span"); fill.style.width=`${p.percent}%`; bar.append(fill);
    copy.append(tier,title,pt,bar); button.append(wrap,copy); button.addEventListener("click",()=>openAchievementDetail(a.id)); achievementsGrid.append(button);
  }
}
function openAchievements(){
  evaluateAchievements({notify:false});
  closeCloset(); closeCraftSheet(); crafterPanel.classList.add("hidden"); closeDuckDetail(); duckipediaPanel.classList.add("hidden"); closeInventoryItem(); inventoryPanel.classList.add("hidden"); closeShopItem(); shopPanel.classList.add("hidden"); clearDailyTimer(); dailiesPanel.classList.add("hidden"); statusPanel.classList.add("hidden"); profilesPanel.classList.add("hidden"); tasksPanel.classList.add("hidden"); taskFormPanel.classList.add("hidden"); bookPanel.classList.add("hidden");
  currentAchievementTab="all"; closeAchievementDetail(); achievementsPanel.classList.remove("hidden"); renderAchievements();
}
function closeAchievementsToBook(){ closeAchievementDetail(); achievementsPanel.classList.add("hidden"); bookPanel.classList.remove("hidden"); }
function closeAchievementsAll(){ closeAchievementDetail(); achievementsPanel.classList.add("hidden"); bookPanel.classList.add("hidden"); }

const ROOM_STAGE_BACKGROUNDS = Object.freeze({
  cream: "#c59668",
  green: "#b08f6a",
  blue: "#c0a78f",
  purple: "#c0ada0",
  peach: "#bf946f",
  pink: "#c48f79",
  "dark-purple": "#6a5550",
  "cotton-candy": "#786569",
  "chocolate-brown": "#765742"
});

function applyRoomStageBackground(roomId = currentDisplayedRoomId()) {
  if (!stage) return;
  stage.style.background = ROOM_STAGE_BACKGROUNDS[roomId] || "#c0a78f";
}

function syncRoomStageBackgroundFromImage(roomId = currentDisplayedRoomId()) {
  if (!stage || !roomImage) return;
  applyRoomStageBackground(roomId);

  const sampleFloor = () => {
    try {
      const width = roomImage.naturalWidth || 0;
      const height = roomImage.naturalHeight || 0;
      if (!width || !height) return;

      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      // The lower ~8% of every room background is a flat floor color.
      // Sampling the source artwork itself guarantees the tall-screen extension
      // is the exact same shade, even for future room colors.
      const sampleX = Math.max(0, Math.min(width - 1, Math.round(width * 0.50)));
      const sampleY = Math.max(0, Math.min(height - 1, Math.round(height * 0.96)));
      ctx.drawImage(roomImage, sampleX, sampleY, 1, 1, 0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      if (a > 0) stage.style.background = `rgb(${r}, ${g}, ${b})`;
    } catch (_) {
      // Keep the room-specific fallback color if sampling is unavailable.
    }
  };

  if (roomImage.complete && roomImage.naturalWidth) {
    requestAnimationFrame(sampleFloor);
  } else {
    roomImage.addEventListener("load", sampleFloor, { once: true });
  }
}

function renderRoom() {
  normalizeRoomExpansion();
  normalizeRoomWallpaperState();

  const roomId = currentDisplayedRoomId();
  const room = ROOMS.find(r => r.id === roomId) || ROOMS[0];
  const wallpaper = currentDisplayedWallpaper();

  if (roomImage.getAttribute("src") !== room.file) roomImage.src = room.file;
  syncRoomStageBackgroundFromImage(room.id);
  roomImage.alt = wallpaper
    ? `${room.name} room with ${wallpaper.name} wallpaper`
    : `${room.name} room`;

  updateRoomPickerButtonDisplay();
  applyCurrentRoomWallpaper();

  coinCount.textContent = save.coins;
  renderRoomFurniture();
  renderDuckPlacements();
  renderRoomWingToggle();

  if (currentRoomView === "wing") renderWingDuckShelf();
}

function getEquippedAssetIds() {
  const outfit = getCharacterOutfit("peep");
  const ids = ["base"];

  ids.push(outfit.hair, "bangs");

  // A one-piece dress replaces the regular top + skirt while equipped.
  // The saved top/skirt remain remembered and return when the dress is removed.
  if (outfit.dress) ids.push(outfit.dress);
  else ids.push(outfit.top, outfit.bottom);

  // Full-leg stockings replace Peep's separate left/right socks while equipped.
  if (outfit.legwear) ids.push(outfit.legwear);
  else {
    if (outfit.leftSock) ids.push(outfit.leftSock);
    if (outfit.rightSock) ids.push(outfit.rightSock);
  }
  if (outfit.shoes) ids.push(outfit.shoes);
  if (outfit.ears) ids.push(outfit.ears);
  if (outfit.tail) ids.push(outfit.tail);
  ids.push(...(Array.isArray(outfit.extras) ? outfit.extras : []));

  ids.push(currentExpression);
  return ids.filter(Boolean);
}

function getMikoEquippedAssetIds() {
  const outfit = getCharacterOutfit("miko");
  const ids = [outfit.hair || "hair-main", "base"];

  // Shirt and outer layer are independent. This allows Button Shirt only,
  // Hoodie/Sweater only, or either outer layer over the Button Shirt.
  if (outfit.outer === "top-hoodie") ids.push("hoodie-back");
  if (outfit.bottom) ids.push(outfit.bottom);
  if (outfit.shirt === "top-button") ids.push("top-button");
  else if (outfit.shirt === "shirt-blouse") ids.push("shirt-blouse");
  else if (outfit.shirt === "top-big-shirt") ids.push("top-big-shirt");
  else if (outfit.shirt === "westley-top") ids.push("westley-top");
  else if (outfit.shirt === "quin-shirt") ids.push("quin-shirt");
  else if (outfit.shirt === "circe-tank-top") ids.push("circe-tank-top");
  else if (outfit.shirt === "yuzuru-shirt") ids.push("yuzuru-shirt");
  else if (outfit.shirt === "kiri-top") ids.push("kiri-top");
  else if (outfit.shirt === "luka-shirt") ids.push("luka-shirt");
  else if (outfit.shirt === "cybil-shirt") ids.push("cybil-shirt", "cybil-vest");
  else if (outfit.shirt === "nico-shirt") ids.push("nico-shirt");
  else if (outfit.shirt === "nene-shirt") ids.push("nene-shirt");
  else if (outfit.shirt === "jenson-top") ids.push("jenson-top");

  // Special Extras (like Belt) sit over shirts and bottoms, but stay under any
  // outer Layers like the Hoodie, Big Shirt, Sweater, or Black Blazer.
  if (Array.isArray(outfit.extras) && outfit.extras.includes("belt")) ids.push("belt");

  if (outfit.outer) ids.push(outfit.outer);

  // The raised arm stays independent. Each equipped clothing layer adds
  // only the sleeve that belongs to it, preserving the correct stack.
  ids.push("arm-base");
  if (outfit.shirt === "top-button") ids.push("top-button-sleeve");
  else if (outfit.shirt === "kiri-top") ids.push("kiri-sleeve");
  else if (outfit.shirt === "cybil-shirt") ids.push("cybil-sleeve");
  else if (outfit.shirt === "nene-shirt") ids.push("nene-shirt-sleeve");
  if (outfit.outer === "top-hoodie") ids.push("top-hoodie-sleeve");
  else if (outfit.outer === "top-sweater") ids.push("top-sweater-sleeve");
  else if (outfit.outer === "outer-black-blazer") ids.push("outer-black-blazer-arm");
  else if (outfit.outer === "lukio-hoodie") ids.push("lukio-sleeve");
  else if (outfit.outer === "shino-sweater") ids.push("shino-sleeve");
  else if (outfit.outer === "hibiki-coat") ids.push("hibiki-back-coat", "hibiki-shirt", "hibiki-coat-sleeve");
  else if (outfit.outer === "devlin-vest") ids.push("devlin-shirt", "devlin-bangs-pinned");
  else if (outfit.outer === "westley-jacket") ids.push("westley-sleeve");
  else if (outfit.outer === "circe-sweater") ids.push("circe-sleeve");
  else if (outfit.outer === "quin-jacket") ids.push("quin-back-jacket", "quin-sleeve");
  else if (outfit.outer === "midori-suit") ids.push("midori-sleeve");
  else if (outfit.outer === "nico-jacket") ids.push("nico-sleeve");
  else if (outfit.outer === "nene-sweater") ids.push("nene-sweater-sleeve");
  else if (outfit.outer === "moriko-hoodie") ids.push("moriko-sleeve");

  // Socks sit below any equipped shoes. Belt is already inserted earlier so it
  // stays under outer Layers but still above shirts and bottoms.
  if (outfit.socks) ids.push(outfit.socks);
  if (outfit.shoes) ids.push(outfit.shoes);
  ids.push(...(Array.isArray(outfit.extras) ? outfit.extras.filter(id => id !== "belt") : []));
  ids.push(currentExpression, outfit.bangsStyle || "bangs");

  return ids.filter(Boolean);
}

function getIoEquippedAssetIds() {
  const outfit = getCharacterOutfit("io");
  const ids = [outfit.hair, outfit.backBow, "base"];
  if (outfit.leftSock) ids.push(outfit.leftSock);
  if (outfit.rightSock) ids.push(outfit.rightSock);
  if (outfit.shoes) ids.push(outfit.shoes);
  if (outfit.dress) ids.push(outfit.dress);
  else ids.push(outfit.bottom, outfit.top);
  ids.push(...(Array.isArray(outfit.extras) ? outfit.extras : []));
  ids.push(currentExpression, "bangs");
  return ids.filter(Boolean);
}

function getMihoEquippedAssetIds() {
  const outfit = getCharacterOutfit("miho");
  const ids = [outfit.backBow, outfit.hair, outfit.headBow, "base"];
  if (outfit.legwear) ids.push(outfit.legwear);
  if (outfit.shoes) ids.push(outfit.shoes);
  if (outfit.bottom && !outfit.dress) ids.push(outfit.bottom);
  if (outfit.dress) ids.push(outfit.dress);
  else if (outfit.top) ids.push(outfit.top);
  if (outfit.outer) ids.push(outfit.outer);
  ids.push(...(Array.isArray(outfit.extras) ? outfit.extras : []));
  ids.push(currentExpression, outfit.bangsStyle === null ? null : (outfit.bangsStyle || "bangs"));
  return ids.filter(Boolean).filter(id => !id.startsWith("look-") || isClosetAssetUnlocked(id, "miho"));
}

function getAnnikaEquippedAssetIds() {
  const outfit = getCharacterOutfit("annika");
  const ids = [];
  if (outfit.circusBackBow) ids.push(outfit.circusBackBow);
  if (outfit.backHairBow) ids.push(outfit.backHairBow);
  if (outfit.backPigtails) ids.push(outfit.backPigtails);
  if (outfit.schoolBuns) ids.push(outfit.schoolBuns);
  ids.push(outfit.hair);
  if (outfit.headBow) ids.push(outfit.headBow);
  ids.push("base");
  if (outfit.legwear) ids.push(outfit.legwear);
  if (outfit.shoes) ids.push(outfit.shoes);
  if (outfit.bottom) ids.push(outfit.bottom);
  ids.push(...(Array.isArray(outfit.shirts) ? outfit.shirts : []));
  if (outfit.dress) ids.push(outfit.dress);
  if (outfit.outer) ids.push(outfit.outer);
  ids.push(...(Array.isArray(outfit.extras) ? outfit.extras : []));
  ids.push(currentExpression, "bangs");
  return ids.filter(Boolean);
}

function getCurrentCharacter() {
  return CHARACTERS[save.selectedCharacter] || CHARACTERS.peep;
}

function getCharacterAssetIds(characterId = save.selectedCharacter) {
  const character = CHARACTERS[characterId] || CHARACTERS.peep;
  if (character.id === "miko") return getMikoEquippedAssetIds();
  if (character.id === "io") return getIoEquippedAssetIds();
  if (character.id === "miho") return getMihoEquippedAssetIds();
  if (character.id === "annika") return getAnnikaEquippedAssetIds();
  if (character.id === "shiyu") return getShiyuEquippedAssetIds();
  if (character.id === "angel") return getAngelEquippedAssetIds();
  if (character.id === "momoko") return getMomokoEquippedAssetIds();
  return getEquippedAssetIds();
}

function getCurrentCharacterAssetIds() {
  return getCharacterAssetIds(save.selectedCharacter);
}

function getRenderOrderedAssets(characterId = save.selectedCharacter) {
  const character = CHARACTERS[characterId] || CHARACTERS.peep;
  const assetMap = getCharacterAssetMap(character.id);
  const equipped = getCharacterAssetIds(character.id)
    .map(id => ({ id, ...(assetMap[id] || {}) }))
    .filter(asset => asset.file);

  if (character.id === "peep") {
    const peepOrder = [
      "tail-cow", "tail-bunny",
      "large-back-bow", "bow-white",
      // Beret should sit behind all of Peep's hair.
      "beret",
      "hair-short", "hair-low-pigtails", "hair-ponytail", "hair-long-pigtails", "hair-jellyfish",
      "base",
      "sock-left-blue", "sock-right-blue", "sock-left-rainbow", "sock-right-rainbow", "legwear-white-lace",
      "leg-bandage",
      "bottom-fluffy", "bottom-pleated", "dress-white",
      "top-shirt", "top-sweater",
      "jacket", "cardigan-white",
      "shoes-loafer", "shoes-sneaker", "shoes-white-mary-jane",
      "collar",
      "expression-neutral", "expression-happy", "expression-sad", "expression-shocked", "expression-mad",
      "cow-ears", "cat-ears", "horns",
      "bangs",
      "cheek-bandage",
      "left-bow", "right-bow", "hair-side-ribbon"
    ];
    const orderMap = new Map(peepOrder.map((id, index) => [id, index]));

    return equipped.sort((a, b) => {
      const aOrder = orderMap.has(a.id) ? orderMap.get(a.id) : 1000 + (Number(a.z) || 0);
      const bOrder = orderMap.has(b.id) ? orderMap.get(b.id) : 1000 + (Number(b.z) || 0);
      if (aOrder !== bOrder) return aOrder - bOrder;
      return (Number(a.z) || 0) - (Number(b.z) || 0);
    });
  }

  if (character.id === "shiyu" || character.id === "angel" || character.id === "momoko") return equipped.sort((a,b)=>(Number(a.z)||0)-(Number(b.z)||0));

  if (character.id === "miho") {
    return equipped.sort((a,b) => (Number(a.z)||0) - (Number(b.z)||0));
  }

  if (character.id === "annika") {
    const annikaBackToFront = [
      // Both back bows may be equipped together. Back Hair Bow stays furthest back,
      // while Circus Back Bow is drawn IN FRONT of Long Hair/Ponytail so it stays visible.
      "back-hair-ribbon", "annika-casual-bow",
      "annika-date-pigtails", "annika-school-buns", "hair-long", "hair-ponytail",
      "back-bow-circus",
      // High Hair Bow sits behind Annika's body/expression/bangs as requested.
      "headbow-small",
      "base",
      "legwear-black", "legwear-bow-left", "legwear-bow-right", "legwear-bow-both", "legwear-circus", "annika-lingerie-stockings", "annika-date-stockings", "annika-school-socks",
      "shoes-sneakers", "shoes-booties", "shoes-folded-booties", "annika-date-heels", "annika-casual-shoes", "annika-school-sneakers",
      "bottom-shorts", "annika-lingerie-bottoms",
      // Shirts can sit under Annika's leotard. Sheer stays furthest back,
      // then Collared Shirt, then the leotard, then any outer layers.
      "shirt-sheer", "shirt-collared",
      "dress-leotard", "annika-lingerie-babydoll", "annika-casual-dress", "annika-school-uniform",
      "outer-sweater", "outer-bow-sweater", "annika-date-sweater", "annika-school-hoodie",
      "annika-date-skirt",
      "scarf", "neck-bow", "annika-date-necklace",
      "expression-neutral", "expression-happy", "expression-sad", "expression-shocked", "expression-mad",
      "bangs"
    ];
    const orderMap = new Map(annikaBackToFront.map((id, index) => [id, index]));
    return equipped.sort((a, b) => {
      const aOrder = orderMap.has(a.id) ? orderMap.get(a.id) : 1000 + (Number(a.z) || 0);
      const bOrder = orderMap.has(b.id) ? orderMap.get(b.id) : 1000 + (Number(b.z) || 0);
      if (aOrder !== bOrder) return aOrder - bOrder;
      return (Number(a.z) || 0) - (Number(b.z) || 0);
    });
  }

  return equipped.sort((a, b) => (Number(a.z) || 0) - (Number(b.z) || 0));
}

// v24.367: force a fresh request for the two replacement Miho expressions.
function characterAssetFreshUrl(characterId, filename, path) {
  const isReplacement=characterId==='miho' && /^(Miho-neutral|Miho-angry)\.webp$/i.test(String(filename||'').split('/').pop());
  return isReplacement ? `${path}?v=24.367` : path;
}

function renderCharacterInto(container, characterId = save.selectedCharacter) {
  container.innerHTML = "";

  const character = CHARACTERS[characterId] || CHARACTERS.peep;
  const isShiyuProfile = character.id==="shiyu" && (container.classList.contains("profile-avatar") || container === profileDetailAvatar);
  const equipped = getRenderOrderedAssets(character.id).filter(asset=>!isShiyuProfile || (asset.id!=="face-shadow" && !asset.id.startsWith("expression-") || asset.id==="expression-neutral"));
  if(isShiyuProfile && !equipped.some(asset=>asset.id==="expression-neutral"))equipped.push({id:"expression-neutral",...SHIYU_ASSETS["expression-neutral"]});
  equipped.sort((a,b)=>(Number(a.z)||0)-(Number(b.z)||0));

  for (const [index, asset] of equipped.entries()) {
    const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "eager";
    img.fetchPriority = index < 4 ? "high" : "auto";
    img.src = characterAssetFreshUrl(character.id, asset.file, `${character.assetFolder}${asset.file}`);
    img.alt = "";
    img.style.setProperty("--z", asset.z);
    img.style.zIndex = String(index + 1);
    img.dataset.asset = asset.id;
    if (character.id === "io" && asset.id === "crown") img.style.transform = "translateY(0.25%)";
    if (asset.id.startsWith("expression-")) img.dataset.expressionLayer = "true";
    img.style.zIndex=String(index*3+1);
    container.append(img);
    if(asset.id === "city-crown"){
      const heartColor=save.cityCrownHeartColors?.[character.id]||"#ed78a4";
      const tint=document.createElement("span");
      tint.className="peep-layer";
      tint.dataset.asset="city-crown-heart";
      tint.style.zIndex=String(index*3+2);
      tint.style.backgroundColor=heartColor;
      tint.style.webkitMaskImage='url("duck-quest/assets/backgrounds/city/crown-heart-color.png")';
      tint.style.maskImage=tint.style.webkitMaskImage;
      tint.style.webkitMaskRepeat="no-repeat";tint.style.maskRepeat="no-repeat";
      tint.style.webkitMaskSize="100% 100%";tint.style.maskSize="100% 100%";
      container.append(tint);
      const lines=document.createElement("img");
      lines.className="peep-layer";
      lines.dataset.asset="city-crown-heart-lines";
      lines.src="duck-quest/assets/backgrounds/city/crown-heart-lines.png";
      lines.alt="";lines.style.zIndex=String(index*3+3);
      container.append(lines);
    }
  }
}

function renderCurrentCharacterInto(container) {
  renderCharacterInto(container, save.selectedCharacter);
}

function renderPeep() {
  if (stage) stage.dataset.characterId = save.selectedCharacter;
  renderCurrentCharacterInto(peepLayers);
  peepLayers.querySelectorAll("img").forEach(img => img.classList.add("peep-layer"));
  renderDuckPlacements();
  scheduleNonCriticalWarmup(() => warmCharacterAssets(save.selectedCharacter), 50);
}

const peepImageCache = new Map();
const MAX_WARM_IMAGES = 24;

function warmImage(src) {
  if (!src || peepImageCache.has(src)) return;
  const img = new Image();
  img.decoding = "async";
  img.src = src;
  peepImageCache.set(src, img);
  // Browsers cache fetched images themselves; don't keep the entire closet
  // pinned as decoded Image objects in the Home Hub's memory.
  while (peepImageCache.size > MAX_WARM_IMAGES) {
    peepImageCache.delete(peepImageCache.keys().next().value);
  }
}

function scheduleNonCriticalWarmup(callback, delay = 0) {
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(() => window.setTimeout(callback, delay), { timeout: 1200 });
  } else {
    window.setTimeout(callback, 250 + delay);
  }
}

function warmCharacterAssets(characterId) {
  const character = CHARACTERS[characterId];
  if (!character) return;
  const assetMap = getCharacterAssetMap(characterId);
  const filenames = new Set();

  // Warm the character's current visible look so swapping tabs/poses feels faster.
  for (const assetId of getCharacterAssetIds(characterId)) {
    const asset = assetMap[assetId];
    if (asset?.file) filenames.add(`${character.assetFolder}${asset.file}`);
  }

  // Other hair styles are loaded only after the closet is opened.
  // Warming them on every Home Hub redraw wastes bandwidth and mobile RAM.

  // Keep reactions feeling snappy without warming the full closet.
  for (const [assetId, asset] of Object.entries(assetMap)) {
    if (assetId.startsWith("expression-") && asset?.file) {
      filenames.add(`${character.assetFolder}${asset.file}`);
    }
  }

  const headDuckId = currentHeadDuckId(characterId);
  if (headDuckId && DUCKS[headDuckId]?.file) filenames.add(DUCKS[headDuckId].file);

  filenames.forEach(warmImage);
}

// Warm a few alternate hairs in the background *after* the closet is opened.
// The remaining options still load normally when selected.
function warmClosetHairAssets(characterId) {
  const character = CHARACTERS[characterId];
  if (!character) return;
  const assetMap = getCharacterAssetMap(characterId);
  const urls = [];
  for (const group of getCharacterCloset(characterId)) {
    if (group?.type !== "hair") continue;
    for (const assetId of group.options || []) {
      const asset = assetMap[assetId];
      if (asset?.file) urls.push(`${character.assetFolder}${asset.file}`);
    }
  }
  const choices = [...new Set(urls)].slice(0, 12);
  const enqueue = (index = 0) => {
    if (index >= choices.length || closetPanel.classList.contains('hidden') ||
        save.selectedCharacter !== characterId) return;
    choices.slice(index, index + 2).forEach(warmImage);
    scheduleNonCriticalWarmup(() => enqueue(index + 2), 100);
  };
  scheduleNonCriticalWarmup(() => enqueue(), 100);
}

function warmStartupAssets() {
  [
    "./assets/ui/book-room.webp",
    "./assets/ui/book-icon.webp",
    "./assets/ui/mirror.webp",
    "./assets/ui/pink-coin.webp"
  ].forEach(warmImage);

  const roomStyle = ROOMS.find(option => option.id === save.room);
  if (roomStyle?.file) warmImage(roomStyle.file);

  warmCharacterAssets(save.selectedCharacter);

  const floorDuckId = currentFloorDuckId(save.room);
  if (floorDuckId && DUCKS[floorDuckId]?.file) warmImage(DUCKS[floorDuckId].file);
}

function updateExpressionLayer(assetId) {
  const character = getCurrentCharacter();
  const asset = getCharacterAssetMap(character.id)[assetId];
  if (!asset?.file) return;

  let layer = peepLayers.querySelector('[data-expression-layer="true"]');
  if (!layer) {
    renderPeep();
    layer = peepLayers.querySelector('[data-expression-layer="true"]');
  }
  if (!layer) return;

  const src = characterAssetFreshUrl(character.id, asset.file, `${character.assetFolder}${asset.file}`);
  layer.dataset.asset = assetId;
  layer.src = src;
  layer.style.setProperty("--z", asset.z);

  const statusLayer = statusPeepPreview?.querySelector('[data-expression-layer="true"]');
  if (statusLayer) {
    statusLayer.dataset.asset = assetId;
    statusLayer.src = src;
    statusLayer.style.setProperty("--z", asset.z);
  }
}

function setExpression(assetId, duration = 0, onDone = null) {
  clearTimeout(reactionTimer);
  currentExpression = assetId;
  updateExpressionLayer(assetId);

  if (duration > 0) {
    reactionTimer = setTimeout(() => {
      currentExpression = "expression-neutral";
      updateExpressionLayer("expression-neutral");
      if (onDone) onDone();
    }, duration);
  }
}

function pokePeep() {
  if (pokeLocked) return;
  if(save.selectedCharacter==="angel") {
    const now=Date.now(); pokeTimes=pokeTimes.filter(t=>now-t<=3000);pokeTimes.push(now);
    save.peepPokes=(save.peepPokes||0)+1;persist();clearTimeout(reactionTimer);
    const gasp=pokeTimes.length>=5;if(gasp){pokeTimes=[];pokeLocked=true;}
    currentExpression=gasp?'expression-shocked':'expression-happy';renderPeep();
    reactionTimer=setTimeout(()=>{currentExpression='expression-neutral';pokeLocked=false;if(save.selectedCharacter==='angel')renderPeep()},1200);
    return;
  }
  if(save.selectedCharacter==="shiyu") {
    // v24.408: Neutral by default; happy for a normal tap. 5 fast taps
    // provoke Angry + Shadow, replaced by Neutral + Shadow from level 50.
    const now=Date.now();
    pokeTimes=pokeTimes.filter(time=>now-time<=3000);
    pokeTimes.push(now);
    save.peepPokes=(save.peepPokes||0)+1;
    persist();
    clearTimeout(reactionTimer);
    const tooMany=pokeTimes.length>=5;
    const affection=Number(getCharacterHappinessInfo("shiyu")?.level||1);
    if(tooMany){pokeTimes=[];pokeLocked=true;}
    shiyuFaceShadowActive=tooMany;
    currentExpression=tooMany ? (affection>=50?"expression-neutral":"expression-mad") : "expression-happy";
    renderPeep();
    reactionTimer=setTimeout(()=>{
      shiyuFaceShadowActive=false;
      currentExpression="expression-neutral";
      pokeLocked=false;
      if(save.selectedCharacter==="shiyu")renderPeep();
    },1200);
    return;
  }

  const now = Date.now();
  pokeTimes = pokeTimes.filter(time => now - time <= 3000);
  pokeTimes.push(now);
  save.peepPokes = (save.peepPokes || 0) + 1;
  persist();

  // Same quick-poke rhythm as the prior hub. Io has her own annoyed poke
  // expression; the other OCs still react happily to a normal poke.
  // 5 quick accepted pokes = mad for 3 s and extra pokes are ignored until done.
  if (pokeTimes.length >= 5) {
    pokeTimes = [];
    pokeLocked = true;
    setExpression("expression-mad", 3000, () => { pokeLocked = false; });
    return;
  }

  const pokeExpression = getCurrentCharacter().id === "io"
    ? "expression-annoyed"
    : "expression-happy";
  setExpression(pokeExpression, 1500);
}

function renderRoomPicker() {
  normalizeRoomWallpaperState();
  roomPicker.innerHTML = "";
  const currentRoomId = currentDisplayedRoomId();
  const currentWallpaperId = currentDisplayedWallpaperId();

  const clearButton = document.createElement("button");
  clearButton.type = "button";
  clearButton.className = "room-choice wallpaper-choice base-wallpaper-choice";
  clearButton.setAttribute("aria-current", String(!currentWallpaperId));
  clearButton.setAttribute("aria-label", "No special wallpaper");
  clearButton.title = "No Special Wallpaper";
  const clearSwatch = document.createElement("span");
  clearSwatch.className = "room-swatch wallpaper-swatch";
  applyWallpaperPreviewStyle(clearSwatch, null);
  clearButton.append(clearSwatch);
  clearButton.addEventListener("click", () => {
    setCharacterWallpaperId(null);
    persist();
    renderRoom();
    renderRoomPicker();
    closeRoomPicker();
  });
  roomPicker.append(clearButton);

  for (const room of ROOMS) {
    const unlocked = save.unlockedRooms.includes(room.id) || room.unlocked;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `room-choice${unlocked ? "" : " locked"}`;
    button.setAttribute("aria-current", String(!currentWallpaperId && currentRoomId === room.id));
    button.setAttribute("aria-label", `${room.name}${unlocked ? "" : ", locked"}`);
    button.title = room.name;

    const swatch = document.createElement("span");
    swatch.className = "room-swatch";
    swatch.style.setProperty("--swatch", room.swatch);
    swatch.style.background = room.swatch;
    button.append(swatch);

    if (!unlocked) {
      const lock = document.createElement("span");
      lock.className = "lock-badge";
      lock.textContent = "🔒";
      lock.setAttribute("aria-hidden", "true");
      button.append(lock);
    }

    button.addEventListener("click", () => {
      if (!unlocked) {
        showToast("Locked — unlock this room from the Shop for 350 Pink Coins!");
        return;
      }
      if (currentRoomView === "wing" && save.roomExpansion?.unlocked) {
        currentRoomExpansionState().accentRoom = room.id;
      } else {
        setCharacterRoomId(room.id);
      }
      persist();
      renderRoom();
      renderRoomPicker();
      closeRoomPicker();
    });
    roomPicker.append(button);
  }

  for (const wallpaper of WALLPAPERS) {
    const unlocked = isWallpaperUnlocked(wallpaper.id);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `room-choice wallpaper-choice${unlocked ? "" : " locked"}`;
    button.setAttribute("aria-current", String(currentWallpaperId === wallpaper.id));
    button.setAttribute("aria-label", `${wallpaper.name}${unlocked ? "" : ", locked"}`);
    button.title = `${wallpaper.name}${wallpaper.source === "quest" ? " • Duck Quest" : ""}`;

    const swatch = document.createElement("span");
    swatch.className = "room-swatch wallpaper-swatch";
    applyWallpaperPreviewStyle(swatch, wallpaper);
    button.append(swatch);

    if (!unlocked) {
      const lock = document.createElement("span");
      lock.className = "lock-badge";
      lock.textContent = "🔒";
      lock.setAttribute("aria-hidden", "true");
      button.append(lock);
    }

    button.addEventListener("click", () => {
      if (!unlocked) {
        showToast(wallpaper.source === "quest"
          ? "Locked — find this special wallpaper in Duck Quest!"
          : `Locked — unlock this wallpaper in the Shop for ${wallpaper.price} Pink Coins!`);
        return;
      }
      setCharacterWallpaperId(wallpaper.id);
      persist();
      renderRoom();
      renderRoomPicker();
      closeRoomPicker();
    });
    roomPicker.append(button);
  }

  updateRoomPickerButtonDisplay();
}

function closeRoomPicker() {
  roomPicker.classList.add("hidden");
  roomPickerButton.setAttribute("aria-expanded", "false");
}

function renderClosetCategoryMenu() {
  const closetGroups = getCharacterCloset(save.selectedCharacter);
  if (!closetGroups.some(group => group.id === currentClosetTab)) currentClosetTab = closetGroups[0]?.id || "hair";

  closetCategoryMenu.innerHTML = "";
  for (const group of closetGroups) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = group.label;
    if (group.id === currentClosetTab) button.classList.add("active");
    button.addEventListener("click", () => {
      currentClosetTab = group.id;
      openSockStyleId = null;
      removeSockPopover();
      closetCategoryMenu.classList.add("hidden");
      closetCategoryButton.setAttribute("aria-expanded", "false");
      renderCloset();
    });
    closetCategoryMenu.append(button);
  }
}

function renderCloset() {
  const closetGroups = getCharacterCloset(save.selectedCharacter);
  if (!closetGroups.some(g => g.id === currentClosetTab)) currentClosetTab = closetGroups[0]?.id || "hair";
  const group = closetGroups.find(g => g.id === currentClosetTab) || closetGroups[0];
  closetCategoryLabel.textContent = group.label;
  renderClosetCategoryMenu();
  renderClosetOptions();
}

const CHARACTER_PREVIEW_THUMB_FILES = {
  peep: new Set(["bangs.png", "bangs.webp", "base.png", "base.webp", "beret.png", "beret.webp", "bunny-tail.png", "bunny-tail.webp", "cat-ears.png", "cat-ears.webp", "cheek-bandage.png", "cheek-bandage.webp", "collar.png", "collar.webp", "colorful-sneakers.png", "colorful-sneakers.webp", "cow-ears.png", "cow-ears.webp", "cow-tail.png", "cow-tail.webp", "cropped-jacket.png", "cropped-jacket.webp", "expression-happy.png", "expression-happy.webp", "expression-mad.png", "expression-mad.webp", "expression-neutral.png", "expression-neutral.webp", "expression-sad.png", "expression-sad.webp", "expression-shocked.png", "expression-shocked.webp", "fluffy-skirt.png", "fluffy-skirt.webp", "hair-jellyfish.png", "hair-jellyfish.webp", "hair-long-pigtails.png", "hair-long-pigtails.webp", "hair-low-pigtails.png", "hair-low-pigtails.webp", "hair-ponytail.png", "hair-ponytail.webp", "hair-short.png", "hair-short.webp", "hair-side-ribbon.png", "hair-side-ribbon.webp", "horns.png", "horns.webp", "large-back-hair-bow.png", "large-back-hair-bow.webp", "left-bow.png", "left-bow.webp", "loafer-shoes.png", "loafer-shoes.webp", "off-shoulder-sweater.png", "off-shoulder-sweater.webp", "pleated-skirt.png", "pleated-skirt.webp", "right-bow.png", "right-bow.webp", "right-leg-bandage.png", "right-leg-bandage.webp", "short-sleeved-shirt.png", "short-sleeved-shirt.webp", "sock-left-blue.png", "sock-left-blue.webp", "sock-left-rainbow.png", "sock-left-rainbow.webp", "sock-right-blue.png", "sock-right-blue.webp", "sock-right-rainbow.png", "sock-right-rainbow.webp", "white-bow.png", "white-bow.webp", "white-cardigan-shop.png", "white-cardigan-shop.webp", "white-cardigan-sides.png", "white-cardigan-sides.webp", "white-cardigan.png", "white-cardigan.webp", "white-dress.png", "white-dress.webp", "white-lace-stockings.png", "white-lace-stockings.webp", "white-mary-janes.png", "white-mary-janes.webp"]),
  miko: new Set(["Miko-Boxers.PNG", "Miko-Boxers.webp", "Miko-angry.PNG", "Miko-angry.webp", "Miko-bangs-pinned.PNG", "Miko-bangs-pinned.webp", "Miko-bangs.PNG", "Miko-bangs.webp", "Miko-base-arm.PNG", "Miko-base-arm.webp", "Miko-base.PNG", "Miko-base.webp", "Miko-belt.PNG", "Miko-belt.webp", "Miko-big-shirt.PNG", "Miko-big-shirt.webp", "Miko-button-shirt-closet.PNG", "Miko-button-shirt-closet.webp", "Miko-button-shirt.PNG", "Miko-button-shirt.webp", "Miko-button-sleeve.PNG", "Miko-button-sleeve.webp", "Miko-capri-pants.PNG", "Miko-capri-pants.webp", "Miko-hair.PNG", "Miko-hair.webp", "Miko-happy.PNG", "Miko-happy.webp", "Miko-headband.PNG", "Miko-headband.webp", "Miko-hoodie-back.PNG", "Miko-hoodie-back.webp", "Miko-hoodie-closet.PNG", "Miko-hoodie-closet.webp", "Miko-hoodie-sleeve.PNG", "Miko-hoodie-sleeve.webp", "Miko-hoodie.PNG", "Miko-hoodie.webp", "Miko-jeans.PNG", "Miko-jeans.webp", "Miko-loafers.PNG", "Miko-loafers.webp", "Miko-neutral.PNG", "Miko-neutral.webp", "Miko-sad.PNG", "Miko-sad.webp", "Miko-shocked.PNG", "Miko-shocked.webp", "Miko-smug.PNG", "Miko-smug.webp", "Miko-socks.PNG", "Miko-socks.webp", "Miko-sweater-closet.PNG", "Miko-sweater-closet.webp", "Miko-sweater-sleeve.PNG", "Miko-sweater-sleeve.webp", "Miko-sweater.PNG", "Miko-sweater.webp", "black-blazer-arm-piece.png", "black-blazer-arm-piece.webp", "black-blazer-shop.png", "black-blazer-shop.webp", "black-blazer.png", "black-blazer.webp", "black-hairpins.png", "black-hairpins.webp", "blouse.png", "blouse.webp", "fancy-loafers.png", "fancy-loafers.webp", "shorts.png", "shorts.webp", "white-garter-sock-left.png", "white-garter-sock-left.webp", "white-garter-sock-right.png", "white-garter-sock-right.webp", "white-garter-socks.png", "white-garter-socks.webp"]),
  io: new Set(["Io-ahoge.webp", "Io-angry.webp", "Io-back-school-bow.webp", "Io-bangs.webp", "Io-body-base.webp", "Io-buns.webp", "Io-crown.webp", "Io-happy.webp", "Io-heart-pin.webp", "Io-l-magical-stocking.webp", "Io-l-school-sock.webp", "Io-long-hair.webp", "Io-magical-back-bow.webp", "Io-magical-boots.webp", "Io-magical-dress.webp", "Io-magical-stockings-shop.webp", "Io-magical-stockings.webp", "Io-mew-boots.webp", "Io-mew-collar.webp", "Io-mew-dress.webp", "Io-mew-garter.webp", "Io-mew-jacket-shop.webp", "Io-mew-jacket.webp", "Io-neutral.webp", "Io-pigtails.webp", "Io-r-magical-stocking.webp", "Io-r-school-sock.webp", "Io-school-shirt.webp", "Io-school-shoes.webp", "Io-school-skirt.webp", "Io-school-socks-shop.webp", "Io-school-socks.webp", "Io-sheep-ears.webp"]),
  miho: new Set(["Miho-angry-v24368.webp", "Miho-bangs.webp", "Miho-base.webp", "Miho-belt.webp", "Miho-booties.webp", "Miho-boots.webp", "Miho-bow-low.webp", "Miho-bow.webp", "Miho-button-shirt.webp", "Miho-dress.webp", "Miho-flustered.webp", "Miho-hair.webp", "Miho-jacket-shop.webp", "Miho-jacket.webp", "Miho-long-hair.webp", "Miho-neck-bow.webp", "Miho-neutral-v24368.webp", "Miho-red-jacket-shop.webp", "Miho-red-jacket.webp", "Miho-shirt.webp", "Miho-shorts.webp", "Miho-skirt.webp", "Miho-slit-skirt.webp", "Miho-stockings-laceup.webp", "Miho-stockings.webp"])
};

function characterPreviewSrc(characterId, file) {
  const name = String(file || "").split("/").pop();
  if (CHARACTER_PREVIEW_THUMB_FILES[characterId]?.has(name)) {
    return characterAssetFreshUrl(characterId, name, `assets/thumbs/characters/${characterId}/${name.replace(/\.[^.]+$/, ".webp")}`);
  }
  return characterAssetFreshUrl(characterId, file, `${CHARACTERS[characterId].assetFolder}${file}`);
}

function duckThumbFile(duck) {
  const file = String(duck?.file || "");
  if (!file) return "";

  if (!file.startsWith("assets/ducks/")) return file;

  const name = file.split("/").pop();
  // Character ducks (including Shiyu/Angel/Demon) have original PNGs but
  // no generated WebP thumbnail. Use their real PNG instead of an absent file.
  if(!/\.webp$/i.test(name)) return file;
  return name ? `assets/thumbs/ducks/${name}` : file;
}

function makeThumb(assetId, { boxW = 92, boxH = 82, targetW = 60, targetH = 54, characterId = save.selectedCharacter } = {}) {
  const asset = getCharacterAssetMap(characterId)[assetId];
  const thumb = document.createElement("span");
  thumb.className = "closet-thumb";
  thumb.style.width = `${boxW}px`;
  thumb.style.height = `${boxH}px`;

  if (!asset?.file) return thumb;
  const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "lazy";
  const thumbFile = asset.previewFile || asset.file;
  img.src = characterPreviewSrc(characterId, thumbFile);
  img.alt = "";

  const bbox = getCharacterThumbBounds(characterId)[thumbFile] || getCharacterThumbBounds(characterId)[asset.file];
  if (bbox) {
    const [x0, y0, x1, y1] = bbox;
    const bw = Math.max(1, x1 - x0);
    const bh = Math.max(1, y1 - y0);
    const scale = Math.min(targetW / bw, targetH / bh);
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    img.style.width = `${1080 * scale}px`;
    img.style.height = `${1920 * scale}px`;
    img.style.left = `${boxW / 2 - cx * scale}px`;
    img.style.top = `${boxH / 2 - cy * scale}px`;
  } else {
    img.style.inset = "8px";
    img.style.width = "calc(100% - 16px)";
    img.style.height = "calc(100% - 16px)";
    img.style.objectFit = "contain";
  }

  thumb.append(img);
  return thumb;
}

function makeCombinedThumb(assetIds, { boxW = 104, boxH = 88, targetW = 76, targetH = 66, characterId = save.selectedCharacter } = {}) {
  const thumb = document.createElement("span");
  thumb.className = "closet-thumb sock-pair-thumb";
  thumb.style.width = `${boxW}px`;
  thumb.style.height = `${boxH}px`;

  const assetMap = getCharacterAssetMap(characterId);
  const boundsMap = getCharacterThumbBounds(characterId);

  const entries = assetIds
    .map(id => ({ id, asset: assetMap[id] }))
    .filter(entry => Boolean(entry.asset))
    .map(entry => {
      const thumbFile = entry.asset.previewFile || entry.asset.file;
      return {
        ...entry,
        thumbFile,
        bbox: boundsMap[thumbFile] || boundsMap[entry.asset.file]
      };
    })
    .filter(entry => entry.bbox);

  if (!entries.length) return thumb;

  const x0 = Math.min(...entries.map(e => e.bbox[0]));
  const y0 = Math.min(...entries.map(e => e.bbox[1]));
  const x1 = Math.max(...entries.map(e => e.bbox[2]));
  const y1 = Math.max(...entries.map(e => e.bbox[3]));
  const bw = Math.max(1, x1 - x0);
  const bh = Math.max(1, y1 - y0);
  const scale = Math.min(targetW / bw, targetH / bh);
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;

  for (const { asset, thumbFile } of entries) {
    const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "lazy";
    img.src = characterPreviewSrc(characterId, thumbFile);
    img.alt = "";
    img.style.width = `${1080 * scale}px`;
    img.style.height = `${1920 * scale}px`;
    img.style.left = `${boxW / 2 - cx * scale}px`;
    img.style.top = `${boxH / 2 - cy * scale}px`;
    thumb.append(img);
  }

  return thumb;
}

function addSectionLabel(text) {
  const label = document.createElement("p");
  label.className = "closet-section-label";
  label.textContent = text;
  closetOptions.append(label);
}

function makeOptionCard({ assetId = null, label, selected = false, locked = false, required = false, none = false, onClick = null }) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "closet-option-card";
  if (selected) button.classList.add("equipped");
  if (locked) button.classList.add("locked");
  if (required) button.classList.add("required");

  if (none) {
    const icon = document.createElement("span");
    icon.className = "closet-none-icon";
    icon.textContent = "×";
    button.append(icon);
  } else if (assetId) {
    button.append(makeThumb(assetId));
  }

  const name = document.createElement("span");
  name.className = "closet-option-name";
  name.textContent = label;
  button.append(name);

  if (required) {
    const note = document.createElement("span");
    note.className = "closet-option-note";
    note.textContent = "Always on for now";
    button.append(note);
  }

  if (locked) {
    const lock = document.createElement("span");
    lock.className = "closet-lock";
    lock.textContent = "🔒";
    lock.setAttribute("aria-hidden", "true");
    button.append(lock);
  }

  if (!required && onClick) button.addEventListener("click", onClick);
  return button;
}

function chooseSingle(group, id) {
  const outfit = getCurrentOutfit();
  outfit[group.id] = id;
  if (save.selectedCharacter === "miho" && group.id !== "mihoLook") outfit.mihoLook = null;

  if (["peep","io","miho","annika","shiyu","angel","momoko"].includes(save.selectedCharacter)) {
    // Dresses replace the regular top + skirt visually. Picking a regular
    // top or skirt switches back out of the one-piece dress automatically.
    if ((group.id === "top" || group.id === "bottom") && id) outfit.dress = null;

    // Full-leg stockings and the older separate sock system are mutually
    // exclusive so two different leg layers never accidentally overlap.
    if ((save.selectedCharacter === "peep" || save.selectedCharacter === "miho" || save.selectedCharacter === "annika") && group.id === "legwear" && id) {
      outfit.leftSock = null;
      outfit.rightSock = null;
    }
  }

  persist();
  renderPeep();
  renderClosetOptions();
}

function renderHairOptions(group) {
  if (save.selectedCharacter === "miko") {
    const outfit = getCurrentOutfit();
    for (const id of group.options) {
      const asset = MIKO_ASSETS[id];
      if (!asset) continue;
      const unlocked = id === "hair-main" || isClosetAssetUnlocked(id, "miko");
      closetOptions.append(makeOptionCard({
        assetId: id,
        label: asset.label,
        selected: (outfit.hair || "hair-main") === id,
        locked: !unlocked,
        onClick: unlocked ? () => chooseSingle(group, id) : () => showToast(closetLockedMessage(id, asset))
      }));
    }
    return;
  }

  if (save.selectedCharacter === "miho") {
    const outfit = getCurrentOutfit();
    addSectionLabel("Bangs");
    for (const id of ["bangs", "look-ein-bangs"]) {
      const asset = MIHO_ASSETS[id];
      const unlocked = isClosetAssetUnlocked(id, "miho");
      closetOptions.append(makeOptionCard({
        assetId:id, label:asset.label,
        selected:(outfit.bangsStyle || "bangs")===id,locked:!unlocked,
        onClick: unlocked ? () => chooseSingle({id:"bangsStyle"},id) : () => showToast(closetLockedMessage(id,asset))
      }));
    }
    addSectionLabel("Hair");
  } else if (save.selectedCharacter!=="angel") {
    closetOptions.append(makeOptionCard({
      assetId: "bangs", label: "Bangs", selected: true, required: true
    }));
  }

  const outfit = getCurrentOutfit();

  for (const id of group.options) {
    const asset = getCharacterAssetMap(save.selectedCharacter)[id];
    const unlocked = isClosetAssetUnlocked(id);
    closetOptions.append(makeOptionCard({
      assetId: id,
      label: asset.label,
      selected: outfit.hair === id,
      locked: !unlocked,
      onClick: () => {
        if (!unlocked) {
          showToast(`${asset.label} is locked — unlock it from Shop → Hair for 150 Pink Coins!`);
          return;
        }

        // Use the exact same single-selection path as working clothing options.
        // This keeps characterOutfits + the legacy outfit mirror synchronized.
        chooseSingle(group, id);
      }
    }));
  }
}

const SOCK_STYLES = [
  { id: "rainbow", label: "Rainbow", left: "sock-left-rainbow", right: "sock-right-rainbow" },
  { id: "blue", label: "White + Blue", left: "sock-left-blue", right: "sock-right-blue" }
];

const IO_SOCK_STYLES = [
  { id: "school", label: "School", left: "sock-left-school", right: "sock-right-school", previewAssetId: "socks-preview-school" },
  { id: "magical", label: "Magical", left: "sock-left-magical", right: "sock-right-magical", previewAssetId: "socks-preview-magical" }
];

function getSockStyles(characterId = save.selectedCharacter) {
  return characterId === "io" ? IO_SOCK_STYLES : SOCK_STYLES;
}

const WARDROBE_SHOP_META = {
  "socks-blue": {
    characterId: "peep",
    label: "White + Blue Socks",
    assetIds: ["sock-left-blue", "sock-right-blue"],
    unlockIds: ["sock-left-blue", "sock-right-blue"]
  },
  "miko-top-sweater": {
    characterId: "miko",
    label: "Miko · Sweater",
    assetIds: ["top-sweater"],
    unlockIds: ["top-sweater"]
  },
  "miko-bottom-jeans": {
    characterId: "miko",
    label: "Miko · Jeans",
    assetIds: ["bottom-jeans"],
    unlockIds: ["bottom-jeans"]
  },
  "miko-headband": {
    characterId: "miko",
    label: "Miko · Headband",
    assetIds: ["headband"],
    unlockIds: ["headband"]
  },
  "miko-bangs-pinned": {
    characterId: "miko",
    label: "Miko · Pinned Bangs",
    assetIds: ["bangs-pinned"],
    unlockIds: ["bangs-pinned"],
    shopPreviewScale: 1.25
  },
  "miko-top-big-shirt": {
    characterId: "miko",
    label: "Miko · Big Shirt",
    assetIds: ["top-big-shirt"],
    unlockIds: ["top-big-shirt"],
    shopPreviewScale: 1.35
  },
  "miko-bottom-boxers": {
    characterId: "miko",
    label: "Miko · Boxers",
    assetIds: ["bottom-boxers"],
    unlockIds: ["bottom-boxers"],
    shopPreviewScale: 1.4
  },
  "miko-socks": {
    characterId: "miko",
    label: "Miko · Socks",
    assetIds: ["socks"],
    unlockIds: ["socks"],
    shopPreviewScale: 1.1
  },
  "peep-dress-white": {
    characterId: "peep",
    label: "Peep · White Dress",
    assetIds: ["dress-white"],
    unlockIds: ["dress-white"]
  },
  "peep-legwear-white-lace": {
    characterId: "peep",
    label: "Peep · White Lace Stockings",
    assetIds: ["legwear-white-lace"],
    unlockIds: ["legwear-white-lace"]
  },
  "peep-cardigan-white": {
    characterId: "peep",
    label: "Peep · White Cardigan",
    assetIds: ["cardigan-white"],
    unlockIds: ["cardigan-white"]
  },
  "peep-shoes-white-mary-jane": {
    characterId: "peep",
    label: "Peep · White Mary Janes",
    assetIds: ["shoes-white-mary-jane"],
    unlockIds: ["shoes-white-mary-jane"]
  },
  "peep-bow-white": {
    characterId: "peep",
    label: "Peep · White Bow",
    assetIds: ["bow-white"],
    unlockIds: ["bow-white"]
  },
  "miko-shirt-blouse": {
    characterId: "miko",
    label: "Miko · Blouse",
    assetIds: ["shirt-blouse"],
    unlockIds: ["shirt-blouse"]
  },
  "miko-bottom-shorts": {
    characterId: "miko",
    label: "Miko · Shorts",
    assetIds: ["bottom-shorts"],
    unlockIds: ["bottom-shorts"]
  },
  "miko-socks-garter": {
    characterId: "miko",
    label: "Miko · White Garter Socks",
    assetIds: ["socks-garter"],
    unlockIds: ["socks-garter"]
  },
  "miko-outer-black-blazer": {
    characterId: "miko",
    label: "Miko · Black Blazer",
    assetIds: ["outer-black-blazer"],
    unlockIds: ["outer-black-blazer", "outer-black-blazer-arm"]
  },
  "miko-shoes-fancy-loafers": {
    characterId: "miko",
    label: "Miko · Fancy Loafers",
    assetIds: ["shoes-fancy-loafers"],
    unlockIds: ["shoes-fancy-loafers"]
  },
  "miko-hairpins-black": {
    characterId: "miko",
    label: "Miko · Black Hairpins",
    assetIds: ["hairpins-black"],
    unlockIds: ["hairpins-black"]
  },
  "io-hair-pigtails": { characterId: "io", label: "Io · Pigtails", assetIds: ["hair-pigtails"], unlockIds: ["hair-pigtails"] },
  "io-hair-long": { characterId: "io", label: "Io · Long Hair", assetIds: ["hair-long"], unlockIds: ["hair-long"] },
  "io-magical-stockings": { characterId: "io", label: "Io · Magical Stockings", assetIds: ["socks-preview-magical"], unlockIds: ["sock-left-magical", "sock-right-magical"] },
  "io-magical-dress": { characterId: "io", label: "Io · Magical Dress", assetIds: ["dress-magical"], unlockIds: ["dress-magical"] },
  "io-mew-dress": { characterId: "io", label: "Io · Mew Dress", assetIds: ["dress-mew"], unlockIds: ["dress-mew"] },
  "io-mew-jacket": { characterId: "io", label: "Io · Mew Jacket", assetIds: ["mew-jacket"], unlockIds: ["mew-jacket"] },
  "io-magical-boots": { characterId: "io", label: "Io · Magical Boots", assetIds: ["shoes-magical"], unlockIds: ["shoes-magical"] },
  "io-mew-boots": { characterId: "io", label: "Io · Mew Boots", assetIds: ["shoes-mew"], unlockIds: ["shoes-mew"] },
  "io-magical-back-bow": { characterId: "io", label: "Io · Magical Back Bow", assetIds: ["back-magical-bow"], unlockIds: ["back-magical-bow"] },
  "io-sheep-ears": { characterId: "io", label: "Io · Sheep Ears", assetIds: ["sheep-ears"], unlockIds: ["sheep-ears"] },
  "io-crown": { characterId: "io", label: "Io · Crown", assetIds: ["crown"], unlockIds: ["crown"] },
  "io-mew-garter": { characterId: "io", label: "Io · Mew Garter", assetIds: ["mew-garter"], unlockIds: ["mew-garter"] },
  "io-mew-collar": { characterId: "io", label: "Io · Mew Collar", assetIds: ["mew-collar"], unlockIds: ["mew-collar"] },
  "miho-hair-long": { characterId: "miho", label: "Miho · Long Hair", assetIds: ["hair-long"], unlockIds: ["hair-long"] },
  "miho-top-shirt": { characterId: "miho", label: "Miho · White Shirt", assetIds: ["top-shirt"], unlockIds: ["top-shirt"] },
  "miho-top-button-shirt": { characterId: "miho", label: "Miho · Button Shirt", assetIds: ["top-button-shirt"], unlockIds: ["top-button-shirt"] },
  "miho-jacket-red": { characterId: "miho", label: "Miho · Red Jacket", assetIds: ["jacket-red"], unlockIds: ["jacket-red"] },
  "miho-bottom-skirt": { characterId: "miho", label: "Miho · Skirt", assetIds: ["bottom-skirt"], unlockIds: ["bottom-skirt"] },
  "miho-bottom-slit-skirt": { characterId: "miho", label: "Miho · Slit Skirt", assetIds: ["bottom-slit-skirt"], unlockIds: ["bottom-slit-skirt"] },
  "miho-bottom-shorts": { characterId: "miho", label: "Miho · Shorts", assetIds: ["bottom-shorts"], unlockIds: ["bottom-shorts"] },
  "miho-legwear-laceup": { characterId: "miho", label: "Miho · Lace-Up Stockings", assetIds: ["legwear-stockings-laceup"], unlockIds: ["legwear-stockings-laceup"] },
  "miho-shoes-booties": { characterId: "miho", label: "Miho · Booties", assetIds: ["shoes-booties"], unlockIds: ["shoes-booties"] },
  "miho-bow-low": { characterId: "miho", label: "Miho · Low Bow", assetIds: ["bow-low"], unlockIds: ["bow-low"] },
  "miho-neck-bow": { characterId: "miho", label: "Miho · Neck Bow", assetIds: ["neck-bow"], unlockIds: ["neck-bow"] },
  "annika-hair-ponytail": { characterId: "annika", label: "Annika · Ponytail", assetIds: ["hair-ponytail"], unlockIds: ["hair-ponytail"] },
  "annika-collared-shirt": { characterId: "annika", label: "Annika · Collared Shirt", assetIds: ["shirt-collared"], unlockIds: ["shirt-collared"] },
  "annika-sheer-shirt": { characterId: "annika", label: "Annika · Sheer Shirt", assetIds: ["shirt-sheer"], unlockIds: ["shirt-sheer"] },
  "annika-bow-sweater": { characterId: "annika", label: "Annika · Bow Sweater", assetIds: ["outer-bow-sweater"], unlockIds: ["outer-bow-sweater"] },
  "annika-leotard": { characterId: "annika", label: "Annika · Leotard", assetIds: ["dress-leotard"], unlockIds: ["dress-leotard"] },
  "annika-bow-stockings": { characterId: "annika", label: "Annika · Bow Stockings", assetIds: ["legwear-bow-both"], unlockIds: ["legwear-bow-left", "legwear-bow-right", "legwear-bow-both"] },
  "annika-black-stockings": { characterId: "annika", label: "Annika · Black Stockings", assetIds: ["legwear-black"], unlockIds: ["legwear-black"] },
  "annika-circus-stockings": { characterId: "annika", label: "Annika · Circus Stockings", assetIds: ["legwear-circus"], unlockIds: ["legwear-circus"] },
  "annika-shoes-booties": { characterId: "annika", label: "Annika · Booties", assetIds: ["shoes-booties"], unlockIds: ["shoes-booties"] },
  "annika-shoes-folded-booties": { characterId: "annika", label: "Annika · Folded Booties", assetIds: ["shoes-folded-booties"], unlockIds: ["shoes-folded-booties"] },
  "annika-hair-bow-high": { characterId: "annika", label: "Annika · High Hair Bow", assetIds: ["headbow-small"], unlockIds: ["headbow-small"] },
  "annika-circus-back-bow": { characterId: "annika", label: "Annika · Circus Back Bow", assetIds: ["back-bow-circus"], unlockIds: ["back-bow-circus"] },
  "annika-neck-bow": { characterId: "annika", label: "Annika · Neck Bow", assetIds: ["neck-bow"], unlockIds: ["neck-bow"] },
  "annika-scarf": { characterId: "annika", label: "Annika · Scarf", assetIds: ["scarf"], unlockIds: ["scarf"] },
  "shiyu-hair-short":{characterId:"shiyu",label:"Shiyu · Short Hair",assetIds:["hair-short"],unlockIds:["hair-short"]},
  "shiyu-hair-long":{characterId:"shiyu",label:"Shiyu · Long Hair",assetIds:["hair-long"],unlockIds:["hair-long"]},
  "shiyu-babydoll":{characterId:"shiyu",label:"Shiyu · Babydoll Outfit",assetIds:["dress-babydoll"],unlockIds:["dress-babydoll"]},
  "shiyu-frill-stockings":{characterId:"shiyu",label:"Shiyu · Frill Stockings",assetIds:["legwear-frill"],unlockIds:["legwear-frill"]},
  "shiyu-booties":{characterId:"shiyu",label:"Shiyu · Booties",assetIds:["shoes-booties"],unlockIds:["shoes-booties"]},
  "shiyu-big-ribbon":{characterId:"shiyu",label:"Shiyu · Big Ribbon",assetIds:["big-ribbon"],unlockIds:["big-ribbon"]},
  "angel-hair-braids":{characterId:"angel",label:"Angel \u00b7 Braids",assetIds:["hair-braids"],unlockIds:["hair-braids"]},
  "angel-hair-ponytail":{characterId:"angel",label:"Angel \u00b7 Ponytail",assetIds:["hair-ponytail"],unlockIds:["hair-ponytail"]},
  "angel-hair-short":{characterId:"angel",label:"Angel \u00b7 Short Hair",assetIds:["hair-short"],unlockIds:["hair-short"]},
  "angel-hair-long":{characterId:"angel",label:"Angel \u00b7 Long Hair",assetIds:["hair-long"],unlockIds:["hair-long"]},
  "angel-top-sweater":{characterId:"angel",label:"Angel \u00b7 Sweater",assetIds:["top-sweater"],unlockIds:["top-sweater"]},
  "angel-bottom-pleated":{characterId:"angel",label:"Angel \u00b7 Pleated Skirt",assetIds:["bottom-pleated"],unlockIds:["bottom-pleated"]},
  "angel-top-frill":{characterId:"angel",label:"Angel \u00b7 Frill Top",assetIds:["top-frill"],unlockIds:["top-frill"]},
  "angel-bottom-shorts":{characterId:"angel",label:"Angel \u00b7 Shorts",assetIds:["bottom-shorts"],unlockIds:["bottom-shorts"]},
  "angel-legwear-tights":{characterId:"angel",label:"Angel \u00b7 Black Tights",assetIds:["legwear-tights"],unlockIds:["legwear-tights"]},
  "angel-shoes-mary-janes":{characterId:"angel",label:"Angel \u00b7 Mary Janes",assetIds:["shoes-mary-janes"],unlockIds:["shoes-mary-janes"]},
  "angel-hair-bow-big":{characterId:"angel",label:"Angel \u00b7 Big Hair Bow",assetIds:["hair-bow-big"],unlockIds:["hair-bow-big"]},
  "angel-hair-ribbons-large":{characterId:"angel",label:"Angel \u00b7 Large Hair Ribbons",assetIds:["hair-ribbons-large"],unlockIds:["hair-ribbons-large"]},
  "momoko-ninja-hoodie":{characterId:"momoko",label:"Momoko \u00b7 Ninja Hoodie",assetIds:["top-ninja-hoodie"],unlockIds:["top-ninja-hoodie"]},
  "momoko-ninja-fishnets":{characterId:"momoko",label:"Momoko \u00b7 Ninja Fishnets",assetIds:["legwear-fishnets"],unlockIds:["legwear-fishnets"]},
  "momoko-ninja-boots":{characterId:"momoko",label:"Momoko \u00b7 Ninja Boots",assetIds:["shoes-ninja-boots"],unlockIds:["shoes-ninja-boots"]},
  "momoko-sweet-dress":{characterId:"momoko",label:"Momoko \u00b7 Sweet Dress",assetIds:["dress-sweet"],unlockIds:["dress-sweet"]},
  "momoko-sweet-frills":{characterId:"momoko",label:"Momoko \u00b7 Dress Frills",assetIds:["front-frills", "back-frills"],unlockIds:["front-frills", "back-frills"]},
  "momoko-sweet-boots":{characterId:"momoko",label:"Momoko \u00b7 Pink Boots",assetIds:["shoes-pink-boots"],unlockIds:["shoes-pink-boots"]}
};

function getWardrobeShopMeta(wardrobeId) {
  const explicit = WARDROBE_SHOP_META[wardrobeId];
  if (explicit) return explicit;

  const asset = ASSETS[wardrobeId];
  if (!asset) return null;

  return {
    characterId: "peep",
    label: asset.label,
    assetIds: [wardrobeId],
    unlockIds: [wardrobeId]
  };
}

function isClosetAssetUnlocked(assetId, characterId = save.selectedCharacter) {
  return getCharacterUnlockedItems(characterId).includes(assetId);
}

function isWardrobeShopUnlocked(wardrobeId) {
  const meta = getWardrobeShopMeta(wardrobeId);
  return Boolean(meta) && meta.unlockIds.every(id => isClosetAssetUnlocked(id, meta.characterId || "peep"));
}

function unlockWardrobeShopItem(wardrobeId) {
  const meta = getWardrobeShopMeta(wardrobeId);
  if (!meta) return false;

  const targetCharacterId = meta.characterId || "peep";
  const next = new Set(getCharacterUnlockedItems(targetCharacterId));
  meta.unlockIds.forEach(id => next.add(id));
  save.characterUnlockedItems[targetCharacterId] = [...next];
  if (targetCharacterId === "peep") save.unlockedItems = [...save.characterUnlockedItems.peep];
  return true;
}

// v24.117 — Repair Io wardrobe ownership lost during the earlier rollback/OC-shop
// migration issue. This app had already purchased Io's full Shop wardrobe, so
// restore every Io Shop unlock exactly once without charging coins again.
function recoverIoPurchasedWardrobeOnce() {
  if (save.ioWardrobePurchaseRecoveryV24117) return false;
  if (!Array.isArray(save.unlockedCharacters) || !save.unlockedCharacters.includes("io")) return false;

  const unlocks = new Set(getCharacterUnlockedItems("io"));
  let restored = false;
  for (const meta of Object.values(WARDROBE_SHOP_META)) {
    if (meta?.characterId !== "io") continue;
    for (const id of Array.isArray(meta.unlockIds) ? meta.unlockIds : []) {
      if (!unlocks.has(id)) restored = true;
      unlocks.add(id);
    }
  }

  save.characterUnlockedItems.io = [...unlocks];
  save.ioWardrobePurchaseRecoveryV24117 = true;
  return restored;
}

const PEEP_STARTER_WARDROBE = Object.freeze([
  "hair-short",
  "cat-ears",
  "left-bow",
  "right-bow",
  "top-sweater",
  "bottom-pleated",
  "sock-left-rainbow",
  "sock-right-rainbow",
  "shoes-loafer",
  "collar",
  "cheek-bandage",
  "tail-bunny"
]);

function migrateMikoNewOutfitToShopOnce() {
  if (save.mikoNewOutfitShopMigrationV2413) return false;

  // V24.12 briefly treated these new Miko pieces as free starter items.
  // Remove that accidental ownership so they correctly become Shop unlocks.
  const paidIds = new Set(["bangs-pinned", "top-big-shirt", "bottom-boxers", "socks"]);
  const currentUnlocks = Array.isArray(save.characterUnlockedItems?.miko)
    ? save.characterUnlockedItems.miko
    : [];
  save.characterUnlockedItems.miko = currentUnlocks.filter(id => !paidIds.has(id));

  const outfit = normalizeMikoOutfit(save.characterOutfits?.miko || {});
  if (outfit.bangsStyle === "bangs-pinned") outfit.bangsStyle = "bangs";
  if (outfit.outer === "top-big-shirt") outfit.outer = "top-hoodie";
  if (outfit.bottom === "bottom-boxers") outfit.bottom = "bottom-capris";
  if (outfit.socks === "socks") outfit.socks = null;
  save.characterOutfits.miko = outfit;

  save.mikoNewOutfitShopMigrationV2413 = true;
  return true;
}

function ensureStarterWardrobeUnlocked() {
  normalizeCharacterState();
  const peep = new Set(getCharacterUnlockedItems("peep"));
  PEEP_STARTER_WARDROBE.forEach(id => peep.add(id));
  save.characterUnlockedItems.peep = [...peep];

  const miko = new Set(getCharacterUnlockedItems("miko"));
  getCharacterStarterWardrobe("miko").forEach(id => miko.add(id));
  save.characterUnlockedItems.miko = [...miko];

  const io = new Set(getCharacterUnlockedItems("io"));
  getCharacterStarterWardrobe("io").forEach(id => io.add(id));
  save.characterUnlockedItems.io = [...io];

  const miho = new Set(getCharacterUnlockedItems("miho"));
  getCharacterStarterWardrobe("miho").forEach(id => miho.add(id));
  save.characterUnlockedItems.miho = [...miho];

  save.unlockedItems = [...save.characterUnlockedItems.peep];
}

function resetAccidentalWardrobeUnlocksOnce() {
  if (save.wardrobeResetV1262) return false;

  // HARD RESET: older builds accidentally unlocked whatever Peep happened
  // to be wearing. This version intentionally resets wardrobe ownership to
  // ONLY the true starter/free set.
  save.characterUnlockedItems.peep = [...PEEP_STARTER_WARDROBE];
  save.unlockedItems = [...save.characterUnlockedItems.peep];

  // Reset Peep's equipped look to the exact free/default outfit as well,
  // so the Closet and visible character cannot disagree.
  save.characterOutfits.peep = structuredClone(DEFAULT_OUTFIT);
  save.outfit = structuredClone(DEFAULT_OUTFIT);

  save.wardrobeResetV1261 = true;
  save.wardrobeResetV1262 = true;
  return true;
}

function makeSockPlacementButton(text, selected, onClick, ariaLabel) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `sock-placement-button${selected ? " selected" : ""}`;
  button.textContent = text;
  button.setAttribute("aria-label", ariaLabel);
  button.addEventListener("click", onClick);
  return button;
}

function removeSockPopover() {
  closetPanel.querySelector(".sock-popover")?.remove();
}

function applySockPlacement(style, placement) {
  if (placement !== "clear" && save.selectedCharacter === "peep") {
    getCurrentOutfit().legwear = null;
  }

  if (placement === "clear") {
    const outfit = getCurrentOutfit();
    if (outfit.leftSock === style.left) outfit.leftSock = null;
    if (outfit.rightSock === style.right) outfit.rightSock = null;
  } else if (placement === "left") {
    const outfit = getCurrentOutfit();
    outfit.leftSock = style.left;
    if (outfit.rightSock === style.right) outfit.rightSock = null;
  } else if (placement === "right") {
    const outfit = getCurrentOutfit();
    outfit.rightSock = style.right;
    if (outfit.leftSock === style.left) outfit.leftSock = null;
  } else if (placement === "both") {
    const outfit = getCurrentOutfit();
    outfit.leftSock = style.left;
    outfit.rightSock = style.right;
  }

  persist();
  renderPeep();
  renderClosetOptions();
}

function showSockPopover(style, card) {
  removeSockPopover();

  const popover = document.createElement("div");
  popover.className = "sock-popover";
  popover.setAttribute("role", "dialog");
  popover.setAttribute("aria-label", `${style.label} sock placement`);

  const topRow = document.createElement("div");
  topRow.className = "sock-popover-top";

  const title = document.createElement("span");
  title.textContent = "Placement";
  topRow.append(title);

  const close = document.createElement("button");
  close.type = "button";
  close.className = "sock-popover-close";
  close.textContent = "×";
  close.setAttribute("aria-label", "Close sock placement");
  close.addEventListener("click", event => {
    event.stopPropagation();
    openSockStyleId = null;
    removeSockPopover();
    renderClosetOptions();
  });
  topRow.append(close);
  popover.append(topRow);

  const buttons = document.createElement("div");
  buttons.className = "sock-popover-buttons";

  const outfit = getCurrentOutfit();
  const bothSelected = outfit.leftSock === style.left && outfit.rightSock === style.right;
  const leftSelected = outfit.leftSock === style.left && !bothSelected;
  const rightSelected = outfit.rightSock === style.right && !bothSelected;

  buttons.append(makeSockPlacementButton("L", leftSelected, event => {
    event.stopPropagation();
    applySockPlacement(style, "left");
  }, `${style.label} sock on left leg`));

  buttons.append(makeSockPlacementButton("R", rightSelected, event => {
    event.stopPropagation();
    applySockPlacement(style, "right");
  }, `${style.label} sock on right leg`));

  buttons.append(makeSockPlacementButton("LR", bothSelected, event => {
    event.stopPropagation();
    applySockPlacement(style, "both");
  }, `${style.label} socks on both legs`));

  popover.append(buttons);

  const styleIsUsed = outfit.leftSock === style.left || outfit.rightSock === style.right;
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "sock-popover-remove";
  remove.textContent = "Remove";
  remove.disabled = !styleIsUsed;
  remove.addEventListener("click", event => {
    event.stopPropagation();
    applySockPlacement(style, "clear");
  });
  popover.append(remove);

  closetPanel.append(popover);

  const panelRect = closetPanel.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  const popHeight = popover.offsetHeight || 128;
  const desiredTop = cardRect.top - panelRect.top + (cardRect.height / 2) - (popHeight / 2);
  const top = Math.max(58, Math.min(closetPanel.clientHeight - popHeight - 14, desiredTop));
  popover.style.top = `${top}px`;
}

function renderSockStyle(style) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "sock-style-card";

  const unlocked = isClosetAssetUnlocked(style.left) && isClosetAssetUnlocked(style.right);
  const outfit = getCurrentOutfit();
  const isUsed = outfit.leftSock === style.left || outfit.rightSock === style.right;
  if (isUsed) card.classList.add("equipped");
  if (!unlocked) card.classList.add("locked");
  if (openSockStyleId === style.id) card.classList.add("open");
  card.setAttribute("aria-expanded", String(openSockStyleId === style.id));
  card.setAttribute("aria-label", `${style.label} socks. Choose placement.`);

  card.append(style.previewAssetId
    ? makeThumb(style.previewAssetId, { boxW: 94, boxH: 82, targetW: 58, targetH: 62 })
    : makeCombinedThumb([style.left, style.right], {
        boxW: 94,
        boxH: 82,
        targetW: 58,
        targetH: 62
      }));

  const name = document.createElement("span");
  name.className = "sock-style-name";
  name.textContent = style.label;
  card.append(name);

  if (!unlocked) {
    const lock = document.createElement("span");
    lock.className = "closet-lock";
    lock.textContent = "🔒";
    lock.setAttribute("aria-hidden", "true");
    card.append(lock);
  }

  const placement = document.createElement("span");
  placement.className = "sock-style-current";
  const leftMatch = outfit.leftSock === style.left;
  const rightMatch = outfit.rightSock === style.right;
  placement.textContent = leftMatch && rightMatch ? "Both" : leftMatch ? "Left" : rightMatch ? "Right" : "Tap to place";
  card.append(placement);

  card.addEventListener("click", () => {
    if (!unlocked) {
      showToast(`${style.label} Socks are locked! — Unlock them from the shop.`);
      return;
    }
    openSockStyleId = openSockStyleId === style.id ? null : style.id;
    renderClosetOptions();
  });

  closetOptions.append(card);

  if (openSockStyleId === style.id) {
    requestAnimationFrame(() => showSockPopover(style, card));
  }
}

function renderSockOptions() {
  const helper = document.createElement("p");
  helper.className = "sock-helper";
  helper.textContent = "Tap a sock style, then choose left, right, or both.";
  closetOptions.append(helper);

  for (const style of getSockStyles()) {
    try {
      renderSockStyle(style);
    } catch (error) {
      console.error("Could not render sock style", style?.id, error);

      // Failsafe: keep the sock option visible even if its fancy preview ever fails.
      const card = document.createElement("button");
      card.type = "button";
      card.className = "sock-style-card";
      const unlocked = isClosetAssetUnlocked(style.left) && isClosetAssetUnlocked(style.right);
      if (!unlocked) card.classList.add("locked");

      const name = document.createElement("span");
      name.className = "sock-style-name";
      name.textContent = style.label;
      card.append(name);

      const placement = document.createElement("span");
      placement.className = "sock-style-current";
      placement.textContent = unlocked ? "Tap to place" : "Locked";
      card.append(placement);

      card.addEventListener("click", () => {
        if (!unlocked) {
          showToast(`${style.label} Socks are locked! — Unlock them from the shop.`);
          return;
        }
        openSockStyleId = style.id;
        renderClosetOptions();
      });
      closetOptions.append(card);
    }
  }
}



const ANNIKA_BOW_STOCKING_STYLE = Object.freeze({
  id: "annika-bow-stockings",
  label: "Bow Stockings",
  left: "legwear-bow-left",
  right: "legwear-bow-right",
  both: "legwear-bow-both",
  previewAssetId: "legwear-bow-both"
});

function annikaBowStockingsUnlocked() {
  const style = ANNIKA_BOW_STOCKING_STYLE;
  return [style.left, style.right, style.both].every(id => isClosetAssetUnlocked(id, "annika"));
}

function applyAnnikaBowStockingPlacement(placement) {
  const outfit = getCurrentOutfit();
  const style = ANNIKA_BOW_STOCKING_STYLE;
  if (placement === "left") outfit.legwear = style.left;
  else if (placement === "right") outfit.legwear = style.right;
  else if (placement === "both") outfit.legwear = style.both;
  else if (placement === "clear" && [style.left, style.right, style.both].includes(outfit.legwear)) outfit.legwear = null;
  persist();
  renderPeep();
  renderClosetOptions();
}

function showAnnikaBowStockingPopover(card) {
  removeSockPopover();
  const style = ANNIKA_BOW_STOCKING_STYLE;
  const outfit = getCurrentOutfit();

  const popover = document.createElement("div");
  popover.className = "sock-popover";
  popover.setAttribute("role", "dialog");
  popover.setAttribute("aria-label", "Bow Stockings placement");

  const topRow = document.createElement("div");
  topRow.className = "sock-popover-top";
  const title = document.createElement("span");
  title.textContent = "Placement";
  topRow.append(title);

  const close = document.createElement("button");
  close.type = "button";
  close.className = "sock-popover-close";
  close.textContent = "×";
  close.setAttribute("aria-label", "Close stocking placement");
  close.addEventListener("click", event => {
    event.stopPropagation();
    openSockStyleId = null;
    removeSockPopover();
    renderClosetOptions();
  });
  topRow.append(close);
  popover.append(topRow);

  const buttons = document.createElement("div");
  buttons.className = "sock-popover-buttons";
  buttons.append(makeSockPlacementButton("L", outfit.legwear === style.left, event => {
    event.stopPropagation();
    applyAnnikaBowStockingPlacement("left");
  }, "Bow stocking on left leg"));
  buttons.append(makeSockPlacementButton("R", outfit.legwear === style.right, event => {
    event.stopPropagation();
    applyAnnikaBowStockingPlacement("right");
  }, "Bow stocking on right leg"));
  buttons.append(makeSockPlacementButton("LR", outfit.legwear === style.both, event => {
    event.stopPropagation();
    applyAnnikaBowStockingPlacement("both");
  }, "Bow stockings on both legs"));
  popover.append(buttons);

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "sock-popover-remove";
  remove.textContent = "Remove";
  remove.disabled = ![style.left, style.right, style.both].includes(outfit.legwear);
  remove.addEventListener("click", event => {
    event.stopPropagation();
    applyAnnikaBowStockingPlacement("clear");
  });
  popover.append(remove);

  closetPanel.append(popover);
  const panelRect = closetPanel.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  const popHeight = popover.offsetHeight || 128;
  const desiredTop = cardRect.top - panelRect.top + (cardRect.height / 2) - (popHeight / 2);
  const top = Math.max(58, Math.min(closetPanel.clientHeight - popHeight - 14, desiredTop));
  popover.style.top = `${top}px`;
}

function renderAnnikaBowStockingsCard() {
  const style = ANNIKA_BOW_STOCKING_STYLE;
  const outfit = getCurrentOutfit();
  const unlocked = annikaBowStockingsUnlocked();
  const active = [style.left, style.right, style.both].includes(outfit.legwear);

  const card = document.createElement("button");
  card.type = "button";
  card.className = "sock-style-card";
  if (active) card.classList.add("equipped");
  if (!unlocked) card.classList.add("locked");
  if (openSockStyleId === style.id) card.classList.add("open");
  card.setAttribute("aria-expanded", String(openSockStyleId === style.id));
  card.setAttribute("aria-label", "Bow Stockings. Choose left, right, or both.");
  card.append(makeThumb(style.previewAssetId, { boxW: 94, boxH: 82, targetW: 58, targetH: 62 }));

  const name = document.createElement("span");
  name.className = "sock-style-name";
  name.textContent = style.label;
  card.append(name);

  if (!unlocked) {
    const lock = document.createElement("span");
    lock.className = "closet-lock";
    lock.textContent = "🔒";
    lock.setAttribute("aria-hidden", "true");
    card.append(lock);
  }

  const placement = document.createElement("span");
  placement.className = "sock-style-current";
  placement.textContent = outfit.legwear === style.left ? "Left"
    : outfit.legwear === style.right ? "Right"
    : outfit.legwear === style.both ? "Both"
    : "Tap to place";
  card.append(placement);

  card.addEventListener("click", () => {
    if (!unlocked) {
      showToast("Bow Stockings are locked — unlock them from the Shop!");
      return;
    }
    openSockStyleId = openSockStyleId === style.id ? null : style.id;
    renderClosetOptions();
  });
  closetOptions.append(card);

  if (openSockStyleId === style.id) {
    requestAnimationFrame(() => showAnnikaBowStockingPopover(card));
  }
}

function renderAnnikaLegwearOptions(group) {
  const helper = document.createElement("p");
  helper.className = "sock-helper";
  helper.textContent = "Tap Bow Stockings, then choose left, right, or both.";
  closetOptions.append(helper);

  if (group.allowNone) {
    closetOptions.append(makeOptionCard({
      label: "None",
      none: true,
      selected: getCurrentOutfit().legwear == null,
      onClick: () => chooseSingle(group, null)
    }));
  }

  renderAnnikaBowStockingsCard();

  for (const id of group.options) {
    const asset = ANNIKA_ASSETS[id];
    if (!asset) continue;
    const unlocked = isClosetAssetUnlocked(id, "annika");
    closetOptions.append(makeOptionCard({
      assetId: id,
      label: asset.label,
      selected: getCurrentOutfit().legwear === id,
      locked: !unlocked,
      onClick: () => {
        if (!unlocked) {
          showToast(closetLockedMessage(id, asset));
          return;
        }
        chooseSingle(group, id);
      }
    }));
  }
}

function closetLockedMessage(id, asset) {
  const questRewardHints = {
    "daisy-crown": "Daisy Crown is locked — complete Meadow Level 40 with this OC in Duck Quest!",
    "ocean-sunglasses": "Sunglasses are locked — complete Ocean Level 80 with this OC in Duck Quest!",
    "candy-hairclip": "Candy Hairclip is locked — complete Candyland Level 120 with this OC in Duck Quest!",
    "halo": "Halo is locked — complete Cloud Garden Level 160 with this OC in Duck Quest!",
    "city-crown": "City Crown is locked — complete City Streets Level 200 with this OC in Duck Quest!"
  };
  const loveInterestWardrobe = {
    "lukio-hair-streak":"Lukio","lukio-hoodie":"Lukio","lukio-shorts":"Lukio","lukio-socks":"Lukio","lukio-booties":"Lukio",
    "shino-beret":"Shinobu","shino-sweater":"Shinobu","shino-sleeve":"Shinobu","shino-jeans":"Shinobu","shino-boots":"Shinobu",
    "cheryln-hairpin":"Cheryln","cheryln-sweater":"Cheryln","cheryln-shorts":"Cheryln","cheryln-tights":"Cheryln","cheryln-boots":"Cheryln",
    "hibiki-ribbon":"Hibiki","hibiki-shirt":"Hibiki","hibiki-coat":"Hibiki","hibiki-back-coat":"Hibiki","hibiki-coat-sleeve":"Hibiki","hibiki-shorts":"Hibiki","hibiki-stockings":"Hibiki","hibiki-boots":"Hibiki",
    "devlin-shirt":"Devlin","devlin-vest":"Devlin","devlin-tie":"Devlin","devlin-pants":"Devlin","devlin-belt":"Devlin","devlin-loafers":"Devlin","devlin-bangs-pinned":"Devlin",
    "yuzuru-shirt":"Yuzuru","yuzuru-shorts":"Yuzuru","yuzuru-socks":"Yuzuru","yuzuru-shoes":"Yuzuru","yuzuru-bracelet":"Yuzuru",
    "westley-top":"Westley","westley-jacket":"Westley","westley-sleeve":"Westley","westley-pants":"Westley","westley-boots":"Westley","westley-face-makeup":"Westley",
    "circe-tank-top":"Circe","circe-sweater":"Circe","circe-sleeve":"Circe","circe-shorts":"Circe","circe-stockings":"Circe","circe-shoes":"Circe","circe-choker":"Circe",
    "quin-shirt":"Quin","quin-jacket":"Quin","quin-back-jacket":"Quin","quin-sleeve":"Quin","quin-shorts":"Quin","quin-boots":"Quin","quin-hairpins":"Quin",
    "kiri-top":"Kiri","kiri-sleeve":"Kiri","kiri-capris":"Kiri","kiri-socks":"Kiri","kiri-shoes":"Kiri","kiri-hairpiece":"Kiri",
    "midori-suit":"Midori","midori-sleeve":"Midori","midori-shorts":"Midori","midori-stockings":"Midori","midori-boots":"Midori","midori-scarf":"Midori","midori-low-ponytail":"Midori",
    "luka-shirt":"Luka","luka-jacket":"Luka","luka-jeans":"Luka","luka-sneakers":"Luka","luka-back-hair":"Luka","luka-bangs":"Luka",
    "cybil-shirt":"Cybil","cybil-vest":"Cybil","cybil-sleeve":"Cybil","cybil-shorts":"Cybil","cybil-stockings":"Cybil","cybil-boots":"Cybil","cybil-ponytail":"Cybil",
    "nico-shirt":"Nico","nico-jacket":"Nico","nico-sleeve":"Nico","nico-shorts":"Nico","nico-socks":"Nico","nico-shoes":"Nico","nico-hat":"Nico","nico-back-bow":"Nico",
    "nene-shirt":"Nene","nene-shirt-sleeve":"Nene","nene-sweater":"Nene","nene-sweater-sleeve":"Nene","nene-pants":"Nene","nene-shoes":"Nene","nene-glasses":"Nene",
    "moriko-hoodie":"Moriko","moriko-sleeve":"Moriko","moriko-pants":"Moriko","moriko-shoes":"Moriko","moriko-necklace":"Moriko","moriko-hair":"Moriko","moriko-bangs":"Moriko",
    "jenson-top":"Jenson","jenson-pants":"Jenson","jenson-shoes":"Jenson","jenson-glasses":"Jenson"
  };
  const mihoLove = /^look-(ranger|lovell|collin|beau|ein|ideno|hinaru)-/.exec(id);
  if (mihoLove) return `${asset.label} is locked — meet ${mihoLove[1][0].toUpperCase()+mihoLove[1].slice(1)} while exploring Duck Quest as Miho!`;
  if (loveInterestWardrobe[id]) return `${asset.label} is locked — meet ${loveInterestWardrobe[id]} while exploring Duck Quest as Miko!`;
  return questRewardHints[id] || `${asset.label} is locked — unlock it from the Shop!`;
}

function getSavedOutfitCollection(characterId = save.selectedCharacter) {
  if (!save.savedOutfitCombinations || typeof save.savedOutfitCombinations !== "object") save.savedOutfitCombinations = {};
  if (!Array.isArray(save.savedOutfitCombinations[characterId])) save.savedOutfitCombinations[characterId] = [];
  return save.savedOutfitCombinations[characterId];
}
function renderSavedOutfits() {
  const presets = getSavedOutfitCollection();
  const description = document.createElement("p");
  description.textContent = "Save your current mix-and-match look, then load it again anytime ♡ (up to 20 per character)";
  closetOptions.append(description);
  const saveButton = document.createElement("button");
  saveButton.type="button";
  saveButton.className="miho-look-choice";
  saveButton.textContent="♡ Save Current Outfit";
  saveButton.disabled = presets.length >= 20;
  saveButton.addEventListener("click", () => {
    const entryName=window.prompt("Name this outfit combination:", `Outfit ${presets.length+1}`);
    if (entryName === null) return;
    const name=entryName.trim().slice(0,50);
    if (!name) return;
    presets.push({name, outfit:structuredClone(getCurrentOutfit())});
    persist(); renderClosetOptions();
  });
  closetOptions.append(saveButton);
  for (let index=0; index<presets.length;index++) {
    const entry=presets[index];
    if (!entry || !entry.outfit) continue;
    const row=document.createElement("div"); row.className="saved-outfit-combination";
    const load=document.createElement("button"); load.type="button";
    load.className="miho-look-choice"; load.textContent=`♡ ${entry.name}`;
    load.addEventListener("click", () => {
      const id=save.selectedCharacter;
      const candidate=structuredClone(entry.outfit);
      const unlocked=new Set(getCharacterUnlockedItems(id));
      const assetMap=getCharacterAssetMap(id);
      for (const [key,value] of Object.entries(candidate)) {
        if (Array.isArray(value)) candidate[key]=value.filter(x=>!assetMap[x]||unlocked.has(x));
        else if (typeof value==="string" && assetMap[value] && !unlocked.has(value)) candidate[key]=null;
      }
      save.characterOutfits[id]=candidate;
      persist(); renderPeep(); renderClosetOptions();
    });
    const del=document.createElement("button"); del.type="button";
    del.className="miho-look-choice"; del.textContent="Delete";
    del.addEventListener("click",()=>{presets.splice(index,1);persist();renderClosetOptions();});
    row.append(load,del); closetOptions.append(row);
  }
}

function renderClosetOptions() {
  const closetGroups = getCharacterCloset(save.selectedCharacter);
  if (!closetGroups.some(g => g.id === currentClosetTab)) currentClosetTab = closetGroups[0]?.id || "hair";
  const group = closetGroups.find(g => g.id === currentClosetTab) || closetGroups[0];
  removeSockPopover();
  closetOptions.innerHTML = "";

  if (group.type === "saved-outfits") {
    renderSavedOutfits();
    return;
  }

  if (group.type === "hair") {
    renderHairOptions(group);
    return;
  }

  if (group.type === "socks") {
    renderSockOptions();
    return;
  }

  if (group.type === "annika-legwear") {
    renderAnnikaLegwearOptions(group);
    return;
  }

  if (group.allowNone) {
    closetOptions.append(makeOptionCard({
      label: "None",
      none: true,
      selected: getCurrentOutfit()[group.id] == null,
      onClick: () => chooseSingle(group, null)
    }));
  }

  for (const id of group.options) {
    const asset = getCharacterAssetMap(save.selectedCharacter)[id];
    if (!asset) continue;

    const unlocked = isClosetAssetUnlocked(id);

    if (group.type === "multi") {
      const outfit = getCurrentOutfit();
      const selected = Array.isArray(outfit[group.id]) ? outfit[group.id] : [];
      closetOptions.append(makeOptionCard({
        assetId: id,
        label: asset.label,
        selected: selected.includes(id),
        locked: !unlocked,
        onClick: () => {
          if (!unlocked) {
            showToast(closetLockedMessage(id, asset));
            return;
          }
          const outfit = getCurrentOutfit();
          const next = new Set(Array.isArray(outfit[group.id]) ? outfit[group.id] : []);
          next.has(id) ? next.delete(id) : next.add(id);
          outfit[group.id] = [...next];
          if (save.selectedCharacter === "miho") outfit.mihoLook = null;
          persist();
          renderPeep();
          renderClosetOptions();
        }
      }));
    } else {
      closetOptions.append(makeOptionCard({
        assetId: id,
        label: asset.label,
        selected: getCurrentOutfit()[group.id] === id,
        locked: !unlocked,
        onClick: () => {
          if (!unlocked) {
            showToast(closetLockedMessage(id, asset));
            return;
          }
          chooseSingle(group, id);
        }
      }));
    }
  }
  if(group.id==='extras' && isClosetAssetUnlocked('city-crown')){
    const picker=document.createElement('label');picker.className='city-crown-picker-v345';
    picker.textContent='City Crown heart color ♡ ';
    const color=document.createElement('input');color.type='color';color.id='cityCrownHeartColorV345';
    color.value=save.cityCrownHeartColors?.[save.selectedCharacter]||'#ed78a4';
    color.setAttribute('aria-label','City Crown heart color');
    color.addEventListener('input',()=>{
      if(!save.cityCrownHeartColors || typeof save.cityCrownHeartColors!=='object')save.cityCrownHeartColors={};
      save.cityCrownHeartColors[save.selectedCharacter]=color.value;
      persist();renderPeep();
    });
    picker.append(color);closetOptions.append(picker);
  }
}



// -------------------- INVENTORY --------------------


function renderItemArtwork(container, item) {
  container.innerHTML = "";

  if (item?.image) {
    const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "lazy";
    img.src = item.image;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";

    if (Array.isArray(item.thumbBounds) && item.thumbBounds.length === 4) {
      container.classList.add("cropped-art-container");
      img.classList.add("cropped-item-art");

      const fitCrop = () => {
        const [x0, y0, x1, y1] = item.thumbBounds.map(Number);
        const bw = Math.max(1, x1 - x0);
        const bh = Math.max(1, y1 - y0);
        const cw = Math.max(36, container.clientWidth || 90);
        const ch = Math.max(36, container.clientHeight || 90);
        const pad = Math.max(5, Math.min(cw, ch) * 0.08);
        const scale = Math.min((cw - pad * 2) / bw, (ch - pad * 2) / bh);
        const cx = (x0 + x1) / 2;
        const cy = (y0 + y1) / 2;

        img.style.width = `${1080 * scale}px`;
        img.style.height = `${1920 * scale}px`;
        img.style.left = `${cw / 2 - cx * scale}px`;
        img.style.top = `${ch / 2 - cy * scale}px`;
      };

      img.addEventListener("load", () => requestAnimationFrame(fitCrop), { once: true });
      requestAnimationFrame(fitCrop);
    } else {
      container.classList.remove("cropped-art-container");
    }

    img.addEventListener("error", () => {
      container.innerHTML = "";
      container.classList.remove("cropped-art-container");
      container.textContent = item.icon || "✦";
    }, { once: true });
    container.append(img);
    return;
  }

  container.classList.remove("cropped-art-container");
  container.textContent = item?.icon || "✦";
}



function getGiftPreference(itemId, character = getCurrentCharacter()) {
  if (!ITEMS[itemId] || !ITEMS[itemId].giftable) return null;
  return character.giftPreferences?.[itemId] || "okay";
}

function showGiftBurst(symbol = "♡") {
  const burst = document.createElement("div");
  burst.className = "gift-burst";
  burst.textContent = symbol;
  peepWrap.append(burst);
  setTimeout(() => burst.remove(), 1200);
}

const ROOM_MAKEOVER_LEGACY_SHELVES = new Set([
  'shelf-white', 'shelf-dark-brown', 'shelf-brown',
  'book-shelf-brown', 'book-shelf-white', 'book-shelf-dark',
  'dresser-brown', 'dresser-dark-brown'
]);

function inventoryItemsForCategory(category) {
  const itemIds = Object.keys(save.inventory || {})
    .filter(itemId => ITEMS[itemId]?.category === category
      && !ROOM_MAKEOVER_LEGACY_SHELVES.has(itemId)
      && inventoryQuantity(itemId) > 0);

  if (category !== "furniture") {
    return itemIds.sort((a, b) => ITEMS[a].name.localeCompare(ITEMS[b].name));
  }

  const grouped = [];
  const seenFamilies = new Set();

  for (const itemId of itemIds) {
    const item = ITEMS[itemId];
    if (isPaintableFurnitureItem(item)) {
      const familyId = item.furnitureFamily;
      if (seenFamilies.has(familyId)) continue;
      seenFamilies.add(familyId);
      const baseItemId = getPaintableFurnitureFamily(familyId)?.baseItemId;
      if (baseItemId && furnitureFamilyTotalOwned(familyId) > 0) grouped.push(baseItemId);
      continue;
    }
    grouped.push(itemId);
  }

  return grouped.sort((a, b) => ITEMS[a].name.localeCompare(ITEMS[b].name));
}

function renderInventory() {
  const category = INVENTORY_CATEGORIES[currentInventoryTab] || INVENTORY_CATEGORIES.crafting;
  const itemIds = inventoryItemsForCategory(currentInventoryTab);
  const quantity = totalInventoryItems(currentInventoryTab);

  document.querySelectorAll("[data-inventory-tab]").forEach(button => {
    const active = button.dataset.inventoryTab === currentInventoryTab;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });

  inventoryCategoryTitle.textContent = category.label;
  inventoryCategorySubtitle.textContent = category.subtitle;
  inventoryCategoryCount.textContent = `${quantity} item${quantity === 1 ? "" : "s"}`;
  inventoryGrid.innerHTML = "";

  if (!itemIds.length) {
    const empty = document.createElement("div");
    empty.className = "inventory-empty";
    const icon = document.createElement("div");
    icon.className = "inventory-empty-icon";
    icon.textContent = currentInventoryTab === "paint" ? "🎨" : currentInventoryTab === "food" ? "🍓" : currentInventoryTab === "furniture" ? "🪑" : "✦";
    const strong = document.createElement("strong");
    strong.textContent = `No ${category.label.toLowerCase()} yet`;
    const p = document.createElement("p");
    p.textContent = category.empty;
    empty.append(icon, strong, p);
    inventoryGrid.append(empty);
    return;
  }

  itemIds.forEach(itemId => {
    const item = ITEMS[itemId];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "inventory-item-card";
    button.dataset.itemId = itemId;

    const icon = document.createElement("span");
    icon.className = "inventory-item-icon";
    renderItemArtwork(icon, item);

    const name = document.createElement("strong");
    name.textContent = item.name;

    const qty = document.createElement("span");
    qty.className = "inventory-item-quantity";
    qty.textContent = isPaintableFurnitureItem(item)
      ? `×${furnitureFamilyTotalOwned(item.furnitureFamily)}`
      : `×${inventoryQuantity(itemId)}`;

    button.append(icon, name, qty);
    button.addEventListener("click", () => openInventoryItem(itemId));
    inventoryGrid.append(button);
  });
}

function getSelectedPaintableFurnitureItemId(familyId) {
  const ownedColors = furnitureFamilyOwnedColors(familyId);
  if (!ownedColors.length) return null;

  if (selectedFurnitureColorId) {
    const selectedId = furnitureFamilyItemId(familyId, selectedFurnitureColorId);
    if (selectedId && inventoryQuantity(selectedId) > 0) return selectedId;
  }

  const placedId = getRoomFurniture(save.room).petBed;
  if (placedId && ITEMS[placedId]?.furnitureFamily === familyId && inventoryQuantity(placedId) > 0) {
    selectedFurnitureColorId = ITEMS[placedId].furnitureColor;
    return placedId;
  }

  const whiteId = furnitureFamilyItemId(familyId, "white");
  if (whiteId && inventoryQuantity(whiteId) > 0) {
    selectedFurnitureColorId = "white";
    return whiteId;
  }

  selectedFurnitureColorId = ownedColors[0].id;
  return furnitureFamilyItemId(familyId, ownedColors[0].id);
}

function renderPaintableFurnitureColorPicker(familyId) {
  const wrap = document.createElement("div");
  wrap.className = "inventory-furniture-color-picker";

  const heading = document.createElement("div");
  heading.className = "inventory-furniture-color-heading";
  const strong = document.createElement("strong");
  strong.textContent = "Choose a Color";
  const note = document.createElement("span");
  note.textContent = "Craft more colors in Furniture Crafting.";
  heading.append(strong, note);
  wrap.append(heading);

  const grid = document.createElement("div");
  grid.className = "inventory-furniture-color-grid";

  for (const color of furnitureFamilyOwnedColors(familyId)) {
    const itemId = furnitureFamilyItemId(familyId, color.id);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `inventory-furniture-color${selectedFurnitureColorId === color.id ? " selected" : ""}`;
    button.setAttribute("aria-label", `${color.label} ${getPaintableFurnitureFamily(familyId)?.name || "Furniture"}`);
    button.title = color.label;

    const swatch = document.createElement("span");
    swatch.className = "inventory-furniture-color-swatch";
    swatch.style.background = color.swatch;

    const count = document.createElement("small");
    count.textContent = inventoryQuantity(itemId) > 1 ? `${color.label} ×${inventoryQuantity(itemId)}` : color.label;

    button.append(swatch, count);
    button.addEventListener("click", () => {
      selectedFurnitureColorId = color.id;
      renderInventoryItemSheet();
    });
    grid.append(button);
  }

  wrap.append(grid);
  return wrap;
}

function renderInventoryItemSheet() {
  const itemId = selectedInventoryItemId;
  const item = ITEMS[itemId];
  const paintableFurniture = isPaintableFurnitureItem(item);
  const quantity = paintableFurniture ? furnitureFamilyTotalOwned(item.furnitureFamily) : inventoryQuantity(itemId);
  if (!item || !quantity) {
    closeInventoryItem();
    return;
  }

  const selectedFurnitureItemId = paintableFurniture ? getSelectedPaintableFurnitureItemId(item.furnitureFamily) : null;
  const selectedFurnitureItem = selectedFurnitureItemId ? ITEMS[selectedFurnitureItemId] : null;
  const category = INVENTORY_CATEGORIES[item.category];
  renderItemArtwork(inventorySheetIcon, selectedFurnitureItem || item);
  inventorySheetCategory.textContent = category?.label || "Item";
  inventorySheetName.textContent = paintableFurniture ? getPaintableFurnitureFamily(item.furnitureFamily)?.name || item.name : item.name;
  inventorySheetQuantity.textContent = paintableFurniture
    ? `You have ×${quantity} total · ${furnitureFamilyOwnedColors(item.furnitureFamily).length} color${furnitureFamilyOwnedColors(item.furnitureFamily).length === 1 ? "" : "s"}`
    : `You have ×${quantity}`;
  inventorySheetActions.innerHTML = "";
  if(itemId==='exp-candy-large'||itemId==='exp-candy-small'){
    const info=document.createElement('div');
    info.className='inventory-furniture-placement';
    info.textContent='Use EXP Candies from Duck Quest → Token Shop to boost your active OC.';
    inventorySheetActions.append(info);
  }
  inventoryGiftPreference.classList.add("hidden");
  inventoryGiftPreference.innerHTML = "";

  if (item.giftable && item.category === "food") {
    const character = getCurrentCharacter();
    const preferenceId = getGiftPreference(itemId, character);
    const reaction = GIFT_REACTIONS[preferenceId] || GIFT_REACTIONS.okay;
    const maxGiftQuantity = Math.max(1, Math.min(10, quantity));
    selectedGiftQuantity = Math.max(1, Math.min(selectedGiftQuantity, maxGiftQuantity));

    inventoryGiftPreference.classList.remove("hidden");
    inventoryGiftPreference.textContent = `${character.name}: ${reaction.label} · +${reaction.happiness} Happiness each`;

    const quantityBlock = document.createElement("div");
    quantityBlock.className = "shop-quantity-block";

    const quantityLabel = document.createElement("span");
    quantityLabel.className = "shop-quantity-label";
    quantityLabel.textContent = "How many to gift?";

    const quantityStepper = document.createElement("div");
    quantityStepper.className = "shop-quantity-stepper";

    const minusButton = document.createElement("button");
    minusButton.type = "button";
    minusButton.textContent = "−";
    minusButton.setAttribute("aria-label", "Gift one fewer");

    const quantityValue = document.createElement("strong");

    const plusButton = document.createElement("button");
    plusButton.type = "button";
    plusButton.textContent = "+";
    plusButton.setAttribute("aria-label", "Gift one more");

    const quantityNote = document.createElement("small");
    quantityNote.textContent = `Up to 10 at a time · You have ×${quantity}`;

    const giftButton = document.createElement("button");
    giftButton.type = "button";
    giftButton.className = "inventory-action primary";

    const refreshGiftQuantity = () => {
      selectedGiftQuantity = Math.max(1, Math.min(selectedGiftQuantity, maxGiftQuantity));
      quantityValue.textContent = `×${selectedGiftQuantity}`;
      minusButton.disabled = selectedGiftQuantity <= 1;
      plusButton.disabled = selectedGiftQuantity >= maxGiftQuantity;
      giftButton.textContent = `Gift ×${selectedGiftQuantity} to ${character.name}`;
    };

    minusButton.addEventListener("click", () => {
      selectedGiftQuantity -= 1;
      refreshGiftQuantity();
    });
    plusButton.addEventListener("click", () => {
      selectedGiftQuantity += 1;
      refreshGiftQuantity();
    });
    giftButton.addEventListener("click", () => giftInventoryItem(itemId, selectedGiftQuantity));

    quantityStepper.append(minusButton, quantityValue, plusButton);
    quantityBlock.append(quantityLabel, quantityStepper, quantityNote);
    inventorySheetActions.append(quantityBlock, giftButton);
    refreshGiftQuantity();
  }

  if (item.category === "furniture") {
    const placementItemId = paintableFurniture ? selectedFurnitureItemId : itemId;
    const placementItem = ITEMS[placementItemId];

    if (paintableFurniture) {
      inventorySheetActions.append(renderPaintableFurnitureColorPicker(item.furnitureFamily));
    }

    const placementNote = document.createElement("div");
    placementNote.className = "inventory-furniture-placement";
    placementNote.textContent = furniturePlacementText(placementItemId);
    inventorySheetActions.append(placementNote);

    const roomFurniture = getRoomFurniture(save.room);
    const isPlaced = roomFurniture[placementItem.furnitureSlot] === placementItemId;

    const placeButton = document.createElement("button");
    placeButton.type = "button";
    placeButton.className = `inventory-action primary${isPlaced ? " placed" : ""}`;
    const isBookShelf = placementItem.furnitureSlot === "bookShelf";
    placeButton.textContent = isBookShelf
      ? (isPlaced ? "Selected Shelf" : "Use This Shelf")
      : (isPlaced ? "Remove from Room" : "Place in Room");
    placeButton.disabled = Boolean(isBookShelf && isPlaced);
    placeButton.addEventListener("click", () => placeFurnitureItemInCurrentRoom(placementItemId));
    inventorySheetActions.append(placeButton);
  }

  const sellTargetId = paintableFurniture ? selectedFurnitureItemId : itemId;
  const sellTarget = ITEMS[sellTargetId];
  if (sellTarget?.sellValue > 0) {
    const sellButton = document.createElement("button");
    sellButton.type = "button";
    sellButton.className = "inventory-action sell";
    sellButton.innerHTML = `<span>Sell 1${paintableFurniture ? ` · ${furnitureColorOption(sellTarget.furnitureColor).label}` : ""}</span><span class="inventory-sell-price">🩷 ${sellTarget.sellValue}</span>`;
    sellButton.addEventListener("click", () => sellInventoryItem(sellTargetId));
    inventorySheetActions.append(sellButton);
  }
}

function openInventoryItem(itemId) {
  const item = ITEMS[itemId];
  if (!item) return;
  if (isPaintableFurnitureItem(item)) {
    if (furnitureFamilyTotalOwned(item.furnitureFamily) <= 0) return;
    selectedFurnitureColorId = null;
  } else if (inventoryQuantity(itemId) <= 0) return;
  selectedInventoryItemId = itemId;
  selectedGiftQuantity = 1;
  inventoryItemSheet.classList.remove("hidden");
  inventoryItemSheet.setAttribute("aria-hidden", "false");
  renderInventoryItemSheet();
}

function closeInventoryItem() {
  selectedInventoryItemId = null;
  selectedFurnitureColorId = null;
  selectedGiftQuantity = 1;
  inventoryItemSheet.classList.add("hidden");
  inventoryItemSheet.setAttribute("aria-hidden", "true");
}

function sellInventoryItem(itemId) {
  const item = ITEMS[itemId];
  if (!item || item.sellValue <= 0 || !removeInventoryItem(itemId, 1)) return;

  if (item.category === "furniture" && inventoryQuantity(itemId) <= 0) {
    clearFurnitureItemFromRooms(itemId);
  }

  save.coins += item.sellValue;
  recordCoinsEarned(item.sellValue);
  persist();
  renderRoom();
  renderInventory();

  if (isPaintableFurnitureItem(item)) {
    selectedFurnitureColorId = null;
    if (furnitureFamilyTotalOwned(item.furnitureFamily) > 0) renderInventoryItemSheet();
    else closeInventoryItem();
  } else if (inventoryQuantity(itemId) > 0) renderInventoryItemSheet();
  else closeInventoryItem();

  showToast(`Sold ${item.name} for ${item.sellValue} Pink Coins. ♡`);
}

function giftInventoryItem(itemId, quantity = 1) {
  const item = ITEMS[itemId];
  if (!item || !item.giftable) return;

  const available = inventoryQuantity(itemId);
  const amount = Math.max(1, Math.min(10, available, Math.floor(Number(quantity) || 1)));
  if (!available || !removeInventoryItem(itemId, amount)) return;

  const character = getCurrentCharacter();
  const preferenceId = getGiftPreference(itemId, character);
  const reaction = GIFT_REACTIONS[preferenceId] || GIFT_REACTIONS.okay;
  const totalHappiness = reaction.happiness * amount;
  addCharacterHappiness(totalHappiness);
  persist();

  closeInventoryItem();
  closeInventoryAll();
  setExpression(reaction.expression, reaction.duration);
  showGiftBurst(reaction.burst);

  const gained = Math.max(0, totalHappiness);
  const happinessText = gained > 0 ? ` +${gained} Happiness!` : " No Happiness lost.";
  const itemText = amount > 1 ? `${item.name} ×${amount}` : item.name;
  showToast(`${character.name} ${preferenceId === "favorite" ? "loved" : preferenceId === "like" ? "liked" : preferenceId === "okay" ? "enjoyed" : "wasn’t too excited about"} ${itemText}.${happinessText}`);
}

function openInventory() {
  closeCloset();
  closeCraftSheet();
  crafterPanel.classList.add("hidden");
  closeDuckDetail();
  duckipediaPanel.classList.add("hidden");
  closeInventoryItem();
  inventoryPanel.classList.add("hidden");
  closeShopItem();
  shopPanel.classList.add("hidden");
  clearDailyTimer();
  dailiesPanel.classList.add("hidden");
  statusPanel.classList.add("hidden");
  tasksPanel.classList.add("hidden");
  taskFormPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
  inventoryPanel.classList.remove("hidden");
  closeInventoryItem();
  renderInventory();
}

function closeInventoryToBook() {
  closeInventoryItem();
  inventoryPanel.classList.add("hidden");
  bookPanel.classList.remove("hidden");
}

function closeInventoryAll() {
  closeInventoryItem();
  inventoryPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
}















// -------------------- ROOM FURNITURE --------------------

const EMPTY_ROOM_FURNITURE = Object.freeze({
  left: "bookshelf",
  petBed: null,
  rug: null,
  lights: null,
  bookShelf: "book-shelf-brown"
});

const SHELF_DUCK_PERCHES = Object.freeze([
  // v24.117: these centers are calibrated to the actual six shelf ledges.
  // The visible bottom of a 500×500 duck sprite now lands on each black shelf line.
  { left: 8.5, top: 31.3, width: 11.5 },
  { left: 8.5, top: 43.8, width: 11.5 },
  { left: 8.5, top: 56.8, width: 11.5 },
  { left: 8.5, top: 69.3, width: 11.5 },
  { left: 8.5, top: 81.2, width: 11.5 },
  { left: 8.5, top: 94.4, width: 11.5 }
]);

const DRESSER_DUCK_PERCH = Object.freeze({
  left: 11.7,
  top: 63.3,
  width: 13.5
});

const PETBED_DUCK_PERCH = Object.freeze({
  left: 23.2,
  top: 91.0,
  width: 16.0
});

function normalizeRoomFurniture() {
  if (!save.roomFurniture || typeof save.roomFurniture !== "object") save.roomFurniture = {};
  if (save.furnitureChoicesMigratedV24391) return;
  if (!save.inventory || typeof save.inventory !== 'object') save.inventory={};
  // Old purchasable dresser colors are ONE reusable furniture choice now.
  const oldDresserIds=['dresser-brown','dresser-dark-brown'];
  const owned=oldDresserIds.some(id=>Number(save.inventory[id]||0)>0);
  let wasPlaced=false;
  for (const room of Object.values(save.roomFurniture)) {
    if (!room || typeof room!=='object') continue;
    if (oldDresserIds.includes(room.left)){room.left='dresser';wasPlaced=true;}
    else if (['shelf-white','shelf-dark-brown','shelf-brown'].includes(room.left))room.left='bookshelf';
    else if (room.left == null)room.left='bookshelf'; // In v24.390 this displayed the free shelf.
  }
  if (owned || wasPlaced)save.inventory.dresser=Math.max(1,Number(save.inventory.dresser||0));
  save.inventory.bookshelf=Math.max(1,Number(save.inventory.bookshelf||0));
  save.furnitureChoicesMigratedV24391=true;
  try{persist();}catch(_){}
}

function getRoomFurniture(roomId = save.room) {
  normalizeRoomFurniture();
  const storageId = mainRoomStorageId(roomId);
  const savedRoom = save.roomFurniture[storageId];
  const result = {
    ...EMPTY_ROOM_FURNITURE,
    ...(savedRoom && typeof savedRoom === "object" ? savedRoom : {})
  };
  return result;
}

function ensureRoomFurniture(roomId = save.room) {
  normalizeRoomFurniture();
  const storageId = mainRoomStorageId(roomId);
  if (!save.roomFurniture[storageId] || typeof save.roomFurniture[storageId] !== "object") {
    save.roomFurniture[storageId] = { ...EMPTY_ROOM_FURNITURE };
  }
  return save.roomFurniture[storageId];
}

function getPlacedFurnitureItem(slot, roomId = save.room) {
  const itemId = getRoomFurniture(roomId)[slot];
  return itemId && ITEMS[itemId]?.category === "furniture" ? ITEMS[itemId] : null;
}

function currentLeftFurnitureType(roomId = save.room) {
  return getPlacedFurnitureItem("left", roomId)?.furnitureType || null;
}

function furnitureSlotLabel(slot) {
  return slot === "left" ? "Left Furniture"
    : slot === "petBed" ? "Pet Bed"
    : slot === "rug" ? "Rug"
    : slot === "lights" ? "Wall Lights"
    : slot === "bookShelf" ? "Book Shelf"
    : "Furniture";
}

function renderFurnitureOverlay(img, itemId) {
  const item = itemId ? ITEMS[itemId] : null;
  if (!item?.image || item.category !== "furniture") {
    img.removeAttribute("src");
    img.classList.add("hidden");
    return;
  }
  if (img.getAttribute("src") !== item.image) img.src = item.image;
  img.alt = item.name;
  img.classList.remove("hidden");
}


function reserveBookFurniturePerches(roomId = save.room) {
  const leftType = currentLeftFurnitureType(roomId);
  const displays = ensureFurnitureDuckDisplays(roomId);
  let changed = false;

  // v24.98: the Book stays on the floor when a Six-Shelf is used,
  // so all 6 shelf spots remain available for ducks.
  if (leftType === "dresser" && displays.dresser) {
    displays.dresser = null;
    changed = true;
  }

  return changed;
}

function renderRoomBookPlacement() {
  // v24.285: the Book now has its own wall shelf above the OC.
  // It no longer moves onto the Six-Shelf or dresser.
  roomBookImage.classList.remove("on-shelf", "on-dresser");
  bookHotspot.classList.remove("on-shelf", "on-dresser");
  roomBookImage.classList.add("book-wall-shelf-v285");
  bookHotspot.classList.add("book-wall-shelf-v285");
}

function renderRoomFurniture() {
  const roomFurniture = getRoomFurniture(save.room);
  renderFurnitureOverlay(rugFurnitureDisplay, roomFurniture.rug);
  renderFurnitureOverlay(leftFurnitureDisplay, roomFurniture.left);
  renderFurnitureOverlay(petBedFurnitureDisplay, roomFurniture.petBed);
  renderFurnitureOverlay(lightsFurnitureDisplay, roomFurniture.lights);
  renderFurnitureOverlay(bookShelfFurnitureDisplay, roomFurniture.bookShelf);

  const leftType = currentLeftFurnitureType(save.room);
  leftFurnitureDisplay.classList.toggle("dresser-furniture", leftType === "dresser");
  leftFurnitureDisplay.classList.toggle("shelf-furniture", leftType === "shelf");

  renderRoomBookPlacement();
}

function placeFurnitureItemInCurrentRoom(itemId) {
  const item = ITEMS[itemId];
  if (!item || item.category !== "furniture" || inventoryQuantity(itemId) <= 0) return;

  const slot = item.furnitureSlot;
  if (!slot) return;

  const room = ROOMS.find(entry => entry.id === save.room) || ROOMS[0];
  const roomFurniture = ensureRoomFurniture(room.id);
  const currentId = roomFurniture[slot] || null;

  if (currentId === itemId) {
    if (slot === "bookShelf") {
      showToast(`${item.name} is already holding your Book. ♡`);
      return;
    }
    roomFurniture[slot] = null;
    persist();
    renderRoom();
    renderInventoryItemSheet();
    showToast(`${item.name} was removed from the ${room.name} room. ♡`);
    return;
  }

  const replacedName = currentId && ITEMS[currentId] ? ITEMS[currentId].name : null;
  roomFurniture[slot] = itemId;
  persist();
  renderRoom();
  renderInventoryItemSheet();

  showToast(replacedName
    ? `${item.name} replaced ${replacedName} in the ${room.name} room! ♡`
    : `${item.name} was placed in the ${room.name} room! ♡`);
}

function clearFurnitureItemFromRooms(itemId) {
  normalizeRoomFurniture();
  for (const roomFurniture of Object.values(save.roomFurniture)) {
    if (!roomFurniture || typeof roomFurniture !== "object") continue;
    for (const slot of Object.keys(EMPTY_ROOM_FURNITURE)) {
      if (roomFurniture[slot] === itemId) roomFurniture[slot] = null;
    }
  }
}

function furniturePlacementText(itemId) {
  const item = ITEMS[itemId];
  if (!item?.furnitureSlot) return "";
  const room = ROOMS.find(entry => entry.id === save.room) || ROOMS[0];
  const currentId = getRoomFurniture(room.id)[item.furnitureSlot] || null;

  if (item.furnitureSlot === "bookShelf") {
    if (currentId === itemId) {
      return `${item.name} is currently holding the Book above the OC.`;
    }
    if (currentId && ITEMS[currentId]) {
      return `The Book is currently on ${ITEMS[currentId].name}. Choose this color to switch it.`;
    }
    return `Choose this shelf to place the Book above the OC.`;
  }

  if (currentId === itemId) {
    return `Currently placed in ${room.name} · ${furnitureSlotLabel(item.furnitureSlot)}.`;
  }
  if (currentId && ITEMS[currentId]) {
    return `${furnitureSlotLabel(item.furnitureSlot)} currently has ${ITEMS[currentId].name}.`;
  }
  return `${furnitureSlotLabel(item.furnitureSlot)} is empty in ${room.name}.`;
}

function isFurnitureOwned(itemId) {
  return inventoryQuantity(itemId) > 0;
}


// -------------------- DUCK DISPLAY / COMPANIONS --------------------

function normalizeDuckDisplays() {
  if (!save.duckDisplays || typeof save.duckDisplays !== "object") {
    save.duckDisplays = {
      headByCharacter: {},
      secondHeadByCharacter: {},
      floorByRoom: {}
    };
  }

  if (!save.duckDisplays.headByCharacter || typeof save.duckDisplays.headByCharacter !== "object") {
    save.duckDisplays.headByCharacter = {};
  }

  if (!save.duckDisplays.secondHeadByCharacter || typeof save.duckDisplays.secondHeadByCharacter !== "object" || Array.isArray(save.duckDisplays.secondHeadByCharacter)) {
    save.duckDisplays.secondHeadByCharacter = {};
  }

  if (!save.duckDisplays.floorByRoom || typeof save.duckDisplays.floorByRoom !== "object") {
    save.duckDisplays.floorByRoom = {};
  }

  if (!save.duckDisplays.furnitureByRoom || typeof save.duckDisplays.furnitureByRoom !== "object") {
    save.duckDisplays.furnitureByRoom = {};
  }
}

function validDisplayDuckId(value) {
  const id = normalizeDuckId(value);
  return id && DUCKS[id] && isDuckUnlocked(id) ? id : null;
}

function currentHeadDuckId(characterId = save.selectedCharacter) {
  normalizeDuckDisplays();
  return validDisplayDuckId(save.duckDisplays.headByCharacter[characterId]);
}

function currentFloorDuckId(roomId = save.room) {
  normalizeDuckDisplays();
  return validDisplayDuckId(save.duckDisplays.floorByRoom[mainRoomStorageId(roomId)]);
}

function duckDisplayName(duckId) {
  return duckId && DUCKS[duckId] ? DUCKS[duckId].name : "None";
}

function ensureFurnitureDuckDisplays(roomId = save.room) {
  normalizeDuckDisplays();
  const storageId = mainRoomStorageId(roomId);
  if (!save.duckDisplays.furnitureByRoom[storageId] ||
      typeof save.duckDisplays.furnitureByRoom[storageId] !== "object") {
    save.duckDisplays.furnitureByRoom[storageId] = {
      shelf: {},
      dresser: null,
      petBed: null
    };
  }

  const roomDisplays = save.duckDisplays.furnitureByRoom[storageId];
  if (!roomDisplays.shelf || typeof roomDisplays.shelf !== "object") roomDisplays.shelf = {};
  if (!("dresser" in roomDisplays)) roomDisplays.dresser = null;
  if (!("petBed" in roomDisplays)) roomDisplays.petBed = null;
  return roomDisplays;
}

function getFurnitureDuckDisplays(roomId = save.room) {
  const displays = ensureFurnitureDuckDisplays(roomId);
  return {
    shelf: { ...(displays.shelf || {}) },
    dresser: validDisplayDuckId(displays.dresser),
    petBed: validDisplayDuckId(displays.petBed)
  };
}

function appendFurnitureDuck(duckId, placement, extraClass = "") {
  const id = validDisplayDuckId(duckId);
  if (!id) return;

  const duck = DUCKS[id];
  const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "lazy";
  img.src = duck.file;
  img.alt = "";
  img.className = `furniture-perched-duck${extraClass ? ` ${extraClass}` : ""}`;
  if (id === "goose" && extraClass === "shelf-perched-duck") {
    img.classList.add("goose-shelf-perch");
  }
  img.style.left = `${placement.left}%`;
  img.style.top = `${placement.top}%`;
  img.style.width = `${placement.width}%`;
  furnitureDuckLayer.append(img);
}

function renderFurnitureDuckPlacements(floorDuckFallbackId = null) {
  // Only rebuild the actual perched ducks. The dresser collectible in this
  // same layer is managed independently and should survive a room redraw.
  furnitureDuckLayer.querySelectorAll('.furniture-perched-duck').forEach(node => node.remove());

  const leftType = currentLeftFurnitureType(save.room);
  const roomFurniture = getRoomFurniture(save.room);
  const displays = getFurnitureDuckDisplays(save.room);

  if (leftType === "shelf" && roomFurniture.left) {
    SHELF_DUCK_PERCHES.slice(0, 6).forEach((placement, index) => {
      const duckId = displays.shelf[String(index + 1)];
      appendFurnitureDuck(duckId, placement, "shelf-perched-duck");
    });
  }

  // Dresser top is reserved for the Book.
  // v24.147: If the room has a pet bed but no separate pet-bed duck assigned,
  // let the room-floor duck rest in the bed automatically. This is the duck
  // visible in the user's room screenshots, so its position now follows the
  // pet-bed coordinate system instead of the viewport-bottom floor position.
  if (roomFurniture.petBed) {
    const petBedDuckId = validDisplayDuckId(displays.petBed) || validDisplayDuckId(floorDuckFallbackId);
    appendFurnitureDuck(petBedDuckId, PETBED_DUCK_PERCH, "petbed-perched-duck");
  }
}

function headDuckBangLayerAssetId(characterId) {
  return characterId === "peep" || characterId === "miho" || characterId === "annika" ? "bangs" : "";
}

function placeHeadDuckBehindFrontHair(container, layer, characterId) {
  if (characterId === "io") {
    layer.style.zIndex = "0";
    container.insertBefore(layer, container.firstChild);
    return true;
  }
  const assetId = headDuckBangLayerAssetId(characterId);
  if (!assetId) return false;
  const frontHair = container.querySelector(`[data-asset="${assetId}"]`);
  if (!frontHair) return false;
  const frontHairZ = frontHair.style.zIndex || "1";
  layer.style.zIndex = frontHairZ;
  container.insertBefore(layer, frontHair);
  return true;
}

function layerPeepHeadDuckBehindBangs() {
  const character = getCurrentCharacter();
  if (placeHeadDuckBehindFrontHair(peepLayers, headDuckDisplay, character.id)) return;

  // Keep the existing behavior for characters without a special front-hair rule.
  headDuckDisplay.style.zIndex = "12";
  peepWrap.insertBefore(headDuckDisplay, peepHotspot);
}

function insertPortraitHeadDuckLayer(container, layer, characterId) {
  if (placeHeadDuckBehindFrontHair(container, layer, characterId)) return;
  container.insertBefore(layer, container.firstChild);
}

function renderDuckPlacements() {
  normalizeDuckDisplays();

  const character = getCurrentCharacter();
  const headId = currentHeadDuckId(character.id);
  const floorId = currentFloorDuckId(save.room);

  if (headId) {
    const duck = DUCKS[headId];
    const placement = character.duckHeadPlacement || {
      left: 50,
      top: 38.7,
      width: 18
    };

    headDuckDisplay.decoding = "async";
    headDuckDisplay.fetchPriority = "high";
    if (headDuckDisplay.getAttribute("src") !== duck.file) headDuckDisplay.src = duck.file;
    headDuckDisplay.alt = `${duck.name} sitting on ${character.name}'s head`;
    headDuckDisplay.style.left = `${placement.left}%`;
    headDuckDisplay.style.top = `${placement.top}%`;
    headDuckDisplay.style.width = `${placement.width}%`;
    headDuckDisplay.classList.remove("hidden");
  } else {
    headDuckDisplay.removeAttribute("src");
    headDuckDisplay.alt = "";
    headDuckDisplay.classList.add("hidden");
  }

  layerPeepHeadDuckBehindBangs();

  const roomFurniture = getRoomFurniture(save.room);
  const furnitureDisplays = getFurnitureDuckDisplays(save.room);
  const explicitPetBedDuckId = validDisplayDuckId(furnitureDisplays.petBed);
  const floorDuckRestsInPetBed = Boolean(
    floorId &&
    roomFurniture.petBed &&
    (!explicitPetBedDuckId || explicitPetBedDuckId === floorId)
  );

  if (floorId && !floorDuckRestsInPetBed) {
    const duck = DUCKS[floorId];
    floorDuckDisplay.decoding = "async";
    floorDuckDisplay.fetchPriority = "auto";
    if (floorDuckDisplay.getAttribute("src") !== duck.file) floorDuckDisplay.src = duck.file;
    floorDuckDisplay.alt = `${duck.name} displayed on the room floor`;
    floorDuckDisplay.classList.remove("hidden");
  } else {
    floorDuckDisplay.removeAttribute("src");
    floorDuckDisplay.alt = "";
    floorDuckDisplay.classList.add("hidden");
  }

  renderFurnitureDuckPlacements(
    floorDuckRestsInPetBed && !explicitPetBedDuckId ? floorId : null
  );
}

function assignSelectedDuckToCurrentOc() {
  const duckId = validDisplayDuckId(selectedDuckId);
  if (!duckId) return;

  normalizeDuckDisplays();
  const character = getCurrentCharacter();
  const current = currentHeadDuckId(character.id);

  if (current === duckId) {
    delete save.duckDisplays.headByCharacter[character.id];
    persist();
    renderDuckPlacements();
    renderDuckDetailPlacementControls();
    showToast(`${DUCKS[duckId].name} hopped off ${character.name}'s head.`);
    return;
  }

  save.duckDisplays.headByCharacter[character.id] = duckId;
  persist();
  renderDuckPlacements();
  renderDuckDetailPlacementControls();
  showToast(`${DUCKS[duckId].name} is now ${character.name}'s duck!`);
}

function assignSelectedDuckToCurrentRoomFloor() {
  const duckId = validDisplayDuckId(selectedDuckId);
  if (!duckId) return;

  normalizeDuckDisplays();
  const room = ROOMS.find(entry => entry.id === save.room) || ROOMS[0];
  const storageId = mainRoomStorageId(room.id);
  const current = currentFloorDuckId(storageId);

  if (current === duckId) {
    delete save.duckDisplays.floorByRoom[storageId];
    persist();
    renderDuckPlacements();
    renderDuckDetailPlacementControls();
    showToast(`${DUCKS[duckId].name} was removed from the ${room.name} floor.`);
    return;
  }

  save.duckDisplays.floorByRoom[storageId] = duckId;
  persist();
  renderDuckPlacements();
  renderDuckDetailPlacementControls();
  showToast(`${DUCKS[duckId].name} is now hanging out in the ${room.name} room!`);
}


function assignSelectedDuckToShelf(slotNumber) {
  const duckId = validDisplayDuckId(selectedDuckId);
  const slot = String(Number(slotNumber));
  if (!duckId || !["1", "2", "3", "4", "5", "6"].includes(slot)) return;
  if (currentLeftFurnitureType(save.room) !== "shelf") return;

  const roomDisplays = ensureFurnitureDuckDisplays(save.room);
  const current = validDisplayDuckId(roomDisplays.shelf[slot]);

  if (current === duckId) {
    delete roomDisplays.shelf[slot];
    persist();
    renderDuckPlacements();
    renderDuckDetailPlacementControls();
    showToast(`${DUCKS[duckId].name} hopped off Shelf ${slot}. ♡`);
    return;
  }

  roomDisplays.shelf[slot] = duckId;
  persist();
  renderDuckPlacements();
  renderDuckDetailPlacementControls();
  showToast(`${DUCKS[duckId].name} is now sitting on Shelf ${slot}! 🦆`);
}

function assignSelectedDuckToFurniturePerch(type) {
  const duckId = validDisplayDuckId(selectedDuckId);
  if (!duckId || !["dresser", "petBed"].includes(type)) return;

  const roomFurniture = getRoomFurniture(save.room);
  const leftType = currentLeftFurnitureType(save.room);

  if (type === "dresser" && (leftType !== "dresser" || !roomFurniture.left)) return;
  if (type === "petBed" && !roomFurniture.petBed) return;

  const roomDisplays = ensureFurnitureDuckDisplays(save.room);
  const current = validDisplayDuckId(roomDisplays[type]);
  const label = type === "dresser" ? "dresser" : "pet bed";

  if (current === duckId) {
    roomDisplays[type] = null;
    persist();
    renderDuckPlacements();
    renderDuckDetailPlacementControls();
    showToast(`${DUCKS[duckId].name} hopped off the ${label}. ♡`);
    return;
  }

  roomDisplays[type] = duckId;
  persist();
  renderDuckPlacements();
  renderDuckDetailPlacementControls();
  showToast(`${DUCKS[duckId].name} is now on the ${label}!`);
}

function renderShelfDuckPicker(selectedDuckId) {
  duckShelfPicker.innerHTML = "";
  const displays = getFurnitureDuckDisplays(save.room);

  for (let slot = 1; slot <= 6; slot += 1) {
    const current = validDisplayDuckId(displays.shelf[String(slot)]);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "duck-shelf-choice";

    const label = document.createElement("strong");
    label.textContent = slot === 1 ? "Shelf 1 · Top"
      : slot === 6 ? "Shelf 6 · Bottom"
      : `Shelf ${slot}`;

    const detail = document.createElement("span");

    detail.textContent = current
      ? `${duckDisplayName(current)}${current === selectedDuckId ? " ✓" : ""}`
      : "Empty";
    button.classList.toggle("active", current === selectedDuckId);
    button.addEventListener("click", () => assignSelectedDuckToShelf(slot));

    button.append(label, detail);
    duckShelfPicker.append(button);
  }
}

function renderDuckDetailPlacementControls() {
  const duckId = validDisplayDuckId(selectedDuckId);

  if (!duckId) {
    duckDetailActions.classList.add("hidden");
    duckShelfPicker.classList.add("hidden");
    return;
  }

  duckDetailActions.classList.remove("hidden");

  const character = getCurrentCharacter();
  const room = ROOMS.find(entry => entry.id === save.room) || ROOMS[0];
  const roomFurniture = getRoomFurniture(room.id);
  const leftType = currentLeftFurnitureType(room.id);
  const furnitureDisplays = getFurnitureDuckDisplays(room.id);

  const headId = currentHeadDuckId(character.id);
  const floorId = currentFloorDuckId(room.id);
  const thisDuckOnHead = headId === duckId;
  const thisDuckOnFloor = floorId === duckId;
  const thisDuckOnDresser = furnitureDisplays.dresser === duckId;
  const thisDuckInPetBed = furnitureDisplays.petBed === duckId;

  assignDuckToOc.querySelector("strong").textContent =
    thisDuckOnHead ? `Remove from ${character.name}` : `Assign to ${character.name}`;

  assignDuckToOcNote.textContent = thisDuckOnHead
    ? `Take ${DUCKS[duckId].name} off ${character.name}'s head.`
    : headId
      ? `Replace ${duckDisplayName(headId)} on ${character.name}'s head.`
      : `Place ${DUCKS[duckId].name} on ${character.name}'s head.`;

  assignDuckToFloor.querySelector("strong").textContent =
    thisDuckOnFloor ? "Remove from Room Floor" : "Apply to Room Floor";

  assignDuckToFloorNote.textContent = thisDuckOnFloor
    ? `Remove ${DUCKS[duckId].name} from the ${room.name} room floor.`
    : floorId
      ? `Replace ${duckDisplayName(floorId)} on the ${room.name} room floor.`
      : `Place ${DUCKS[duckId].name} beside ${character.name} in the ${room.name} room.`;

  const hasShelf = leftType === "shelf" && Boolean(roomFurniture.left);
  const dresserPlaced = leftType === "dresser" && Boolean(roomFurniture.left);
  const hasPetBed = Boolean(roomFurniture.petBed);

  assignDuckToShelf.classList.toggle("hidden", !hasShelf);
  assignDuckToDresser.classList.add("hidden");
  assignDuckToPetBed.classList.toggle("hidden", !hasPetBed);

  if (hasShelf) {
    const occupied = Object.values(furnitureDisplays.shelf)
      .filter(value => validDisplayDuckId(value))
      .length;
    assignDuckToShelfNote.textContent = `Choose any Shelf 1–6 · ${occupied}/6 filled.`;
    renderShelfDuckPicker(duckId);
  } else {
    duckShelfPicker.classList.add("hidden");
  }

  if (hasPetBed) {
    assignDuckToPetBed.querySelector("strong").textContent =
      thisDuckInPetBed ? "Remove from Pet Bed" : "Assign to Pet Bed";
    assignDuckToPetBedNote.textContent = thisDuckInPetBed
      ? `Take ${DUCKS[duckId].name} out of the pet bed.`
      : furnitureDisplays.petBed
        ? `Replace ${duckDisplayName(furnitureDisplays.petBed)} in the pet bed.`
        : `Let ${DUCKS[duckId].name} cozy up in the pet bed.`;
  }

  assignDuckToOc.classList.toggle("active", thisDuckOnHead);
  assignDuckToFloor.classList.toggle("active", thisDuckOnFloor);
  assignDuckToDresser.classList.toggle("active", thisDuckOnDresser);
  assignDuckToPetBed.classList.toggle("active", thisDuckInPetBed);

  currentHeadDuckText.textContent =
    `${character.name}'s head: ${duckDisplayName(headId)}`;
  currentFloorDuckText.textContent =
    `${room.name} floor: ${duckDisplayName(floorId)}`;

  if (hasShelf) {
    const filled = Object.entries(furnitureDisplays.shelf)
      .filter(([, value]) => validDisplayDuckId(value))
      .map(([slot, value]) => `${slot}: ${duckDisplayName(value)}`);
    currentShelfDuckText.textContent = filled.length
      ? `Shelf ducks · ${filled.join(" · ")}`
      : "Shelf ducks: Empty";
  } else {
    currentShelfDuckText.textContent = "Shelf: No shelf placed";
  }

  currentDresserDuckText.textContent = dresserPlaced
    ? "Dresser: 📖 Book occupies the top"
    : "Dresser: No dresser placed";

  currentPetBedDuckText.textContent = hasPetBed
    ? `Pet bed: ${duckDisplayName(furnitureDisplays.petBed)}`
    : "Pet bed: No pet bed placed";
}


// -------------------- TINY DUCK SECRET SIGHTINGS --------------------

const TINY_DUCK_SPAWN_MIN_MS = 35000;
const TINY_DUCK_SPAWN_MAX_MS = 90000;
const TINY_DUCK_SPAWN_CHANCE = 0.22;
const TINY_DUCK_VISIBLE_MS = 9000;
const TINY_DUCK_STACK_SIGHTINGS = 4;
const TINY_DUCK_PILE_SIGHTINGS = 100;

let tinyDuckSpawnTimer = null;
let tinyDuckHideTimer = null;
let tinyDuckEl = null;

function scheduleTinyDuckCheck() {
  clearTimeout(tinyDuckSpawnTimer);

  const delay =
    TINY_DUCK_SPAWN_MIN_MS +
    Math.random() * (TINY_DUCK_SPAWN_MAX_MS - TINY_DUCK_SPAWN_MIN_MS);

  tinyDuckSpawnTimer = setTimeout(() => {
    tryTinyDuckSpawn();
    scheduleTinyDuckCheck();
  }, delay);
}

function tinyDuckCanAppearAtHome() {
  return currentRoomView === "main" &&
    isHomeRoomInteractive() &&
    !document.hidden &&
    !tinyDuckEl;
}

function randomTinyDuckPosition() {
  // Keep the duck in the middle-ish portion of the room so it stays tappable
  // and avoids the Book / Mirror hot spots near the extreme edges.
  return {
    left: 18 + Math.random() * 64,
    top: 18 + Math.random() * 58
  };
}

function tryTinyDuckSpawn(force = false) {
  if (!tinyDuckCanAppearAtHome()) return;
  if (!force && Math.random() > TINY_DUCK_SPAWN_CHANCE) return;

  const pos = randomTinyDuckPosition();
  const button = document.createElement("button");
  button.type = "button";
  button.className = "tiny-duck-secret";
  button.setAttribute("aria-label", "A tiny hidden duck!");
  button.style.left = `${pos.left}%`;
  button.style.top = `${pos.top}%`;

  const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "lazy";
  img.src = "assets/ducks/Tiny-duck.webp";
  img.alt = "Tiny Duck";
  button.append(img);

  button.addEventListener("click", event => {
    event.stopPropagation();
    collectTinyDuckSighting();
  });

  stage.append(button);
  tinyDuckEl = button;

  requestAnimationFrame(() => {
    button.classList.add("show");
  });

  clearTimeout(tinyDuckHideTimer);
  tinyDuckHideTimer = setTimeout(() => {
    hideTinyDuckSecret();
  }, TINY_DUCK_VISIBLE_MS);
}

function hideTinyDuckSecret() {
  clearTimeout(tinyDuckHideTimer);

  if (!tinyDuckEl) return;
  const el = tinyDuckEl;
  tinyDuckEl = null;

  el.classList.remove("show");
  setTimeout(() => el.remove(), 260);
}

function collectTinyDuckSighting() {
  if (!tinyDuckEl) return;

  save.tinyDuckSightings = Math.max(0, Number(save.tinyDuckSightings) || 0) + 1;
  const sightings = save.tinyDuckSightings;

  const tinyWasNew = unlockDuck("tiny-duck", {
    notify: false,
    persistNow: false
  });

  let stackWasNew = false;
  if (sightings >= TINY_DUCK_STACK_SIGHTINGS) {
    stackWasNew = unlockDuck("tiny-duck-stack", {
      notify: false,
      persistNow: false
    });
  }

  let pileWasNew = false;
  if (sightings >= TINY_DUCK_PILE_SIGHTINGS) {
    pileWasNew = unlockDuck("pile-of-tiny-ducks", {
      notify: false,
      persistNow: false
    });
  }

  persist();
  evaluateAchievements();
  hideTinyDuckSecret();

  if (pileWasNew) {
    showToast(`Tiny Duck sighting #${sightings}! Pile of Tiny Ducks unlocked!`);
  } else if (stackWasNew) {
    showToast("Tiny Duck sighting #4! Tiny Duck Stack unlocked!");
  } else if (tinyWasNew) {
    showToast("You found Tiny Duck! Added to Duckipedia!");
  } else if (sightings > TINY_DUCK_STACK_SIGHTINGS) {
    showToast(`Tiny Duck spotted again! ${sightings} Sightings!`);
  } else {
    showToast(`Tiny Duck spotted again! ${sightings}/${TINY_DUCK_STACK_SIGHTINGS} sightings`);
  }

  if (!duckipediaPanel.classList.contains("hidden")) {
    renderDuckipedia();
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) hideTinyDuckSecret();
});

scheduleTinyDuckCheck();



// -------------------- DUCK GACHA + DUCK TROPHIES --------------------

const gachaPanel = document.querySelector("#gachaPanel");
const gachaMachineTab = document.querySelector("#gachaMachineTab");
const gachaMachineView = document.querySelector("#gachaMachineView");
const gachaCoinCount = document.querySelector("#gachaCoinCount");
const gachaRarePity = document.querySelector("#gachaRarePity");
const gachaSuperPity = document.querySelector("#gachaSuperPity");
const gachaPullOne = document.querySelector("#gachaPullOne");
const gachaPullTen = document.querySelector("#gachaPullTen");
const gachaStage = document.querySelector("#gachaStage");
const gachaTurnLayer = document.querySelector("#gachaTurnLayer");
const gachaCapsule = document.querySelector("#gachaCapsule");
const gachaCapsuleColor = document.querySelector("#gachaCapsuleColor");
const gachaSparkles = document.querySelector("#gachaSparkles");
const gachaQuickReveal = document.querySelector("#gachaQuickReveal");
const gachaQuickDuck = document.querySelector("#gachaQuickDuck");
const gachaQuickRarity = document.querySelector("#gachaQuickRarity");
const gachaQuickName = document.querySelector("#gachaQuickName");
const gachaTrophyGrid = document.querySelector("#gachaTrophyGrid");
const gachaResultModal = document.querySelector("#gachaResultModal");
const gachaResultCard = document.querySelector("#gachaResultCard");
const gachaResultRarity = document.querySelector("#gachaResultRarity");
const gachaResultDuck = document.querySelector("#gachaResultDuck");
const gachaResultName = document.querySelector("#gachaResultName");
const gachaResultOwned = document.querySelector("#gachaResultOwned");
const gachaResultProgress = document.querySelector("#gachaResultProgress");
const gachaTrophyUpgrade = document.querySelector("#gachaTrophyUpgrade");
const gachaResultClose = document.querySelector("#gachaResultClose");
const gachaSummaryModal = document.querySelector("#gachaSummaryModal");
const gachaSummaryGrid = document.querySelector("#gachaSummaryGrid");
const gachaSummaryClose = document.querySelector("#gachaSummaryClose");
let gachaBusy = false;

function gachaSleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function gachaRarityForDuck(duckId) {
  const id = normalizeDuckId(duckId);
  const duck = DUCKS[id];
  if (!duck || GACHA_EXCLUDED_DUCKS.has(id)) return null;
  if (GACHA_SUPER_DUCKS.has(id)) return "super";
  if (id === "standard-duck") return "common";

  const ingredientIds = Object.keys(duck.recipe || {});
  if (ingredientIds.some(itemId => ITEMS[itemId]?.category === "paint")) return "common";
  if (ingredientIds.some(itemId => ITEMS[itemId]?.category === "food")) return "uncommon";
  return "rare";
}

function gachaDuckIsAvailable(duckId) {
  const id = normalizeDuckId(duckId);
  if (!id || !DUCKS[id] || GACHA_EXCLUDED_DUCKS.has(id)) return false;
  if (GACHA_GATED_SUPER_DUCKS.has(id) && !isDuckUnlocked(id)) return false;
  return Boolean(gachaRarityForDuck(id));
}

function gachaPoolForRarity(rarity) {
  return Object.keys(DUCKS).filter(duckId =>
    gachaDuckIsAvailable(duckId) && gachaRarityForDuck(duckId) === rarity
  );
}

function gachaWeightedRarity(minimumRarity = null) {
  ensureDuckCollectionState();

  // Pity is guaranteed only after the full miss count has already occurred:
  // 10 misses -> pull 11 is Rare+, 40 misses -> pull 41 is Super Rare.
  if (save.gacha.superMisses >= 40) return "super";

  if (save.gacha.rareMisses >= 10) {
    const rareWeight = GACHA_RARITY_WEIGHTS.rare;
    const superWeight = GACHA_RARITY_WEIGHTS.super;
    return Math.random() * (rareWeight + superWeight) < rareWeight ? "rare" : "super";
  }

  if (minimumRarity) {
    const minIndex = Math.max(0, GACHA_RARITY_ORDER.indexOf(minimumRarity));
    const choices = GACHA_RARITY_ORDER.slice(minIndex)
      .filter(rarity => gachaPoolForRarity(rarity).length);
    const total = choices.reduce((sum, rarity) => sum + GACHA_RARITY_WEIGHTS[rarity], 0);
    let roll = Math.random() * total;
    for (const rarity of choices) {
      roll -= GACHA_RARITY_WEIGHTS[rarity];
      if (roll <= 0) return rarity;
    }
    return choices[choices.length - 1] || "uncommon";
  }

  let roll = Math.random() * 100;
  if ((roll -= GACHA_RARITY_WEIGHTS.common) < 0) return "common";
  if ((roll -= GACHA_RARITY_WEIGHTS.uncommon) < 0) return "uncommon";
  if ((roll -= GACHA_RARITY_WEIGHTS.rare) < 0) return "rare";
  return "super";
}

function chooseGachaDuck(rarity) {
  let pool = gachaPoolForRarity(rarity);
  if (!pool.length) {
    // Safe fallback if a future edit temporarily leaves a category empty.
    for (let index = GACHA_RARITY_ORDER.indexOf(rarity); index >= 0; index -= 1) {
      pool = gachaPoolForRarity(GACHA_RARITY_ORDER[index]);
      if (pool.length) break;
    }
  }
  return pool[Math.floor(Math.random() * pool.length)] || "standard-duck";
}

function updateGachaPityForRarity(rarity) {
  ensureDuckCollectionState();
  save.gacha.totalPulls += 1;

  if (rarity === "rare" || rarity === "super") save.gacha.rareMisses = 0;
  else save.gacha.rareMisses += 1;

  if (rarity === "super") save.gacha.superMisses = 0;
  else save.gacha.superMisses += 1;
}

function awardGachaDuck(duckId, rarity) {
  const id = normalizeDuckId(duckId);
  const wasUnlocked = isDuckUnlocked(id);

  if (!wasUnlocked) {
    unlockDuck(id, {
      notify: false,
      persistNow: false,
      skipCollectionIncrement: true
    });
  }

  const collection = incrementDuckCollection(id, 1, { persistNow: false });

  // Standard Duck is also a crafting ingredient, so a gacha copy is usable there too.
  if (id === "standard-duck") addInventoryItem("standard-duck", 1);

  updateGachaPityForRarity(rarity);

  return {
    duckId: id,
    duck: DUCKS[id],
    rarity,
    wasNew: !wasUnlocked,
    owned: collection.after,
    trophyUpgrade: collection.upgraded
  };
}

function makeGachaPull(options = {}) {
  const rarity = gachaWeightedRarity(options.minimumRarity || null);
  const duckId = chooseGachaDuck(rarity);
  return awardGachaDuck(duckId, rarity);
}

function gachaCapsuleImage(rarity) {
  return `assets/gacha/capsule-${rarity}.webp`;
}

function gachaTierBase(tier) {
  return `assets/achievements/trophies/trophy-${tier}.webp`;
}

function updateGachaHud() {
  ensureDuckCollectionState();
  if (gachaCoinCount) gachaCoinCount.textContent = Number(save.coins || 0).toLocaleString();

  const rareRemaining = Math.max(1, 11 - Math.min(10, save.gacha.rareMisses));
  const superRemaining = Math.max(1, 41 - Math.min(40, save.gacha.superMisses));
  if (gachaRarePity) gachaRarePity.textContent = `${rareRemaining} pull${rareRemaining === 1 ? "" : "s"}`;
  if (gachaSuperPity) gachaSuperPity.textContent = `${superRemaining} pull${superRemaining === 1 ? "" : "s"}`;

  if (gachaPullOne) gachaPullOne.disabled = gachaBusy || Number(save.coins || 0) < GACHA_PULL_COST;
  if (gachaPullTen) gachaPullTen.disabled = gachaBusy || Number(save.coins || 0) < GACHA_TEN_PULL_COST;
}

function setGachaView() {
  gachaMachineView?.classList.remove("hidden");
}

function renderGachaTrophies() {
  ensureDuckCollectionState();
  if (!gachaTrophyGrid) return;
  gachaTrophyGrid.innerHTML = "";

  const owned = Object.keys(DUCKS)
    .filter(id => !GACHA_EXCLUDED_DUCKS.has(id) && duckCollectionCount(id) > 0)
    .sort((a, b) => DUCKS[a].name.localeCompare(DUCKS[b].name));

  if (!owned.length) {
    const empty = document.createElement("div");
    empty.className = "gacha-trophy-empty";
    empty.innerHTML = "<strong>No Duck Trophies yet!</strong><span>Your first collected duck earns Bronze. ♡</span>";
    gachaTrophyGrid.append(empty);
    return;
  }

  owned.forEach(duckId => {
    const count = duckCollectionCount(duckId);
    const info = duckTrophyInfoForCount(count);
    if (!info.earned) return;

    const card = document.createElement("article");
    card.className = `gacha-trophy-card tier-${info.earned.tier}`;

    const art = document.createElement("div");
    art.className = "gacha-trophy-art";

    const base = document.createElement("img");
    base.className = "gacha-trophy-base";
    base.src = gachaTierBase(info.earned.tier);
    base.alt = "";

    const duck = document.createElement("img");
    duck.className = "gacha-trophy-duck";
    duck.src = DUCKS[duckId].file;
    duck.alt = "";

    art.append(base, duck);

    const copy = document.createElement("div");
    copy.className = "gacha-trophy-copy";
    const name = document.createElement("strong");
    name.textContent = DUCKS[duckId].name;
    const tier = document.createElement("span");
    tier.textContent = `${info.earned.label} Trophy · ${count} owned`;
    const progress = document.createElement("small");
    progress.textContent = info.next
      ? `Next: ${info.next.label} ${count}/${info.next.count}`
      : "Mastered! 100+ ♡";

    copy.append(name, tier, progress);
    card.append(art, copy);
    gachaTrophyGrid.append(card);
  });
}

function clearGachaSparkles() {
  if (gachaSparkles) gachaSparkles.innerHTML = "";
}

function burstGachaSparkles(rarity) {
  if (!gachaSparkles) return;
  clearGachaSparkles();
  const count = rarity === "super" ? 26 : rarity === "rare" ? 16 : rarity === "uncommon" ? 11 : 8;
  for (let index = 0; index < count; index += 1) {
    const sparkle = document.createElement("span");
    sparkle.className = index % 3 === 0 ? "gacha-sparkle star" : "gacha-sparkle";
    const angle = (Math.PI * 2 * index) / count + (Math.random() - .5) * .35;
    const distance = (rarity === "super" ? 74 : 52) + Math.random() * (rarity === "super" ? 62 : 34);
    sparkle.style.setProperty("--sx", `${Math.cos(angle) * distance}px`);
    sparkle.style.setProperty("--sy", `${Math.sin(angle) * distance}px`);
    sparkle.style.setProperty("--delay", `${Math.random() * 90}ms`);
    gachaSparkles.append(sparkle);
  }
}

async function animateGachaMachineTurn() {
  gachaStage?.classList.add("machine-turning");
  await gachaSleep(330);
  gachaStage?.classList.remove("machine-turning");
}

async function animateGachaCapsule(result, options = {}) {
  const fast = Boolean(options.fast);
  if (!gachaCapsule || !gachaCapsuleColor) return;

  gachaCapsuleColor.src = gachaCapsuleImage(result.rarity);
  gachaCapsule.dataset.rarity = result.rarity;
  gachaCapsule.className = "gacha-capsule";
  clearGachaSparkles();
  void gachaCapsule.offsetWidth;

  gachaCapsule.classList.add("show", "dropping");
  await gachaSleep(fast ? 150 : 250);

  gachaCapsule.classList.add("landed");
  await gachaSleep(fast ? 80 : 150);

  gachaCapsule.classList.add("cracking");
  burstGachaSparkles(result.rarity);
  if (result.rarity === "super") gachaStage?.classList.add("super-reveal");
  await gachaSleep(fast ? 220 : result.rarity === "super" ? 520 : 350);

  if (fast && gachaQuickReveal) {
    gachaQuickDuck.src = result.duck.file;
    gachaQuickDuck.alt = result.duck.name;
    gachaQuickName.textContent = result.duck.name;
    gachaQuickRarity.textContent = GACHA_RARITY_LABELS[result.rarity];
    gachaQuickRarity.dataset.rarity = result.rarity;
    gachaQuickReveal.classList.remove("hidden");
    await gachaSleep(result.rarity === "super" ? 430 : 260);
    gachaQuickReveal.classList.add("hidden");
  }

  gachaStage?.classList.remove("super-reveal");
  gachaCapsule.className = "gacha-capsule";
  clearGachaSparkles();
}

function showSingleGachaResult(result) {
  if (!gachaResultModal) return;
  gachaResultRarity.textContent = GACHA_RARITY_LABELS[result.rarity];
  gachaResultRarity.dataset.rarity = result.rarity;
  gachaResultDuck.src = result.duck.file;
  gachaResultDuck.alt = result.duck.name;
  gachaResultName.textContent = result.duck.name;
  gachaResultOwned.textContent = `${result.wasNew ? "New Duck! · " : ""}Owned: ${result.owned}`;

  const trophyInfo = duckTrophyInfoForCount(result.owned);
  gachaResultProgress.textContent = trophyInfo.next
    ? `Next Trophy: ${trophyInfo.next.label} · ${result.owned} / ${trophyInfo.next.count}`
    : "Rose Gold Mastered! 100+ ♡";

  gachaTrophyUpgrade.classList.toggle("hidden", !result.trophyUpgrade);
  gachaTrophyUpgrade.innerHTML = result.trophyUpgrade
    ? `🏆 <strong>${result.trophyUpgrade.label} Trophy Unlocked!</strong>`
    : "";

  gachaResultCard.dataset.rarity = result.rarity;
  gachaResultModal.classList.remove("hidden");
  gachaResultModal.setAttribute("aria-hidden", "false");
}

function closeSingleGachaResult() {
  gachaResultModal?.classList.add("hidden");
  gachaResultModal?.setAttribute("aria-hidden", "true");
  updateGachaHud();
}

function showTenPullSummary(results) {
  if (!gachaSummaryModal || !gachaSummaryGrid) return;
  gachaSummaryGrid.innerHTML = "";

  results.forEach(result => {
    const card = document.createElement("div");
    card.className = `gacha-summary-item rarity-${result.rarity}`;
    const img = document.createElement("img");
    img.src = result.duck.file;
    img.alt = result.duck.name;
    const name = document.createElement("strong");
    name.textContent = result.duck.name;
    const rarity = document.createElement("span");
    rarity.textContent = GACHA_RARITY_LABELS[result.rarity];
    const owned = document.createElement("small");
    owned.textContent = result.trophyUpgrade
      ? `${result.trophyUpgrade.label} Trophy! · ${result.owned} owned`
      : `${result.owned} owned`;
    card.append(img, name, rarity, owned);
    gachaSummaryGrid.append(card);
  });

  gachaSummaryModal.classList.remove("hidden");
  gachaSummaryModal.setAttribute("aria-hidden", "false");
}

function closeTenPullSummary() {
  gachaSummaryModal?.classList.add("hidden");
  gachaSummaryModal?.setAttribute("aria-hidden", "true");
  updateGachaHud();
}

async function performGachaPulls(count) {
  if (gachaBusy) return;

  const pullCount = count === 10 ? 10 : 1;
  const cost = pullCount === 10 ? GACHA_TEN_PULL_COST : GACHA_PULL_COST;
  if (Number(save.coins || 0) < cost) {
    showToast(`You need ${cost} Pink Coins for that pull!`);
    return;
  }

  gachaBusy = true;
  save.coins = Math.max(0, Number(save.coins || 0) - cost);
  updateGachaHud();
  renderRoom();

  const results = [];
  for (let index = 0; index < pullCount; index += 1) {
    const tenPullMinimum = pullCount === 10 && index === 9 && results.every(result => result.rarity === "common")
      ? "uncommon"
      : null;
    results.push(makeGachaPull({ minimumRarity: tenPullMinimum }));
  }
  persist();

  try {
    await animateGachaMachineTurn();

    if (pullCount === 1) {
      await animateGachaCapsule(results[0], { fast: false });
      showSingleGachaResult(results[0]);
    } else {
      for (const result of results) {
        await animateGachaCapsule(result, { fast: true });
      }
      showTenPullSummary(results);
    }
  } finally {
    gachaBusy = false;
    updateGachaHud();
    if (duckTrophyCase && !duckTrophyCase.classList.contains("hidden")) renderGachaTrophies();
  }
}

function openGacha() {
  closeCloset();
  closeInventoryItem();
  closeShopItem();
  closeDuckDetail();
  closeCraftSheet();

  inventoryPanel.classList.add("hidden");
  shopPanel.classList.add("hidden");
  duckipediaPanel.classList.add("hidden");
  crafterPanel.classList.add("hidden");
  gamesPanel.classList.add("hidden");
  clearDailyTimer();
  dailiesPanel.classList.add("hidden");
  statusPanel.classList.add("hidden");
  profilesPanel.classList.add("hidden");
  achievementsPanel.classList.add("hidden");
  saveDataPanel.classList.add("hidden");
  tasksPanel.classList.add("hidden");
  taskFormPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");

  ensureDuckCollectionState();
  setGachaView("machine");
  updateGachaHud();
  gachaPanel.classList.remove("hidden");
}

function closeGachaToBook() {
  if (gachaBusy) return;
  closeSingleGachaResult();
  closeTenPullSummary();
  gachaPanel.classList.add("hidden");
  bookPanel.classList.remove("hidden");
}

function closeGachaAll() {
  closeSingleGachaResult();
  closeTenPullSummary();
  gachaPanel?.classList.add("hidden");
}

gachaMachineTab?.addEventListener("click", () => setGachaView("machine"));
gachaPullOne?.addEventListener("click", () => performGachaPulls(1));
gachaPullTen?.addEventListener("click", () => performGachaPulls(10));
gachaResultClose?.addEventListener("click", closeSingleGachaResult);
gachaSummaryClose?.addEventListener("click", closeTenPullSummary);
document.querySelector("#closeGacha")?.addEventListener("click", closeGachaToBook);


// -------------------- GAMES --------------------

function openGames() {
  closeCloset();
  closeInventoryItem();
  closeShopItem();
  closeDuckDetail();
  closeCraftSheet();

  inventoryPanel.classList.add("hidden");
  shopPanel.classList.add("hidden");
  duckipediaPanel.classList.add("hidden");
  crafterPanel.classList.add("hidden");
  gamesPanel.classList.add("hidden");
  clearDailyTimer();
  dailiesPanel.classList.add("hidden");
  statusPanel.classList.add("hidden");
  tasksPanel.classList.add("hidden");
  taskFormPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");

  gamesPanel.classList.remove("hidden");
}

function closeGamesToBook() {
  gamesPanel.classList.add("hidden");
  bookPanel.classList.remove("hidden");
}

function closeGamesAll() {
  gamesPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
}

function launchBakery() {
  // Bakery is its own page so the large merge-game code cannot interfere
  // with the room / Book UI, but it shares this same local save.
  window.location.href = "bakery/?v=24-55";
}

function launchDuckSort() {
  window.location.href = "sort-game/?v=24-32";
}

function launchCraneGame() {
  window.location.href = "crane-game/?v=24-244";
}

function launchMemoryGame() {
  window.location.href = "memory-game/?v=24-44";
}

function launchBaoCafe(){
  window.location.href = "bao-cafe/?v=24-299";
}

function launchDuckQuestGame() {
  window.location.href = "duck-quest/?v=31";
}


// -------------------- DUCK CRAFTER --------------------

function craftableDuckEntries() {
  return sortedDuckEntries()
    .filter(([, duck]) => Boolean(duck.recipe))
    .sort(([aId, aDuck], [bId, bDuck]) => {
      // Keep ducks the player can craft RIGHT NOW at the very top.
      // Already-discovered ducks remain fully craftable for duplicate collection counts.
      const rank = (duckId, duck) => {
        if (recipeHasMaterials(duck.recipe)) return 0;
        return 1;
      };

      const rankDiff = rank(aId, aDuck) - rank(bId, bDuck);
      if (rankDiff !== 0) return rankDiff;

      return aDuck.name.localeCompare(bDuck.name);
    });
}

function paintRecipeEntries() {
  return Object.entries(PAINT_RECIPES)
    .filter(([itemId]) => ITEMS[itemId])
    .sort(([,], [bId]) => ITEMS[bId].name.localeCompare(ITEMS[bId].name));
}

function furnitureRecipeEntries(familyId = null) {
  return Object.entries(FURNITURE_RECIPES)
    .filter(([, entry]) => !familyId || entry?.familyId === familyId)
    .filter(([itemId, entry]) => ITEMS[itemId] && entry?.recipe)
    .sort(([aId, aEntry], [bId, bEntry]) => {
      const rank = (itemId, entry) => {
        if (inventoryQuantity(itemId) > 0) return 2;
        if (recipeHasMaterials(entry.recipe)) return 0;
        return 1;
      };
      const rankDiff = rank(aId, aEntry) - rank(bId, bEntry);
      if (rankDiff !== 0) return rankDiff;
      return ITEMS[aId].name.localeCompare(ITEMS[bId].name);
    });
}

function recipeHasMaterials(recipe) {
  if (!recipe) return false;
  return Object.entries(recipe).every(([itemId, needed]) => {
    return inventoryQuantity(itemId) >= Number(needed || 0);
  });
}

function recipeMissingCount(recipe) {
  if (!recipe) return 0;
  return Object.entries(recipe).reduce((sum, [itemId, needed]) => {
    return sum + Math.max(0, Number(needed || 0) - inventoryQuantity(itemId));
  }, 0);
}

function consumeRecipe(recipe) {
  if (!recipeHasMaterials(recipe)) return false;

  for (const [itemId, needed] of Object.entries(recipe)) {
    if (!removeInventoryItem(itemId, needed)) return false;
  }
  return true;
}

function renderCrafterOutputArt(container, target) {
  container.innerHTML = "";

  if (target.type === "duck") {
    const duck = DUCKS[target.id];
    if (!duck) return;
    const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "lazy";
    img.src = duck.file;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    container.append(img);
    return;
  }

  const item = ITEMS[target.id];
  if (item) renderItemArtwork(container, item);
}

function crafterCardStatusForDuck(duckId, duck) {
  if (recipeHasMaterials(duck.recipe)) {
    return { label: "Ready!", className: "ready" };
  }
  const missing = recipeMissingCount(duck.recipe);
  return { label: `Need ${missing}`, className: "missing" };
}

function crafterCardStatusForPaint(itemId, recipe) {
  if (recipeHasMaterials(recipe)) {
    return { label: "Ready!", className: "ready" };
  }
  const missing = recipeMissingCount(recipe);
  return { label: `Need ${missing}`, className: "missing" };
}

function crafterCardStatusForFurniture(itemId, recipe) {
  if (inventoryQuantity(itemId) > 0) {
    return { label: "Owned ✓", className: "collected" };
  }
  if (recipeHasMaterials(recipe)) {
    return { label: "Ready!", className: "ready" };
  }
  const missing = recipeMissingCount(recipe);
  return { label: `Need ${missing}`, className: "missing" };
}

function createCrafterCard(target, name, imagePath, status, ownedText = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `crafter-item-card ${status.className}`;

  const art = document.createElement("span");
  art.className = "crafter-item-art";
  if (target.type === "furniture" && ITEMS[target.id]) {
    renderItemArtwork(art, ITEMS[target.id]);
  } else {
    const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "lazy";
    img.src = imagePath;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    art.append(img);
  }

  const nameEl = document.createElement("strong");
  nameEl.textContent = name;

  const footer = document.createElement("span");
  footer.className = "crafter-item-footer";

  const state = document.createElement("span");
  state.className = `crafter-item-state ${status.className}`;
  state.textContent = status.label;
  footer.append(state);

  if (ownedText) {
    const owned = document.createElement("span");
    owned.className = "crafter-item-owned";
    owned.textContent = ownedText;
    footer.append(owned);
  }

  button.append(art, nameEl, footer);
  button.addEventListener("click", () => openCraftSheet(target));
  return button;
}

function renderDuckCraftTab() {
  const wrapper = document.createElement("div");

  const intro = document.createElement("section");
  intro.className = "crafter-intro";

  const copy = document.createElement("div");
  copy.innerHTML = `
    <strong>Craft a Duck</strong>
    <p>Craft as many copies as you have ingredients for! Every duplicate counts toward that duck's Trophy milestones.</p>
  `;

  const meta = document.createElement("div");
  meta.className = "crafter-intro-meta";

  const discovered = document.createElement("span");
  discovered.className = "crafter-discovered-count";
  discovered.textContent = `${save.unlockedDucks.length} / ${DUCK_TOTAL} discovered`;

  const filterToggle = document.createElement("button");
  filterToggle.type = "button";
  filterToggle.className = `crafter-missing-toggle${crafterMissingOnly ? " active" : ""}`;
  filterToggle.setAttribute("role", "switch");
  filterToggle.setAttribute("aria-checked", String(crafterMissingOnly));
  filterToggle.innerHTML = `
    <span class="crafter-toggle-track"><span class="crafter-toggle-knob"></span></span>
    <span>Only undiscovered</span>
  `;
  filterToggle.addEventListener("click", () => {
    crafterMissingOnly = !crafterMissingOnly;
    renderCrafter();
  });

  meta.append(discovered, filterToggle);
  intro.append(copy, meta);
  wrapper.append(intro);

  const grid = document.createElement("div");
  grid.className = "crafter-grid";

  const entries = craftableDuckEntries().filter(([duckId]) => {
    return !crafterMissingOnly || !isDuckUnlocked(duckId);
  });

  entries.forEach(([duckId, duck]) => {
    const status = crafterCardStatusForDuck(duckId, duck);
    grid.append(
      createCrafterCard(
        { type: "duck", id: duckId },
        duck.name,
        duckThumbFile(duck),
        status,
        `Owned ×${duckCollectionCount(duckId)}`
      )
    );
  });

  if (!entries.length) {
    const empty = document.createElement("div");
    empty.className = "crafter-filter-empty";
    empty.innerHTML = crafterMissingOnly
      ? "<strong>All craftable ducks discovered! ♡</strong><span>Turn the toggle off to craft more copies for Trophy progress.</span>"
      : "<strong>No ducks to show yet.</strong>";
    wrapper.append(empty);
  } else {
    wrapper.append(grid);
  }

  crafterContent.append(wrapper);
}

function renderPaintCraftTab() {
  const wrapper = document.createElement("div");

  const intro = document.createElement("section");
  intro.className = "crafter-intro paint";
  intro.innerHTML = `
    <div>
      <strong>Mix Paint</strong>
      <p>Basic colors come from the Shop. Mix them here to make recipe-only colors.</p>
    </div>
    <span>${paintRecipeEntries().length} mixes</span>
  `;
  wrapper.append(intro);

  const grid = document.createElement("div");
  grid.className = "crafter-grid";

  paintRecipeEntries().forEach(([itemId, recipe]) => {
    const item = ITEMS[itemId];
    const status = crafterCardStatusForPaint(itemId, recipe);
    grid.append(
      createCrafterCard(
        { type: "paint", id: itemId },
        item.name,
        item.image,
        status,
        `Owned ×${inventoryQuantity(itemId)}`
      )
    );
  });

  wrapper.append(grid);
  crafterContent.append(wrapper);
}

function renderFurnitureCraftTab() {
  const wrapper = document.createElement("div");

  const intro = document.createElement("section");
  intro.className = "crafter-intro furniture";
  const totalWhiteBases = Object.values(PAINTABLE_FURNITURE_FAMILIES)
    .reduce((sum, family) => sum + inventoryQuantity(family.baseItemId), 0);
  intro.innerHTML = `
    <div>
      <strong>Paint Furniture</strong>
      <p>Use a White furniture base + one paint to create that color. Each color can be owned once per furniture type.</p>
    </div>
    <span>${totalWhiteBases} white base${totalWhiteBases === 1 ? "" : "s"}</span>
  `;
  wrapper.append(intro);

  for (const family of Object.values(PAINTABLE_FURNITURE_FAMILIES)) {
    const entries = furnitureRecipeEntries(family.id);
    const heading = document.createElement("div");
    heading.className = "recipe-section-heading furniture-family-heading";
    const whiteCount = inventoryQuantity(family.baseItemId);
    heading.innerHTML = `<strong>${family.name}</strong><span>${whiteCount} white base${whiteCount === 1 ? "" : "s"}</span>`;
    wrapper.append(heading);

    const grid = document.createElement("div");
    grid.className = "crafter-grid";

    entries.forEach(([itemId, entry]) => {
      const item = ITEMS[itemId];
      const status = crafterCardStatusForFurniture(itemId, entry.recipe);
      grid.append(
        createCrafterCard(
          { type: "furniture", id: itemId },
          item.name,
          item.image,
          status,
          inventoryQuantity(itemId) > 0 ? "Color owned" : `${family.name} + Paint`
        )
      );
    });

    wrapper.append(grid);
  }

  crafterContent.append(wrapper);
}

function ingredientRecipeSummary(recipe) {
  const wrap = document.createElement("div");
  wrap.className = "recipe-mini-ingredients";

  Object.entries(recipe).forEach(([itemId, needed]) => {
    const item = ITEMS[itemId];
    if (!item) return;

    const chip = document.createElement("span");
    chip.className = "recipe-mini-chip";

    const art = document.createElement("span");
    art.className = "recipe-mini-art";
    renderItemArtwork(art, item);

    const label = document.createElement("span");
    label.textContent = `${item.name} ×${needed}`;

    chip.append(art, label);
    wrap.append(chip);
  });

  return wrap;
}

function createDuckRecipeGuideCard(duckId, duck) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "recipe-guide-card";

  const top = document.createElement("span");
  top.className = "recipe-guide-top";

  const art = document.createElement("span");
  art.className = "recipe-guide-art";
  const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "lazy";
  img.src = duckThumbFile(duck);
  img.addEventListener("error", () => {
    // Thumbnails are optional; the canonical collectible artwork is not.
    if(img.dataset.canonicalFallback!=="1" && img.src!==new URL(duck.file,location.href).href){
      img.dataset.canonicalFallback="1";
      img.src=duck.file;
    }
  });
  img.alt = "";
  img.loading = "lazy";
  art.append(img);

  const copy = document.createElement("span");
  copy.className = "recipe-guide-copy";

  const name = document.createElement("strong");
  name.textContent = duck.name;

  const kind = document.createElement("span");
  kind.textContent = duck.recipe ? "Duck recipe" : "Special discovery";

  copy.append(name, kind);
  top.append(art, copy);
  card.append(top);

  if (duck.recipe) {
    card.append(ingredientRecipeSummary(duck.recipe));
    card.addEventListener("click", () => openCraftSheet({ type: "duck", id: duckId }));
  } else {
    const note = document.createElement("span");
    note.className = "recipe-special-note";
    note.textContent = duckDiscoveryHint(duck);
    card.append(note);
    card.addEventListener("click", () => {
      showToast(duckDiscoveryHint(duck));
    });
  }

  return card;
}

function createPaintRecipeGuideCard(itemId, recipe) {
  const item = ITEMS[itemId];

  const card = document.createElement("button");
  card.type = "button";
  card.className = "recipe-guide-card";

  const top = document.createElement("span");
  top.className = "recipe-guide-top";

  const art = document.createElement("span");
  art.className = "recipe-guide-art";
  renderItemArtwork(art, item);

  const copy = document.createElement("span");
  copy.className = "recipe-guide-copy";

  const name = document.createElement("strong");
  name.textContent = item.name;

  const kind = document.createElement("span");
  kind.textContent = "Paint recipe";

  copy.append(name, kind);
  top.append(art, copy);
  card.append(top, ingredientRecipeSummary(recipe));
  card.addEventListener("click", () => openCraftSheet({ type: "paint", id: itemId }));

  return card;
}

function createFurnitureRecipeGuideCard(itemId, entry) {
  const item = ITEMS[itemId];
  const card = document.createElement("button");
  card.type = "button";
  card.className = "recipe-guide-card";

  const top = document.createElement("span");
  top.className = "recipe-guide-top";
  const art = document.createElement("span");
  art.className = "recipe-guide-art";
  renderItemArtwork(art, item);
  const copy = document.createElement("span");
  copy.className = "recipe-guide-copy";
  const name = document.createElement("strong");
  name.textContent = item.name;
  const kind = document.createElement("span");
  kind.textContent = "Furniture paint recipe";
  copy.append(name, kind);
  top.append(art, copy);
  card.append(top, ingredientRecipeSummary(entry.recipe));
  card.addEventListener("click", () => openCraftSheet({ type: "furniture", id: itemId }));
  return card;
}

function renderRecipeGuideTab() {
  const wrapper = document.createElement("div");
  wrapper.className = "recipe-guide";

  const intro = document.createElement("section");
  intro.className = "crafter-intro recipes";
  intro.innerHTML = `
    <div>
      <strong>Recipe Book</strong>
      <p>Use this page to check what you need for any recipe.</p>
    </div>
    <span>📖</span>
  `;
  wrapper.append(intro);

  const duckHeading = document.createElement("div");
  duckHeading.className = "recipe-section-heading";
  duckHeading.innerHTML = `<strong>Duck Recipes</strong><span>${DUCK_TOTAL} entries</span>`;
  wrapper.append(duckHeading);

  const duckList = document.createElement("div");
  duckList.className = "recipe-guide-list";
  sortedDuckEntries().forEach(([duckId, duck]) => {
    duckList.append(createDuckRecipeGuideCard(duckId, duck));
  });
  wrapper.append(duckList);

  const paintHeading = document.createElement("div");
  paintHeading.className = "recipe-section-heading";
  paintHeading.innerHTML = `<strong>Paint Recipes</strong><span>${paintRecipeEntries().length} mixes</span>`;
  wrapper.append(paintHeading);

  const paintList = document.createElement("div");
  paintList.className = "recipe-guide-list";
  paintRecipeEntries().forEach(([itemId, recipe]) => {
    paintList.append(createPaintRecipeGuideCard(itemId, recipe));
  });
  wrapper.append(paintList);

  const furnitureHeading = document.createElement("div");
  furnitureHeading.className = "recipe-section-heading";
  furnitureHeading.innerHTML = `<strong>Furniture Recipes</strong><span>${furnitureRecipeEntries().length} colors</span>`;
  wrapper.append(furnitureHeading);

  const furnitureList = document.createElement("div");
  furnitureList.className = "recipe-guide-list";
  furnitureRecipeEntries().forEach(([itemId, entry]) => {
    furnitureList.append(createFurnitureRecipeGuideCard(itemId, entry));
  });
  wrapper.append(furnitureList);

  crafterContent.append(wrapper);
}

function renderCrafter() {
  sanitizeUnlockedDucks();

  document.querySelectorAll("[data-crafter-tab]").forEach(button => {
    const active = button.dataset.crafterTab === currentCrafterTab;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });

  crafterContent.innerHTML = "";

  if (currentCrafterTab === "paint") {
    renderPaintCraftTab();
  } else if (currentCrafterTab === "furniture") {
    renderFurnitureCraftTab();
  } else if (currentCrafterTab === "recipes") {
    renderRecipeGuideTab();
  } else {
    renderDuckCraftTab();
  }
}

function getCraftTargetData(target = selectedCraftTarget) {
  if (!target) return null;

  if (target.type === "duck") {
    const duck = DUCKS[target.id];
    if (!duck?.recipe) return null;
    return {
      type: "duck",
      id: target.id,
      name: duck.name,
      file: duck.file,
      recipe: duck.recipe,
      alreadyCrafted: isDuckUnlocked(target.id)
    };
  }

  if (target.type === "paint") {
    const item = ITEMS[target.id];
    const recipe = PAINT_RECIPES[target.id];
    if (!item || !recipe) return null;
    return {
      type: "paint",
      id: target.id,
      name: item.name,
      file: item.image,
      recipe,
      alreadyCrafted: false
    };
  }

  if (target.type === "furniture") {
    const item = ITEMS[target.id];
    const entry = FURNITURE_RECIPES[target.id];
    if (!item || !entry?.recipe) return null;
    return {
      type: "furniture",
      id: target.id,
      name: item.name,
      file: item.image,
      recipe: entry.recipe,
      alreadyCrafted: inventoryQuantity(target.id) > 0,
      familyId: entry.familyId,
      colorId: entry.colorId
    };
  }

  return null;
}

function renderCraftRequirementRow(itemId, needed) {
  const item = ITEMS[itemId];
  if (!item) return null;

  const owned = inventoryQuantity(itemId);
  const enough = owned >= needed;

  const row = document.createElement("div");
  row.className = `craft-requirement-row ${enough ? "enough" : "short"}`;

  const art = document.createElement("span");
  art.className = "craft-requirement-art";
  renderItemArtwork(art, item);

  const copy = document.createElement("span");
  copy.className = "craft-requirement-copy";

  const name = document.createElement("strong");
  name.textContent = item.name;

  const count = document.createElement("span");
  count.textContent = `You have ${owned} / Need ${needed}`;

  copy.append(name, count);

  const marker = document.createElement("span");
  marker.className = "craft-requirement-marker";
  marker.textContent = enough ? "✓" : "!";
  marker.setAttribute("aria-label", enough ? "Enough" : "Not enough");

  row.append(art, copy, marker);
  return row;
}

function openCraftSheet(target) {
  selectedCraftTarget = target;
  renderCraftSheet();
  craftSheet.classList.remove("hidden");
  craftSheet.setAttribute("aria-hidden", "false");
}

function closeCraftSheet() {
  selectedCraftTarget = null;
  craftSheet.classList.add("hidden");
  craftSheet.setAttribute("aria-hidden", "true");
}

function renderCraftSheet() {
  const target = getCraftTargetData();
  if (!target) {
    closeCraftSheet();
    return;
  }

  craftSheetArt.innerHTML = "";
  if (target.type === "furniture" && ITEMS[target.id]) {
    renderItemArtwork(craftSheetArt, ITEMS[target.id]);
  } else {
    const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "lazy";
    img.src = target.file;
    img.alt = "";
    craftSheetArt.append(img);
  }

  craftSheetEyebrow.textContent = target.type === "duck"
    ? "DUCK RECIPE"
    : target.type === "furniture"
      ? "FURNITURE RECIPE"
      : "PAINT RECIPE";
  craftSheetName.textContent = target.name;

  const ready = recipeHasMaterials(target.recipe);

  if (target.type === "duck") {
    const owned = duckCollectionCount(target.id);
    craftSheetNote.textContent = `You currently own ${owned}. Crafting consumes the ingredients below. Every copy counts toward Duck Trophies.`;
  } else if (target.type === "furniture" && target.alreadyCrafted) {
    craftSheetNote.textContent = "You already own this color. Each paintable furniture color can be created once.";
  } else if (target.type === "furniture") {
    craftSheetNote.textContent = "Painting consumes one White base of this furniture plus the selected Paint, then adds the new color to your Furniture Inventory.";
  } else {
    craftSheetNote.textContent = `You currently own ${inventoryQuantity(target.id)}. Mixed paint can be crafted as many times as you have ingredients.`;
  }

  craftRequirements.innerHTML = "";
  Object.entries(target.recipe).forEach(([itemId, needed]) => {
    const row = renderCraftRequirementRow(itemId, needed);
    if (row) craftRequirements.append(row);
  });

  if (target.type === "furniture" && target.alreadyCrafted) {
    craftReadyBadge.textContent = "Color owned";
    craftReadyBadge.className = "craft-ready-badge collected";
    craftActionButton.textContent = "Already Owned!";
    craftActionButton.disabled = true;
    craftActionButton.classList.remove("ready");
    return;
  }

  if (ready) {
    craftReadyBadge.textContent = "Ready!";
    craftReadyBadge.className = "craft-ready-badge ready";
    craftActionButton.textContent = target.type === "duck"
      ? "Craft Duck 🦆"
      : target.type === "furniture"
        ? "Paint Furniture 🎨"
        : "Mix Paint 🎨";
    craftActionButton.disabled = false;
    craftActionButton.classList.add("ready");
  } else {
    craftReadyBadge.textContent = "Missing items";
    craftReadyBadge.className = "craft-ready-badge missing";
    craftActionButton.textContent = target.type === "duck"
      ? "Not Ready Yet"
      : target.type === "furniture"
        ? "Missing Furniture or Paint"
        : "Need More Paint";
    craftActionButton.disabled = true;
    craftActionButton.classList.remove("ready");
  }
}

function craftSelectedTarget() {
  const target = getCraftTargetData();
  if (!target) return;

  if (target.type === "furniture" && target.alreadyCrafted) {
    showToast("You already own that furniture color!");
    renderCraftSheet();
    return;
  }

  if (!recipeHasMaterials(target.recipe)) {
    showToast("You’re missing part of this recipe!");
    renderCraftSheet();
    return;
  }

  if (!consumeRecipe(target.recipe)) {
    showToast("Something changed in your Inventory— check the recipe again.");
    renderCraftSheet();
    return;
  }

  if (target.type === "duck") {
    const wasUnlocked = isDuckUnlocked(target.id);

    if (wasUnlocked) {
      incrementDuckCollection(target.id, 1, { persistNow: false });
    } else {
      const unlocked = unlockDuck(target.id, { notify: false, persistNow: false });
      if (!unlocked) {
        // Defensive fallback: restore ingredients if the first unlock could not be recorded.
        Object.entries(target.recipe).forEach(([itemId, quantity]) => {
          addInventoryItem(itemId, quantity);
        });
        persist();
        showToast("Something changed while crafting, so your ingredients were returned.");
        renderCraftSheet();
        return;
      }
    }

    persist();
    renderRoom();
    renderCrafter();
    renderCraftSheet();
    const owned = duckCollectionCount(target.id);
    showToast(`${target.name} crafted! You now own ×${owned}.`);
    return;
  }

  addInventoryItem(target.id, 1);

  if (target.type === "furniture") {
    if (!save.stats || typeof save.stats !== "object") save.stats = {};
    if (!Array.isArray(save.stats.furnitureCraftedIds)) save.stats.furnitureCraftedIds = [];
    if (!save.stats.furnitureCraftedIds.includes(target.id)) {
      save.stats.furnitureCraftedIds.push(target.id);
    }

    const family = getPaintableFurnitureFamily(target.familyId);
    const baseItemId = family?.baseItemId;
    if (baseItemId && inventoryQuantity(baseItemId) <= 0 && save.roomFurniture && typeof save.roomFurniture === "object") {
      for (const roomFurniture of Object.values(save.roomFurniture)) {
        if (roomFurniture?.[family.furnitureSlot] === baseItemId) {
          roomFurniture[family.furnitureSlot] = target.id;
        }
      }
    }
  }

  persist();
  renderRoom();
  renderInventory();
  renderCrafter();
  renderCraftSheet();

  if (target.type === "furniture") {
    evaluateHonkOfApproval({ notify: false });
    evaluateAchievements();
    showToast(`${target.name} painted! Added to your Furniture Inventory.`);
  } else {
    showToast(`${target.name} mixed!`);
  }
}

function openCrafter(tab = currentCrafterTab) {
  currentCrafterTab = ["ducks", "paint", "furniture", "recipes"].includes(tab) ? tab : "ducks";

  closeCloset();
  closeInventoryItem();
  closeShopItem();
  closeDuckDetail();
  closeCraftSheet();

  inventoryPanel.classList.add("hidden");
  shopPanel.classList.add("hidden");
  duckipediaPanel.classList.add("hidden");
  crafterPanel.classList.add("hidden");
  gamesPanel.classList.add("hidden");
  clearDailyTimer();
  dailiesPanel.classList.add("hidden");
  statusPanel.classList.add("hidden");
  tasksPanel.classList.add("hidden");
  taskFormPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");

  crafterPanel.classList.remove("hidden");
  renderCrafter();
}

function closeCrafterToBook() {
  closeCraftSheet();
  crafterPanel.classList.add("hidden");
  bookPanel.classList.remove("hidden");
}

function closeCrafterAll() {
  closeCraftSheet();
  crafterPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
}


// -------------------- DUCKIPEDIA --------------------

function isDuckUnlocked(duckId) {
  const id = normalizeDuckId(duckId);
  return Boolean(id && save.unlockedDucks.includes(id));
}

// This is the single unlock function Duck Crafter will call next.
// Discovery stays one-time; duplicate copies are tracked separately in duckCollectionCounts.
function unlockDuck(duckId, options = {}) {
  const id = normalizeDuckId(duckId);
  if (!id || !DUCKS[id]) return false;
  if (isDuckUnlocked(id)) return false;

  save.unlockedDucks.push(id);

  if (!options.skipCollectionIncrement) {
    incrementDuckCollection(id, 1, { persistNow: false });
  }

  ensureDuckipediaRoseGoldShimmerCharm({ notify: options.notify !== false, persistNow: false });
  if (options.persistNow !== false) persist();

  if (!duckipediaPanel.classList.contains("hidden")) {
    renderDuckipedia();
    if (selectedDuckId === id) renderDuckDetailPlacementControls();
  }
  if (!statusPanel.classList.contains("hidden")) {
    renderStatus();
  }

  if (options.notify !== false) {
    showToast(`New Duckipedia entry: ${DUCKS[id].name}! 🦆`);
  }

  if (id !== "goose" && !options.skipMilestoneCheck) {
    evaluateHonkOfApproval();
  }

  if (!options.skipAchievementCheck) evaluateAchievements();

  return true;
}

function duckDiscoveryHint(duck) {
  if (duck.recipe) return "Craft this duck in the Duck Crafter to discover it.";

  switch (duck.acquisition) {
    case "love-interest-jenson":
      return "Meet Jenson while exploring Duck Quest as Miko to unlock this special duck.";
    case "love-interest-minako":
      return "Meet Minako while exploring Duck Quest as Momoko to unlock this special duck.";
    case "love-interest-osamu":
      return "Meet Osamu while exploring Duck Quest as Momoko to unlock this special duck.";
    case "love-interest-moriko":
      return "Meet Moriko while exploring Duck Quest as Miko to unlock this special duck.";
    case "love-interest-nene":
      return "Meet Nene while exploring Duck Quest as Miko to unlock this special duck.";
    case "love-interest-nico":
      return "Meet Nico while exploring Duck Quest as Miko to unlock this special duck.";
    case "love-interest-cybil":
      return "Meet Cybil while exploring Duck Quest as Miko to unlock this special duck.";
    case "love-interest-luka":
      return "Meet Luka while exploring Duck Quest as Miko to unlock this special duck.";
    case "love-interest-midori":
      return "Meet Midori while exploring Duck Quest as Miko to unlock this special duck.";
    case "love-interest-kiri":
      return "Meet Kiri while exploring Duck Quest as Miko to unlock this special duck.";
    case "love-interest-quin":
      return "Meet Quin while exploring Duck Quest as Miko to unlock this special duck.";
    case "love-interest-circe":
      return "Meet Circe while exploring Duck Quest as Miko to unlock this special duck.";
    case "love-interest-westley":
      return "Meet Westley while exploring Duck Quest as Miko to unlock this special duck.";
    case "love-interest-yuzuru":
      return "Meet Yuzuru while exploring Duck Quest as Miko to unlock this special duck.";
    case "love-interest-devlin":
      return "Meet Devlin while exploring Duck Quest as Miko to unlock this special duck.";
    case "love-interest-hibiki":
      return "Meet Hibiki while exploring Duck Quest as Miko to unlock this special duck.";
    case "love-interest-cheryln":
      return "Meet Cheryln while exploring Duck Quest as Miko to unlock this special duck.";
    case "love-interest-shinobu":
      return "Meet Shinobu while exploring Duck Quest as Miko to unlock this special duck.";
    case "love-interest-lukio":
      return "Meet Lukio while exploring Duck Quest as Miko to unlock this special duck.";
    case "honk-of-approval":
      return honkOfApprovalProgressText();
    case "rare-drop":
      return "A very rare surprise. Keep an eye out while playing!";
    case "hidden-sighting":
      return "A tiny secret visitor may rarely appear around the game.";
    case "four-tiny-sightings":
      return "Spot Tiny Ducks four times to complete this special trophy.";
    case "hundred-tiny-sightings":
      return "Spot Tiny Duck 100 times to unlock this very crowded special reward.";
    case "drop-or-shop":
      return "Find or buy a Standard Duck to unlock!";
    case "character-happiness-100": {
      const characterName = CHARACTERS[duck.characterId]?.name || "this character";
      return `Reach Happiness Level 100 with ${characterName} to unlock their special duck.`;
    }
    default:
      return "Keep exploring to discover this duck.";
  }
}

function sortedDuckEntries() {
  return Object.entries(DUCKS).sort(([, a], [, b]) => a.name.localeCompare(b.name));
}

function duckEntriesForFilter() {
  return sortedDuckEntries().filter(([id]) => {
    const unlocked = isDuckUnlocked(id);
    if (currentDuckipediaFilter === "unlocked") return unlocked;
    if (currentDuckipediaFilter === "missing") return !unlocked;
    return true;
  });
}

function renderDuckCard(duckId, duck) {
  const unlocked = isDuckUnlocked(duckId);

  const button = document.createElement("button");
  button.type = "button";
  button.className = `duckipedia-card${unlocked ? " unlocked" : " locked"}`;
  button.setAttribute(
    "aria-label",
    unlocked ? `${duck.name}, discovered` : `${duck.name}, not discovered`
  );

  const art = document.createElement("span");
  art.className = "duckipedia-card-art";

  const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "lazy";
  img.src = duckThumbFile(duck);
  img.addEventListener("error", () => {
    // Thumbnails are optional; the canonical collectible artwork is not.
    if(img.dataset.canonicalFallback!=="1" && img.src!==new URL(duck.file,location.href).href){
      img.dataset.canonicalFallback="1";
      img.src=duck.file;
    }
  });
  img.alt = "";
  img.loading = "lazy";
  img.decoding = "async";
  art.append(img);

  if (!unlocked) {
    const lock = document.createElement("span");
    lock.className = "duckipedia-lock";
    lock.textContent = "🔒";
    lock.setAttribute("aria-hidden", "true");
    art.append(lock);
  } else {
    const check = document.createElement("span");
    check.className = "duckipedia-check";
    check.textContent = "✓";
    check.setAttribute("aria-hidden", "true");
    art.append(check);
  }

  const name = document.createElement("strong");
  name.textContent = duck.name;

  const state = document.createElement("span");
  state.className = "duckipedia-card-state";
  state.textContent = unlocked ? "Discovered" : "Missing";

  button.append(art, name, state);
  button.addEventListener("click", () => openDuckDetail(duckId));
  return button;
}

function renderDuckipedia() {
  sanitizeUnlockedDucks();
  ensureDuckipediaRoseGoldShimmerCharm({ notify: true });

  const unlockedCount = save.unlockedDucks.length;
  const percent = DUCK_TOTAL > 0
    ? Math.round((unlockedCount / DUCK_TOTAL) * 100)
    : 0;

  duckipediaProgressText.textContent = `${unlockedCount} / ${DUCK_TOTAL}`;
  duckipediaBottomCount.textContent = `${unlockedCount} / ${DUCK_TOTAL}`;
  duckipediaPercent.textContent = `${percent}%`;
  duckipediaProgressFill.style.width = `${percent}%`;

  document.querySelectorAll("[data-duck-filter]").forEach(button => {
    const active = button.dataset.duckFilter === currentDuckipediaFilter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });

  duckipediaGrid.innerHTML = "";
  const entries = duckEntriesForFilter();

  if (!entries.length) {
    const empty = document.createElement("div");
    empty.className = "duckipedia-empty";
    empty.innerHTML = currentDuckipediaFilter === "unlocked"
      ? "<strong>No ducks discovered yet!</strong><span>Your first trophy will appear here once it is unlocked. ♡</span>"
      : "<strong>Nothing missing!</strong><span>You completed the whole Duckipedia!</span>";
    duckipediaGrid.append(empty);
    return;
  }

  entries.forEach(([id, duck]) => {
    duckipediaGrid.append(renderDuckCard(id, duck));
  });
}

function renderDuckDetailArt(duckId, duck, unlocked) {
  duckDetailArt.innerHTML = "";

  const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "lazy";
  img.src = duck.file;
  img.alt = "";
  if (!unlocked) img.className = "locked";
  duckDetailArt.append(img);

  if (!unlocked) {
    const lock = document.createElement("span");
    lock.className = "duck-detail-lock";
    lock.textContent = "🔒";
    duckDetailArt.append(lock);
  }
}

function openDuckDetail(duckId) {
  const id = normalizeDuckId(duckId);
  const duck = DUCKS[id];
  if (!duck) return;

  selectedDuckId = id;
  const unlocked = isDuckUnlocked(id);

  renderDuckDetailArt(id, duck, unlocked);
  duckDetailState.textContent = unlocked ? "✓ Discovered" : "🔒 Not discovered";
  duckDetailState.classList.toggle("unlocked", unlocked);
  duckDetailName.textContent = duck.name;
  duckDetailHint.textContent = unlocked
    ? `Discovered! You currently own ×${duckCollectionCount(id)}. Duplicate copies count toward Duck Trophies. Choose where this little friend should hang out!`
    : duckDiscoveryHint(duck);

  if (unlocked) renderDuckDetailPlacementControls();
  else duckDetailActions.classList.add("hidden");

  duckDetailSheet.classList.remove("hidden");
  duckDetailSheet.setAttribute("aria-hidden", "false");
}

function closeDuckDetail() {
  selectedDuckId = null;
  duckShelfPicker.classList.add("hidden");
  duckDetailActions.classList.add("hidden");
  duckDetailSheet.classList.add("hidden");
  duckDetailSheet.setAttribute("aria-hidden", "true");
}

function openDuckipedia() {
  closeCloset();
  closeCraftSheet();
  crafterPanel.classList.add("hidden");
  closeInventoryItem();
  closeShopItem();
  closeDuckDetail();
  inventoryPanel.classList.add("hidden");
  shopPanel.classList.add("hidden");
  clearDailyTimer();
  dailiesPanel.classList.add("hidden");
  statusPanel.classList.add("hidden");
  tasksPanel.classList.add("hidden");
  taskFormPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
  duckipediaPanel.classList.remove("hidden");
  renderDuckipedia();
}

function closeDuckipediaToBook() {
  closeDuckDetail();
  duckipediaPanel.classList.add("hidden");
  bookPanel.classList.remove("hidden");
}

function closeDuckipediaAll() {
  closeDuckDetail();
  duckipediaPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
}


// -------------------- SHOP --------------------


function normalizeRoomWallpaperState() {
  if (!Array.isArray(save.unlockedWallpapers)) save.unlockedWallpapers = [];
  save.unlockedWallpapers = [...new Set(save.unlockedWallpapers)]
    .filter(id => WALLPAPERS.some(wallpaper => wallpaper.id === id));

  if (!save.roomWallpapersByCharacter || typeof save.roomWallpapersByCharacter !== "object") {
    save.roomWallpapersByCharacter = {};
  }

  for (const characterId of Object.keys(CHARACTERS)) {
    let selected = save.roomWallpapersByCharacter[characterId] ?? null;
    if (!wallpaperById(selected) || !save.unlockedWallpapers.includes(selected)) selected = null;
    save.roomWallpapersByCharacter[characterId] = selected;
  }

  return save.roomWallpapersByCharacter;
}

function isWallpaperUnlocked(wallpaperId) {
  if (!wallpaperId) return false;
  normalizeRoomWallpaperState();
  return save.unlockedWallpapers.includes(wallpaperId);
}

function unlockWallpaper(wallpaperId) {
  const wallpaper = wallpaperById(wallpaperId);
  if (!wallpaper) return null;
  normalizeRoomWallpaperState();
  if (save.unlockedWallpapers.includes(wallpaperId)) return null;
  save.unlockedWallpapers.push(wallpaperId);
  return wallpaper;
}

function currentCharacterWallpaperId(characterId = save.selectedCharacter) {
  normalizeRoomWallpaperState();
  return save.roomWallpapersByCharacter[characterId] || null;
}

function currentDisplayedWallpaperId() {
  return currentCharacterWallpaperId(save.selectedCharacter);
}

function currentDisplayedWallpaper() {
  return wallpaperById(currentDisplayedWallpaperId());
}

function setCharacterWallpaperId(wallpaperId = null, characterId = save.selectedCharacter) {
  normalizeRoomWallpaperState();
  save.roomWallpapersByCharacter[characterId] = isWallpaperUnlocked(wallpaperId) ? wallpaperId : null;
}

function applyWallpaperPreviewStyle(element, wallpaper) {
  if (!element) return;
  if (!wallpaper) {
    element.style.background = "linear-gradient(135deg,#fff9f5,#f2dde7)";
    element.style.backgroundSize = "auto";
    element.style.backgroundPosition = "0 0";
    return;
  }
  element.style.background = wallpaper.value;
  element.style.backgroundSize = wallpaper.size || "auto";
  element.style.backgroundPosition = "0 0";
}

function renderShopWallpaperArtwork(container, wallpaper) {
  if (!container || !wallpaper) return;
  container.innerHTML = "";
  const preview = document.createElement("span");
  preview.className = "shop-sheet-wallpaper-preview";
  applyWallpaperPreviewStyle(preview, wallpaper);
  container.append(preview);
}

function updateRoomPickerButtonDisplay() {
  const room = ROOMS.find(r => r.id === currentDisplayedRoomId()) || ROOMS[0];
  const wallpaper = currentDisplayedWallpaper();

  roomPickerSwatch.classList.toggle("wallpaper-active", Boolean(wallpaper));
  roomPickerSwatch.classList.toggle("wallpaper-swatch", Boolean(wallpaper));
  if (wallpaper) {
    applyWallpaperPreviewStyle(roomPickerSwatch, wallpaper);
    roomPickerText.textContent = wallpaper.name;
    roomPickerButton.setAttribute("aria-label", `Change room or wallpaper. Current wallpaper: ${wallpaper.name}. Base room: ${room.name}.`);
  } else {
    roomPickerSwatch.style.setProperty("--swatch", room.swatch);
    roomPickerSwatch.style.background = room.swatch;
    roomPickerSwatch.style.backgroundSize = "auto";
    roomPickerSwatch.style.backgroundPosition = "0 0";
    roomPickerText.textContent = room.name;
    roomPickerButton.setAttribute("aria-label", `Change room or wallpaper. Current room: ${room.name}.`);
  }
}

function applyCurrentRoomWallpaper() {
  if (!roomWallpaperOverlay) return;
  const wallpaper = currentDisplayedWallpaper();
  if (!wallpaper) {
    roomWallpaperOverlay.classList.add("hidden");
    roomWallpaperOverlay.style.background = "none";
    roomWallpaperOverlay.style.backgroundSize = "auto";
    roomWallpaperOverlay.style.opacity = "0";
    return;
  }
  applyWallpaperPreviewStyle(roomWallpaperOverlay, wallpaper);
  roomWallpaperOverlay.style.opacity = String(wallpaper.opacity ?? .58);
  roomWallpaperOverlay.classList.remove("hidden");
}

function getShopWallpaper(wallpaperId) {
  return wallpaperById(wallpaperId);
}

function getShopRoom(roomId) {
  return ROOMS.find(room => room.id === roomId) || null;
}

function isRoomUnlocked(roomId) {
  const room = getShopRoom(roomId);
  return Boolean(room && (room.unlocked || save.unlockedRooms.includes(roomId) || isTestUnlockAllSite()));
}

function renderShopRoomArtwork(container, room) {
  container.innerHTML = "";
  const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "lazy";
  img.src = room.file;
  img.alt = "";
  img.loading = "lazy";
  img.decoding = "async";
  container.append(img);
}

function renderCharacterUnlockArtwork(container, characterId) {
  container.innerHTML = "";
  const info = CHARACTER_UNLOCKS[characterId];
  if (!info?.image) return;

  const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "lazy";
  img.src = info.image;
  img.alt = "";
  img.loading = "lazy";
  img.decoding = "async";
  container.append(img);
}

function renderWardrobeShopArtwork(container, wardrobeId, large = false) {
  container.innerHTML = "";
  const meta = getWardrobeShopMeta(wardrobeId);
  if (!meta) return;

  const boxW = large ? 150 : 120;
  const boxH = large ? 126 : 88;
  const previewScale = Number(meta.shopPreviewScale) > 0 ? Number(meta.shopPreviewScale) : 1;
  const targetW = (large ? 112 : 82) * previewScale;
  const targetH = (large ? 102 : 68) * previewScale;

  const thumb = meta.assetIds.length > 1
    ? makeCombinedThumb(meta.assetIds, { boxW, boxH, targetW, targetH, characterId: meta.characterId || "peep" })
    : makeThumb(meta.assetIds[0], { boxW, boxH, targetW, targetH, characterId: meta.characterId || "peep" });

  thumb.classList.add("wardrobe-shop-thumb");
  container.append(thumb);
}

function shopListingKey(listing) {
  if (listing?.roomId) return `room:${listing.roomId}`;
  if (listing?.wallpaperId) return `wallpaper:${listing.wallpaperId}`;
  if (listing?.characterId) return `character:${listing.characterId}`;
  if (listing?.wardrobeId) return `wardrobe:${listing.wardrobeId}`;
  if (listing?.itemId) return `item:${listing.itemId}`;
  return null;
}

function duckRecipesUsingItem(itemId) {
  if (!itemId) return [];

  return Object.entries(DUCKS)
    .filter(([, duck]) =>
      duck?.recipe &&
      Object.prototype.hasOwnProperty.call(duck.recipe, itemId)
    )
    .map(([duckId]) => duckId);
}

function isRepeatBuyShopListing(listing) {
  if (!listing?.itemId) return false;

  const item = ITEMS[listing.itemId];
  if (!item) return false;

  // Standard Duck is the shared base for many duck recipes.
  if (listing.itemId === "standard-duck") return true;

  // Paintable furniture stays in the Shop until the family reaches its 21-piece cap.
  if (isPaintableFurnitureItem(item)) return true;

  // Base paints stay repeat-buy because they are used directly for ducks
  // and/or mixed into several other paint colors.
  if (item.category === "paint") return true;

  // Battle consumables are meant to be stocked and used repeatedly.
  if (item.category === "battle") return true;

  // Food is a repeatable gift consumable, so it should never disappear
  // from the Shop just because the player already owns one.
  if (item.category === "food") return true;

  // Crafting supplies stay available forever now that duplicate ducks can be crafted.
  // This includes special one-recipe ingredients such as wings, hats, props, etc.
  if (item.category === "crafting") return true;

  // Any Shop item used by a duck recipe is repeat-buy, even if only one recipe uses it.
  // Players may craft unlimited copies of that duck for collection trophies.
  return duckRecipesUsingItem(listing.itemId).length > 0;
}

function singleRecipeSupplyNoLongerNeeded(itemId) {
  const recipes = duckRecipesUsingItem(itemId);
  if (recipes.length !== 1) return false;

  // Hide it while the player already owns one.
  if (inventoryQuantity(itemId) > 0) return true;

  // After its one duck has been crafted/discovered, the ingredient stays
  // out of the Shop even though crafting consumed it.
  return isDuckUnlocked(recipes[0]);
}

function shopListingIsOwned(listing) {
  if (listing?.roomId) return isRoomUnlocked(listing.roomId);
  if (listing?.characterId) return save.unlockedCharacters.includes(listing.characterId);
  if (listing?.wardrobeId) return isWardrobeShopUnlocked(listing.wardrobeId);
  if (!listing?.itemId || !ITEMS[listing.itemId]) return false;

  const item = ITEMS[listing.itemId];
  if (item.category === "furniture") return isFurnitureOwned(listing.itemId);

  if (!isRepeatBuyShopListing(listing) &&
      singleRecipeSupplyNoLongerNeeded(listing.itemId)) {
    return true;
  }

  return inventoryQuantity(listing.itemId) > 0;
}

function shouldHideShopListing(listing) {
  if (isRepeatBuyShopListing(listing)) return false;

  // Permanent unlocks disappear once owned. Single-recipe duck supplies
  // also disappear once the player owns one or has completed their recipe.
  return shopListingIsOwned(listing);
}

function shopListingCharacterId(listing) {
  if (listing?.characterId) return listing.characterId;
  if (listing?.wardrobeId) return getWardrobeShopMeta(listing.wardrobeId)?.characterId || "peep";
  return null;
}

function isShopListingAvailableForUnlockedCharacters(listing) {
  // Invitation listings are the mechanism used to unlock an OC, so the
  // invitation itself must remain visible while that OC is still locked.
  if (listing?.characterId) return true;

  const characterId = shopListingCharacterId(listing);

  // Peep is the starter OC, so her Shop items are always eligible to appear.
  // Every future OC follows the same rule automatically: their wardrobe stays
  // completely hidden until their Invitation has been purchased.
  if (!characterId || characterId === "peep") return true;
  return Array.isArray(save.unlockedCharacters) && save.unlockedCharacters.includes(characterId);
}

function assertShopListingCharacterUnlocked(listing, { notify = false } = {}) {
  // Invitations are always allowed. Everything else tied to a non-starter OC
  // is blocked until that OC is actually unlocked.
  if (!listing || listing.characterId) return true;
  if (isShopListingAvailableForUnlockedCharacters(listing)) return true;

  if (notify) {
    const characterId = shopListingCharacterId(listing);
    const characterName = CHARACTERS[characterId]?.name || "that OC";
    showToast(`Invite ${characterName} first to unlock their Shop items!`);
  }
  return false;
}

function getWardrobeShopListingPrice(wardrobeId) {
  for (const listings of Object.values(SHOP_STOCK)) {
    const listing = listings.find(entry => entry.wardrobeId === wardrobeId);
    if (listing) return Math.max(0, Number(listing.price) || 0);
  }
  return 0;
}

function repairLockedOcPurchasesOnce() {
  if (save.ocShopGateRepairV242) return { refunded: 0, removed: [] };

  let refunded = 0;
  const removed = [];
  const unlockedCharacters = new Set(Array.isArray(save.unlockedCharacters) ? save.unlockedCharacters : ["peep"]);

  for (const [wardrobeId, meta] of Object.entries(WARDROBE_SHOP_META)) {
    const characterId = meta?.characterId || "peep";
    if (characterId === "peep" || unlockedCharacters.has(characterId)) continue;

    const owned = Array.isArray(save.characterUnlockedItems?.[characterId])
      ? save.characterUnlockedItems[characterId]
      : [];
    const ownedSet = new Set(owned);
    const unlockIds = Array.isArray(meta.unlockIds) ? meta.unlockIds : [];
    const slippedThrough = unlockIds.length > 0 && unlockIds.every(id => ownedSet.has(id));
    if (!slippedThrough) continue;

    unlockIds.forEach(id => ownedSet.delete(id));
    save.characterUnlockedItems[characterId] = [...ownedSet];
    refunded += getWardrobeShopListingPrice(wardrobeId);
    removed.push(wardrobeId);
  }

  if (refunded > 0) save.coins = Math.max(0, Number(save.coins) || 0) + refunded;
  save.ocShopGateRepairV242 = true;
  return { refunded, removed };
}

function hasCharacterLockedListingsForTab(tab = currentShopTab) {
  const stock = Array.isArray(SHOP_STOCK[tab]) ? SHOP_STOCK[tab] : [];
  return stock.some(listing =>
    !shouldHideShopListing(listing) &&
    !isShopListingAvailableForUnlockedCharacters(listing)
  );
}

function shopStockForTab(tab = currentShopTab) {
  const stock = Array.isArray(SHOP_STOCK[tab]) ? SHOP_STOCK[tab] : [];

  return stock
    .filter(listing => isShopListingAvailableForUnlockedCharacters(listing))
    .filter(listing => !shouldHideShopListing(listing))
    .map((listing, index) => ({
      listing,
      index,
      pinnedFirst: listing.itemId === "standard-duck"
    }))
    .sort((a, b) => {
      if (a.pinnedFirst !== b.pinnedFirst) return a.pinnedFirst ? -1 : 1;
      return a.index - b.index;
    })
    .map(entry => entry.listing);
}

function getShopListing(listingId) {
  for (const listings of Object.values(SHOP_STOCK)) {
    const listing = listings.find(entry => shopListingKey(entry) === listingId);
    if (listing) return listing;
  }
  return null;
}

function renderShop() {
  const category = SHOP_CATEGORIES[currentShopTab] || SHOP_CATEGORIES.supplies;
  const stock = shopStockForTab();

  shopCoinCount.textContent = Number(save.coins || 0).toLocaleString();

  document.querySelectorAll("[data-shop-tab]").forEach(button => {
    const active = button.dataset.shopTab === currentShopTab;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });

  shopGrid.innerHTML = "";

  if (!stock.length) {
    const empty = document.createElement("div");
    empty.className = "shop-empty-state";
    empty.setAttribute("role", "status");

    const sparkle = document.createElement("span");
    sparkle.className = "shop-empty-sparkle";
    sparkle.textContent = "✦";

    const message = document.createElement("strong");
    message.textContent = hasCharacterLockedListingsForTab(currentShopTab)
      ? "More styles will appear here after you invite their OC!"
      : "You've unlocked all of this category for now! Congrats!";

    empty.append(sparkle, message);
    shopGrid.append(empty);
    return;
  }

  stock.forEach(listing => {
    const isRoom = Boolean(listing.roomId);
    const isWallpaper = Boolean(listing.wallpaperId);
    const isCharacter = Boolean(listing.characterId);
    const isWardrobe = Boolean(listing.wardrobeId);
    const room = isRoom ? getShopRoom(listing.roomId) : null;
    const wallpaper = isWallpaper ? getShopWallpaper(listing.wallpaperId) : null;
    const wardrobe = isWardrobe ? getWardrobeShopMeta(listing.wardrobeId) : null;
    const characterUnlock = isCharacter ? CHARACTER_UNLOCKS[listing.characterId] : null;
    const item = (!isRoom && !isWallpaper && !isWardrobe && !isCharacter) ? ITEMS[listing.itemId] : null;

    if (isRoom && !room) return;
    if (isWallpaper && !wallpaper) return;
    if (isCharacter && !characterUnlock) return;
    if (isWardrobe && !wardrobe) return;
    if (!isRoom && !isWallpaper && !isWardrobe && !isCharacter && !item) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = `shop-item-card${(isRoom || isWallpaper) ? " shop-room-card" : ""}${isWardrobe ? " shop-wardrobe-card" : ""}`;
    button.dataset.itemId = shopListingKey(listing);

    const art = document.createElement("span");
    art.className = `shop-item-art${(isRoom || isWallpaper) ? " shop-room-art" : ""}`;

    if (isRoom) renderShopRoomArtwork(art, room);
    else if (isWallpaper) renderShopWallpaperArtwork(art, wallpaper);
    else if (isCharacter) renderCharacterUnlockArtwork(art, listing.characterId);
    else if (isWardrobe) renderWardrobeShopArtwork(art, listing.wardrobeId);
    else renderItemArtwork(art, item);

    const copy = document.createElement("span");
    copy.className = "shop-item-copy";

    const name = document.createElement("strong");
    name.textContent = isRoom ? room.name : isWallpaper ? wallpaper.name : isCharacter ? characterUnlock.name : isWardrobe ? wardrobe.label : item.name;

    const price = document.createElement("span");
    price.className = "shop-item-price";
    price.innerHTML = `<img src="assets/ui/pink-coin.webp" alt=""> ${listing.price}`;

    const owned = document.createElement("span");
    owned.className = "shop-item-owned";

    if (isRoom) {
      const unlocked = isRoomUnlocked(room.id);
      owned.textContent = unlocked ? "Unlocked ✓" : "Locked";
      button.classList.toggle("purchased", unlocked);
    } else if (isWallpaper) {
      const unlocked = isWallpaperUnlocked(wallpaper.id);
      owned.textContent = unlocked ? "Unlocked ✓" : "Locked";
      button.classList.toggle("purchased", unlocked);
    } else if (isCharacter) {
      const unlocked = save.unlockedCharacters.includes(listing.characterId);
      owned.textContent = unlocked ? "Unlocked ✓" : "Locked";
      button.classList.toggle("purchased", unlocked);
    } else if (isWardrobe) {
      const unlocked = isWardrobeShopUnlocked(listing.wardrobeId);
      owned.textContent = unlocked ? "Unlocked ✓" : "Locked";
      button.classList.toggle("purchased", unlocked);
    } else if (item.category === "furniture") {
      if (isPaintableFurnitureItem(item)) {
        const totalOwned = furnitureFamilyTotalOwned(item.furnitureFamily);
        const maxOwned = getPaintableFurnitureFamily(item.furnitureFamily)?.maxOwned || FURNITURE_COLOR_OPTIONS.length;
        owned.textContent = `Owned ×${totalOwned} / ${maxOwned}`;
        button.classList.toggle("purchased", totalOwned >= maxOwned);
      } else {
        const ownedFurniture = isFurnitureOwned(listing.itemId);
        owned.textContent = ownedFurniture ? "Owned ✓" : "Not owned";
        button.classList.toggle("purchased", ownedFurniture);
      }
    } else {
      owned.textContent = `Owned ×${inventoryQuantity(listing.itemId)}`;
    }

    copy.append(name, price, owned);
    button.append(art, copy);
    button.addEventListener("click", () =>
      openShopItem(shopListingKey(listing))
    );
    shopGrid.append(button);
  });
}

function openShopItem(listingId) {
  const listing = getShopListing(listingId);
  if (!listing) return;
  if (!assertShopListingCharacterUnlocked(listing, { notify: true })) return;

  if (listing.roomId) {
    if (!getShopRoom(listing.roomId)) return;
  } else if (listing.wallpaperId) {
    if (!getShopWallpaper(listing.wallpaperId)) return;
  } else if (listing.characterId) {
    if (!CHARACTER_UNLOCKS[listing.characterId]) return;
  } else if (listing.wardrobeId) {
    if (!getWardrobeShopMeta(listing.wardrobeId)) return;
  } else if (!ITEMS[listing.itemId]) {
    return;
  }

  selectedShopItemId = listingId;
  selectedShopQuantity = 1;
  shopItemSheet.classList.remove("hidden");
  shopItemSheet.setAttribute("aria-hidden", "false");
  renderShopItemSheet();
}

function closeShopItem() {
  selectedShopItemId = null;
  selectedShopQuantity = 1;
  shopItemSheet.classList.add("hidden");
  shopItemSheet.setAttribute("aria-hidden", "true");
}

function renderShopItemSheet() {
  const listingId = selectedShopItemId;
  const listing = getShopListing(listingId);

  if (!listing || !assertShopListingCharacterUnlocked(listing)) {
    closeShopItem();
    return;
  }

  const isRoom = Boolean(listing.roomId);
  const isWallpaper = Boolean(listing.wallpaperId);
  const isCharacter = Boolean(listing.characterId);
  const isWardrobe = Boolean(listing.wardrobeId);
  const room = isRoom ? getShopRoom(listing.roomId) : null;
  const wallpaper = isWallpaper ? getShopWallpaper(listing.wallpaperId) : null;
  const characterUnlock = isCharacter ? CHARACTER_UNLOCKS[listing.characterId] : null;
  const wardrobe = isWardrobe ? getWardrobeShopMeta(listing.wardrobeId) : null;
  const item = (!isRoom && !isWallpaper && !isWardrobe && !isCharacter) ? ITEMS[listing.itemId] : null;

  if (isRoom && !room) {
    closeShopItem();
    return;
  }
  if (isWallpaper && !wallpaper) {
    closeShopItem();
    return;
  }
  if (isCharacter && !characterUnlock) {
    closeShopItem();
    return;
  }
  if (isWardrobe && !wardrobe) {
    closeShopItem();
    return;
  }
  if (!isRoom && !isWallpaper && !isWardrobe && !isCharacter && !item) {
    closeShopItem();
    return;
  }

  const category = SHOP_CATEGORIES[currentShopTab] || SHOP_CATEGORIES.supplies;

  if (isRoom) {
    const unlocked = isRoomUnlocked(room.id);
    const total = listing.price;
    const balance = Number(save.coins || 0);
    const shortfall = Math.max(0, total - balance);

    renderShopRoomArtwork(shopSheetIcon, room);
    shopSheetCategory.textContent = category.label;
    shopSheetName.textContent = room.name;
    shopPriceLabel.textContent = "Unlock price";
    shopSheetUnitPrice.textContent = `${listing.price} Pink Coins`;
    shopSheetOwned.textContent = unlocked ? "Unlocked ✓" : "Locked";
    shopQuantityBlock.classList.add("hidden");
    shopSheetTotal.textContent = `${total} Pink Coins`;

    if (unlocked) {
      shopAffordMessage.textContent = "This room style is already permanently unlocked. ♡";
      shopBuyButton.disabled = true;
      shopBuyButton.textContent = "Already Unlocked ✓";
    } else if (shortfall > 0) {
      shopAffordMessage.textContent = `You need ${shortfall} more Pink Coin${shortfall === 1 ? "" : "s"} to unlock this room.`;
      shopBuyButton.disabled = true;
      shopBuyButton.textContent = "Not Enough Pink Coins";
    } else {
      shopAffordMessage.textContent = "Once purchased, this room stays unlocked permanently.";
      shopBuyButton.disabled = false;
      shopBuyButton.innerHTML = `<span>Unlock Room</span><span class="shop-buy-total"><img src="assets/ui/pink-coin.webp" alt=""> ${total}</span>`;
    }
    return;
  }

  if (isWallpaper) {
    const unlocked = isWallpaperUnlocked(wallpaper.id);
    const total = listing.price;
    const balance = Number(save.coins || 0);
    const shortfall = Math.max(0, total - balance);

    renderShopWallpaperArtwork(shopSheetIcon, wallpaper);
    shopSheetCategory.textContent = category.label;
    shopSheetName.textContent = wallpaper.name;
    shopPriceLabel.textContent = "Unlock price";
    shopSheetUnitPrice.textContent = `${listing.price} Pink Coins`;
    shopSheetOwned.textContent = unlocked ? "Unlocked ✓" : "Locked";
    shopQuantityBlock.classList.add("hidden");
    shopSheetTotal.textContent = `${total} Pink Coins`;

    if (unlocked) {
      shopAffordMessage.textContent = "This wallpaper is already permanently unlocked. ♡";
      shopBuyButton.disabled = true;
      shopBuyButton.textContent = "Already Unlocked ✓";
    } else if (shortfall > 0) {
      shopAffordMessage.textContent = `You need ${shortfall} more Pink Coin${shortfall === 1 ? "" : "s"} to unlock this wallpaper.`;
      shopBuyButton.disabled = true;
      shopBuyButton.textContent = "Not Enough Pink Coins";
    } else {
      shopAffordMessage.textContent = "Unlock it once, then use it on any OC's room from the wallpaper picker.";
      shopBuyButton.disabled = false;
      shopBuyButton.innerHTML = `<span>Unlock Wallpaper</span><span class="shop-buy-total"><img src="assets/ui/pink-coin.webp" alt=""> ${total}</span>`;
    }
    return;
  }

  if (isCharacter) {
    const unlocked = save.unlockedCharacters.includes(listing.characterId);
    const total = listing.price;
    const balance = Number(save.coins || 0);
    const shortfall = Math.max(0, total - balance);

    renderCharacterUnlockArtwork(shopSheetIcon, listing.characterId);
    shopSheetCategory.textContent = category.label;
    shopSheetName.textContent = characterUnlock.name;
    shopPriceLabel.textContent = "Unlock price";
    shopSheetUnitPrice.textContent = `${listing.price} Pink Coins`;
    shopSheetOwned.textContent = unlocked ? "Unlocked ✓" : "Locked";
    shopQuantityBlock.classList.add("hidden");
    shopSheetTotal.textContent = `${total} Pink Coins`;

    if (unlocked) {
      shopAffordMessage.textContent = `${CHARACTERS[listing.characterId].name} is already available in Profiles.`;
      shopBuyButton.disabled = true;
      shopBuyButton.textContent = "Already Unlocked ✓";
    } else if (shortfall > 0) {
      shopAffordMessage.textContent = `You need ${shortfall} more Pink Coin${shortfall === 1 ? "" : "s"} to invite this OC.`;
      shopBuyButton.disabled = true;
      shopBuyButton.textContent = "Not Enough Pink Coins";
    } else {
      shopAffordMessage.textContent = characterUnlock.priceText;
      shopBuyButton.disabled = false;
      shopBuyButton.innerHTML = `<span>Invite ${CHARACTERS[listing.characterId].name}</span><span class="shop-buy-total"><img src="assets/ui/pink-coin.webp" alt=""> ${total}</span>`;
    }
    return;
  }

  if (isWardrobe) {
    const unlocked = isWardrobeShopUnlocked(listing.wardrobeId);
    const total = listing.price;
    const balance = Number(save.coins || 0);
    const shortfall = Math.max(0, total - balance);

    renderWardrobeShopArtwork(shopSheetIcon, listing.wardrobeId, true);
    shopSheetCategory.textContent = category.label;
    shopSheetName.textContent = wardrobe.label;
    shopPriceLabel.textContent = "Unlock price";
    shopSheetUnitPrice.textContent = `${listing.price} Pink Coins`;
    shopSheetOwned.textContent = unlocked ? "Unlocked ✓" : "Locked";
    shopQuantityBlock.classList.add("hidden");
    shopSheetTotal.textContent = `${total} Pink Coins`;

    if (unlocked) {
      shopAffordMessage.textContent = "This style is already permanently unlocked. ♡";
      shopBuyButton.disabled = true;
      shopBuyButton.textContent = "Already Unlocked ✓";
    } else if (shortfall > 0) {
      shopAffordMessage.textContent = `You need ${shortfall} more Pink Coin${shortfall === 1 ? "" : "s"} to unlock this style.`;
      shopBuyButton.disabled = true;
      shopBuyButton.textContent = "Not Enough Pink Coins";
    } else {
      shopAffordMessage.textContent = "Once unlocked, this style stays in the Closet permanently.";
      shopBuyButton.disabled = false;
      shopBuyButton.innerHTML = `<span>Unlock Style</span><span class="shop-buy-total"><img src="assets/ui/pink-coin.webp" alt=""> ${total}</span>`;
    }
    return;
  }

  if (item.category === "furniture" && isPaintableFurnitureItem(item)) {
    const family = getPaintableFurnitureFamily(item.furnitureFamily);
    const owned = furnitureFamilyTotalOwned(item.furnitureFamily);
    const remaining = furnitureFamilyRemainingCapacity(item.furnitureFamily);
    const maxQuantity = Math.max(1, Math.min(Number(family?.maxOwned) || FURNITURE_COLOR_OPTIONS.length, remaining || 1));
    selectedShopQuantity = remaining > 0
      ? Math.max(1, Math.min(maxQuantity, Number(selectedShopQuantity) || 1))
      : 1;

    const total = listing.price * selectedShopQuantity;
    const balance = Number(save.coins || 0);
    const shortfall = Math.max(0, total - balance);

    renderItemArtwork(shopSheetIcon, item);
    shopSheetCategory.textContent = category.label;
    shopSheetName.textContent = family?.name || item.name;
    shopPriceLabel.textContent = "Price each";
    shopSheetUnitPrice.textContent = `${listing.price} Pink Coins`;
    shopSheetOwned.textContent = `×${owned} / ${family?.maxOwned || 21}`;
    shopQuantityBlock.classList.toggle("hidden", remaining <= 0);
    shopQtyValue.textContent = String(selectedShopQuantity);
    shopSheetTotal.textContent = remaining > 0 ? `${total} Pink Coins` : "Maximum owned";
    shopQtyMinus.disabled = selectedShopQuantity <= 1 || remaining <= 0;
    shopQtyPlus.disabled = selectedShopQuantity >= maxQuantity || remaining <= 0;

    if (remaining <= 0) {
      shopAffordMessage.textContent = `You already own the maximum ${family?.maxOwned || 21} ${family?.name || "Furniture"} pieces — one for every color.`;
      shopBuyButton.disabled = true;
      shopBuyButton.textContent = "Maximum 21 Owned ✓";
    } else if (shortfall > 0) {
      shopAffordMessage.textContent = `You need ${shortfall} more Pink Coin${shortfall === 1 ? "" : "s"} for this purchase.`;
      shopBuyButton.disabled = true;
      shopBuyButton.textContent = "Not Enough Pink Coins";
    } else {
      shopAffordMessage.textContent = `New ${family?.name || "Furniture"} start White. Use Furniture Crafting + Paint to recolor them.`;
      shopBuyButton.disabled = false;
      shopBuyButton.innerHTML = `<span>Buy ×${selectedShopQuantity}</span><span class="shop-buy-total"><img src="assets/ui/pink-coin.webp" alt=""> ${total}</span>`;
    }
    return;
  }

  if (item.category === "furniture") {
    const owned = isFurnitureOwned(listing.itemId);
    const total = listing.price;
    const balance = Number(save.coins || 0);
    const shortfall = Math.max(0, total - balance);

    renderItemArtwork(shopSheetIcon, item);
    shopSheetCategory.textContent = category.label;
    shopSheetName.textContent = item.name;
    shopPriceLabel.textContent = "Furniture price";
    shopSheetUnitPrice.textContent = `${listing.price} Pink Coins`;
    shopSheetOwned.textContent = owned ? "Owned ✓" : "Not owned";
    shopQuantityBlock.classList.add("hidden");
    shopSheetTotal.textContent = `${total} Pink Coins`;

    if (owned) {
      shopAffordMessage.textContent = "You already own this reusable furniture style. ♡";
      shopBuyButton.disabled = true;
      shopBuyButton.textContent = "Already Owned ✓";
    } else if (shortfall > 0) {
      shopAffordMessage.textContent = `You need ${shortfall} more Pink Coin${shortfall === 1 ? "" : "s"} for this furniture.`;
      shopBuyButton.disabled = true;
      shopBuyButton.textContent = "Not Enough Pink Coins";
    } else {
      shopAffordMessage.textContent = "Buy once, then use this furniture in any unlocked room.";
      shopBuyButton.disabled = false;
      shopBuyButton.innerHTML = `<span>Buy Furniture</span><span class="shop-buy-total"><img src="assets/ui/pink-coin.webp" alt=""> ${total}</span>`;
    }
    return;
  }

  if (!isRepeatBuyShopListing(listing)) {
    const total = listing.price;
    const balance = Number(save.coins || 0);
    const shortfall = Math.max(0, total - balance);

    selectedShopQuantity = 1;
    renderItemArtwork(shopSheetIcon, item);
    shopSheetCategory.textContent = category.label;
    shopSheetName.textContent = item.name;
    shopPriceLabel.textContent = "Price";
    shopSheetUnitPrice.textContent = `${listing.price} Pink Coins`;
    shopSheetOwned.textContent = `×${inventoryQuantity(listing.itemId)}`;
    shopQuantityBlock.classList.add("hidden");
    shopSheetTotal.textContent = `${total} Pink Coins`;

    if (shortfall > 0) {
      shopAffordMessage.textContent = `You need ${shortfall} more Pink Coin${shortfall === 1 ? "" : "s"} for this item.`;
      shopBuyButton.disabled = true;
      shopBuyButton.textContent = "Not Enough Pink Coins";
    } else {
      shopAffordMessage.textContent = "This supply is only needed for one duck recipe, so you only need to buy one.";
      shopBuyButton.disabled = false;
      shopBuyButton.innerHTML = `<span>Buy Item</span><span class="shop-buy-total"><img src="assets/ui/pink-coin.webp" alt=""> ${total}</span>`;
    }
    return;
  }

  selectedShopQuantity = Math.max(1, Math.min(SHOP_MAX_QUANTITY, Number(selectedShopQuantity) || 1));

  const total = listing.price * selectedShopQuantity;
  const balance = Number(save.coins || 0);
  const shortfall = Math.max(0, total - balance);

  renderItemArtwork(shopSheetIcon, item);
  shopSheetCategory.textContent = category.label;
  shopSheetName.textContent = item.name;
  shopPriceLabel.textContent = "Price each";
  shopSheetUnitPrice.textContent = `${listing.price} Pink Coins`;
  shopSheetOwned.textContent = `×${inventoryQuantity(listing.itemId)}`;
  shopQuantityBlock.classList.remove("hidden");
  shopQtyValue.textContent = String(selectedShopQuantity);
  shopSheetTotal.textContent = `${total} Pink Coins`;

  shopQtyMinus.disabled = selectedShopQuantity <= 1;
  shopQtyPlus.disabled = selectedShopQuantity >= SHOP_MAX_QUANTITY;

  if (shortfall > 0) {
    shopAffordMessage.textContent = `You need ${shortfall} more Pink Coin${shortfall === 1 ? "" : "s"} for this purchase.`;
    shopBuyButton.disabled = true;
  } else {
    shopAffordMessage.textContent = selectedShopQuantity === SHOP_MAX_QUANTITY
      ? "Maximum purchase quantity selected. ♡"
      : "";
    shopBuyButton.disabled = false;
  }

  shopBuyButton.innerHTML = `<span>Buy ×${selectedShopQuantity}</span><span class="shop-buy-total"><img src="assets/ui/pink-coin.webp" alt=""> ${total}</span>`;
}

function changeShopQuantity(amount) {
  const listing = getShopListing(selectedShopItemId);
  const item = listing?.itemId ? ITEMS[listing.itemId] : null;
  const maxQuantity = isPaintableFurnitureItem(item)
    ? Math.max(1, furnitureFamilyRemainingCapacity(item.furnitureFamily))
    : SHOP_MAX_QUANTITY;

  selectedShopQuantity = Math.max(
    1,
    Math.min(maxQuantity, selectedShopQuantity + amount)
  );
  renderShopItemSheet();
}

function buyShopItem() {
  const listingId = selectedShopItemId;
  const listing = getShopListing(listingId);
  if (!listing) return;
  if (!assertShopListingCharacterUnlocked(listing, { notify: true })) {
    closeShopItem();
    renderShop();
    return;
  }

  if (listing.roomId) {
    const room = getShopRoom(listing.roomId);
    if (!room) return;

    if (isRoomUnlocked(room.id)) {
      showToast(`${room.name} is already unlocked!`);
      renderShopItemSheet();
      return;
    }

    if (save.coins < listing.price) {
      showToast("Not quite enough Pink Coins yet!");
      renderShopItemSheet();
      return;
    }

    save.coins -= listing.price;
    if (!save.unlockedRooms.includes(room.id)) {
      save.unlockedRooms.push(room.id);
    }
    persist();

    const roomToGrowWasNew = evaluateRoomToGrow({ notify: false });
    evaluateHonkOfApproval({ notify: false });
    evaluateAchievements();

    renderRoom();
    renderRoomPicker();
    renderShop();
    closeShopItem();

    if (roomToGrowWasNew) {
      showToast("🏠 Room to Grow! Shelf of Ducks + Wallpaper unlocked!");
    } else {
      showToast(`${room.name} unlocked! You can select it from the room picker.`);
    }
    return;
  }

  if (listing.wallpaperId) {
    const wallpaper = getShopWallpaper(listing.wallpaperId);
    if (!wallpaper) return;

    if (isWallpaperUnlocked(wallpaper.id)) {
      showToast(`${wallpaper.name} is already unlocked!`);
      renderShopItemSheet();
      return;
    }

    if (save.coins < listing.price) {
      showToast("Not quite enough Pink Coins yet!");
      renderShopItemSheet();
      return;
    }

    save.coins -= listing.price;
    unlockWallpaper(wallpaper.id);
    setCharacterWallpaperId(wallpaper.id);
    persist();

    renderRoom();
    renderRoomPicker();
    renderShop();
    closeShopItem();
    showToast(`${wallpaper.name} unlocked! You can select it from the room picker.`);
    return;
  }

  if (listing.characterId) {
    const character = CHARACTERS[listing.characterId];
    const info = CHARACTER_UNLOCKS[listing.characterId];
    if (!character || !info) return;

    if (save.unlockedCharacters.includes(listing.characterId)) {
      showToast(`${character.name} is already unlocked!`);
      renderShopItemSheet();
      return;
    }

    if (save.coins < listing.price) {
      showToast("Not quite enough Pink Coins yet!");
      renderShopItemSheet();
      return;
    }

    save.coins -= listing.price;
    save.unlockedCharacters.push(listing.characterId);
    save.unlockedCharacters = [...new Set(save.unlockedCharacters)];
    persist();

    renderShop();
    renderProfiles();
    closeShopItem();
    showToast(`${character.name} joined your home!`);
    return;
  }

  if (listing.wardrobeId) {
    const wardrobe = getWardrobeShopMeta(listing.wardrobeId);
    if (!wardrobe) return;

    if (isWardrobeShopUnlocked(listing.wardrobeId)) {
      showToast(`${wardrobe.label} is already unlocked!`);
      renderShopItemSheet();
      return;
    }

    if (save.coins < listing.price) {
      showToast("Not quite enough Pink Coins yet!");
      renderShopItemSheet();
      return;
    }

    save.coins -= listing.price;
    unlockWardrobeShopItem(listing.wardrobeId);
    persist();

    renderRoom();
    renderShop();
    closeShopItem();
    renderCloset();

    showToast(`${wardrobe.label} unlocked for the Closet!`);
    return;
  }

  const item = ITEMS[listing.itemId];
  if (!item) return;

  if (item.category === "furniture" && isPaintableFurnitureItem(item)) {
    const family = getPaintableFurnitureFamily(item.furnitureFamily);
    const remaining = furnitureFamilyRemainingCapacity(item.furnitureFamily);
    if (remaining <= 0) {
      showToast(`You already own the maximum ${family?.maxOwned || 21} ${family?.name || "Furniture"} pieces! ♡`);
      renderShopItemSheet();
      return;
    }

    const amount = Math.max(1, Math.min(remaining, Math.floor(Number(selectedShopQuantity) || 1)));
    const total = listing.price * amount;
    if (save.coins < total) {
      showToast("Not quite enough Pink Coins yet!");
      renderShopItemSheet();
      return;
    }

    save.coins -= total;
    addInventoryItem(family?.baseItemId || listing.itemId, amount);
    persist();

    evaluateHonkOfApproval({ notify: false });
    evaluateAchievements();

    renderRoom();
    renderShop();
    renderInventory();
    closeShopItem();
    showToast(`${family?.name || item.name} ×${amount} added in White! Paint them in Furniture Crafting.`);
    return;
  }

  if (item.category === "furniture") {
    if (isFurnitureOwned(listing.itemId)) {
      showToast(`${item.name} is already in your Furniture Inventory!`);
      renderShopItemSheet();
      return;
    }

    if (save.coins < listing.price) {
      showToast("Not quite enough Pink Coins yet!");
      renderShopItemSheet();
      return;
    }

    save.coins -= listing.price;
    addInventoryItem(listing.itemId, 1);
    persist();

    evaluateHonkOfApproval({ notify: false });
    evaluateAchievements();

    renderRoom();
    renderShop();
    closeShopItem();
    showToast(`${item.name} added to your Furniture Inventory!`);
    return;
  }

  if (!isRepeatBuyShopListing(listing)) {
    if (shopListingIsOwned(listing)) {
      renderShop();
      closeShopItem();
      showToast(`${item.name} is already taken care of for its recipe!`);
      return;
    }

    if (save.coins < listing.price) {
      showToast("Not quite enough Pink Coins yet!");
      renderShopItemSheet();
      return;
    }

    save.coins -= listing.price;
    addInventoryItem(listing.itemId, 1);
    persist();

    renderRoom();
    renderShop();
    closeShopItem();

    showToast(`Bought ${item.name}! ♡`);
    return;
  }

  const quantity = Math.max(1, Math.min(SHOP_MAX_QUANTITY, Number(selectedShopQuantity) || 1));
  const total = listing.price * quantity;

  if (save.coins < total) {
    showToast("Not quite enough Pink Coins yet!");
    renderShopItemSheet();
    return;
  }

  save.coins -= total;
  addInventoryItem(listing.itemId, quantity);
  persist();

  renderRoom();
  renderShop();
  renderShopItemSheet();

  showToast(`Bought ${item.name} ×${quantity} for ${total} Pink Coins!`);
}

function openShop() {
  closeCloset();
  closeCraftSheet();
  crafterPanel.classList.add("hidden");
  closeDuckDetail();
  duckipediaPanel.classList.add("hidden");
  closeInventoryItem();
  closeShopItem();
  inventoryPanel.classList.add("hidden");
  clearDailyTimer();
  dailiesPanel.classList.add("hidden");
  statusPanel.classList.add("hidden");
  tasksPanel.classList.add("hidden");
  taskFormPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
  shopPanel.classList.remove("hidden");
  renderShop();
}

function closeShopToBook() {
  closeShopItem();
  shopPanel.classList.add("hidden");
  bookPanel.classList.remove("hidden");
}

function closeShopAll() {
  closeShopItem();
  shopPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
}


// -------------------- DAILIES --------------------

function getSimpleDaily(key) {
  if (!save.dailies) save.dailies = structuredClone(DEFAULT_SAVE.dailies);
  if (!save.dailies[key]) save.dailies[key] = structuredClone(DEFAULT_SAVE.dailies[key]);

  const daily = save.dailies[key];
  const today = localDateKey();

  // Like Shopping Trip, crossing midnight refreshes starts but never destroys
  // an activity that was already in progress or waiting to be claimed.
  if (daily.dayKey !== today) {
    daily.dayKey = today;
    daily.usedToday = 0;
    persist();
  }

  return daily;
}

function choosePaintMixingReward() {
  const total = PAINT_MIXING_LOOT_POOL.reduce((sum, entry) => sum + entry.weight, 0);
  let roll = Math.random() * total;
  for (const entry of PAINT_MIXING_LOOT_POOL) {
    roll -= entry.weight;
    if (roll <= 0) return entry.id;
  }
  return PAINT_MIXING_LOOT_POOL[0].id;
}

function renderSimpleDailyState(container, iconOrItem, title, detail) {
  container.innerHTML = "";

  let art;
  if (iconOrItem && ITEMS[iconOrItem]) {
    art = document.createElement("div");
    art.className = "shopping-state-art";
    renderItemArtwork(art, ITEMS[iconOrItem]);
  } else {
    art = document.createElement("div");
    art.className = "shopping-state-icon";
    art.textContent = iconOrItem || "♡";
  }

  const copy = document.createElement("div");
  const strong = document.createElement("strong");
  strong.textContent = title;
  const p = document.createElement("p");
  p.textContent = detail;
  copy.append(strong, p);
  container.append(art, copy);
}

function characterDateIcon(characterId) {
  return FRIENDSHIP_DATE_ICONS[characterId] || FRIENDSHIP_DATE_ICONS.peep;
}

function renderPaintMixingDaily() {
  const daily = getSimpleDaily("paintMixing");
  const used = Number(daily.usedToday || 0);
  const remaining = Math.max(0, PAINT_MIXING_DAILY_LIMIT - used);
  paintMixUsesBadge.textContent = `${used} / ${PAINT_MIXING_DAILY_LIMIT}`;

  if (daily.pendingReward && !daily.activeUntil) {
    const reward = ITEMS[daily.pendingReward];
    renderSimpleDailyState(
      paintMixState,
      daily.pendingReward,
      "Your Paint is ready!",
      reward ? `Claim your ${reward.name}.` : "A surprise Paint is ready to claim."
    );
    paintMixActionButton.disabled = false;
    paintMixActionButton.textContent = "Claim Paint";
    paintMixActionButton.dataset.action = "claim";
    return;
  }

  if (daily.activeUntil) {
    renderSimpleDailyState(
      paintMixState,
      "pink-paint",
      "Mixing in progress…",
      `Ready in ${formatCountdown(Number(daily.activeUntil) - Date.now())}`
    );
    const countdown = paintMixState.querySelector("p");
    if (countdown) countdown.id = "paintMixCountdown";

    paintMixActionButton.disabled = true;
    paintMixActionButton.textContent = "Mixing…";
    paintMixActionButton.dataset.action = "waiting";
    return;
  }

  if (remaining > 0) {
    renderSimpleDailyState(
      paintMixState,
      "pink-paint",
      `${remaining} mix${remaining === 1 ? "" : "es"} left today`,
      "Each one takes an hour and gives exactly one Paint."
    );
    paintMixActionButton.disabled = false;
    paintMixActionButton.textContent = "Start 1 Hour Mix";
    paintMixActionButton.dataset.action = "start";
  } else {
    renderSimpleDailyState(
      paintMixState,
      "♡",
      "All mixed for today",
      "Two fresh mixes will be ready tomorrow."
    );
    paintMixActionButton.disabled = true;
    paintMixActionButton.textContent = "Come back tomorrow!";
    paintMixActionButton.dataset.action = "done";
  }
}

function startPaintMixing() {
  const daily = getSimpleDaily("paintMixing");
  if (daily.activeUntil || daily.pendingReward) return;
  if (Number(daily.usedToday || 0) >= PAINT_MIXING_DAILY_LIMIT) return;

  daily.usedToday = Number(daily.usedToday || 0) + 1;
  daily.activeUntil = Date.now() + PAINT_MIXING_DURATION_MS;
  daily.pendingReward = choosePaintMixingReward();
  daily.lastReward = null;

  persist();
  renderDailies();
  showToast("Paint Mixing started! Your Paint will be ready in 1 hour.");
}

function claimPaintMixingReward() {
  const daily = getSimpleDaily("paintMixing");
  if (!daily.pendingReward || daily.activeUntil) return;

  const rewardId = normalizeItemId(daily.pendingReward);
  const reward = ITEMS[rewardId];

  if (!rewardId || !reward) {
    daily.pendingReward = null;
    persist();
    renderDailies();
    showToast("That Paint reward could not be recognized.");
    return;
  }

  addInventoryItem(rewardId, 1);
  daily.lastReward = rewardId;
  daily.pendingReward = null;

  persist();
  renderDailies();
  showToast(`${reward.name} added to Inventory!`);
}

function handlePaintMixingAction() {
  const action = paintMixActionButton.dataset.action;
  if (action === "start") startPaintMixing();
  else if (action === "claim") claimPaintMixingReward();
}

function renderFriendshipDateDaily() {
  const daily = getSimpleDaily("friendshipDate");
  const used = Number(daily.usedToday || 0);
  friendshipUsesBadge.textContent = `${used} / ${FRIENDSHIP_DATE_DAILY_LIMIT}`;

  if (daily.pendingHappiness && daily.activeCharacterId && !daily.activeUntil) {
    const character = CHARACTERS[daily.activeCharacterId];
    renderSimpleDailyState(
      friendshipState,
      "♡",
      `${character?.name || "Your OC"} is back!`,
      `Finish the date to earn +${FRIENDSHIP_DATE_HAPPINESS} Happiness.`
    );
    friendshipActionButton.disabled = false;
    friendshipActionButton.textContent = "Finish Date";
    friendshipActionButton.dataset.action = "claim";
    return;
  }

  if (daily.activeUntil && daily.activeCharacterId) {
    const character = CHARACTERS[daily.activeCharacterId];
    renderSimpleDailyState(
      friendshipState,
      "♡",
      `${character?.name || "Your OC"} is on a Friendship Date…`,
      `Back in ${formatCountdown(Number(daily.activeUntil) - Date.now())}`
    );
    const countdown = friendshipState.querySelector("p");
    if (countdown) countdown.id = "friendshipCountdown";

    friendshipActionButton.disabled = true;
    friendshipActionButton.textContent = "Date in progress";
    friendshipActionButton.dataset.action = "waiting";
    return;
  }

  if (used < FRIENDSHIP_DATE_DAILY_LIMIT) {
    renderSimpleDailyState(
      friendshipState,
      "♡",
      "Choose who gets the Happiness",
      "It does not have to be the OC currently in the room."
    );
    friendshipActionButton.disabled = false;
    friendshipActionButton.textContent = "Choose OC";
    friendshipActionButton.dataset.action = "choose";
  } else if (daily.lastCharacterId) {
    const character = CHARACTERS[daily.lastCharacterId];
    renderSimpleDailyState(
      friendshipState,
      "♡",
      `${character?.name || "Your OC"} had a lovely date!`,
      `+${Number(daily.lastGain || FRIENDSHIP_DATE_HAPPINESS)} Happiness today.`
    );
    friendshipActionButton.disabled = true;
    friendshipActionButton.textContent = "Date complete ♡";
    friendshipActionButton.dataset.action = "done";
  } else {
    renderSimpleDailyState(friendshipState, "♡", "Date complete!", "A new Friendship Date will be available tomorrow!");
    friendshipActionButton.disabled = true;
    friendshipActionButton.textContent = "Come back tomorrow!";
    friendshipActionButton.dataset.action = "done";
  }
}

function openFriendshipChooser() {
  const daily = getSimpleDaily("friendshipDate");
  if (daily.activeUntil || daily.pendingHappiness) return;
  if (Number(daily.usedToday || 0) >= FRIENDSHIP_DATE_DAILY_LIMIT) return;

  friendshipCharacterList.innerHTML = "";

  const unlockedIds = (Array.isArray(save.unlockedCharacters) ? save.unlockedCharacters : ["peep"])
    .filter(id => CHARACTERS[id]);

  unlockedIds.forEach(characterId => {
    const character = CHARACTERS[characterId];
    const happiness = getCharacterHappinessInfo(characterId);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "daily-character-choice";

    const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "lazy";
    img.className = "daily-character-choice-icon";
    img.src = characterDateIcon(characterId);
    img.alt = "";

    const copy = document.createElement("span");
    copy.className = "daily-character-choice-copy";
    const strong = document.createElement("strong");
    strong.textContent = character.name;
    const small = document.createElement("small");
    small.textContent = `Happiness Lv. ${happiness.level} · +${FRIENDSHIP_DATE_HAPPINESS}`;
    copy.append(strong, small);

    button.append(img, copy);
    button.addEventListener("click", () => startFriendshipDate(characterId));
    friendshipCharacterList.appendChild(button);
  });

  friendshipChooser.classList.remove("hidden");
  friendshipChooser.setAttribute("aria-hidden", "false");
}

function closeFriendshipChooser() {
  friendshipChooser.classList.add("hidden");
  friendshipChooser.setAttribute("aria-hidden", "true");
}

function startFriendshipDate(characterId) {
  const daily = getSimpleDaily("friendshipDate");
  if (daily.activeUntil || daily.pendingHappiness) return;
  if (Number(daily.usedToday || 0) >= FRIENDSHIP_DATE_DAILY_LIMIT) return;
  if (!save.unlockedCharacters?.includes(characterId) || !CHARACTERS[characterId]) return;

  daily.usedToday = Number(daily.usedToday || 0) + 1;
  daily.activeUntil = Date.now() + FRIENDSHIP_DATE_DURATION_MS;
  daily.activeCharacterId = characterId;
  daily.pendingHappiness = false;
  daily.lastCharacterId = null;
  daily.lastGain = 0;

  persist();
  closeFriendshipChooser();
  renderDailies();
  showToast(`${CHARACTERS[characterId].name} went on a Friendship Date! Back in 1 hour.`);
}

function claimFriendshipDate() {
  const daily = getSimpleDaily("friendshipDate");
  if (!daily.pendingHappiness || !daily.activeCharacterId || daily.activeUntil) return;

  const characterId = daily.activeCharacterId;
  const gained = addCharacterHappiness(FRIENDSHIP_DATE_HAPPINESS, characterId);

  daily.pendingHappiness = false;
  daily.activeCharacterId = null;
  daily.lastCharacterId = characterId;
  daily.lastGain = gained;

  persist();
  renderDailies();
  renderRoom();

  if (characterId === save.selectedCharacter) setExpression("expression-happy", 2200);
  showToast(`${CHARACTERS[characterId].name} gained +${gained} Happiness!`);
}

function handleFriendshipAction() {
  const action = friendshipActionButton.dataset.action;
  if (action === "choose") openFriendshipChooser();
  else if (action === "claim") claimFriendshipDate();
}

function getShoppingDaily() {
  if (!save.dailies) save.dailies = structuredClone(DEFAULT_SAVE.dailies);
  if (!save.dailies.shopping) save.dailies.shopping = structuredClone(DEFAULT_SAVE.dailies.shopping);

  const daily = save.dailies.shopping;
  const today = localDateKey();

  // A new calendar day restores the three starts. An already-running trip
  // is preserved so closing the page or crossing midnight never loses it.
  if (daily.dayKey !== today) {
    daily.dayKey = today;
    daily.usedToday = 0;
    persist();
  }

  return daily;
}

function inventoryQuantity(itemId) {
  return Math.max(0, Number(save.inventory?.[itemId]) || 0);
}

function totalInventoryItems(category = null) {
  return Object.entries(save.inventory || {}).reduce((sum, [itemId, quantity]) => {
    const item = ITEMS[itemId];
    if (!item || (category && item.category !== category)
      || ROOM_MAKEOVER_LEGACY_SHELVES.has(itemId)) return sum;
    return sum + Math.max(0, Number(quantity) || 0);
  }, 0);
}

function addInventoryItem(itemId, quantity = 1) {
  const id = normalizeItemId(itemId);
  if (!id || !ITEMS[id]) return false;
  if (!save.inventory) save.inventory = {};
  save.inventory[id] = inventoryQuantity(id) + Math.max(1, Number(quantity) || 1);

  // Standard Duck is both a consumable crafting base and a Duckipedia trophy.
  // The first one found or purchased permanently discovers its entry.
  if (id === "standard-duck") {
    unlockDuck("standard-duck", { notify: false, persistNow: false });
  }

  return true;
}

function removeInventoryItem(itemId, quantity = 1) {
  const id = normalizeItemId(itemId);
  if (!id) return false;
  const current = inventoryQuantity(id);
  const amount = Math.max(1, Number(quantity) || 1);
  if (current < amount) return false;
  const next = current - amount;
  if (next > 0) save.inventory[id] = next;
  else delete save.inventory[id];
  return true;
}

function chooseShoppingReward() {
  return SHOPPING_LOOT_POOL[Math.floor(Math.random() * SHOPPING_LOOT_POOL.length)];
}

function formatCountdown(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) return `${hours}h ${String(minutes).padStart(2, "0")}m`;
  return `${minutes}m ${String(seconds).padStart(2, "0")}s`;
}

function dailyActivityFinished(daily) {
  return Boolean(daily?.activeUntil) && Date.now() >= Number(daily.activeUntil);
}

function clearDailyTimer() {
  if (dailyTimerInterval) {
    clearInterval(dailyTimerInterval);
    dailyTimerInterval = null;
  }
}

function settleFinishedDailyActivities() {
  let changed = false;

  const shopping = getShoppingDaily();
  if (dailyActivityFinished(shopping)) {
    shopping.pendingReward = shopping.pendingReward || chooseShoppingReward();
    shopping.activeUntil = null;
    changed = true;
  }

  const paint = getSimpleDaily("paintMixing");
  if (dailyActivityFinished(paint)) {
    paint.activeUntil = null;
    changed = true;
  }

  const friendship = getSimpleDaily("friendshipDate");
  if (dailyActivityFinished(friendship)) {
    friendship.activeUntil = null;
    friendship.pendingHappiness = Boolean(friendship.activeCharacterId);
    changed = true;
  }

  if (changed) persist();
  return changed;
}

function renderShoppingDaily() {
  const daily = getShoppingDaily();
  const currentCharacter = getCurrentCharacter();
  const remainingUses = Math.max(0, SHOPPING_DAILY_LIMIT - Number(daily.usedToday || 0));
  shoppingUsesBadge.textContent = `${daily.usedToday || 0} / ${SHOPPING_DAILY_LIMIT}`;
  shoppingState.innerHTML = "";

  if (daily.pendingReward) {
    const rewardId = normalizeItemId(daily.pendingReward);
    const reward = ITEMS[rewardId];

    const art = document.createElement("div");
    art.className = "shopping-state-art";
    if (reward) renderItemArtwork(art, reward);
    else art.textContent = "🎁";

    const copy = document.createElement("div");
    const strong = document.createElement("strong");
    strong.textContent = `${daily.activeCharacter || currentCharacter.name} is back!`;
    const p = document.createElement("p");
    p.textContent = reward
      ? `They found ${reward.name}! Claim it to add it to Inventory.`
      : "There’s a crafting item waiting in the shopping bag.";
    copy.append(strong, p);

    shoppingState.append(art, copy);
    shoppingActionButton.disabled = false;
    shoppingActionButton.textContent = "Claim Item";
    shoppingActionButton.dataset.action = "claim";
    return;
  }

  if (daily.activeUntil) {
    const icon = document.createElement("div");
    icon.className = "shopping-state-icon shopping-state-image-icon";
    const iconImage = document.createElement("img");
    iconImage.src = "assets/ui/icons/shop.webp";
    iconImage.alt = "";
    iconImage.setAttribute("aria-hidden", "true");
    icon.append(iconImage);

    const copy = document.createElement("div");
    const strong = document.createElement("strong");
    strong.textContent = `${daily.activeCharacter || currentCharacter.name} is shopping…`;
    const p = document.createElement("p");
    p.id = "shoppingCountdown";
    p.textContent = `Back in ${formatCountdown(Number(daily.activeUntil) - Date.now())}`;
    copy.append(strong, p);

    shoppingState.append(icon, copy);
    shoppingActionButton.disabled = true;
    shoppingActionButton.textContent = "Trip in progress";
    shoppingActionButton.dataset.action = "waiting";
    return;
  }

  const icon = document.createElement("div");
  icon.className = "shopping-state-icon";
  icon.textContent = remainingUses > 0 ? "✨" : "♡";

  const copy = document.createElement("div");
  const strong = document.createElement("strong");
  const p = document.createElement("p");

  if (remainingUses > 0) {
    strong.textContent = `${remainingUses} trip${remainingUses === 1 ? "" : "s"} left today`;
    p.textContent = `${currentCharacter.name} can go look for a random crafting ingredient.`;
    shoppingActionButton.disabled = false;
    shoppingActionButton.textContent = "Start 1 Hour Trip";
    shoppingActionButton.dataset.action = "start";
  } else {
    strong.textContent = "All shopping trips used today";
    p.textContent = "The three daily trips will refresh automatically tomorrow.";
    shoppingActionButton.disabled = true;
    shoppingActionButton.textContent = "Come back tomorrow!";
    shoppingActionButton.dataset.action = "done";
  }

  copy.append(strong, p);
  shoppingState.append(icon, copy);
}

function renderDailies() {
  clearDailyTimer();

  if (settleFinishedDailyActivities()) {
    // State is now settled; continue with one clean render below.
  }

  renderShoppingDaily();
  renderPaintMixingDaily();
  renderFriendshipDateDaily();

  const hasActive = [
    getShoppingDaily().activeUntil,
    getSimpleDaily("paintMixing").activeUntil,
    getSimpleDaily("friendshipDate").activeUntil
  ].some(Boolean);

  if (!hasActive) return;

  dailyTimerInterval = setInterval(() => {
    if (settleFinishedDailyActivities()) {
      clearDailyTimer();
      renderDailies();
      return;
    }

    const shopping = getShoppingDaily();
    const paint = getSimpleDaily("paintMixing");
    const friendship = getSimpleDaily("friendshipDate");

    const shoppingCountdown = document.querySelector("#shoppingCountdown");
    if (shoppingCountdown && shopping.activeUntil) {
      shoppingCountdown.textContent = `Back in ${formatCountdown(Number(shopping.activeUntil) - Date.now())}`;
    }

    const paintCountdown = document.querySelector("#paintMixCountdown");
    if (paintCountdown && paint.activeUntil) {
      paintCountdown.textContent = `Ready in ${formatCountdown(Number(paint.activeUntil) - Date.now())}`;
    }

    const friendshipCountdown = document.querySelector("#friendshipCountdown");
    if (friendshipCountdown && friendship.activeUntil) {
      friendshipCountdown.textContent = `Back in ${formatCountdown(Number(friendship.activeUntil) - Date.now())}`;
    }
  }, 1000);
}

function startShoppingTrip() {
  const daily = getShoppingDaily();
  if (daily.activeUntil || daily.pendingReward) return;
  if (Number(daily.usedToday || 0) >= SHOPPING_DAILY_LIMIT) return;

  const character = getCurrentCharacter();
  daily.usedToday = Number(daily.usedToday || 0) + 1;
  daily.activeUntil = Date.now() + SHOPPING_DURATION_MS;
  daily.activeCharacter = character.name;
  daily.pendingReward = null;

  persist();
  renderDailies();
  showToast(`${character.name} went shopping! Back in 1 hour. 🛍`);
}

function claimShoppingReward() {
  const daily = getShoppingDaily();
  if (!daily.pendingReward) return;

  const rewardId = normalizeItemId(daily.pendingReward);
  const reward = ITEMS[rewardId];
  if (!rewardId || !reward) {
    daily.pendingReward = null;
    daily.activeCharacter = null;
    persist();
    renderDailies();
    showToast("That shopping reward could not be recognized.");
    return;
  }

  addInventoryItem(rewardId, 1);
  daily.pendingReward = null;
  daily.activeCharacter = null;

  persist();
  renderDailies();
  showToast(`Found: ${reward.name}! Added to Inventory!`);
}

function handleShoppingAction() {
  const action = shoppingActionButton.dataset.action;
  if (action === "claim") claimShoppingReward();
  else if (action === "start") startShoppingTrip();
}

function openDailies() {
  closeCloset();
  closeCraftSheet();
  crafterPanel.classList.add("hidden");
  closeDuckDetail();
  duckipediaPanel.classList.add("hidden");
  inventoryPanel.classList.add("hidden");
  statusPanel.classList.add("hidden");
  tasksPanel.classList.add("hidden");
  taskFormPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
  dailiesPanel.classList.remove("hidden");
  renderDailies();
}

function closeDailiesToBook() {
  closeFriendshipChooser();
  clearDailyTimer();
  dailiesPanel.classList.add("hidden");
  bookPanel.classList.remove("hidden");
}

function closeDailiesAll() {
  closeFriendshipChooser();
  clearDailyTimer();
  dailiesPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
}



// -------------------- PROFILES --------------------

function unlockedProfileIconBackgroundIds() {
  if (!save.duckQuest || typeof save.duckQuest !== "object") save.duckQuest = {};
  const unlocked = Array.isArray(save.duckQuest.iconBackgroundsUnlocked)
    ? save.duckQuest.iconBackgroundsUnlocked
    : ["white"];
  save.duckQuest.iconBackgroundsUnlocked = [...new Set(["white", ...unlocked])]
    .filter(id => PROFILE_ICON_BACKGROUNDS.some(background => background.id === id));
  return save.duckQuest.iconBackgroundsUnlocked;
}

function normalizeProfileIconBackgroundSelections() {
  if (!save.profileIconBackgrounds || typeof save.profileIconBackgrounds !== "object") {
    save.profileIconBackgrounds = {};
  }

  const unlocked = unlockedProfileIconBackgroundIds();
  for (const characterId of Object.keys(CHARACTERS)) {
    let selected = save.profileIconBackgrounds[characterId];

    // One-time migration: start with that OC's current Duck Quest background,
    // then let Profile and Duck Quest choices diverge independently afterward.
    if (!PROFILE_ICON_BACKGROUNDS.some(background => background.id === selected)) {
      const questProgress = normalizeDuckQuestCharacterProgress(characterId);
      selected = unlocked.includes(questProgress.iconBackground)
        ? questProgress.iconBackground
        : "white";
    }

    if (!unlocked.includes(selected)) selected = "white";
    save.profileIconBackgrounds[characterId] = selected;
  }

  return save.profileIconBackgrounds;
}

function profileIconBackgroundForCharacter(characterId) {
  const selections = normalizeProfileIconBackgroundSelections();
  return profileIconBackgroundById(selections[characterId] || "white");
}

function applyProfileIconBackground(element, characterId) {
  if (!element) return;
  const background = profileIconBackgroundForCharacter(characterId);
  element.style.background = background.value;
  element.style.backgroundSize = background.size || "auto";
  element.style.backgroundPosition = "0 0";
}

function unlockedProfileIconBorderStyleIds() {
  if (!save.duckQuest || typeof save.duckQuest !== "object") save.duckQuest = {};
  const unlocked = Array.isArray(save.duckQuest.iconBorderStylesUnlocked)
    ? save.duckQuest.iconBorderStylesUnlocked
    : ["none"];
  save.duckQuest.iconBorderStylesUnlocked = [...new Set(["none", ...unlocked])]
    .filter(id => PROFILE_ICON_BORDER_STYLES.some(style => style.id === id));
  return save.duckQuest.iconBorderStylesUnlocked;
}

function unlockedProfileIconBorderColorIds() {
  if (!save.duckQuest || typeof save.duckQuest !== "object") save.duckQuest = {};
  const unlocked = Array.isArray(save.duckQuest.iconBorderColorsUnlocked)
    ? save.duckQuest.iconBorderColorsUnlocked
    : ["white"];
  save.duckQuest.iconBorderColorsUnlocked = [...new Set(["white", ...unlocked])]
    .filter(id => PROFILE_ICON_BORDER_COLORS.some(color => color.id === id));
  return save.duckQuest.iconBorderColorsUnlocked;
}

function normalizeProfileIconBorderSelections() {
  if (!save.profileIconBorders || typeof save.profileIconBorders !== "object") {
    save.profileIconBorders = {};
  }

  const unlockedStyles = unlockedProfileIconBorderStyleIds();
  const unlockedColors = unlockedProfileIconBorderColorIds();

  for (const characterId of Object.keys(CHARACTERS)) {
    const existing = save.profileIconBorders[characterId] && typeof save.profileIconBorders[characterId] === "object"
      ? save.profileIconBorders[characterId]
      : {};

    let style = existing.style || existing.styleId || "none";
    let color = existing.color || existing.colorId || "white";

    if (!PROFILE_ICON_BORDER_STYLES.some(option => option.id === style)) style = "none";
    if (!PROFILE_ICON_BORDER_COLORS.some(option => option.id === color)) color = "white";
    if (!unlockedStyles.includes(style)) style = "none";
    if (!unlockedColors.includes(color)) color = "white";

    save.profileIconBorders[characterId] = { style, color };
  }

  return save.profileIconBorders;
}

function profileIconBorderSelectionForCharacter(characterId) {
  const selections = normalizeProfileIconBorderSelections();
  const current = selections[characterId] || { style: "none", color: "white" };
  return {
    styleId: current.style || "none",
    colorId: current.color || "white"
  };
}

function setProfileBorderPreviewStyle(element, styleId, colorId) {
  if (!element) return;
  const style = profileIconBorderStyleById(styleId);
  const color = profileIconBorderColorById(colorId);
  element.classList.toggle("none", style.id === "none");
  element.style.setProperty("--profile-border-preview-color", color.value);
  element.style.setProperty("--profile-border-preview-mask", style.id === "none" ? "none" : `url("${style.file}")`);
}

function applyProfileIconBorder(element, characterId) {
  if (!element) return;
  const selection = profileIconBorderSelectionForCharacter(characterId);
  const style = profileIconBorderStyleById(selection.styleId);
  const color = profileIconBorderColorById(selection.colorId);
  const existing = element.querySelector(".profile-icon-border-layer");

  if (style.id === "none") {
    existing?.remove();
    return;
  }

  const layer = existing || document.createElement("div");
  layer.className = "profile-icon-border-layer";
  layer.setAttribute("aria-hidden", "true");
  layer.style.setProperty("--profile-border-color", color.value);
  layer.style.setProperty("--profile-border-mask", `url("${style.file}")`);
  if (!layer.parentElement) element.append(layer);
  else if (layer.parentElement === element) element.append(layer);
}

function closeProfileIconPicker() {
  profileIconPicker?.classList.add("hidden");
  profileIconPickerButton?.setAttribute("aria-expanded", "false");
}

function closeProfileBorderStylePicker() {
  profileBorderStylePicker?.classList.add("hidden");
  profileBorderStyleButton?.setAttribute("aria-expanded", "false");
}

function closeProfileBorderColorPicker() {
  profileBorderColorPicker?.classList.add("hidden");
  profileBorderColorButton?.setAttribute("aria-expanded", "false");
}

function closeProfileBorderPickers() {
  closeProfileBorderStylePicker();
  closeProfileBorderColorPicker();
}

function renderProfileBorderStylePicker(characterId = selectedProfileCharacterId) {
  if (!characterId || !profileBorderStylePicker || !profileBorderStyleButton) return;
  const selections = normalizeProfileIconBorderSelections();
  const currentSelection = profileIconBorderSelectionForCharacter(characterId);
  const unlocked = new Set(unlockedProfileIconBorderStyleIds());
  const currentStyle = profileIconBorderStyleById(currentSelection.styleId);

  if (profileBorderStylePreview) {
    setProfileBorderPreviewStyle(profileBorderStylePreview, currentSelection.styleId, currentSelection.colorId);
  }
  if (profileBorderStyleText) profileBorderStyleText.textContent = currentStyle.label;

  profileBorderStylePicker.innerHTML = "";
  for (const style of PROFILE_ICON_BORDER_STYLES) {
    const isUnlocked = unlocked.has(style.id);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `profile-border-style-choice${isUnlocked ? "" : " locked"}`;
    button.setAttribute("aria-current", String(currentSelection.styleId === style.id));
    button.setAttribute("aria-label", `${style.label}${isUnlocked ? "" : ", locked"}`);
    button.title = style.label;

    const preview = document.createElement("span");
    preview.className = "profile-border-style-choice-preview";
    setProfileBorderPreviewStyle(preview, style.id, currentSelection.colorId);
    button.append(preview);

    const label = document.createElement("span");
    label.className = "profile-border-style-choice-label";
    label.textContent = style.label;
    button.append(label);

    if (!isUnlocked) {
      const lock = document.createElement("span");
      lock.className = "profile-icon-lock";
      lock.textContent = "🔒";
      button.append(lock);
    }

    button.addEventListener("click", () => {
      if (!isUnlocked) {
        showToast("That Icon Border is still locked. Find it in Duck Quest!");
        return;
      }
      selections[characterId] = {
        ...(selections[characterId] || {}),
        style: style.id,
        color: (selections[characterId] || {}).color || currentSelection.colorId || "white"
      };
      save.profileIconBorders = selections;
      persist();
      applyProfileIconBorder(profileDetailAvatar, characterId);
      renderProfileBorderStylePicker(characterId);
      renderProfileBorderColorPicker(characterId);
      renderProfiles();
      closeProfileBorderStylePicker();
    });

    profileBorderStylePicker.append(button);
  }
}

function renderProfileBorderColorPicker(characterId = selectedProfileCharacterId) {
  if (!characterId || !profileBorderColorPicker || !profileBorderColorButton) return;
  const selections = normalizeProfileIconBorderSelections();
  const currentSelection = profileIconBorderSelectionForCharacter(characterId);
  const currentColor = profileIconBorderColorById(currentSelection.colorId);
  const unlocked = new Set(unlockedProfileIconBorderColorIds());

  if (profileBorderColorSwatch) {
    profileBorderColorSwatch.style.background = currentColor.value;
    profileBorderColorSwatch.style.backgroundSize = "auto";
  }
  if (profileBorderColorText) profileBorderColorText.textContent = currentColor.label;

  profileBorderColorPicker.innerHTML = "";
  for (const color of PROFILE_ICON_BORDER_COLORS) {
    const isUnlocked = unlocked.has(color.id);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `profile-icon-choice${isUnlocked ? "" : " locked"}`;
    button.setAttribute("aria-current", String(currentSelection.colorId === color.id));
    button.setAttribute("aria-label", `${color.label}${isUnlocked ? "" : ", locked"}`);
    button.title = color.label;

    const swatch = document.createElement("span");
    swatch.className = "profile-icon-dot";
    swatch.style.background = color.value;
    button.append(swatch);

    if (!isUnlocked) {
      const lock = document.createElement("span");
      lock.className = "profile-icon-lock";
      lock.textContent = "🔒";
      button.append(lock);
    }

    button.addEventListener("click", () => {
      if (!isUnlocked) {
        showToast("That Border Color is still locked. Find it in Duck Quest!");
        return;
      }
      selections[characterId] = {
        ...(selections[characterId] || {}),
        style: (selections[characterId] || {}).style || currentSelection.styleId || "none",
        color: color.id
      };
      save.profileIconBorders = selections;
      persist();
      applyProfileIconBorder(profileDetailAvatar, characterId);
      renderProfileBorderStylePicker(characterId);
      renderProfileBorderColorPicker(characterId);
      renderProfiles();
      closeProfileBorderColorPicker();
    });

    profileBorderColorPicker.append(button);
  }
}

function renderProfileIconPicker(characterId = selectedProfileCharacterId) {
  if (!characterId || !profileIconPicker || !profileIconPickerButton) return;
  const selections = normalizeProfileIconBackgroundSelections();
  const unlocked = new Set(unlockedProfileIconBackgroundIds());
  const currentId = selections[characterId] || "white";
  const current = profileIconBackgroundById(currentId);

  if (profileIconPickerSwatch) {
    profileIconPickerSwatch.style.background = current.value;
    profileIconPickerSwatch.style.backgroundSize = current.size || "auto";
  }
  if (profileIconPickerText) profileIconPickerText.textContent = current.label;

  profileIconPicker.innerHTML = "";
  for (const background of PROFILE_ICON_BACKGROUNDS) {
    const isUnlocked = unlocked.has(background.id);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `profile-icon-choice${isUnlocked ? "" : " locked"}`;
    button.setAttribute("aria-current", String(currentId === background.id));
    button.setAttribute("aria-label", `${background.label}${isUnlocked ? "" : ", locked"}`);
    button.title = background.label;

    const swatch = document.createElement("span");
    swatch.className = "profile-icon-dot";
    swatch.style.background = background.value;
    swatch.style.backgroundSize = background.size || "auto";
    button.append(swatch);

    if (!isUnlocked) {
      const lock = document.createElement("span");
      lock.className = "profile-icon-lock";
      lock.textContent = "🔒";
      button.append(lock);
    }

    button.addEventListener("click", () => {
      if (!isUnlocked) {
        showToast("That Icon Background is still locked. Find it in Duck Quest!");
        return;
      }
      selections[characterId] = background.id;
      save.profileIconBackgrounds = selections;
      persist();
      applyProfileIconBackground(profileDetailAvatar, characterId);
      renderProfileIconPicker(characterId);
      renderProfiles();
      closeProfileIconPicker();
    });

    profileIconPicker.append(button);
  }
}

function renderProfileHeadDuck(container, characterId) {
  const character = CHARACTERS[characterId];
  if (!character) return;

  const duckId = currentHeadDuckId(character.id);
  const duck = duckId ? DUCKS[duckId] : null;
  if (!duck) return;

  const placement = character.duckHeadPlacement || {
    left: 50,
    top: 36.8,
    width: 18
  };

  const layer = document.createElement("div");
  layer.className = "profile-head-duck-layer";
  layer.setAttribute("aria-hidden", "true");

  const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "eager";
    img.fetchPriority = "high";
  img.className = "profile-head-duck";
  img.src = duck.file;
  img.alt = "";
  img.style.left = `${placement.left}%`;
  img.style.top = `${placement.top}%`;
  img.style.width = `${placement.width}%`;

  layer.append(img);
  insertPortraitHeadDuckLayer(container, layer, character.id);
}

function buddyCollectionEntries() {
  const collection = save.buddies?.collection && typeof save.buddies.collection === "object"
    ? save.buddies.collection
    : {};
  return Object.values(collection)
    .filter(Boolean)
    .sort((a, b) => {
      if (Boolean(a.shiny) !== Boolean(b.shiny)) return a.shiny ? -1 : 1;
      if (Boolean(a.boss) !== Boolean(b.boss)) return a.boss ? -1 : 1;
      return String(a.name || "Lil Guy").localeCompare(String(b.name || "Lil Guy"));
    });
}

function buddyByKey(key) {
  if (!key) return null;
  return save.buddies?.collection?.[key] || null;
}

function buddyEquippedCount(key, excludeCharacterId = "", excludeSlotIndex = -1) {
  if (!key) return 0;
  let count = 0;
  for (const characterId of Object.keys(CHARACTERS)) {
    const slots = getBuddySlots(characterId);
    slots.forEach((slotKey, index) => {
      if (characterId === excludeCharacterId && index === excludeSlotIndex) return;
      if (slotKey === key) count += 1;
    });
  }
  return count;
}

function buddyBoxMappedEntry(characterId, slotIndex) {
  const box = save.buddyBoxV265;
  if (!box || typeof box !== "object" || !Array.isArray(box.entries)) return null;
  const maps = box.equippedInstanceByCharacter;
  if (!maps || typeof maps !== "object") return null;
  const mapped = Array.isArray(maps[characterId]) ? maps[characterId] : [];
  const instanceId = typeof mapped[slotIndex] === "string" ? mapped[slotIndex] : null;
  if (!instanceId) return null;
  return box.entries.find(entry => entry && entry.id === instanceId) || null;
}

function syncProfileBuddyInstanceAssignment(characterId, slotIndex, buddyKey) {
  const box = save.buddyBoxV265;
  if (!box || typeof box !== "object" || !Array.isArray(box.entries)) return;

  if (!box.equippedInstanceByCharacter || typeof box.equippedInstanceByCharacter !== "object") {
    box.equippedInstanceByCharacter = {};
  }

  const current = Array.isArray(box.equippedInstanceByCharacter[characterId])
    ? box.equippedInstanceByCharacter[characterId]
    : [];
  const mapped = Array.from({ length: BUDDY_SLOT_COUNT }, (_, index) =>
    typeof current[index] === "string" ? current[index] : null
  );

  const safeIndex = Math.max(0, Math.min(BUDDY_SLOT_COUNT - 1, Number(slotIndex) || 0));

  if (!buddyKey) {
    mapped[safeIndex] = null;
    box.equippedInstanceByCharacter[characterId] = mapped;
    return;
  }

  const currentEntry = box.entries.find(
    entry => entry && entry.id === mapped[safeIndex] && entry.key === buddyKey
  );
  if (currentEntry) {
    box.equippedInstanceByCharacter[characterId] = mapped;
    return;
  }

  const used = new Set();
  for (const [otherCharacterId, otherSlotsRaw] of Object.entries(box.equippedInstanceByCharacter)) {
    const otherSlots = Array.isArray(otherSlotsRaw) ? otherSlotsRaw : [];
    otherSlots.forEach((instanceId, index) => {
      if (otherCharacterId === characterId && index === safeIndex) return;
      if (typeof instanceId === "string") used.add(instanceId);
    });
  }

  const candidate = box.entries.find(
    entry => entry && entry.key === buddyKey && !used.has(entry.id)
  );

  mapped[safeIndex] = candidate?.id || null;
  box.equippedInstanceByCharacter[characterId] = mapped;
}

function repairPeepPinkMimicMainV24283() {
  const box = save.buddyBoxV265;
  const buddies = save.buddies;
  if (!box || typeof box !== "object" || !Array.isArray(box.entries)) return false;
  if (box.peepPinkMimicRepairV24283) return false;
  if (!buddies || typeof buddies !== "object") return false;

  const peepSlots = Array.isArray(buddies.equippedByCharacter?.peep)
    ? buddies.equippedByCharacter.peep
    : null;
  if (!peepSlots || peepSlots[0] !== "mimic:lucky") return false;
  if (!buddies.collection?.["mimic:base"]) return false;

  if (!box.equippedInstanceByCharacter || typeof box.equippedInstanceByCharacter !== "object") {
    box.equippedInstanceByCharacter = {};
  }
  const currentPeepMap = Array.isArray(box.equippedInstanceByCharacter.peep)
    ? box.equippedInstanceByCharacter.peep
    : [];
  const peepMap = Array.from({ length: BUDDY_SLOT_COUNT }, (_, index) =>
    typeof currentPeepMap[index] === "string" ? currentPeepMap[index] : null
  );

  const usedElsewhere = new Set();
  for (const [otherCharacterId, rawSlots] of Object.entries(box.equippedInstanceByCharacter)) {
    const slots = Array.isArray(rawSlots) ? rawSlots : [];
    slots.forEach((instanceId, index) => {
      if (otherCharacterId === "peep" && index === 0) return;
      if (typeof instanceId === "string") usedElsewhere.add(instanceId);
    });
  }

  const pink = box.entries.find(
    entry => entry && entry.key === "mimic:base" && !usedElsewhere.has(entry.id)
  );
  if (!pink) return false;

  peepSlots[0] = "mimic:base";
  peepMap[0] = pink.id;
  box.equippedInstanceByCharacter.peep = peepMap;
  box.peepPinkMimicRepairV24283 = true;
  persist();
  return true;
}

function getBuddySlots(characterId = save.selectedCharacter) {
  if (characterId === "peep") repairPeepPinkMimicMainV24283();
  if (!save.buddies || typeof save.buddies !== "object") save.buddies = normalizeBuddySave(null);
  if (!save.buddies.equippedByCharacter || typeof save.buddies.equippedByCharacter !== "object") {
    save.buddies.equippedByCharacter = {};
  }

  const source = Array.isArray(save.buddies.equippedByCharacter[characterId])
    ? save.buddies.equippedByCharacter[characterId]
    : [];

  let repairedMimicAssignment = false;
  const slots = Array.from({ length: BUDDY_SLOT_COUNT }, (_, index) => {
    let key = typeof source[index] === "string" ? source[index] : null;

    // v24.282:
    // Lil Guy Box owns the individual Buddy copy. If an older aggregate Mimic
    // key disagrees with the actual mapped Mimic instance, trust the instance.
    // This repairs Peep's stale mimic:lucky Main Lil Guy -> mimic:base without
    // changing unrelated Buddy families.
    const mappedEntry = buddyBoxMappedEntry(characterId, index);
    const keyIsMimic = typeof key === "string" && key.startsWith("mimic:");
    const mappedIsMimic =
      mappedEntry?.enemyId === "mimic" ||
      (typeof mappedEntry?.key === "string" && mappedEntry.key.startsWith("mimic:"));

    if (
      keyIsMimic &&
      mappedIsMimic &&
      mappedEntry.key !== key &&
      buddyByKey(mappedEntry.key)
    ) {
      key = mappedEntry.key;
      repairedMimicAssignment = true;
    }

    return key && buddyByKey(key) ? key : null;
  });

  save.buddies.equippedByCharacter[characterId] = slots;

  if (repairedMimicAssignment) {
    persist();
  }

  return slots;
}

function getBuddySlotPersonalization(characterId, slotIndex) {
  if (!save.buddies || typeof save.buddies !== "object") save.buddies = normalizeBuddySave(null);
  if (!save.buddies.personalizationByCharacter || typeof save.buddies.personalizationByCharacter !== "object") {
    save.buddies.personalizationByCharacter = {};
  }
  const source = Array.isArray(save.buddies.personalizationByCharacter[characterId])
    ? save.buddies.personalizationByCharacter[characterId]
    : [];
  const normalized = Array.from({ length: BUDDY_SLOT_COUNT }, (_, index) => normalizeBuddyPersonalization(source[index]));
  save.buddies.personalizationByCharacter[characterId] = normalized;
  return normalized[Math.max(0, Math.min(BUDDY_SLOT_COUNT - 1, Number(slotIndex) || 0))];
}

function clearBuddySlotPersonalization(characterId, slotIndex) {
  getBuddySlotPersonalization(characterId, slotIndex);
  save.buddies.personalizationByCharacter[characterId][slotIndex] = null;
}

function buddyGenderSymbol(gender) {
  if (gender === "female") return "♀";
  if (gender === "male") return "♂";
  if (gender === "nonbinary") return "✦";
  return "";
}

const PROFILE_MIMIC_PORTRAITS = Object.freeze({
  base: "duck-quest/assets/enemies/mimic/base/open-1.webp",
  lucky: "duck-quest/assets/enemies/mimic/lucky/open.webp",
  healthy: "duck-quest/assets/enemies/mimic/healthy/open.webp",
  amethyst: "duck-quest/assets/shinies/amethyst-mimic-idle-1.webp"
});

function profileMimicPortraitSource(buddy) {
  if (!buddy) return "";
  const enemyId = String(buddy.enemyId || "").toLowerCase();
  const key = String(buddy.key || "").toLowerCase();
  const variant = String(buddy.variantId || "").toLowerCase();
  const name = String(buddy.name || "").toLowerCase();
  const isMimic = enemyId === "mimic" || key.startsWith("mimic:") || name.includes("mimic");
  if (!isMimic) return "";

  // v24.284: exact form key is authoritative.
  if (key === "mimic:base") return PROFILE_MIMIC_PORTRAITS.base;
  if (key === "mimic:lucky") return PROFILE_MIMIC_PORTRAITS.lucky;
  if (key === "mimic:healthy") return PROFILE_MIMIC_PORTRAITS.healthy;
  if (key === "mimic:shiny" || key === "mimic:amethyst") {
    return PROFILE_MIMIC_PORTRAITS.amethyst;
  }

  // Legacy fallback only if an old record has no recognized key.
  if (variant === "lucky" || name.includes("lucky mimic")) {
    return PROFILE_MIMIC_PORTRAITS.lucky;
  }
  if (variant === "healthy" || name.includes("healthy mimic")) {
    return PROFILE_MIMIC_PORTRAITS.healthy;
  }
  if (
    variant === "amethyst" ||
    variant === "shiny" ||
    name.includes("amethyst mimic")
  ) {
    return PROFILE_MIMIC_PORTRAITS.amethyst;
  }
  return PROFILE_MIMIC_PORTRAITS.base;
}

function buddyImageSource(buddy) {
  const mimicPortrait = profileMimicPortraitSource(buddy);
  if (mimicPortrait) return mimicPortrait;

  const image = String(buddy?.image || "").trim();
  if (!image) return "";
  if (/^(?:https?:|data:|blob:|\/)/i.test(image)) return image;
  if (image.startsWith("../assets/")) return `duck-quest/${image.slice(3)}`;
  if (image.startsWith("./assets/")) return `duck-quest/${image.slice(2)}`;
  if (image.startsWith("duck-quest/")) return image;
  if (image.startsWith("assets/")) return `duck-quest/${image}`;
  return image;
}

function buddyFallbackImageSource(src) {
  if (!src) return "";
  return /\.webp(?:$|[?#])/i.test(src) ? src.replace(/\.webp(?=$|[?#])/i, ".png") : "";
}

function renderBuddyPortrait(container, buddy) {
  container.innerHTML = "";
  if (!buddy) return;

  const imageSource = buddyImageSource(buddy);
  if (imageSource) {
    const img = document.createElement("img");
    img.src = imageSource;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => {
      const fallback = buddyFallbackImageSource(imageSource);
      if (fallback && img.dataset.fallbackApplied !== "true") {
        img.dataset.fallbackApplied = "true";
        img.src = fallback;
        return;
      }
      container.innerHTML = "";
      container.textContent = buddy.shiny ? "✨" : buddy.boss ? "★" : "♡";
    });
    container.append(img);
  } else {
    container.textContent = buddy.shiny ? "✨" : buddy.boss ? "★" : "♡";
  }

  if (buddy.shiny) {
    const sparkle = document.createElement("span");
    sparkle.className = "profile-buddy-shiny";
    sparkle.textContent = "✦";
    sparkle.setAttribute("aria-hidden", "true");
    container.append(sparkle);
  }
}

function closeProfileBuddyPicker() {
  selectedBuddySlotIndex = null;
  profileBuddyPicker?.classList.add("hidden");
}

function assignBuddyToProfile(characterId, slotIndex, buddyKey) {
  if (!CHARACTERS[characterId]) return;
  const slots = getBuddySlots(characterId);
  const index = Math.max(0, Math.min(BUDDY_SLOT_COUNT - 1, Number(slotIndex) || 0));

  const previousKey = slots[index];
  if (buddyKey) {
    const buddy = buddyByKey(buddyKey);
    if (!buddy) return;
    const equippedElsewhere = buddyEquippedCount(buddyKey, characterId, index);
    if (equippedElsewhere >= Math.max(1, Number(buddy.quantity) || 1)) {
      showToast(`All ${buddy.name} copies are already assigned.`);
      return;
    }
    slots[index] = buddyKey;
  } else {
    slots[index] = null;
  }

  save.buddies.equippedByCharacter[characterId] = slots;

  // Keep the newer individual Lil Guy Box assignment synchronized when a
  // profile Buddy circle is changed. Duck Quest already syncs the reverse
  // direction, so after v24.282 both screens use the same Buddy copy.
  syncProfileBuddyInstanceAssignment(characterId, index, slots[index]);

  if (previousKey !== slots[index]) clearBuddySlotPersonalization(characterId, index);
  persist();
  renderProfileBuddies(characterId);
  closeProfileBuddyPicker();
}

function renderProfileBuddyPicker(characterId, slotIndex) {
  if (!profileBuddyPicker || !profileBuddyPickerGrid) return;
  const slots = getBuddySlots(characterId);
  const buddies = buddyCollectionEntries();
  selectedBuddySlotIndex = slotIndex;
  profileBuddyPickerTitle.textContent = slotIndex === 0 ? "Choose Main Lil Guy" : `Choose Lil Guy ${slotIndex + 1}`;
  profileBuddyPickerGrid.innerHTML = "";

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "profile-buddy-pick profile-buddy-remove";
  remove.innerHTML = '<span class="profile-buddy-pick-art">×</span><strong>Empty Slot</strong>';
  remove.addEventListener("click", () => assignBuddyToProfile(characterId, slotIndex, null));
  profileBuddyPickerGrid.append(remove);

  if (!buddies.length) {
    const empty = document.createElement("p");
    empty.className = "profile-buddy-picker-empty";
    empty.textContent = "No Lil Guys befriended yet. Visit Duck Quest, defeat an enemy, and try a Lil Pon! ♡";
    profileBuddyPickerGrid.append(empty);
  } else {
    buddies.forEach(buddy => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `profile-buddy-pick${slots[slotIndex] === buddy.key ? " selected" : ""}`;
      const art = document.createElement("span");
      art.className = "profile-buddy-pick-art";
      renderBuddyPortrait(art, buddy);
      const name = document.createElement("strong");
      name.textContent = `${buddy.shiny ? "✨ " : ""}${buddy.name}`;
      const state = document.createElement("small");
      const owned = Math.max(1, Number(buddy.quantity) || 1);
      const equippedElsewhere = buddyEquippedCount(buddy.key, characterId, slotIndex);
      const equippedTotal = buddyEquippedCount(buddy.key);
      const isSelected = slots[slotIndex] === buddy.key;
      const availableForSlot = Math.max(0, owned - equippedElsewhere);
      state.textContent = `${buddy.boss ? "★ Boss · " : ""}Owned ×${owned} · Equipped ×${equippedTotal}`;
      button.disabled = !isSelected && availableForSlot <= 0;
      if (button.disabled) button.classList.add("unavailable");
      button.append(art, name, state);
      button.addEventListener("click", () => assignBuddyToProfile(characterId, slotIndex, buddy.key));
      profileBuddyPickerGrid.append(button);
    });
  }

  profileBuddyPicker.classList.remove("hidden");
}

function renderProfileBuddies(characterId = selectedProfileCharacterId) {
  if (!characterId || !profileBuddySlots) return;
  const slots = getBuddySlots(characterId);
  profileBuddySlots.innerHTML = "";

  const equippedCount = slots.filter(Boolean).length;
  if (profileBuddyCount) profileBuddyCount.textContent = `${equippedCount} / ${BUDDY_SLOT_COUNT}`;

  slots.forEach((buddyKey, index) => {
    const buddy = buddyByKey(buddyKey);
    const personalization = getBuddySlotPersonalization(characterId, index);
    const buddyDisplayName = personalization?.nickname || buddy?.name || "Lil Guy";
    const genderMark = buddyGenderSymbol(personalization?.gender);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `profile-buddy-slot${index === 0 ? " main" : ""}${buddy ? " filled" : ""}`;
    button.setAttribute("aria-label", buddy
      ? `${index === 0 ? "Main Lil Guy" : `Lil Guy slot ${index + 1}`}: ${buddyDisplayName}${genderMark ? ` ${genderMark}` : ""}`
      : `${index === 0 ? "Main Lil Guy" : `Lil Guy slot ${index + 1}`}, empty`);

    const art = document.createElement("span");
    art.className = "profile-buddy-slot-art";
    if (buddy) renderBuddyPortrait(art, buddy);
    else art.textContent = "+";

    const badge = document.createElement("span");
    badge.className = "profile-buddy-slot-badge";
    badge.textContent = index === 0 ? "★" : String(index + 1);

    button.append(art, badge);
    button.addEventListener("click", () => renderProfileBuddyPicker(characterId, index));
    profileBuddySlots.append(button);
  });
}

function switchToProfileCharacter(characterId) {
  if (!CHARACTERS[characterId]) return;
  if (!save.unlockedCharacters.includes(characterId)) return;
  if (save.selectedCharacter === characterId) {
    showToast(`${CHARACTERS[characterId].name} is already out!`);
    return;
  }

  save.selectedCharacter = characterId;
  syncSelectedCharacterRoom();
  currentRoomView = "main";
  closeWingDuckPicker();
  clearTimeout(reactionTimer);
  pokeTimes=[];
  pokeLocked=false;
  currentExpression="expression-neutral";
  shiyuFaceShadowActive=false;
  persist();

  renderPeep();
  renderRoom();
  renderProfiles();
  renderClosetCategoryMenu();
  closeProfileDetail();
  showToast(`${CHARACTERS[characterId].name} is now your active OC! ♡`);
}

function openProfileDetail(characterId) {
  const character = CHARACTERS[characterId];
  if (!character || !save.unlockedCharacters.includes(characterId)) return;

  selectedProfileCharacterId = characterId;
  const profile = character.profile || {};

  profileDetailName.textContent = character.name;
  profileInfoHeight.textContent = profile.height || "Coming soon";
  if (profileInfoFavorite) profileInfoFavorite.textContent = profile.favoriteItem || "Coming soon";
  profileInfoLikes.textContent = profile.likes || "Coming soon";
  profileInfoDislikes.textContent = profile.dislikes || "Coming soon";
  profileInfoDescription.textContent =
    profile.description || "More profile information will be added in a future update.";

  profileDetailAvatar.dataset.characterId = character.id;
  renderCharacterInto(profileDetailAvatar, character.id);
  renderProfileHeadDuck(profileDetailAvatar, character.id);
  applyProfileIconBackground(profileDetailAvatar, character.id);
  applyProfileIconBorder(profileDetailAvatar, character.id);
  renderProfileIconPicker(character.id);
  renderProfileBorderStylePicker(character.id);
  renderProfileBorderColorPicker(character.id);
  closeProfileIconPicker();
  closeProfileBorderPickers();
  closeProfileBuddyPicker();
  renderProfileBuddies(character.id);

  switchProfileCharacter.textContent = `Switch to ${character.name}`;
  switchProfileCharacter.disabled = false;

  profileDetailSheet.classList.remove("hidden");
  profileDetailSheet.setAttribute("aria-hidden", "false");
}

function closeProfileDetail() {
  closeProfileIconPicker();
  closeProfileBorderPickers();
  closeProfileBuddyPicker();
  selectedProfileCharacterId = null;
  profileDetailAvatar.innerHTML = "";
  delete profileDetailAvatar.dataset.characterId;
  profileDetailSheet.classList.add("hidden");
  profileDetailSheet.setAttribute("aria-hidden", "true");
}

function renderProfiles() {
  profilesGrid.innerHTML = "";

  const characters = Object.values(CHARACTERS);
  const unlockedCount = characters.filter(character =>
    save.unlockedCharacters.includes(character.id)
  ).length;

  profilesCount.textContent = `${unlockedCount} / ${characters.length}`;

  characters.forEach(character => {
    const unlocked = save.unlockedCharacters.includes(character.id);
    const current = save.selectedCharacter === character.id;

    const button = document.createElement("button");
    button.type = "button";
    button.dataset.characterId = character.id;
    button.className = `profile-card${unlocked ? "" : " locked"}${current ? " current" : ""}`;
    button.disabled = !unlocked;
    button.setAttribute("aria-label", unlocked
      ? `${character.name}${current ? ", current OC" : ""}`
      : `${character.name}, locked`);

    const avatar = document.createElement("div");
    avatar.className = "profile-avatar";
    avatar.dataset.characterId = character.id;
    applyProfileIconBackground(avatar, character.id);

    if (character.type === "layered") {
      if (character.id === "momoko") {
        const portrait=document.createElement("img");
        portrait.src="assets/momoko/Momoko-change-oc-portrait.png";
        portrait.alt=""; portrait.className="momoko-change-oc-art";
        portrait.style.cssText="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;";
        avatar.append(portrait);
      } else renderCharacterInto(avatar, character.id);
      if (unlocked) renderProfileHeadDuck(avatar, character.id);
    }
    if (unlocked) applyProfileIconBorder(avatar, character.id);

    if (!avatar.children.length) {
      const silhouette = document.createElement("div");
      silhouette.className = "profile-generic-silhouette";
      silhouette.textContent = "●";
      avatar.append(silhouette);
    }

    if (!unlocked) {
      avatar.classList.add("locked");
      const lock = document.createElement("span");
      lock.className = "profile-lock";
      lock.textContent = "🔒";
      avatar.append(lock);
    }

    const copy = document.createElement("span");
    copy.className = "profile-copy";

    const name = document.createElement("strong");
    name.textContent = character.name;

    const state = document.createElement("small");
    state.textContent = !unlocked ? "Locked"
      : current ? "Current OC ✓"
      : "Tap to choose";

    copy.append(name, state);
    button.append(avatar, copy);

    if (unlocked) {
      button.addEventListener("click", () => openProfileDetail(character.id));
    }

    profilesGrid.append(button);
  });
}

function openProfiles() {
  closeCloset();
  closeCraftSheet();
  crafterPanel.classList.add("hidden");
  closeDuckDetail();
  duckipediaPanel.classList.add("hidden");
  closeInventoryItem();
  inventoryPanel.classList.add("hidden");
  closeShopItem();
  shopPanel.classList.add("hidden");
  clearDailyTimer();
  dailiesPanel.classList.add("hidden");
  statusPanel.classList.add("hidden");
  tasksPanel.classList.add("hidden");
  taskFormPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
  profilesPanel.classList.remove("hidden");
  renderProfiles();
}

function closeProfilesToBook() {
  closeProfileDetail();
  profilesPanel.classList.add("hidden");
  bookPanel.classList.remove("hidden");
}

function closeProfilesAll() {
  closeProfileDetail();
  profilesPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
}

// -------------------- STATUS / HAPPINESS --------------------
function getTotalUnlockedCharacterHappiness() {
  return (save.unlockedCharacters || [])
    .map(characterId => getCharacterProgress(characterId).happinessTotal)
    .reduce((sum, value) => sum + value, 0);
}

function renderStatusHeadDuck() {
  const character = getCurrentCharacter();
  const duckId = currentHeadDuckId(character.id);
  if (!duckId) return;

  const duck = DUCKS[duckId];
  if (!duck) return;

  const placement = character.duckHeadPlacement || {
    left: 50,
    top: 36.8,
    width: 18
  };

  const layer = document.createElement("div");
  layer.className = "status-head-duck-layer";
  layer.setAttribute("aria-hidden", "true");

  const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "eager";
    img.fetchPriority = "high";
  img.className = "status-head-duck";
  img.src = duck.file;
  img.alt = "";
  img.style.left = `${placement.left}%`;
  img.style.top = `${placement.top}%`;
  img.style.width = `${placement.width}%`;

  layer.append(img);
  insertPortraitHeadDuckLayer(statusPeepPreview, layer, character.id);
}

function renderStatusCharacter() {
  const character = getCurrentCharacter();
  statusCharacterName.textContent = character.name;
  statusPeepPreview.setAttribute("aria-label", `${character.name} current look`);
  renderCurrentCharacterInto(statusPeepPreview);
  renderStatusHeadDuck();
}

function duckQuestExpNeeded(level) {
  const safeLevel = Math.max(1, Math.min(999, Math.floor(Number(level) || 1)));
  return safeLevel >= 999 ? 0 : 80 + (safeLevel - 1) * 25;
}

function totalBuddyCount() {
  const collection = save.buddies?.collection && typeof save.buddies.collection === "object"
    ? save.buddies.collection
    : {};
  return Object.values(collection).reduce((sum, buddy) => sum + Math.max(0, Math.floor(Number(buddy?.quantity) || 0)), 0);
}

function renderStatus() {
  const stats = save.stats || DEFAULT_SAVE.stats;
  const happiness = getCharacterHappinessInfo(save.selectedCharacter);
  const questProgress = normalizeDuckQuestCharacterProgress(save.selectedCharacter);
  const questLevel = Math.max(1, Math.min(999, Math.floor(Number(questProgress.level) || 1)));
  const questExp = Math.max(0, Number(questProgress.exp) || 0);
  const questNeed = duckQuestExpNeeded(questLevel);
  const meadowRank = Math.max(1, Math.min(40, Number(questProgress.areas?.meadow?.unlockedRank) || 1));
  const oceanRank = Math.max(1, Math.min(80, Number(questProgress.areas?.ocean?.unlockedRank) || 1));
  const candyRank = Math.max(1, Math.min(120, Number(questProgress.areas?.candy?.unlockedRank) || 1));
  const cloudRank = Math.max(1, Math.min(160, Number(questProgress.areas?.cloud?.unlockedRank) || 1));

  if (statusProgressLabel) {
    statusProgressLabel.textContent = happiness.atMax ? "Happiness Maxed" : `To Level ${happiness.nextLevel}`;
  }

  statusLevelBadge.textContent = `Happiness Lv. ${happiness.level}`;
  statusXpText.textContent = happiness.atMax
    ? "MAX"
    : `${happiness.currentLevelPoints} / ${happiness.pointsForNextLevel}`;
  statusXpFill.style.width = `${happiness.progressPercent}%`;

  if (statusQuestLevelLabel) statusQuestLevelLabel.textContent = `Duck Quest Lv. ${questLevel}`;
  if (statusQuestXpText) statusQuestXpText.textContent = questLevel >= 999 ? "MAX" : `${Math.floor(questExp)} / ${questNeed} EXP`;
  if (statusQuestXpFill) statusQuestXpFill.style.width = questLevel >= 999 ? "100%" : `${Math.min(100, questNeed ? (questExp / questNeed) * 100 : 0)}%`;

  statusCoins.textContent = Math.max(0, Number(save.coins) || 0).toLocaleString();
  statusTasksCompleted.textContent = Math.max(0, Number(stats.tasksCompleted) || 0).toLocaleString();
  statusDucks.textContent = `${save.unlockedDucks.length} / ${DUCK_TOTAL}`;
  if (statusCoinsEarnedTotal) statusCoinsEarnedTotal.textContent = Math.max(0, Number(stats.coinsEarnedTotal) || 0).toLocaleString();
  if (statusBuddies) statusBuddies.textContent = totalBuddyCount().toLocaleString();
  if (statusMeadowRank) statusMeadowRank.textContent = meadowRank;
  if (statusOceanRank) statusOceanRank.textContent = oceanRank;
  if (statusCandyRank) statusCandyRank.textContent = candyRank;
  if (statusCloudRank) statusCloudRank.textContent = cloudRank;

  renderStatusCharacter();
}

function openStatus() {
  closeCloset();
  closeCraftSheet();
  crafterPanel.classList.add("hidden");
  closeDuckDetail();
  duckipediaPanel.classList.add("hidden");
  closeInventoryItem();
  inventoryPanel.classList.add("hidden");
  clearDailyTimer();
  dailiesPanel.classList.add("hidden");
  tasksPanel.classList.add("hidden");
  taskFormPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
  statusPanel.classList.remove("hidden");
  renderStatus();
}

function closeStatusToBook() {
  statusPanel.classList.add("hidden");
  bookPanel.classList.remove("hidden");
}

function closeStatusAll() {
  statusPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
}


// -------------------- TASKS --------------------
// Tasks are intentionally reward-only: missed tasks never remove coins,
// happiness, XP, or progress. A recurring task simply stays ready until done.

function makeId(prefix = "task") {
  if (globalThis.crypto?.randomUUID) return `${prefix}-${crypto.randomUUID()}`;
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function localDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseDateKey(key) {
  const [y, m, d] = String(key).split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0, 0);
}

function addDaysKey(key, days) {
  const date = parseDateKey(key);
  date.setDate(date.getDate() + Number(days || 0));
  return localDateKey(date);
}

function addMonthsKey(key, months = 1) {
  const date = parseDateKey(key);
  const originalDay = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() + months);
  const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(originalDay, lastDay));
  return localDateKey(date);
}

function nextSelectedWeekday(afterKey, weekdays) {
  const chosen = (weekdays || []).map(Number);
  if (!chosen.length) return addDaysKey(afterKey, 7);
  const start = parseDateKey(afterKey);
  for (let offset = 1; offset <= 14; offset++) {
    const candidate = new Date(start);
    candidate.setDate(start.getDate() + offset);
    if (chosen.includes(candidate.getDay())) return localDateKey(candidate);
  }
  return addDaysKey(afterKey, 7);
}

function monthlyDateKey(year, monthIndex, requestedDay) {
  const lastDay = new Date(year, monthIndex + 1, 0).getDate();
  const day = Math.max(1, Math.min(lastDay, Number(requestedDay) || 1));
  return localDateKey(new Date(year, monthIndex, day, 12, 0, 0, 0));
}

function monthEndKey(year, monthIndex) {
  const lastDay = new Date(year, monthIndex + 1, 0).getDate();
  return localDateKey(new Date(year, monthIndex, lastDay, 12, 0, 0, 0));
}

function nextSpecificMonthlyDay(afterKey, requestedDay) {
  const after = parseDateKey(afterKey);
  for (let monthOffset = 0; monthOffset <= 24; monthOffset += 1) {
    const targetMonth = new Date(after.getFullYear(), after.getMonth() + monthOffset, 1, 12, 0, 0, 0);
    const key = monthlyDateKey(targetMonth.getFullYear(), targetMonth.getMonth(), requestedDay);
    if (key > afterKey) return key;
  }
  return addMonthsKey(afterKey, 1);
}

function nextMonthEnd(afterKey) {
  const after = parseDateKey(afterKey);
  for (let monthOffset = 0; monthOffset <= 24; monthOffset += 1) {
    const targetMonth = new Date(after.getFullYear(), after.getMonth() + monthOffset, 1, 12, 0, 0, 0);
    const key = monthEndKey(targetMonth.getFullYear(), targetMonth.getMonth());
    if (key > afterKey) return key;
  }
  return addMonthsKey(afterKey, 1);
}

function initialDueForRepeat(repeat, todayKey = localDateKey()) {
  const definition = repeat || { type: "once" };
  if (definition.type === "anytime") return null;
  const today = parseDateKey(todayKey);

  if (definition.type === "weekdays") {
    const selected = (definition.weekdays || []).map(Number);
    if (selected.includes(today.getDay())) return todayKey;
    return nextSelectedWeekday(todayKey, selected);
  }

  if (definition.type === "monthly-day") {
    const thisMonth = monthlyDateKey(today.getFullYear(), today.getMonth(), definition.monthDay);
    if (thisMonth >= todayKey) return thisMonth;
    return nextSpecificMonthlyDay(todayKey, definition.monthDay);
  }

  if (definition.type === "month-end") {
    const thisMonthEnd = monthEndKey(today.getFullYear(), today.getMonth());
    if (thisMonthEnd >= todayKey) return thisMonthEnd;
    return nextMonthEnd(todayKey);
  }

  return todayKey;
}

function nextDueAfterCompletion(task, completionKey = localDateKey()) {
  switch (task.repeat?.type) {
    case "daily": return addDaysKey(completionKey, 1);
    case "weekly": return addDaysKey(completionKey, 7);
    case "monthly": return addMonthsKey(completionKey, 1);
    case "monthly-day": return nextSpecificMonthlyDay(completionKey, task.repeat.monthDay);
    case "month-end": return nextMonthEnd(completionKey);
    case "weekdays": return nextSelectedWeekday(completionKey, task.repeat.weekdays);
    case "interval": return addDaysKey(completionKey, Math.max(2, Number(task.repeat.intervalDays) || 2));
    default: return null;
  }
}

function formatFriendlyDate(key) {
  if (!key) return "";
  const date = parseDateKey(key);
  return date.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric"
  });
}

function repeatLabel(task) {
  const repeat = task.repeat || { type: "once" };
  if (repeat.type === "once") return "One-time";
  if (repeat.type === "anytime") return "Anytime";
  if (repeat.type === "daily") return "Daily";
  if (repeat.type === "weekly") return "Weekly";
  if (repeat.type === "monthly") return "Monthly";
  if (repeat.type === "monthly-day") return `Monthly · day ${repeat.monthDay}`;
  if (repeat.type === "month-end") return "Last day of each month";
  if (repeat.type === "interval") return `Every ${repeat.intervalDays} days`;
  if (repeat.type === "weekdays") {
    const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return (repeat.weekdays || []).map(day => names[Number(day)]).join(", ") || "Specific weekdays";
  }
  return "Repeating";
}

function normalizeTask(task) {
  return {
    id: task.id || makeId(),
    name: String(task.name || "Untitled Task"),
    reward: Math.max(1, Number(task.reward) || 5),
    repeat: task.repeat || { type: "once" },
    nextDue: task.repeat?.type === "anytime" ? null : (task.nextDue || localDateKey()),
    createdAt: task.createdAt || Date.now(),
    completions: Number(task.completions) || 0,
    pinned: Boolean(task.pinned),
    special: Boolean(task.special),
    specialRewards: window.DuckieSpecialTasksV17?.sanitize?.(task.specialRewards) || (Array.isArray(task.specialRewards) ? task.specialRewards : [])
  };
}

save.tasks = save.tasks.map(normalizeTask);

function refreshTasksForToday() {
  const today = localDateKey();
  let changed = false;
  const kept = [];

  for (const task of save.tasks) {
    if (task.repeat?.type === "anytime") {
      task.nextDue = null;
      task.pinned = false;
      kept.push(task);
      continue;
    }

    if (!task.nextDue) {
      task.nextDue = initialDueForRepeat(task.repeat, today);
      changed = true;
    }

    if (task.nextDue >= today) {
      kept.push(task);
      continue;
    }

    if (task.pinned) {
      task.nextDue = today;
      changed = true;
      kept.push(task);
      continue;
    }

    if (task.repeat?.type === "once") {
      changed = true;
      continue;
    }

    let guard = 0;
    while (task.nextDue < today && guard < 400) {
      const next = nextDueAfterCompletion(task, task.nextDue);
      if (!next || next <= task.nextDue) break;
      task.nextDue = next;
      changed = true;
      guard += 1;
    }

    if (task.nextDue < today) {
      task.nextDue = today;
      changed = true;
    }

    kept.push(task);
  }

  if (kept.length !== save.tasks.length) changed = true;
  save.tasks = kept;

  if (changed) persist();
  return changed;
}

refreshTasksForToday();

function isTaskReady(task) {
  if (task.repeat?.type === "anytime") return true;
  return !task.nextDue || task.nextDue <= localDateKey();
}

function taskDueText(task) {
  if (task.repeat?.type === "anytime") return "Anytime";
  if (isTaskReady(task)) {
    if (task.nextDue && task.nextDue < localDateKey()) return "Ready whenever you are";
    return "Ready today";
  }
  return `Next ${formatFriendlyDate(task.nextDue)}`;
}

function taskBucket(task) {
  if (task.repeat?.type === "anytime") return "anytime";

  // Pinned dated tasks are intentionally kept on Today, regardless of their due date.
  if (task.pinned) return "today";

  const today = localDateKey();
  const tomorrow = addDaysKey(today, 1);
  const due = task.nextDue || today;

  if (due <= today) return "today";
  if (due === tomorrow) return "tomorrow";
  return "future";
}

function sendTaskToTomorrow(id) {
  const task = save.tasks.find(item => item.id === id);
  if (!task) return;

  task.nextDue = addDaysKey(localDateKey(), 1);
  // Since pinned tasks belong on Today, moving one to Tomorrow also unpins it.
  task.pinned = false;
  persist();
  currentTaskTab = "tomorrow";
  renderTasks();
  showToast(`Moved "${task.name}" to Tomorrow!`);
}

function sendTaskToToday(id) {
  const task = save.tasks.find(item => item.id === id);
  if (!task) return;
  task.nextDue = localDateKey();
  task.pinned = false;
  persist();
  currentTaskTab = "today";
  renderTasks();
  showToast(`Moved "${task.name}" back to Today!`);
}

function createCoinInline(amount) {
  const wrap = document.createElement("span");
  wrap.className = "task-coin-reward";
  const img = document.createElement("img");
    img.decoding = "async";
    img.loading = "lazy";
  img.src = "assets/ui/pink-coin.webp";
  img.alt = "";
  const value = document.createElement("b");
  value.textContent = amount;
  wrap.append(img, value);
  return wrap;
}

function createEmptyTasksMessage(title, detail) {
  const empty = document.createElement("div");
  empty.className = "task-empty";
  const heart = document.createElement("div");
  heart.className = "task-empty-icon";
  heart.textContent = "♡";
  const h = document.createElement("strong");
  h.textContent = title;
  const p = document.createElement("p");
  p.textContent = detail;
  empty.append(heart, h, p);
  return empty;
}

function openTaskRemovalConfirm({ type, id, name }) {
  pendingTaskRemoval = { type, id };
  if (taskConfirmText) {
    taskConfirmText.textContent = type === "template"
      ? `Would you like to remove “${name}” from your saved tasks?`
      : `Would you like to remove “${name}”?`;
  }
  taskConfirmPanel?.classList.remove("hidden");
}

function closeTaskRemovalConfirm() {
  pendingTaskRemoval = null;
  taskConfirmPanel?.classList.add("hidden");
}

function confirmTaskRemoval() {
  if (!pendingTaskRemoval) return closeTaskRemovalConfirm();
  const { type, id } = pendingTaskRemoval;

  if (type === "template") {
    save.savedTaskTemplates = save.savedTaskTemplates.filter(item => item.id !== id);
    persist();
    closeTaskRemovalConfirm();
    refreshSavedTaskPicker();
    showToast("Saved task removed.");
    return;
  }

  save.tasks = save.tasks.filter(item => item.id !== id);
  persist();
  closeTaskRemovalConfirm();
  renderTasks();
}

function deleteActiveTask(id) {
  const task = save.tasks.find(item => item.id === id);
  if (!task) return;
  openTaskRemovalConfirm({ type: "task", id: task.id, name: task.name });
}

function recordTaskCompletion(task, reward) {
  if (!Array.isArray(save.completedTaskHistory)) save.completedTaskHistory = [];

  save.completedTaskHistory.unshift({
    id: makeId("completed"),
    taskId: task.id,
    name: task.name,
    reward,
    repeat: structuredClone(task.repeat || { type: "once" }),
    completedAt: new Date().toISOString()
  });
}

function formatCompletedTimestamp(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "Completed";

  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}

function completeTask(id) {
  const task = save.tasks.find(item => item.id === id);
  if (!task || !isTaskReady(task)) return;

  const reward = Math.max(1, Number(task.reward) || 5);
  save.coins += reward;
  recordCoinsEarned(reward);
  save.stats.tasksCompleted += 1;
  save.stats.taskCoinsEarned += reward;
  const happinessGained = addCharacterHappiness(1);
  task.completions = (task.completions || 0) + 1;
  recordTaskCompletion(task, reward);
  const specialBonuses = window.DuckieSpecialTasksV17?.award?.(task) || '';

  if (task.repeat?.type === "once" || task.repeat?.type === "anytime") {
    save.tasks = save.tasks.filter(item => item.id !== id);
  } else {
    task.nextDue = nextDueAfterCompletion(task, localDateKey());
  }

  persist();
  evaluateHonkOfApproval();
  evaluateAchievements();
  renderRoom();
  renderTasks();
  setExpression("expression-happy", 2200);

  showToast(`Task complete! +${reward} Pink Coins${happinessGained > 0 ? ` · +${happinessGained} Happiness` : ""}${specialBonuses ? ` · ✨ ${specialBonuses}` : ''} ♡`);
}

function toggleTaskPinned(id) {
  const task = save.tasks.find(item => item.id === id);
  if (!task) return;

  task.pinned = !task.pinned;
  if (task.pinned && task.nextDue < localDateKey()) task.nextDue = localDateKey();

  persist();
  renderTasks();
  showToast(task.pinned
    ? `"${task.name}" is pinned and won't clear. 📌`
    : `"${task.name}" will clear after its due day if unfinished.`);
}

function renderTaskCard(task, { showTomorrowButton = false, showTodayButton = false } = {}) {
  const card = document.createElement("article");
  card.className = `task-card${isTaskReady(task) ? " ready" : " upcoming"}`;
  if (task.special) card.classList.add('special-task-v17');

  const top = document.createElement("div");
  top.className = "task-card-top";

  const titleWrap = document.createElement("div");
  titleWrap.className = "task-card-title-row";
  const title = document.createElement("strong");
  title.className = "task-card-title";
  title.textContent = task.name;
  titleWrap.append(title, createCoinInline(task.reward));
  if(task.special){
    const specialLabel=document.createElement('small');
    specialLabel.className='special-task-rewards-label-v17';
    specialLabel.textContent='🎁 '+(window.DuckieSpecialTasksV17?.summary?.(task.specialRewards)||'Special rewards');
    titleWrap.append(specialLabel);
  }

  if (task.pinned) {
    const pin = document.createElement("span");
    pin.className = "task-pin-indicator";
    pin.textContent = "📌";
    pin.title = "Pinned to Today";
    pin.setAttribute("aria-label", "Pinned to Today");
    titleWrap.append(pin);
  }

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "task-x-button";
  remove.textContent = "×";
  remove.setAttribute("aria-label", `Remove ${task.name}`);
  remove.addEventListener("click", () => deleteActiveTask(task.id));
  top.append(titleWrap, remove);

  const meta = document.createElement("div");
  meta.className = "task-card-meta";
  const repeat = document.createElement("span");
  repeat.textContent = repeatLabel(task);
  const due = document.createElement("span");
  due.textContent = taskDueText(task);
  meta.append(repeat, due);

  const actions = document.createElement("div");
  actions.className = "task-card-actions";

  const complete = document.createElement("button");
  complete.type = "button";
  complete.className = "complete-task-button";
  complete.textContent = isTaskReady(task) ? "✓ Complete" : taskDueText(task);
  complete.disabled = !isTaskReady(task);
  complete.addEventListener("click", () => completeTask(task.id));
  actions.append(complete);
  const editTaskButton=document.createElement('button');
  editTaskButton.type='button';
  editTaskButton.className='task-edit-button-v18';
  editTaskButton.textContent='✎ Edit';
  editTaskButton.setAttribute('aria-label',`Edit ${task.name}`);
  editTaskButton.addEventListener('click',()=>openExistingTaskEditor(task.id));
  actions.append(editTaskButton);

  if (showTomorrowButton) {
    const tomorrow = document.createElement("button");
    tomorrow.type = "button";
    tomorrow.className = "task-tomorrow-button";
    tomorrow.textContent = "→ Tomorrow";
    tomorrow.addEventListener("click", () => sendTaskToTomorrow(task.id));
    actions.append(tomorrow);
  }

  if (showTodayButton) {
    const today = document.createElement("button");
    today.type = "button";
    today.className = "task-tomorrow-button task-today-button";
    today.textContent = "Send back to Today.";
    today.addEventListener("click", () => sendTaskToToday(task.id));
    actions.append(today);
  }

  if (task.repeat?.type !== "anytime") {
    const pinButton = document.createElement("button");
    pinButton.type = "button";
    pinButton.className = `task-pin-button${task.pinned ? " active" : ""}`;
    pinButton.textContent = task.pinned ? "📌 Pinned" : "📌 Pin";
    pinButton.setAttribute("aria-pressed", task.pinned ? "true" : "false");
    pinButton.addEventListener("click", () => toggleTaskPinned(task.id));
    actions.append(pinButton);
  }

  card.append(top, meta, actions);
  return card;
}

function addTaskFromTemplate(template) {
  save.tasks.push(normalizeTask({
    ...template,
    id: makeId(),
    nextDue: template.repeat?.type === "anytime" ? null : initialDueForRepeat(template.repeat),
    createdAt: Date.now(),
    completions: 0
  }));
  persist();
  currentTaskTab = taskBucket(save.tasks[save.tasks.length - 1]);
  renderTasks();
  showToast(`Added "${template.name}" to your tasks.`);
}

function deleteTemplate(id) {
  const template = save.savedTaskTemplates.find(item => item.id === id);
  if (!template) return;
  openTaskRemovalConfirm({ type: "template", id: template.id, name: template.name });
}

function renderSavedTemplate(template) {
  const card = document.createElement("article");
  card.className = "saved-task-card";

  const info = document.createElement("div");
  info.className = "saved-task-info";
  const title = document.createElement("strong");
  title.textContent = template.name;
  const meta = document.createElement("span");
  meta.textContent = repeatLabel(template);
  info.append(title, meta);

  const reward = createCoinInline(template.reward);

  const actions = document.createElement("div");
  actions.className = "saved-task-actions";

  const add = document.createElement("button");
  add.type = "button";
  add.className = "template-add-button";
  add.textContent = "＋ Use";
  add.addEventListener("click", () => addTaskFromTemplate(template));

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "task-delete-button";
  remove.textContent = "Delete";
  remove.addEventListener("click", () => deleteTemplate(template.id));

  actions.append(add, remove);
  card.append(info, reward, actions);
  return card;
}

function renderTaskBucket(bucket) {
  refreshTasksForToday();
  const list = document.createElement("div");
  list.className = "task-list";

  const tasks = save.tasks
    .filter(task => taskBucket(task) === bucket)
    .sort((a, b) => {
      // Pinned cards stay at the top of Today. Then sort by due date / creation order.
      const pinDifference = Number(Boolean(b.pinned)) - Number(Boolean(a.pinned));
      if (pinDifference) return pinDifference;
      const dueDifference = String(a.nextDue || "").localeCompare(String(b.nextDue || ""));
      if (dueDifference) return dueDifference;
      return Number(a.createdAt || 0) - Number(b.createdAt || 0);
    });

  if (!tasks.length) {
    const messages = {
      today: ["Nothing for today!", "Enjoy time off, or tap the Add Task button!"],
      tomorrow: ["Nothing for tomorrow", "Tasks dated for tomorrow will show here."],
      future: ["No future tasks", "Tasks scheduled after tomorrow will live here!."],
      anytime: ["Nothing in Anytime", "One-time tasks with no due date can wait here as long as you need. ♡"]
    };
    const [title, detail] = messages[bucket] || messages.today;
    list.append(createEmptyTasksMessage(title, detail));
    tasksContent.append(list);
    return;
  }

  const heading = document.createElement("h2");
  heading.className = "task-list-heading task-date-heading";
  heading.textContent = bucket === "today"
    ? "Today"
    : bucket === "tomorrow"
      ? "Tomorrow"
      : bucket === "anytime"
        ? "Anytime"
        : "Future";
  list.append(heading);

  if (bucket === "today") tasks.forEach(task => list.append(renderTaskCard(task, { showTomorrowButton: true })));
  else if (bucket === "tomorrow") tasks.forEach(task => list.append(renderTaskCard(task, { showTodayButton: true })));
  else tasks.forEach(task => list.append(renderTaskCard(task)));

  tasksContent.append(list);
}

function renderTodayTasks() {
  renderTaskBucket("today");
}

function renderTomorrowTasks() {
  renderTaskBucket("tomorrow");
}

function renderFutureTasks() {
  renderTaskBucket("future");
}

function renderAnytimeTasks() {
  renderTaskBucket("anytime");
}

function renderSavedTasks() {
  const list = document.createElement("div");
  list.className = "task-list";

  if (!save.savedTaskTemplates.length) {
    list.append(createEmptyTasksMessage(
      "Nothing saved yet",
      "When you create a task, turn on “Save this task for later” to keep a reusable copy here."
    ));
    tasksContent.append(list);
    return;
  }

  save.savedTaskTemplates.forEach(template => list.append(renderSavedTemplate(template)));
  tasksContent.append(list);
}

function renderCompletedTask(entry) {
  const card = document.createElement("article");
  card.className = "completed-task-card";

  const check = document.createElement("div");
  check.className = "completed-task-check";
  check.textContent = "✓";

  const info = document.createElement("div");
  info.className = "completed-task-info";

  const title = document.createElement("strong");
  title.textContent = entry.name || "Completed Task";

  const timestamp = document.createElement("time");
  timestamp.dateTime = entry.completedAt || "";
  timestamp.textContent = formatCompletedTimestamp(entry.completedAt);

  const repeat = document.createElement("span");
  repeat.className = "completed-task-repeat";
  repeat.textContent = repeatLabel({ repeat: entry.repeat || { type: "once" } });

  info.append(title, timestamp, repeat);

  const reward = createCoinInline(Math.max(1, Number(entry.reward) || 5));

  card.append(check, info, reward);
  return card;
}

function renderCompletedTasks() {
  const list = document.createElement("div");
  list.className = "task-list completed-task-list";

  const history = Array.isArray(save.completedTaskHistory)
    ? [...save.completedTaskHistory].sort((a, b) =>
        new Date(b.completedAt || 0).getTime() - new Date(a.completedAt || 0).getTime()
      )
    : [];

  if (!history.length) {
    list.append(createEmptyTasksMessage(
      "No completed history yet",
      "Tasks you complete from now on will appear here with their date and time."
    ));
  } else {
    history.forEach(entry => list.append(renderCompletedTask(entry)));
  }

  const olderCount = Math.max(
    0,
    Number(save.stats.tasksCompleted || 0) - history.length
  );

  if (olderCount > 0) {
    const note = document.createElement("p");
    note.className = "completed-history-note";
    note.textContent = `${olderCount} earlier completion${olderCount === 1 ? "" : "s"} happened before timestamp history was added, so those details aren’t available here.`;
    list.append(note);
  }

  tasksContent.append(list);
}

function renderTasks() {
  const tabs = [
    [todayTab, "today"],
    [tomorrowTab, "tomorrow"],
    [futureTab, "future"],
    [anytimeTab, "anytime"],
    [completedTab, "completed"]
  ];

  tabs.forEach(([tab, id]) => {
    if (!tab) return;
    tab.classList.toggle("active", currentTaskTab === id);
    tab.setAttribute("aria-selected", String(currentTaskTab === id));
  });

  tasksContent.innerHTML = "";
  if (currentTaskTab === "tomorrow") renderTomorrowTasks();
  else if (currentTaskTab === "future") renderFutureTasks();
  else if (currentTaskTab === "anytime") renderAnytimeTasks();
  else if (currentTaskTab === "completed") renderCompletedTasks();
  else renderTodayTasks();
}

function openTasks() {
  closeCloset();
  closeCraftSheet();
  crafterPanel.classList.add("hidden");
  closeDuckDetail();
  duckipediaPanel.classList.add("hidden");
  closeInventoryItem();
  inventoryPanel.classList.add("hidden");
  clearDailyTimer();
  dailiesPanel.classList.add("hidden");
  statusPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
  taskFormPanel.classList.add("hidden");
  tasksPanel.classList.remove("hidden");
  currentTaskTab = "today";
  renderTasks();
}

function closeTasksToBook() {
  closeTaskRemovalConfirm();
  taskFormPanel.classList.add("hidden");
  tasksPanel.classList.add("hidden");
  bookPanel.classList.remove("hidden");
}

function closeTasksAll() {
  closeTaskRemovalConfirm();
  taskFormPanel.classList.add("hidden");
  tasksPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
}

function ensureSpecificDateControls() {
  if (specificDateOptions && taskSpecificDate) return true;
  if (!taskRepeat || !taskForm) return false;

  const repeatField = taskRepeat.closest(".form-field");
  if (!repeatField) return false;

  const label = document.createElement("label");
  label.id = "specificDateOptions";
  label.className = "form-field repeat-extra";
  label.innerHTML = `
    <span>Specific date</span>
    <input id="taskSpecificDate" type="date" />
    <small>Choose exactly when this one-time task should appear.</small>
  `;

  repeatField.insertAdjacentElement("afterend", label);

  specificDateOptions = label;
  taskSpecificDate = label.querySelector("#taskSpecificDate");
  return Boolean(taskSpecificDate);
}

function setTaskRewardInForm(amount) {
  const value = Math.max(1, Number(amount) || 15);
  const preset = [15, 25, 40, 50].includes(value) ? String(value) : "custom";
  const radio = document.querySelector(`input[name="taskReward"][value="${preset}"]`);
  if (radio) radio.checked = true;
  const isCustom = preset === "custom";
  customReward.classList.toggle("hidden", !isCustom);
  customReward.value = isCustom ? String(value) : "";
}

function applyRepeatToTaskForm(repeat = { type: "once" }) {
  const type = repeat?.type || "once";
  const option = [...taskRepeat.options].some(item => item.value === type) ? type : "once";
  taskRepeat.value = option;

  if (option === "weekdays") {
    const selected = new Set((repeat.weekdays || []).map(Number));
    weekdayOptions.querySelectorAll('input[type="checkbox"]').forEach(input => {
      input.checked = selected.has(Number(input.value));
    });
  }
  if (option === "monthly-day") monthlyDay.value = String(Math.max(1, Math.min(31, Number(repeat.monthDay) || 1)));
  if (option === "interval") intervalDays.value = String(Math.max(2, Math.min(365, Number(repeat.intervalDays) || 10)));
  updateRepeatExtras();
}

function refreshSavedTaskPicker(selectedId = "") {
  if (!savedTaskSelect) return;
  savedTaskSelect.innerHTML = "";
  const templates = Array.isArray(save.savedTaskTemplates) ? save.savedTaskTemplates : [];
  const hasTemplates = templates.length > 0;

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = hasTemplates ? "Choose a saved task…" : "No saved tasks yet";
  savedTaskSelect.append(placeholder);

  templates.forEach(template => {
    const option = document.createElement("option");
    option.value = template.id;
    option.textContent = template.name;
    savedTaskSelect.append(option);
  });

  savedTaskSelect.disabled = !hasTemplates;
  if (selectedId && templates.some(template => template.id === selectedId)) savedTaskSelect.value = selectedId;
  else savedTaskSelect.value = "";
  savedTaskEmptyNote?.classList.toggle("hidden", hasTemplates);
  deleteSavedTaskButton?.classList.toggle("hidden", !savedTaskSelect.value);
}

function selectedSavedTaskTemplate() {
  return save.savedTaskTemplates.find(template => template.id === savedTaskSelect?.value) || null;
}

function applySavedTaskTemplate(template) {
  if (!template) return;
  taskName.value = template.name || "";
  setTaskRewardInForm(template.reward);
  applyRepeatToTaskForm(structuredClone(template.repeat || { type: "once" }));
  if (taskRepeat.value === "once" && taskSpecificDate) taskSpecificDate.value = localDateKey();
}

function updateTaskSourceMode() {
  const usingSaved = taskSource?.value === "saved";
  savedTaskPicker?.classList.toggle("hidden", !usingSaved);
  newTaskNameField?.classList.toggle("hidden", usingSaved);
  saveTemplateToggle?.classList.toggle("hidden", usingSaved);
  taskName.required = !usingSaved;
  taskName.disabled = usingSaved;

  if (usingSaved) {
    refreshSavedTaskPicker(savedTaskSelect?.value || "");
    const template = selectedSavedTaskTemplate();
    if (template) applySavedTaskTemplate(template);
    else taskName.value = "";
  }
}

function resetTaskForm() {
  taskForm.reset();
  ensureSpecificDateControls();
  if (taskSource) taskSource.value = "new";
  setTaskRewardInForm(15);
  if (specificDateOptions && taskSpecificDate) {
    specificDateOptions.classList.remove("hidden");
    taskSpecificDate.min = localDateKey();
    taskSpecificDate.value = localDateKey();
  }
  weekdayOptions.classList.add("hidden");
  monthlyDayOptions.classList.add("hidden");
  monthlyDay.value = "1";
  intervalOptions.classList.add("hidden");
  intervalDays.value = "10";
  refreshSavedTaskPicker();
  updateTaskSourceMode();
}

let editingExistingTaskIdV18=null;
function openExistingTaskEditor(id){
  const task=save.tasks.find(item=>item.id===id);
  if(!task)return;
  resetTaskForm();
  editingExistingTaskIdV18=id;
  if(taskSource){taskSource.value='new';taskSource.disabled=true;}
  updateTaskSourceMode();
  taskName.value=task.name;
  setTaskRewardInForm(task.reward);
  applyRepeatToTaskForm(structuredClone(task.repeat||{type:'once'}));
  if(task.repeat?.type==='once'&&taskSpecificDate)taskSpecificDate.value=task.nextDue||localDateKey();
  window.DuckieSpecialTasksV17?.load?.(task);
  const heading=taskFormPanel.querySelector('h1');if(heading)heading.textContent='Edit Task';
  const submit=taskForm.querySelector('[type="submit"]');if(submit)submit.textContent='Save Changes';
  taskFormPanel.classList.remove('hidden');
  requestAnimationFrame(()=>taskName.focus());
}
function clearExistingTaskEditorV18(){
  editingExistingTaskIdV18=null;
  if(taskSource)taskSource.disabled=false;
  const heading=taskFormPanel.querySelector('h1');if(heading)heading.textContent='Add Task';
  const submit=taskForm.querySelector('[type="submit"]');if(submit)submit.textContent='Add Task';
}
function openTaskForm() {
  clearExistingTaskEditorV18();
  resetTaskForm();
  updateRepeatExtras();
  taskFormPanel.classList.remove("hidden");
  requestAnimationFrame(() => taskName.focus());
}

function closeTaskForm() {
  taskFormPanel.classList.add("hidden");
  clearExistingTaskEditorV18();
}

function updateRepeatExtras() {
  ensureSpecificDateControls();
  specificDateOptions?.classList.toggle("hidden", taskRepeat.value !== "once");
  weekdayOptions.classList.toggle("hidden", taskRepeat.value !== "weekdays");
  monthlyDayOptions.classList.toggle("hidden", taskRepeat.value !== "monthly-day");
  intervalOptions.classList.toggle("hidden", taskRepeat.value !== "interval");
}

function getTaskReward() {
  const checked = document.querySelector('input[name="taskReward"]:checked');
  if (!checked) return 15;
  if (checked.value !== "custom") return Number(checked.value);
  return Math.max(1, Math.min(999, Number(customReward.value) || 0));
}

function getRepeatDefinition() {
  if (taskRepeat.value === "weekdays") {
    const weekdays = [...weekdayOptions.querySelectorAll('input[type="checkbox"]:checked')]
      .map(input => Number(input.value));
    if (!weekdays.length) return null;
    return { type: "weekdays", weekdays };
  }
  if (taskRepeat.value === "monthly-day") {
    const day = Math.max(1, Math.min(31, Number(monthlyDay.value) || 0));
    if (!day) return null;
    return { type: "monthly-day", monthDay: day };
  }
  if (taskRepeat.value === "interval") {
    const days = Math.max(2, Math.min(365, Number(intervalDays.value) || 0));
    if (!days) return null;
    return { type: "interval", intervalDays: days };
  }
  return { type: taskRepeat.value };
}

function submitTaskForm(event) {
  event.preventDefault();

  const usingSaved = taskSource?.value === "saved";
  const template = usingSaved ? selectedSavedTaskTemplate() : null;
  if (usingSaved && !template) {
    showToast("Choose a saved task first. ♡");
    savedTaskSelect?.focus();
    return;
  }

  const name = (usingSaved ? template?.name : taskName.value).trim();
  if (!name) {
    taskName.focus();
    return;
  }

  if(!usingSaved && window.DuckieSpecialTasksV17?.isSpecial?.() && !(window.DuckieSpecialTasksV17?.formRewards?.().length)){
    showToast('Add at least one Special Task reward. ♡');
    return;
  }

  const reward = getTaskReward();
  if (!reward) {
    showToast("Choose a Pink Coin reward.");
    customReward.focus();
    return;
  }

  const repeat = getRepeatDefinition();
  if (!repeat) {
    showToast(taskRepeat.value === "weekdays"
      ? "Choose at least one weekday."
      : taskRepeat.value === "monthly-day"
        ? "Choose a day from 1 to 31."
        : "Choose how many days to repeat.");
    return;
  }

  let nextDue = initialDueForRepeat(repeat);

  if (repeat.type === "once") {
    ensureSpecificDateControls();
    const chosenDate = taskSpecificDate?.value || localDateKey();

    if (chosenDate < localDateKey()) {
      showToast("Choose today or a future date.");
      taskSpecificDate?.focus();
      return;
    }

    nextDue = chosenDate;
  }

  const task = normalizeTask({
    id: makeId(),
    name,
    reward,
    repeat,
    nextDue,
    createdAt: Date.now(),
    completions: 0,
    pinned: false,
    special: usingSaved ? Boolean(template.special) : Boolean(window.DuckieSpecialTasksV17?.isSpecial?.()),
    specialRewards: usingSaved ? (template.specialRewards || []) : (window.DuckieSpecialTasksV17?.formRewards?.() || [])
  });

  const existingToEdit=editingExistingTaskIdV18 ? save.tasks.find(item=>item.id===editingExistingTaskIdV18) : null;
  if(editingExistingTaskIdV18 && !existingToEdit){
    showToast('The task is no longer available. Please reopen it.');return;
  }
  if(existingToEdit){
    const sameRepeat=JSON.stringify(existingToEdit.repeat)===JSON.stringify(task.repeat);
    const keepDue=sameRepeat && existingToEdit.repeat?.type!=='once';
    task.id=existingToEdit.id;
    task.createdAt=existingToEdit.createdAt;
    task.completions=existingToEdit.completions;
    task.pinned=existingToEdit.pinned;
    if(keepDue)task.nextDue=existingToEdit.nextDue;
    Object.assign(existingToEdit,task);
  } else {
    save.tasks.push(task);
  }

  if (!existingToEdit && !usingSaved && saveAsTemplate.checked) {
    save.savedTaskTemplates.push({
      id: makeId("template"),
      name: task.name,
      reward: task.reward,
      repeat: structuredClone(task.repeat),
      special: task.special,
      specialRewards: structuredClone(task.specialRewards)
    });
  }

  persist();
  closeTaskForm();
  currentTaskTab = taskBucket(task);
  renderTasks();
  showToast(existingToEdit ? `Updated "${task.name}"! ♡` : `Added "${task.name}"!`);
}


function openCloset() {
  closeCraftSheet();
  crafterPanel.classList.add("hidden");
  closeDuckDetail();
  duckipediaPanel.classList.add("hidden");
  closeInventoryItem();
  inventoryPanel.classList.add("hidden");
  clearDailyTimer();
  dailiesPanel.classList.add("hidden");
  statusPanel.classList.add("hidden");
  achievementsPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
  tasksPanel.classList.add("hidden");
  taskFormPanel.classList.add("hidden");
  closetPanel.classList.remove("hidden");
  stage.classList.add("closet-open");
  closeRoomPicker();
  renderCloset();
  warmClosetHairAssets(save.selectedCharacter);
}

function closeCloset() {
  openSockStyleId = null;
  removeSockPopover();
  closetPanel.classList.add("hidden");
  closetCategoryMenu.classList.add("hidden");
  closetCategoryButton.setAttribute("aria-expanded", "false");
  stage.classList.remove("closet-open");
}

const BAKERY_STORAGE_KEY = "duckHabitHubBakery_v1";
const SAVE_BACKUP_GAME_ID = "Duck Habit Hub";
const SAVE_BACKUP_VERSION = 1;

function safeParseLocalStorageJson(key) {
  const raw = localStorage.getItem(key);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch (error) {
    console.warn(`Could not parse saved JSON for ${key}.`, error);
    return null;
  }
}

function backupTimestampForFilename(date = new Date()) {
  return date.toISOString()
    .replace(/\.\d{3}Z$/, "")
    .replace(/:/g, "-")
    .replace("T", "_");
}

function buildSaveBackupPayload() {
  // Make sure the in-memory Hub save is written before we capture it.
  persist();

  return {
    game: SAVE_BACKUP_GAME_ID,
    backupVersion: SAVE_BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    hubSaveVersion: SAVE_VERSION,
    hubSave: safeParseLocalStorageJson(STORAGE_KEY) || structuredClone(save),
    bakerySave: safeParseLocalStorageJson(BAKERY_STORAGE_KEY)
  };
}

function triggerJsonDownload(payload, filename) {
  const blob = new Blob(
    [JSON.stringify(payload, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = "none";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function downloadSaveBackup(label = "save", options = {}) {
  const payload = buildSaveBackupPayload();
  const stamp = backupTimestampForFilename();

  triggerJsonDownload(
    payload,
    `duck-habit-hub-${label}-${stamp}.json`
  );

  if (options.notify !== false) {
    showToast("💾 Backup downloaded! Keep it somewhere safe!");
  }

  return payload;
}

function validateImportedBackup(payload) {
  if (!payload || typeof payload !== "object") {
    return "That file does not contain a valid backup.";
  }

  if (payload.game !== SAVE_BACKUP_GAME_ID) {
    return "That does not look like a valid backup.";
  }

  if (payload.backupVersion !== SAVE_BACKUP_VERSION) {
    return "That backup format is not supported by this version yet.";
  }

  if (!payload.hubSave || typeof payload.hubSave !== "object" || Array.isArray(payload.hubSave)) {
    return "The Hub save inside that backup is missing or damaged.";
  }

  if (
    payload.bakerySave !== null &&
    payload.bakerySave !== undefined &&
    (typeof payload.bakerySave !== "object" || Array.isArray(payload.bakerySave))
  ) {
    return "The Bakery save inside that backup is damaged.";
  }

  return null;
}

function restoreSaveBackup(payload) {
  const validationError = validateImportedBackup(payload);
  if (validationError) {
    showToast(`⚠️ ${validationError}`);
    return false;
  }

  // Safety net: download the current progress before replacing it.
  downloadSaveBackup("before-import", { notify: false });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload.hubSave));

  if (payload.bakerySave == null) {
    localStorage.removeItem(BAKERY_STORAGE_KEY);
  } else {
    localStorage.setItem(BAKERY_STORAGE_KEY, JSON.stringify(payload.bakerySave));
  }

  showToast("💕 Backup restored! Reloading your game…");
  window.setTimeout(() => window.location.reload(), 850);
  return true;
}

async function handleSaveBackupFile(file) {
  if (!file) return;

  try {
    const text = await file.text();
    const payload = JSON.parse(text);
    const validationError = validateImportedBackup(payload);

    if (validationError) {
      showToast(`⚠️ ${validationError}`);
      return;
    }

    let exportedLabel = "an earlier backup";
    if (payload.exportedAt) {
      const date = new Date(payload.exportedAt);
      if (!Number.isNaN(date.getTime())) {
        exportedLabel = date.toLocaleString();
      }
    }

    const confirmed = window.confirm(
      `Restore Duckie Days progress from ${exportedLabel}?\n\n` +
      "Your CURRENT save will be downloaded as an emergency backup first, then replaced."
    );

    if (!confirmed) return;
    restoreSaveBackup(payload);
  } catch (error) {
    console.error("Could not import save backup.", error);
    showToast("⚠️ I couldn't read that backup file.");
  }
}

function resetAllSaveData() {
  const firstConfirm = window.confirm(
    "Reset ALL Duckie Days progress, including Bakery?\n\n" +
    "This erases your current browser save."
  );
  if (!firstConfirm) return;

  const finalConfirm = window.confirm(
    "Last chance! An emergency backup will download first.\n\n" +
    "After that, reset everything and start over?"
  );
  if (!finalConfirm) return;

  downloadSaveBackup("before-reset", { notify: false });

  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(BAKERY_STORAGE_KEY);

  showToast("Save reset. Starting a fresh game…");
  window.setTimeout(() => window.location.reload(), 850);
}

function openSaveData() {
  closeCloset();
  closeInventoryItem();
  closeShopItem();
  closeDuckDetail();
  closeCraftSheet();

  inventoryPanel.classList.add("hidden");
  shopPanel.classList.add("hidden");
  duckipediaPanel.classList.add("hidden");
  crafterPanel.classList.add("hidden");

  clearDailyTimer();
  dailiesPanel.classList.add("hidden");
  statusPanel.classList.add("hidden");
  profilesPanel.classList.add("hidden");
  achievementsPanel.classList.add("hidden");
  saveDataPanel.classList.add("hidden");
  tasksPanel.classList.add("hidden");
  taskFormPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");

  saveDataPanel.classList.remove("hidden");
}

function closeSaveDataToBook() {
  saveDataPanel.classList.add("hidden");
  bookPanel.classList.remove("hidden");
}

function closeSaveDataAll() {
  saveDataPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
}


function closePanels() {
  closeCloset();
  closeInventoryItem();
  closeShopItem();
  closeDuckDetail();
  closeCraftSheet();
  inventoryPanel.classList.add("hidden");
  shopPanel.classList.add("hidden");
  duckipediaPanel.classList.add("hidden");
  crafterPanel.classList.add("hidden");
  clearDailyTimer();
  dailiesPanel.classList.add("hidden");
  bookPanel.classList.add("hidden");
  saveDataPanel.classList.add("hidden");
  statusPanel.classList.add("hidden");
  profilesPanel.classList.add("hidden");
  achievementsPanel.classList.add("hidden");
  gachaPanel?.classList.add("hidden");
  tasksPanel.classList.add("hidden");
  taskFormPanel.classList.add("hidden");
}

roomPickerButton.addEventListener("click", () => {
  const opening = roomPicker.classList.contains("hidden");
  roomPicker.classList.toggle("hidden", !opening);
  roomPickerButton.setAttribute("aria-expanded", String(opening));
});

roomWingButton.addEventListener("click", switchRoomView);
document.querySelectorAll("[data-wing-shelf-style]").forEach(button => {
  button.addEventListener("click", () => setWingShelfStyle(button.dataset.wingShelfStyle));
});
document.querySelector("#closeWingDuckPicker").addEventListener("click", closeWingDuckPicker);
document.querySelector("#wingDuckPickerBackdrop").addEventListener("click", closeWingDuckPicker);
clearWingDuckSlot.addEventListener("click", clearSelectedWingDuckSlot);

function isHomeRoomInteractive() {
  // The mirror belongs to the room itself. If ANY screen/popup from the
  // Book is open, tapping through that screen must never launch the Closet.
  const blockingPanels = [
    inventoryPanel,
    crafterPanel,
    duckipediaPanel,
    gamesPanel,
    shopPanel,
    dailiesPanel,
    statusPanel,
    profilesPanel,
    achievementsPanel,
    gachaPanel,
    saveDataPanel,
    tasksPanel,
    taskFormPanel,
    bookPanel
  ];

  return currentRoomView === "main"
    && blockingPanels.every(panel => panel.classList.contains("hidden"))
    && closetPanel.classList.contains("hidden");
}

document.querySelector("#mirrorHotspot").addEventListener("click", () => {
  if (!isHomeRoomInteractive()) return;
  hideTinyDuckSecret();
  openCloset();
});
document.querySelector("#bookHotspot").addEventListener("click", () => {
  hideTinyDuckSecret();
  closeCloset();
  closeShopItem();
  closeDuckDetail();
  closeCraftSheet();
  shopPanel.classList.add("hidden");
  duckipediaPanel.classList.add("hidden");
  crafterPanel.classList.add("hidden");
  clearDailyTimer();
  dailiesPanel.classList.add("hidden");
  statusPanel.classList.add("hidden");
  profilesPanel.classList.add("hidden");
  achievementsPanel.classList.add("hidden");
  tasksPanel.classList.add("hidden");
  taskFormPanel.classList.add("hidden");
  bookPanel.classList.remove("hidden");
});
document.querySelector("#peepHotspot").addEventListener("click", pokePeep);
document.querySelector("#closeCloset").addEventListener("click", closeCloset);
document.querySelector("#closeBook").addEventListener("click", closePanels);

closetCategoryButton.addEventListener("click", () => {
  const opening = closetCategoryMenu.classList.contains("hidden");
  closetCategoryMenu.classList.toggle("hidden", !opening);
  closetCategoryButton.setAttribute("aria-expanded", String(opening));
});

document.querySelectorAll("[data-book-page]").forEach(button => {
  button.addEventListener("click", () => {
    const page = button.dataset.bookPage;
    if (page === "tasks") {
      openTasks();
      return;
    }
    if (page === "status") {
      openStatus();
      return;
    }
    if (page === "dailies") {
      openDailies();
      return;
    }
    if (page === "inventory") {
      openInventory();
      return;
    }
    if (page === "shop") {
      openShop();
      return;
    }
    if (page === "crafter") {
      openCrafter("ducks");
      return;
    }
    if (page === "games") {
      openGames();
      return;
    }
    if (page === "gacha") {
      openGacha();
      return;
    }
    if (page === "duckipedia") {
      openDuckipedia();
      return;
    }
    if (page === "profiles") {
      openProfiles();
      return;
    }
    if (page === "achievements") {
      openAchievements();
      return;
    }
    if (page === "save-data") {
      openSaveData();
      return;
    }
    const label = button.querySelector("span")?.textContent || "That page";
    showToast(`${label} is coming in a later step.`);
  });
});




document.querySelector("#closeSaveData").addEventListener("click", closeSaveDataToBook);

downloadSaveBackupButton.addEventListener("click", () => {
  downloadSaveBackup("save");
});

importSaveBackupButton.addEventListener("click", () => {
  saveBackupFileInput.value = "";
  saveBackupFileInput.click();
});

saveBackupFileInput.addEventListener("change", async event => {
  const file = event.target.files?.[0];
  await handleSaveBackupFile(file);
  event.target.value = "";
});

resetSaveDataButton.addEventListener("click", resetAllSaveData);

document.querySelector("#closeAchievements").addEventListener("click", closeAchievementsToBook);
document.querySelector("#closeAchievementDetail").addEventListener("click", closeAchievementDetail);
document.querySelector("#achievementDetailBackdrop").addEventListener("click", closeAchievementDetail);
document.querySelectorAll("[data-achievement-tab]").forEach(button => {
  button.addEventListener("click", () => {
    currentAchievementTab = button.dataset.achievementTab || "all";
    closeAchievementDetail();
    renderAchievements();
  });
});

document.querySelector("#closeProfiles").addEventListener("click", closeProfilesToBook);
document.querySelector("#closeProfileDetail").addEventListener("click", closeProfileDetail);
document.querySelector("#profileDetailBackdrop").addEventListener("click", closeProfileDetail);
document.querySelector("#viewBuddyCollection")?.addEventListener("click", () => { window.location.href = "duck-quest/?screen=buddies"; });
closeProfileBuddyPickerButton?.addEventListener("click", closeProfileBuddyPicker);
profileIconPickerButton?.addEventListener("click", () => {
  if (!selectedProfileCharacterId) return;
  closeProfileBorderPickers();
  const opening = profileIconPicker.classList.contains("hidden");
  profileIconPicker.classList.toggle("hidden", !opening);
  profileIconPickerButton.setAttribute("aria-expanded", String(opening));
});
profileBorderStyleButton?.addEventListener("click", () => {
  if (!selectedProfileCharacterId) return;
  closeProfileIconPicker();
  closeProfileBorderColorPicker();
  const opening = profileBorderStylePicker.classList.contains("hidden");
  profileBorderStylePicker.classList.toggle("hidden", !opening);
  profileBorderStyleButton.setAttribute("aria-expanded", String(opening));
});
profileBorderColorButton?.addEventListener("click", () => {
  if (!selectedProfileCharacterId) return;
  closeProfileIconPicker();
  closeProfileBorderStylePicker();
  const opening = profileBorderColorPicker.classList.contains("hidden");
  profileBorderColorPicker.classList.toggle("hidden", !opening);
  profileBorderColorButton.setAttribute("aria-expanded", String(opening));
});
switchProfileCharacter.addEventListener("click", () => {
  if (selectedProfileCharacterId) switchToProfileCharacter(selectedProfileCharacterId);
});

document.querySelector("#closeGames").addEventListener("click", closeGamesToBook);
openBakeryGameButton.addEventListener("click", launchBakery);
if (openDuckSortGameButton) openDuckSortGameButton.addEventListener("click", launchDuckSort);
if (openCraneGameButton) openCraneGameButton.addEventListener("click", launchCraneGame);
if (openMemoryGameButton) openMemoryGameButton.addEventListener("click", launchMemoryGame);
if (openBaoCafeGameButton) openBaoCafeGameButton.addEventListener("click", launchBaoCafe);
if (openDuckQuestGameButton) openDuckQuestGameButton.addEventListener("click", launchDuckQuestGame);

document.querySelector("#closeCrafter").addEventListener("click", closeCrafterToBook);
document.querySelector("#closeCraftSheet").addEventListener("click", closeCraftSheet);
document.querySelector("#craftSheetBackdrop").addEventListener("click", closeCraftSheet);
document.querySelectorAll("[data-crafter-tab]").forEach(button => {
  button.addEventListener("click", () => {
    currentCrafterTab = button.dataset.crafterTab;
    closeCraftSheet();
    renderCrafter();
  });
});
craftActionButton.addEventListener("click", craftSelectedTarget);

document.querySelector("#closeDuckipedia").addEventListener("click", closeDuckipediaToBook);
document.querySelector("#closeDuckDetail").addEventListener("click", closeDuckDetail);
assignDuckToOc.addEventListener("click", assignSelectedDuckToCurrentOc);
assignDuckToFloor.addEventListener("click", assignSelectedDuckToCurrentRoomFloor);
assignDuckToShelf.addEventListener("click", () => {
  if (assignDuckToShelf.classList.contains("hidden")) return;
  duckShelfPicker.classList.toggle("hidden");
  if (!duckShelfPicker.classList.contains("hidden")) renderShelfDuckPicker(selectedDuckId);
});
assignDuckToDresser.addEventListener("click", () => assignSelectedDuckToFurniturePerch("dresser"));
assignDuckToPetBed.addEventListener("click", () => assignSelectedDuckToFurniturePerch("petBed"));
document.querySelector("#duckDetailBackdrop").addEventListener("click", closeDuckDetail);
document.querySelectorAll("[data-duck-filter]").forEach(button => {
  button.addEventListener("click", () => {
    currentDuckipediaFilter = button.dataset.duckFilter;
    closeDuckDetail();
    renderDuckipedia();
  });
});

document.querySelector("#closeInventory").addEventListener("click", closeInventoryToBook);
document.querySelector("#closeInventoryItem").addEventListener("click", closeInventoryItem);
document.querySelector("#inventorySheetBackdrop").addEventListener("click", closeInventoryItem);
document.querySelectorAll("[data-inventory-tab]").forEach(button => {
  button.addEventListener("click", () => {
    currentInventoryTab = button.dataset.inventoryTab;
    closeInventoryItem();
    renderInventory();
  });
});


document.querySelector("#closeShop").addEventListener("click", event => {
  event.preventDefault();
  event.stopPropagation();
  closeShopToBook();
});
document.querySelector("#closeShop").addEventListener("pointerdown", event => {
  event.stopPropagation();
});
document.querySelector("#closeShopItem").addEventListener("click", closeShopItem);
document.querySelector("#shopSheetBackdrop").addEventListener("click", closeShopItem);
document.querySelectorAll("[data-shop-tab]").forEach(button => {
  button.addEventListener("click", () => {
    currentShopTab = button.dataset.shopTab;
    closeShopItem();
    renderShop();
  });
});
shopQtyMinus.addEventListener("click", () => changeShopQuantity(-1));
shopQtyPlus.addEventListener("click", () => changeShopQuantity(1));
shopBuyButton.addEventListener("click", buyShopItem);

document.querySelector("#closeDailies").addEventListener("click", closeDailiesToBook);
shoppingActionButton.addEventListener("click", handleShoppingAction);
paintMixActionButton.addEventListener("click", handlePaintMixingAction);
friendshipActionButton.addEventListener("click", handleFriendshipAction);
friendshipChooserBackdrop.addEventListener("click", closeFriendshipChooser);
closeFriendshipChooserButton.addEventListener("click", closeFriendshipChooser);

document.querySelector("#closeStatus").addEventListener("click", closeStatusToBook);
document.querySelector("#closeTasks").addEventListener("click", closeTasksToBook);
document.querySelector("#addTaskButton")?.addEventListener("click", event => {
  event.preventDefault();
  openTaskForm();
});
document.querySelector("#closeTaskForm").addEventListener("click", closeTaskForm);
document.querySelector("#cancelTaskForm").addEventListener("click", closeTaskForm);

todayTab.addEventListener("click", () => {
  currentTaskTab = "today";
  renderTasks();
});
tomorrowTab.addEventListener("click", () => {
  currentTaskTab = "tomorrow";
  renderTasks();
});
futureTab.addEventListener("click", () => {
  currentTaskTab = "future";
  renderTasks();
});
anytimeTab.addEventListener("click", () => {
  currentTaskTab = "anytime";
  renderTasks();
});
completedTab.addEventListener("click", () => {
  currentTaskTab = "completed";
  renderTasks();
});

taskSource?.addEventListener("change", () => {
  updateTaskSourceMode();
  if (taskSource.value === "new") requestAnimationFrame(() => taskName.focus());
});

savedTaskSelect?.addEventListener("change", () => {
  const template = selectedSavedTaskTemplate();
  deleteSavedTaskButton?.classList.toggle("hidden", !template);
  if (template) applySavedTaskTemplate(template);
});

deleteSavedTaskButton?.addEventListener("click", () => {
  const template = selectedSavedTaskTemplate();
  if (template) deleteTemplate(template.id);
});

taskConfirmNo?.addEventListener("click", closeTaskRemovalConfirm);
taskConfirmYes?.addEventListener("click", confirmTaskRemoval);
taskConfirmPanel?.addEventListener("click", event => {
  if (event.target === taskConfirmPanel) closeTaskRemovalConfirm();
});

taskRepeat.addEventListener("change", updateRepeatExtras);
taskForm.addEventListener("submit", submitTaskForm);

document.querySelectorAll('input[name="taskReward"]').forEach(input => {
  input.addEventListener("change", () => {
    const isCustom = document.querySelector('input[name="taskReward"]:checked')?.value === "custom";
    customReward.classList.toggle("hidden", !isCustom);
    if (isCustom) customReward.focus();
  });
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  if (refreshTasksForToday() && !tasksPanel.classList.contains("hidden")) renderTasks();
});

document.addEventListener("click", event => {
  if (!roomPicker.contains(event.target) && !roomPickerButton.contains(event.target)) closeRoomPicker();
  if (!closetCategoryMenu.contains(event.target) && !closetCategoryButton.contains(event.target)) {
    closetCategoryMenu.classList.add("hidden");
    closetCategoryButton.setAttribute("aria-expanded", "false");
  }
});

save.tasks = save.tasks.map(normalizeTask);
normalizeCharacterState();
resetAccidentalWardrobeUnlocksOnce();
migrateMikoNewOutfitToShopOnce();
ensureStarterWardrobeUnlocked();
const ocShopGateRepair = repairLockedOcPurchasesOnce();
const ioWardrobeRecoveredOnLoad = recoverIoPurchasedWardrobeOnce();
syncSelectedCharacterRoom();
normalizeRoomExpansion();
migrateLegacyPetBedsOnce();
migrateLegacyMainRoomDecor();
ensureFreeBookShelves();
persist();

const roomToGrowUnlockedOnLoad = evaluateRoomToGrow({ notify: false });
const honkUnlockedOnLoad = evaluateHonkOfApproval({ notify: false });
const achievementsUnlockedOnLoad = evaluateAchievements({ notify: false });

renderRoom();
renderPeep();

// V24.14: legacy saves may already have 100 Tiny Duck sightings from before
// Pile of Tiny Ducks existed. Grant it quietly without taking away any old reward.
if (Math.max(0, Number(save.tinyDuckSightings) || 0) >= TINY_DUCK_PILE_SIGHTINGS) {
  if (unlockDuck("pile-of-tiny-ducks", { notify: false, persistNow: false, skipMilestoneCheck: true, skipAchievementCheck: true })) {
    persist();
  }
}

renderRoomPicker();
renderClosetCategoryMenu();
renderRoomWingToggle();
scheduleNonCriticalWarmup(warmStartupAssets, 150);

// Level-100 character duck rewards are checked only AFTER the initial room and
// character have rendered. This keeps an unlock/migration from ever blocking
// Miko or Peep from appearing during app startup.
setTimeout(() => {
  try {
    const unlockedOnLoad = ["peep", "miko", "io", "miho", "annika", "shiyu"]
      .filter(characterId => isCharacterUnlocked(characterId))
      .filter(characterId => evaluateCharacterHappinessDuckReward(characterId, { notify: false, persistNow: false }));

    if (unlockedOnLoad.length) {
      persist();
      const characterId = unlockedOnLoad[0];
      const rewardEntry = getCharacterHappinessDuckReward(characterId);
      const characterName = CHARACTERS[characterId]?.name || characterId;
      const duckName = rewardEntry?.[1]?.name || "Special Duck";
      showToast(`${characterName} reached Happiness Level 100! ${duckName} unlocked!`);
    }
  } catch (error) {
    console.error("Level 100 duck reward check failed safely:", error);
  }
}, 300);

if (ioWardrobeRecoveredOnLoad) {
  setTimeout(() => showToast("Restored Io's purchased outfits and hairstyles! ♡"), 250);
} else if (ocShopGateRepair.refunded > 0) {
  setTimeout(() => {
    showToast(`Fixed locked-OC Shop items and refunded ${ocShopGateRepair.refunded} Pink Coins.`);
  }, 250);
} else if (achievementsUnlockedOnLoad.length) {
  setTimeout(() => {
    const count = achievementsUnlockedOnLoad.length;
    showToast(`${count} retroactive achievement${count === 1 ? "" : "s"} unlocked! Check your Trophy Case.`);
  }, 250);
} else if (honkUnlockedOnLoad) {
  setTimeout(() => showToast("Honk of Approval! Goose unlocked!"), 250);
} else if (roomToGrowUnlockedOnLoad) {
  setTimeout(() => showToast("Room to Grow! Shelf of Ducks + Wallpaper unlocked!"), 250);
}


if (window.location.hash === "#games") {
  openGames();
  history.replaceState(null, "", window.location.pathname + window.location.search);
}

// v24.186 Duckie Dash layout tweaks build.
