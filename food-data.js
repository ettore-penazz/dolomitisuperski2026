/* DolomitiSupersk.ai 2026 — food data.
   Quantities are per person. "*name" = basic pantry item (not bought per dinner).
   Format: id|Name|cuisine|course (m main, s side, d dessert)|veg flag|ingredients separated by ";" as "name qty unit" (unit g, ml or pc). */
window.FOOD = {
HOUSES: [
  {id: "ettore", name: "Casa Ettore", people: ["Ettore", "Maria", "Juliette", "Martin"]},
  {id: "franch", name: "Casa Franchouillards", people: ["François", "Si", "Hadrien", "Laurent", "Anne-Laure", "Matthieu", "Trang"]},
  {id: "near", name: "Casa vicino Ettore", people: ["Khanh Linh", "Julien"]}
],
BREAKFAST_DAYS: ["2026-12-28","2026-12-29","2026-12-30","2026-12-31","2027-01-01","2027-01-02","2027-01-03"],
NIGHTS: [
  {date: "2026-12-27", locked: "Pizzeria Fursil, all together. No cooking tonight."},
  {date: "2026-12-28"}, {date: "2026-12-29"}, {date: "2026-12-30"},
  {date: "2026-12-31", locked: "New Year’s Eve cenone: everybody joins in."},
  {date: "2027-01-01"}, {date: "2027-01-02"}
],
/* Breakfast: [id, name, group, qty per person per day, unit, pack size, pack label] */
BREAKFAST: [
  ["croissant","Croissants","Sweet",1,"pc",6,"pack of 6"],
  ["rusks","Rusks (fette biscottate)","Sweet",25,"g",300,"300 g pack"],
  ["biscuits","Biscuits","Sweet",30,"g",350,"350 g pack"],
  ["cereals","Cereals","Sweet",35,"g",375,"375 g box"],
  ["granola","Muesli / granola","Sweet",40,"g",500,"500 g pack"],
  ["yogurt","Yogurt","Sweet",1,"pc",4,"pack of 4 pots"],
  ["jam","Jam","Sweet",15,"g",340,"340 g jar"],
  ["nutella","Nutella","Sweet",12,"g",400,"400 g jar"],
  ["honey","Honey","Sweet",12,"g",250,"250 g jar"],
  ["butter","Butter","Sweet",8,"g",250,"250 g block"],
  ["panettone","Panettone / pandoro","Sweet",70,"g",750,"750 g cake"],
  ["pancake","Pancake mix","Sweet",50,"g",400,"400 g pack"],
  ["bread","Bread","Savory",80,"g",500,"500 g loaf"],
  ["eggs","Eggs","Savory",1.5,"pc",6,"box of 6"],
  ["ham","Cooked ham","Savory",35,"g",120,"120 g pack"],
  ["crudo","Prosciutto crudo","Savory",25,"g",80,"80 g pack"],
  ["speck","Speck","Savory",25,"g",100,"100 g pack"],
  ["cheese","Sliced cheese","Savory",35,"g",150,"150 g pack"],
  ["creamcheese","Cream cheese","Savory",20,"g",150,"150 g tub"],
  ["salmon","Smoked salmon","Savory",30,"g",100,"100 g pack"],
  ["avocado","Avocado","Savory",0.5,"pc",1,"each"],
  ["tomato","Tomatoes","Savory",1,"pc",1,"each"],
  ["banana","Bananas","Fruit",1,"pc",1,"each"],
  ["apple","Apples","Fruit",1,"pc",1,"each"],
  ["clementine","Clementines","Fruit",2,"pc",1,"each"],
  ["kiwi","Kiwis","Fruit",1,"pc",1,"each"],
  ["orange","Oranges","Fruit",1,"pc",1,"each"],
  ["pear","Pears","Fruit",1,"pc",1,"each"],
  ["kaki","Persimmons (kaki)","Fruit",0.5,"pc",1,"each"],
  ["pomegranate","Pomegranates","Fruit",0.2,"pc",1,"each"],
  ["grapes","Grapes","Fruit",80,"g",500,"500 g bunch"],
  ["pineapple","Pineapple","Fruit",0.1,"pc",1,"each"],
  ["berries","Mixed berries","Fruit",40,"g",125,"125 g punnet"],
  ["lemon","Lemons","Fruit",0.2,"pc",1,"each"],
  ["driedfruit","Dried fruit and nuts","Fruit",20,"g",200,"200 g bag"],
  ["coffee","Ground coffee","Drinks",14,"g",250,"250 g pack"],
  ["tea","Tea","Drinks",2,"pc",20,"box of 20 bags"],
  ["chocolate","Hot chocolate","Drinks",20,"g",500,"500 g tin"],
  ["milk","Milk","Drinks",220,"ml",1000,"1 L carton"],
  ["plantmilk","Plant milk (oat / soy)","Drinks",220,"ml",1000,"1 L carton"],
  ["juice","Orange juice","Drinks",180,"ml",1000,"1 L carton"]
],
SOMETIMES: 0.35,
DIETS: ["Vegetarian","No pork","No fish / seafood","Gluten-free","Lactose-free"],
PANTRY: [
  ["Extra virgin olive oil","1 L"],["Sunflower / seed oil","1 L"],["Fine salt","1 kg"],["Coarse salt","1 kg"],
  ["Black pepper","1 grinder"],["Sugar","1 kg"],["Flour","1 kg"],["White wine vinegar","1 bottle"],
  ["Balsamic vinegar","1 bottle"],["Paper towels","1 pack"],["Washing-up liquid","1 bottle"],["Sponges","1 pack"],
  ["Bin bags","1 roll"],["Aluminium foil","1 roll"],["Cling film","1 roll"]
],
CUISINES: {it: "Italian", fr: "French", cn: "Chinese", vn: "Vietnamese"},
RECIPES: `
it-carbonara|Spaghetti alla carbonara|it|m||spaghetti 110g;guanciale 50g;eggs 1.5pc;pecorino romano 30g;*black pepper;*salt
it-amatriciana|Bucatini all’amatriciana|it|m||bucatini 110g;guanciale 50g;peeled tomatoes 150g;pecorino romano 25g;*olive oil;*salt
it-lasagne|Lasagne alla bolognese|it|m||lasagne sheets 80g;minced beef 80g;minced pork 40g;tomato passata 120ml;milk 150ml;butter 20g;parmigiano 30g;onions 0.25pc;carrots 0.25pc;celery 0.25pc;red wine 20ml;*flour;*olive oil;*salt
it-risotto|Risotto ai funghi porcini|it|m|v|carnaroli rice 90g;dried porcini 10g;mushrooms 80g;onions 0.25pc;butter 15g;parmigiano 25g;white wine 25ml;vegetable stock cubes 0.25pc;*olive oil;*salt
it-polenta|Polenta con spezzatino|it|m||polenta (cornmeal) 100g;beef stew meat 180g;onions 0.3pc;carrots 0.3pc;tomato passata 80ml;red wine 50ml;beef stock cubes 0.25pc;*flour;*olive oil;*salt
it-canederli|Canederli in brodo|it|m||stale bread 80g;speck 40g;eggs 0.75pc;milk 60ml;parsley 3g;chives 2g;beef stock cubes 0.5pc;butter 10g;parmigiano 10g;*flour;*salt
it-pesto|Trofie al pesto genovese|it|m|v|trofie 110g;fresh pesto 50g;potatoes 60g;green beans 50g;parmigiano 15g;*salt
it-arrabbiata|Penne all’arrabbiata|it|m|v|penne 110g;peeled tomatoes 150g;garlic cloves 1pc;chillies 0.25pc;parsley 3g;*olive oil;*salt
it-parmigiana|Parmigiana di melanzane|it|m|v|aubergines 300g;tomato passata 150ml;mozzarella 80g;parmigiano 30g;basil 3g;*seed oil;*flour;*salt
it-pizzoccheri|Pizzoccheri della Valtellina|it|m|v|pizzoccheri 100g;potatoes 100g;savoy cabbage 100g;valtellina casera cheese 60g;butter 30g;garlic cloves 0.5pc;sage 1g;parmigiano 15g;*salt
it-patate|Patate al forno|it|s|v|potatoes 250g;rosemary 1g;garlic cloves 0.5pc;*olive oil;*salt
it-insalata|Insalata mista|it|s|v|mixed salad leaves 60g;tomatoes 80g;carrots 0.3pc;*olive oil;*white wine vinegar;*salt
it-grigliate|Verdure grigliate|it|s|v|courgettes 120g;aubergines 100g;peppers 0.5pc;*olive oil;*salt
it-spinaci|Spinaci saltati|it|s|v|spinach 200g;garlic cloves 0.5pc;*olive oil;*salt
it-funghi|Funghi trifolati|it|s|v|mushrooms 150g;garlic cloves 0.5pc;parsley 3g;*olive oil;*salt
fr-bourguignon|Bœuf bourguignon|fr|m||beef chuck 220g;smoked bacon lardons 40g;red wine 150ml;mushrooms 60g;small onions 60g;carrots 0.5pc;garlic cloves 0.5pc;tomato paste 10g;beef stock cubes 0.25pc;thyme 1g;bay leaves 0.3pc;butter 10g;*flour;*salt;*black pepper
fr-tartiflette|Tartiflette|fr|m||potatoes 300g;reblochon 110g;smoked bacon lardons 60g;onions 0.4pc;crème fraîche 40ml;white wine 30ml;*salt;*black pepper
fr-raclette|Raclette|fr|m||raclette cheese 200g;potatoes 250g;cured meats (ham, coppa, salami) 120g;gherkins 30g;pickled onions 20g
fr-fondue|Fondue savoyarde|fr|m|v|comté 100g;beaufort 70g;emmental 70g;dry white wine 100ml;baguette 150g;garlic cloves 0.5pc;kirsch 10ml;cornstarch 5g
fr-blanquette|Blanquette de veau|fr|m||veal shoulder 220g;carrots 0.5pc;onions 0.3pc;mushrooms 60g;crème fraîche 50ml;eggs 0.25pc;lemons 0.15pc;butter 15g;rice 70g;chicken stock cubes 0.3pc;*flour;*salt
fr-coqauvin|Coq au vin|fr|m||chicken legs 300g;smoked bacon lardons 40g;red wine 150ml;mushrooms 60g;small onions 50g;carrots 0.3pc;garlic cloves 0.5pc;thyme 1g;butter 10g;*flour;*salt
fr-quiche|Quiche lorraine|fr|m||shortcrust pastry rolls 0.17pc;smoked bacon lardons 50g;eggs 1pc;crème fraîche 60ml;milk 40ml;gruyère 25g;*salt;*black pepper
fr-parmentier|Hachis parmentier|fr|m||minced beef 150g;potatoes 250g;milk 50ml;butter 20g;onions 0.3pc;gruyère 25g;*salt;*black pepper
fr-oignon|Soupe à l’oignon gratinée|fr|m||onions 250g;beef stock cubes 0.5pc;dry white wine 40ml;baguette 60g;gruyère 50g;butter 15g;*flour;*salt
fr-poulet|Poulet rôti aux herbes|fr|m||whole chickens 0.25pc;butter 15g;garlic cloves 1pc;thyme 1g;lemons 0.25pc;*salt;*black pepper
fr-gratin|Gratin dauphinois|fr|s|v|potatoes 250g;milk 100ml;single cream 80ml;garlic cloves 0.5pc;butter 5g;*salt
fr-ratatouille|Ratatouille|fr|s|v|aubergines 100g;courgettes 100g;peppers 0.5pc;tomatoes 120g;onions 0.3pc;garlic cloves 0.5pc;thyme 1g;*olive oil;*salt
fr-haricots|Haricots verts au beurre|fr|s|v|green beans 180g;butter 10g;shallots 0.25pc;*salt
fr-salade|Salade verte, vinaigrette|fr|s|v|lettuce 0.25pc;dijon mustard 5g;shallots 0.15pc;*olive oil;*white wine vinegar;*salt
fr-puree|Purée de pommes de terre|fr|s|v|potatoes 250g;milk 70ml;butter 25g;*salt
cn-mapo|Mapo tofu 麻婆豆腐|cn|m||silken tofu 200g;minced pork 60g;doubanjiang (chilli bean paste) 15g;fermented black beans 5g;sichuan peppercorns 1g;spring onions 1pc;garlic cloves 1pc;ginger 5g;cornstarch 5g;light soy sauce 10ml;*seed oil
cn-kungpao|Kung pao chicken 宫保鸡丁|cn|m||chicken breast 180g;roasted peanuts 25g;dried chillies 2pc;sichuan peppercorns 1g;spring onions 1pc;garlic cloves 1pc;ginger 5g;light soy sauce 15ml;chinkiang black vinegar 10ml;cornstarch 5g;*sugar;*seed oil
cn-gulaorou|Sweet and sour pork 咕噜肉|cn|m||pork shoulder 180g;pineapple 60g;peppers 0.5pc;onions 0.25pc;ketchup 20g;rice vinegar 15ml;cornstarch 20g;eggs 0.25pc;*sugar;*seed oil;*salt
cn-hongshao|Red-braised pork belly 红烧肉|cn|m||pork belly 200g;shaoxing wine 20ml;light soy sauce 10ml;dark soy sauce 10ml;rock sugar 15g;ginger 6g;spring onions 1pc;star anise 0.3pc;*seed oil
cn-friedrice|Yangzhou fried rice 扬州炒饭|cn|m||jasmine rice 100g;eggs 1pc;char siu or ham 40g;prawns 40g;frozen peas 30g;spring onions 1pc;light soy sauce 10ml;*seed oil;*salt
cn-jiaozi|Pork and cabbage dumplings 饺子|cn|m||dumpling wrappers 12pc;minced pork 100g;napa cabbage 80g;ginger 4g;spring onions 1pc;light soy sauce 10ml;sesame oil 3ml;chinkiang black vinegar 15ml;*salt
cn-beefbroc|Beef with broccoli 西兰花牛肉|cn|m||beef flank 160g;broccoli 150g;oyster sauce 15ml;light soy sauce 10ml;garlic cloves 1pc;ginger 4g;cornstarch 5g;*sugar;*seed oil
cn-dandan|Dan dan noodles 担担面|cn|m||wheat noodles 110g;minced pork 70g;chinese sesame paste 20g;chilli oil 10ml;light soy sauce 10ml;chinkiang black vinegar 5ml;sichuan peppercorns 1g;pak choi 60g;spring onions 0.5pc;roasted peanuts 10g;*sugar
cn-chowmein|Chicken chow mein 鸡肉炒面|cn|m||egg noodles 110g;chicken breast 100g;beansprouts 60g;carrots 0.3pc;white cabbage 60g;spring onions 1pc;oyster sauce 15ml;light soy sauce 10ml;*seed oil
cn-fish|Steamed fish with ginger and scallion 清蒸鱼|cn|m||sea bass fillets 200g;ginger 8g;spring onions 1.5pc;light soy sauce 15ml;shaoxing wine 10ml;*seed oil;*sugar
cn-rice|Steamed jasmine rice 米饭|cn|s|v|jasmine rice 90g
cn-bokchoy|Garlic bok choy 蒜蓉青菜|cn|s|v|bok choy 180g;garlic cloves 1pc;light soy sauce 5ml;*seed oil;*salt
cn-cucumber|Smashed cucumber salad 拍黄瓜|cn|s|v|cucumbers 0.5pc;garlic cloves 1pc;chinkiang black vinegar 10ml;light soy sauce 5ml;sesame oil 3ml;chilli oil 3ml;*sugar
cn-tomatoegg|Tomato and egg stir-fry 番茄炒蛋|cn|s|v|tomatoes 150g;eggs 1.5pc;spring onions 0.5pc;*sugar;*seed oil;*salt
cn-greenbeans|Dry-fried green beans 干煸四季豆|cn|s||green beans 150g;minced pork 30g;garlic cloves 1pc;dried chillies 1pc;sichuan peppercorns 0.5g;light soy sauce 5ml;*seed oil
vn-pho|Phở bò|vn|m||flat rice noodles (bánh phở) 100g;beef bones 300g;beef sirloin 100g;onions 0.5pc;ginger 15g;star anise 1pc;cinnamon sticks 0.25pc;whole cloves 1pc;fish sauce 15ml;rock sugar 5g;beansprouts 50g;thai basil 4g;coriander 4g;limes 0.25pc;spring onions 1pc;hoisin sauce 10ml;sriracha 5ml
vn-buncha|Bún chả|vn|m||minced pork 100g;pork belly 80g;rice vermicelli 90g;fish sauce 25ml;limes 0.25pc;garlic cloves 1pc;shallots 0.5pc;lettuce 0.15pc;mint and perilla 5g;carrots 0.25pc;rice vinegar 10ml;*sugar
vn-banhxeo|Bánh xèo|vn|m||rice flour 70g;turmeric 1g;coconut milk 60ml;pork belly 60g;prawns 60g;beansprouts 50g;spring onions 0.5pc;lettuce 0.15pc;mint 4g;fish sauce 20ml;limes 0.2pc;garlic cloves 0.5pc;*sugar;*seed oil
vn-goicuon|Gỏi cuốn (fresh spring rolls)|vn|m||rice paper sheets 4pc;rice vermicelli 40g;prawns 70g;pork belly 50g;lettuce 0.15pc;mint 4g;thai basil 3g;hoisin sauce 20ml;peanut butter 10g;roasted peanuts 10g
vn-boluclac|Bò lúc lắc (shaking beef)|vn|m||beef sirloin 200g;red onions 0.3pc;peppers 0.3pc;watercress 40g;tomatoes 60g;garlic cloves 1pc;oyster sauce 15ml;light soy sauce 10ml;fish sauce 5ml;butter 10g;limes 0.25pc;*sugar;*black pepper;*seed oil
vn-cakho|Cá kho tộ (caramelised fish)|vn|m||catfish or firm white fish steaks 200g;fish sauce 20ml;shallots 0.5pc;garlic cloves 1pc;coconut water 80ml;chillies 0.25pc;spring onions 0.5pc;*sugar;*black pepper
vn-thitkho|Thịt kho trứng (braised pork and eggs)|vn|m||pork belly 200g;eggs 1.5pc;coconut water 150ml;fish sauce 20ml;shallots 0.5pc;garlic cloves 1pc;*sugar;*black pepper
vn-bunbohue|Bún bò Huế|vn|m||thick rice vermicelli 100g;beef shank 120g;pork knuckle 100g;lemongrass stalks 1pc;fermented shrimp paste (mắm ruốc) 5g;annatto chilli oil 5ml;fish sauce 15ml;onions 0.3pc;beansprouts 40g;limes 0.25pc;mint and thai basil 5g;*sugar
vn-comga|Cơm gà Hội An (chicken rice)|vn|m||whole chickens 0.25pc;jasmine rice 100g;turmeric 1g;garlic cloves 1pc;shallots 0.3pc;ginger 5g;vietnamese coriander (rau răm) 4g;onions 0.25pc;limes 0.2pc;fish sauce 10ml;chillies 0.25pc
vn-chagio|Bún chả giò (fried spring rolls on noodles)|vn|m||spring roll wrappers 4pc;minced pork 80g;prawns 30g;dried wood ear mushrooms 3g;glass noodles 10g;carrots 0.2pc;eggs 0.25pc;rice vermicelli 70g;lettuce 0.15pc;mint 4g;fish sauce 20ml;limes 0.2pc;*sugar;*seed oil
vn-raumuong|Rau muống xào tỏi (garlic morning glory)|vn|s||water spinach (rau muống) 180g;garlic cloves 1.5pc;fish sauce 8ml;*seed oil
vn-goiga|Gỏi gà bắp cải (chicken and cabbage salad)|vn|s||chicken breast 70g;white cabbage 100g;carrots 0.25pc;red onions 0.2pc;vietnamese coriander (rau răm) 4g;roasted peanuts 10g;fish sauce 15ml;limes 0.25pc;*sugar
vn-canhchua|Canh chua (sweet and sour fish soup)|vn|s||firm white fish 80g;pineapple 40g;tomatoes 60g;beansprouts 40g;tamarind paste 10g;fish sauce 10ml;thai basil and coriander 3g;*sugar
vn-duachua|Đồ chua (pickled carrot and daikon)|vn|s|v|carrots 0.3pc;daikon radish 80g;rice vinegar 20ml;*sugar;*salt
vn-com|Cơm trắng (steamed jasmine rice)|vn|s|v|jasmine rice 90g
it-tiramisu-ettore|Tiramisù à la Ettore (with pavesini)|it|d|v|mascarpone 60g;eggs 0.6pc;pavesini biscuits 25g;ground coffee 6g;unsweetened cocoa powder 3g;*sugar
it-tiramisu-francois|Tiramisù à la François (with speculoos)|it|d|v|mascarpone 60g;eggs 0.6pc;speculoos biscuits 30g;ground coffee 6g;unsweetened cocoa powder 3g;*sugar
it-pannacotta|Panna cotta ai frutti di bosco|it|d||fresh cream 120ml;gelatine sheets 0.4pc;vanilla pods 0.1pc;mixed berries 40g;*sugar
it-strudel|Strudel di mele|it|d|v|puff pastry rolls 0.12pc;apples 0.6pc;raisins 10g;pine nuts 5g;breadcrumbs 8g;butter 10g;cinnamon 0.5g;*sugar
it-panettone|Panettone con crema al mascarpone|it|d|v|panettone 100g;mascarpone 40g;eggs 0.25pc;*sugar
it-salame|Salame di cioccolato|it|d|v|dark chocolate 25g;dry biscuits 25g;butter 15g;eggs 0.2pc;unsweetened cocoa powder 3g;*sugar
fr-mousse|Mousse au chocolat|fr|d|v|dark chocolate 50g;eggs 1pc;*sugar
fr-brulee|Crème brûlée|fr|d|v|single cream 100ml;eggs 1pc;vanilla pods 0.1pc;*sugar
fr-tatin|Tarte Tatin|fr|d|v|puff pastry rolls 0.13pc;apples 1pc;butter 15g;crème fraîche 20ml;*sugar
fr-crepes|Crêpes|fr|d|v|milk 100ml;eggs 0.5pc;butter 8g;nutella 25g;*flour;*sugar
fr-ile|Île flottante|fr|d|v|milk 150ml;eggs 1pc;vanilla pods 0.1pc;*sugar
fr-galette|Galette des rois|fr|d|v|puff pastry rolls 0.25pc;ground almonds 25g;butter 12g;eggs 0.4pc;*sugar
cn-tangyuan|Tangyuan, black sesame rice balls 汤圆|cn|d|v|glutinous rice flour 50g;black sesame paste 20g;ginger 3g;*sugar
cn-mango|Mango pudding 芒果布丁|cn|d||mangoes 0.4pc;evaporated milk 50ml;gelatine sheets 0.4pc;*sugar
cn-eggtart|Egg tarts 蛋挞|cn|d|v|puff pastry rolls 0.1pc;eggs 0.5pc;milk 40ml;*sugar
cn-redbean|Red bean soup 红豆沙|cn|d|v|adzuki beans 40g;dried tangerine peel 0.5g;*sugar
cn-sesameballs|Sesame balls 芝麻球|cn|d|v|glutinous rice flour 40g;red bean paste 30g;sesame seeds 8g;*sugar;*seed oil
vn-chebamau|Chè ba màu (three-colour dessert)|vn|d|v|mung beans 25g;adzuki beans 20g;agar agar 1g;pandan extract 1ml;coconut milk 60ml;*sugar
vn-flan|Bánh flan (caramel custard)|vn|d|v|eggs 1pc;milk 80ml;condensed milk 30g;ground coffee 3g;*sugar
vn-chechuoi|Chè chuối (banana, coconut and tapioca)|vn|d|v|bananas 1pc;coconut milk 80ml;tapioca pearls 15g;roasted peanuts 8g;*sugar
vn-suachua|Sữa chua (Vietnamese yogurt)|vn|d|v|condensed milk 40g;milk 100ml;plain yogurt 20g
vn-banhchuoi|Bánh chuối nướng (banana bread pudding)|vn|d|v|bananas 1pc;sliced white bread 30g;coconut milk 50ml;condensed milk 20g;eggs 0.3pc;butter 5g;*sugar
`
};
