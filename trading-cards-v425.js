// Duckie Days v24.425 — seven new Fabled cards
(function(){
  "use strict";
  const TC=window.DuckieTradingCards;
  if(!TC) return;

  const cards=[
    ["linnae","Linnae"],
    ["suika","Suika"],
    ["hime","Hime"],
    ["ouji","Ouji"],
    ["chiffon","Chiffon"],
    ["queenie","Queenie"],
    ["pecha","Pecha"]
  ];

  cards.forEach(([id,name],index)=>{
    const cardId=`f-${id}`;
    if(TC.byId[cardId]) return;
    const card={
      id:cardId,
      name,
      art:`trading-cards/fabled/F-${id}.png`,
      rarity:"fabled",
      number:`F-${String(index+24).padStart(3,"0")}`,
      category:"Fabled",
      hint:"Find this Fabled card in a Card Pack or as a very rare Daily Shop offer."
    };
    TC.cards.push(card);
    TC.byId[card.id]=card;
  });

  window.DUCKIE_TRADING_CARDS_V425="24.425";
})();
