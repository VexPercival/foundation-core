// Add fields to any provision: title, description, classification, penalty,
// notes, status ("Draft", "In Force", "Amended", "Repealed"), effective, related:["2.1"]
const ARTICLES = [
  {num:"I",   title:"Minor Offenses",  items:[{id:"1.1"},{id:"1.2"},{id:"1.3"}]},
  {num:"II",  title:"Moderate Offenses", items:[{id:"2.1"},{id:"2.2"}]},
  {num:"III", title:"Major Offenses",    items:[{id:"3.1"},{id:"3.2"}]}
];

// NOT SHOWN ON THE SITE. Former Articles IV and V, kept until you decide where they go.
const HELD_ARTICLES = [
  {num:"IV",  title:"Severe Offenses",   items:[{id:"4.1"},{id:"4.2"}]},
  {num:"V",   title:"Extreme Offenses",  items:[{id:"5.1"},{id:"5.2"}]}
];
