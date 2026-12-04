/* ==========================================================================
   Tea Day — menu items, part 1 of 2
   --------------------------------------------------------------------------
   One item per line, seven fields separated by "|":

     number | category | arabic | english | badge | description | variants

   · badge / description are optional  ->  "arabic~english" or empty
   · variants: "arabic~english~price" pairs separated by ";"  (prices in QAR)
   · lines starting with # are ignored, so you can group items freely.

   Example:
   473|tea_coffee|شاي كرك|Karak Tea|الأشهر~Signature||صغير~S~2;وسط~M~3
   ========================================================================== */
window.MenuData.chunks.push(String.raw`
01|burgers|برجر رمان|Ruman Burger|مميز~Special||عادي~Regular~26
02|burgers|برجر طازج لحم بقري|Fresh Beef Burger|||عادي~Regular~25
03|burgers|برجر مشروم|Mushroom Burger|||عادي~Regular~30
04|burgers|برجر لحم ديناميت|Dynamite Beef Burger|حار~Spicy||عادي~Regular~28
05|burgers|برجر طازج دبل لحم بقري|Fresh Beef Double Burger|||دبل~Double~32
06|mojito|موهيتو باشن فروت|Passion Fruit Mojito|||سفن أب~7UP~15;ريد بول~Red Bull~20
07|mojito|موهيتو بطيخ|Watermelon Mojito|||سفن أب~7UP~15;ريد بول~Red Bull~20
08|mojito|موهيتو أناناس|Pineapple Mojito|||سفن أب~7UP~15;ريد بول~Red Bull~20
09|mojito|موهيتو فراولة|Strawberry Mojito|||سفن أب~7UP~15;ريد بول~Red Bull~20
10|mojito|موهيتو كوكتيل|Cocktail Mojito|||سفن أب~7UP~18;ريد بول~Red Bull~25
11|mojito|موهيتو ليمون نعناع|Lemon Mint Mojito|||سفن أب~7UP~15;ريد بول~Red Bull~20
12|mojito|موهيتو تفاحة خضراء|Green Apple Mojito|||سفن أب~7UP~15;ريد بول~Red Bull~20
13|mojito|موخيتو خوخ|Peach Mojito|||سفن أب~7UP~15;ريد بول~Red Bull~20
14|mojito|موهيتو مانجو|Mango Mojito|||سفن أب~7UP~15;ريد بول~Red Bull~20
15|mojito|موهيتو توت الأزرق|Blueberry Mojito|||سفن أب~7UP~15;ريد بول~Red Bull~20
16|mojito|موهيتو بلاك بيري|Blackberry Mojito|||سفن أب~7UP~15;ريد بول~Red Bull~20
17|mojito|موهيتو رمان|Pomegranate Mojito|||سفن أب~7UP~15;ريد بول~Red Bull~20
18|mojito|موهيتو كلاسيكي|Classic Mojito|||سفن أب~7UP~15;ريد بول~Red Bull~20
19|mojito|مشروبات مع ثلج|Drinks with Ice|||عادي~Regular~5
20|mojito|صودا ليمون مع أناناس|Lemon Soda with Pineapple|||عادي~Regular~10
21|mojito|صودا ليمون مع برتقال|Lemon Soda with Orange|||عادي~Regular~10
22|mojito|صودا ليمون مع زنجبيل ونعناع|Lemon Soda with Ginger Mint|||عادي~Regular~10
23|mojito|صودا ليمون|Lemon Soda|||عادي~Regular~5
24|mojito|صودا توت الأزرق|Blueberry Soda|||عادي~Regular~12
25|mojito|ريد بول مافيا|Red Bull Mafia|||عادي~Regular~17
26|mojito|مشروبات غازية|Soft Drinks|||علبة~Can~3
27|mojito|ريد بول|Red Bull|||علبة~Can~12
28|zinger|راب زنجر سبايسي|Zinger Spicy Wrap|||عادي~Regular~20
29|zinger|زنجر عربي|Zinger Arabic|الأكثر طلباً~Popular||عادي~Regular~20
30|zinger|راب تويستر|Twister Wrap|||عادي~Regular~20
31|zinger|راب زنجر روبيان|Zinger Prawns Wrap|||عادي~Regular~22
32|zinger|كومبو زنجر|Zinger Combo|||عادي~Regular~16
33|zinger|كومبو زنجر مطافي|Mathafi Combo|||عادي~Regular~18
34|zinger|راب زنجر مطافي|Mathafi Wrap|مميز~Signature||عادي~Regular~20
35|zinger|راب زنجر|Zinger Wrap|||عادي~Regular~17
36|zinger|راب زينجر ديناميت|Zinger Dynamite Wrap|||عادي~Regular~20
37|fresh_juice|عصير بابايا|Papaya Juice|||صغير~S~8;وسط~M~12;كبير~L~16
38|fresh_juice|عصير شمام|Sweet Melon Juice|||صغير~S~7;وسط~M~12;كبير~L~16
39|fresh_juice|عصير بطيخ|Watermelon Juice|||صغير~S~7;وسط~M~12;كبير~L~16
40|fresh_juice|عصير الأفوكادو|Avocado Juice|طازج~Fresh||صغير~S~8;وسط~M~13;كبير~L~16
41|fresh_juice|عصير مانجو|Mango Juice|||صغير~S~8;وسط~M~12;كبير~L~16
42|fresh_juice|عصير عنب|Grape Juice|||صغير~S~8;وسط~M~12;كبير~L~16
43|fresh_juice|عصير تفاح|Apple Juice|||صغير~S~10;وسط~M~14;كبير~L~18
44|fresh_juice|عصير أناناس|Pineapple Juice|||صغير~S~8;وسط~M~14;كبير~L~16
45|fresh_juice|عصير موز|Banana Juice|||صغير~S~5;وسط~M~10;كبير~L~14
46|fresh_juice|عصير فراولة|Strawberry Juice|||صغير~S~7;وسط~M~12;كبير~L~16
47|fresh_juice|عصير ليمون نعناع|Lemon Mint Juice|||صغير~S~6;وسط~M~10;كبير~L~15
48|fresh_juice|عصير الجوافة|Guava Juice|||صغير~S~8;وسط~M~12;كبير~L~16
49|fresh_juice|عصير شيكو|Chikku Juice|||صغير~S~8;وسط~M~12;كبير~L~16
50|fresh_juice|عصير ليمون|Lemon Juice|||صغير~S~5;وسط~M~8;كبير~L~12
51|fresh_juice|عصير برتقال خلاط|Orange Normal|||صغير~S~6;وسط~M~10;كبير~L~13
52|fresh_juice|عصير كيوي|Kiwi Juice|||صغير~S~10;وسط~M~14;كبير~L~18
53|fresh_juice|عصير جزر|Carrot Juice|||صغير~S~10;وسط~M~14;كبير~L~18
54|fresh_juice|عصير برتقال طازج|Orange Fresh|||صغير~S~9;وسط~M~13;كبير~L~17
55|fresh_juice|عصير رمان|Pomegranate Juice|||صغير~S~10;وسط~M~14;كبير~L~18
56|zinger|زنجر عمان بطاطس برجر|Zinger Oman Chips Burger|||عادي~Regular~18
57|zinger|برجر زنجر ميجا|Mega Zinger Burger|||ميجا~Mega~22
58|zinger|برجر يوم الشاي خاص|Tea Day Sp. Burger|اختيار الشيف~Chef's special||خاص~Special~25
59|zinger|برجر مطافي|Mathafi Burger|||عادي~Regular~17
60|zinger|برجر زنجر روبيان|Zinger Prawns Burger|||عادي~Regular~20
61|zinger|برجر زنجر شيتوس|Zinger Cheetos Burger|||عادي~Regular~20
62|zinger|برجر زينجر ديناميت|Dynamite Zinger Burger|||عادي~Regular~20
63|zinger|برجر زنجر|Zinger Burger|||عادي~Regular~14
64|shakes_sweets|ميلك شيك فراولة|Strawberry Milkshake|||صغير~S~10;وسط~M~14;كبير~L~16
65|shakes_sweets|ميلك شيك فانيليا|Vanilla Milkshake|||صغير~S~10;وسط~M~14;كبير~L~16
66|shakes_sweets|ميلك شيك شوكولاتة|Chocolate Milkshake|||صغير~S~10;وسط~M~14;كبير~L~16
67|shakes_sweets|ميلك شيك مانجو|Mango Milkshake|||صغير~S~10;وسط~M~14;كبير~L~16
68|shakes_sweets|أوريو شيك|Oreo Shake|||صغير~S~13;وسط~M~16;كبير~L~20
69|shakes_sweets|لوتس شيك|Lotus Shake|||صغير~S~13;وسط~M~16;كبير~L~20
70|shakes_sweets|باونتي شيك|Bounty Shake|||صغير~S~13;وسط~M~16;كبير~L~20
71|shakes_sweets|كيندر شيك|Kinder Shake|||صغير~S~13;وسط~M~16;كبير~L~20
72|shakes_sweets|مالتيزرز شيك|Maltesers Shake|||صغير~S~13;وسط~M~16;كبير~L~20
73|shakes_sweets|شيك كيت كات|Kit Kat Shake|||صغير~S~13;وسط~M~16;كبير~L~20
74|shakes_sweets|نوتيلا شيك|Nutella Shake|||صغير~S~13;وسط~M~16;كبير~L~20
75|shakes_sweets|شيك فول سوداني|Peanut Shake|||صغير~S~13;وسط~M~16;كبير~L~20
76|shakes_sweets|جلاكسي شيك|Galaxy Shake|||صغير~S~13;وسط~M~16;كبير~L~20
77|shakes_sweets|شيك سنيكرز|Snickers Shake|||صغير~S~13;وسط~M~16;كبير~L~20
78|burgers|برجر خليج دبل|Khaleej Double Burger|||دجاج~Chicken~20;لحم بقري~Beef~20
79|burgers|برجر زنجر فيليه|Zinger Fillet Burger|||عادي~Regular~20
80|burgers|برجر مشكل|Mix Burger|||دجاج~Chicken~15;لحم بقري~Beef~15
81|burgers|برجر تندوري|Tandoori Burger|||عادي~Regular~15
82|burgers|برجر شيش طاووق|Shish Tawook Burger|||عادي~Regular~15
83|burgers|برجر خضار|Veg. Burger|||نباتي~Veg~13
84|burgers|برجر دجاج ليمون|Chicken Lemon Burger|||عادي~Regular~15
85|burgers|برجر ناجتس|Nuggets Burger|||عادي~Regular~15
86|burgers|برجر فيله|Fillet Burger|||عادي~Regular~15
87|burgers|برجر جامبو|Jumbo Burger|||دجاج~Chicken~15;لحم بقري~Beef~15
88|burgers|برجر دجاج ديناميت|Dynamite Chicken Burger|||عادي~Regular~20
89|burgers|برجر مشوي عملاق|Mega Grilled Burger|||دجاج~Chicken~22;لحم بقري~Beef~22
90|burgers|برجر دبل|Double Burger|||دجاج~Chicken~20;لحم بقري~Beef~20
91|burgers|برجر باربيكيو|BBQ Burger|||عادي~Regular~12
92|special_juice|سموذي توت أزرق|Blueberry Smoothie|||وسط~M~16;كبير~L~20
93|special_juice|سموذي أفوكادو توت أزرق|Avocado Blueberry Smoothie|||وسط~M~16;كبير~L~20
94|special_juice|سموذي بيري الشوفان|Berry Oats Smoothie|||وسط~M~16;كبير~L~20
95|special_juice|سموذي يوم الشاي خاص|Tea Day Sp. Smoothie|مميز~Signature||وسط~M~16;كبير~L~20
96|special_juice|سموذي لكزس|Lexus Smoothie|||وسط~M~16;كبير~L~20
97|special_juice|سموذي بيتر|Beater Smoothie|||وسط~M~16;كبير~L~20
98|special_juice|سموذي تاباكت|Thabakath Smoothie|||وسط~M~16;كبير~L~20
99|special_juice|سموثي كوين|Smoothie Queen|||وسط~M~16;كبير~L~20
100|special_juice|روب فراولة|Roob Strawberry|||وسط~M~16;كبير~L~20
101|special_juice|روب مانجو|Roob Mango|||وسط~M~16;كبير~L~20
102|special_juice|كوكتيل فواكي|Cocktail Fawaki|||وسط~M~16;كبير~L~20
103|wraps|راب فيلية|Fillet Wrap|||عادي~Regular~17
104|wraps|راب ناجتس|Nuggets Wrap|||عادي~Regular~17
105|wraps|راب فلافل|Falafel Wrap|||عادي~Regular~13
106|wraps|راب بيض|Egg Wrap|||عادي~Regular~13
107|wraps|راب تيكا|Tikka Wrap|||عادي~Regular~17
108|wraps|راب كفتة|Kofta Wrap|||عادي~Regular~17
109|wraps|راب خضار|Veg. Wrap|||عادي~Regular~15
110|wraps|راب نقانق|Hotdog Wrap|||عادي~Regular~15
111|special_juice|عصير كورنيش|Corniche Special Juice|||وسط~M~15;كبير~L~20
112|special_juice|عصير 50 × 50|50 x 50 Juice|||وسط~M~15;كبير~L~20
113|special_juice|عصير جالاكسي|Galaxy Special Juice|||وسط~M~15;كبير~L~20
114|special_juice|عوار قلب|Awar Qalb|الأكثر طلباً~Bestseller||وسط~M~15;كبير~L~20
115|special_juice|عصير عبود|Abood Juice|||صغير~S~10;وسط~M~14;كبير~L~18
116|special_juice|عصير عباداي|Abadi Juice|||صغير~S~10;وسط~M~14;كبير~L~18
117|special_juice|عصير كوكتيل|Cocktail Juice|||صغير~S~7;وسط~M~12;كبير~L~16
118|special_juice|عصير عيناوي|Ainawi Juice|||صغير~S~10;وسط~M~14;كبير~L~18
119|special_juice|عصير جوز الهند|Tender Coconut|||صغير~S~10;وسط~M~14;كبير~L~18
120|special_juice|عصير كمبيوتر|Computer Juice|||وسط~M~12;كبير~L~16
121|special_juice|عصير كو دي|QD Special Juice|||وسط~M~15;كبير~L~20
122|special_juice|عصير مانجو نعناع|Mango Mint Juice|||وسط~M~15;كبير~L~20
123|special_juice|عصير راسبيري|Raspberry Juice|||وسط~M~15;كبير~L~20
124|special_juice|عصير الفستق|Pistachio Juice|||وسط~M~15;كبير~L~20
125|special_juice|عصير مريم|Maryam Juice|||وسط~M~15;كبير~L~20
126|special_juice|عصير مانجو تندر|Mango Tender|||وسط~M~15;كبير~L~20
127|special_juice|ليمونادة خاصة|Special Lemonade|||وسط~M~15;كبير~L~20
128|special_juice|كرك مثلج|Iced Karak|مميز~Signature||وسط~M~15;كبير~L~20
129|special_juice|عصير كلاسيك بيري|Classic Berry|||وسط~M~15;كبير~L~20
130|wraps|راب دجاج فانتازيا|Chicken Fantasia Wrap|||عادي~Regular~20
131|wraps|راب دجاج ليمون|Chicken Lemon Wrap|||عادي~Regular~17
132|wraps|راب شيش طاووق|Shish Tawook Wrap|||عادي~Regular~18
133|wraps|راب فرانسيسكو|Francisco Wrap|||عادي~Regular~17
134|wraps|راب تندوري|Tandoori Wrap|||عادي~Regular~17
135|wraps|شاورما خاص|Shawarma Sp.|||صغير~S~8;وسط~M~12;كبير~L~14
136|wraps|راب كباب مشوي|Grilled Kebab Wrap|||عادي~Regular~20
137|wraps|راب لحم فانتازيا|Beef Fantasia Wrap|||عادي~Regular~22
138|shakes_sweets|فالودة مانجو|Mango Falooda|||وسط~M~15;كبير~L~20
139|shakes_sweets|حليب افيل|Avil Milk|||صغير~S~10;وسط~M~12;كبير~L~15
140|shakes_sweets|فالودة فراولة|Strawberry Falooda|||وسط~M~15;كبير~L~20
141|shakes_sweets|فالودة رويال|Royal Falooda|مميز~Royal||وسط~M~15;كبير~L~20
142|shakes_sweets|جلوري|Glory|||وسط~M~16;كبير~L~22
143|shakes_sweets|فالودة فانيلا|Vanilla Falooda|||وسط~M~15;كبير~L~20
144|shakes_sweets|آيس كريم مكس|Mix Ice Cream|||صغير~S~10;وسط~M~12;كبير~L~16
145|shakes_sweets|سانداي فراولة|Strawberry Sundae|||وسط~M~16;كبير~L~20
146|shakes_sweets|صحن فواكة مكس|Mix Fruit Plate|||صحن~Plate~30
147|shakes_sweets|قطع بطيخ|Watermelon Bricks|||وسط~M~10;كبير~L~18
148|shakes_sweets|قطع مانجو|Mango Bricks|||وسط~M~15;كبير~L~22
149|shakes_sweets|قطع أناناس|Pineapple Bricks|||وسط~M~15;كبير~L~22
150|shakes_sweets|قطع مكس|Mix Bricks|||وسط~M~18;كبير~L~22
151|sandwiches|كومبو بيستاسو|Pistaso Combo|||كومبو~Combo~15
152|sandwiches|كومبو تيكا|Tikka Combo|||كومبو~Combo~15
153|sandwiches|كومبو بوبس|Pops Combo|||كومبو~Combo~15
154|sandwiches|كومبو ناجتس|Nuggets Combo|||كومبو~Combo~15
155|sandwiches|كومبو نقانق|Hotdog Combo|||كومبو~Combo~15
156|sandwiches|كومبو فيلية|Fillet Combo|||كومبو~Combo~15
157|sandwiches|كومبو دجاج ليمون|Chicken Lemon Combo|||كومبو~Combo~15
158|sandwiches|كومبو شيش طاووق|Shish Tawook Combo|||كومبو~Combo~15
159|sandwiches|كومبو كفتة|Kofta Combo|||كومبو~Combo~15
160|shakes_sweets|كريب مكس|Mix Crepes|||وسط~M~20;كبير~L~34
161|shakes_sweets|كريب نوتيلا|Nutella Crepes|||عادي~Regular~15
162|shakes_sweets|كريب موز مع عسل|Banana with Honey Crepes|||عادي~Regular~15
163|shakes_sweets|كريب كيندر|Kinder Crepes|||عادي~Regular~16
164|shakes_sweets|كريب لوتس|Lotus Crepes|||عادي~Regular~15
165|shakes_sweets|كريب نوتيلا مع موز|Nutella with Banana Crepes|||عادي~Regular~18
165a|shakes_sweets|محلبية|Mahalabia|||عادي~Regular~8
165b|shakes_sweets|حلى لوتس|Lotus Dessert|||عادي~Regular~12
165c|shakes_sweets|كعكة الأحلام|Dream Cake|مميز~Popular||عادي~Regular~15
166|tea_coffee|اسبريسو سنغل|Espresso Single Shot|||سنغل~Single~8
167|tea_coffee|اسبريسو دبل|Espresso Double Shot|||دبل~Double~15
168|tea_coffee|أمريكانو حار|Hot Americano|||عادي~Regular~12
169|tea_coffee|لاتيه حار|Hot Latte|||عادي~Regular~15
170|tea_coffee|قهوة تركية|Turkish Coffee|||عادي~Regular~15
171|tea_coffee|كابتشينو كراميل حار|Hot Caramel Cappuccino|||عادي~Regular~15
172|tea_coffee|أمريكانو مثلج|Iced Americano|||وسط~M~18;كبير~L~22
173|tea_coffee|لاتيه مثلج|Iced Latte|||وسط~M~18;كبير~L~22
174|tea_coffee|سبانش لاتيه|Spanish Latte|الأكثر طلباً~Popular||وسط~M~20;كبير~L~25
175|tea_coffee|كراميل ماكياتو|Caramel Macchiato|||وسط~M~20;كبير~L~25
176|tea_coffee|كابتشينو مثلج|Iced Cappuccino|||وسط~M~18;كبير~L~22
177|tea_coffee|شاي مثلج|Iced Tea|||وسط~M~10;كبير~L~15
178|tea_coffee|ايس كراميل كابتشينو|Iced Caramel Cappuccino|||وسط~M~20;كبير~L~25
179|breakfast|وجبة إفطار صحية|Healthy Breakfast||٢ بيضة مسلوقة + ٢ خبز أسمر + خيار + برتقال طازج~2 boiled eggs + 2 brown bread + cucumber + fresh orange|وجبة~Meal~17
180|breakfast|وجبة إفطار غربية|Western Breakfast||٣ بيض عيون + ٢ خبز عربي + خيار + برتقال طازج~3 half fry + 2 Arabic bread + cucumber + fresh orange|وجبة~Meal~17
181|breakfast|وجبة إفطار اسبانية|Spanish Breakfast||أومليت إسباني + خبز أسمر + خيار + برتقال طازج~Spanish omelette + brown bread + cucumber + fresh orange|وجبة~Meal~18
182|breakfast|وجبة إفطار اسبانية مع جبن|Spanish Breakfast with Cheese||أومليت إسباني بالجبن + خبز أسمر + خيار + برتقال طازج~Cheese Spanish omelette + brown bread + cucumber + fresh orange|وجبة~Meal~18
183|breakfast|إفطار جبن خاص|Cheese Sp. Fattur||أومليت بالجبنة + ٢ خبز عربي + خيار + برتقال طازج~Cheese omelette + 2 Arabic bread + cucumber + fresh orange|وجبة~Meal~18
184|breakfast|إفطار عربي خاص|Arabic Sp. Fattur||٢ فلافل + ٢ بيضة مسلوقة + بيض عيون + خبز أسمر + خيار + برتقال طازج~2 falafel + 2 boiled eggs + half fry + brown bread + cucumber + fresh orange|وجبة~Meal~17
185|breakfast|توست بيض مقلي مع الأفوكادو|Fry Egg with Avocado Toast|||عادي~Regular~12
186|breakfast|توست بيضة مسلوق مع الأفوكادو|Boiled Egg with Avocado Toast|||عادي~Regular~12
187|breakfast|ساندويتش دجاج دايت|Diet Chicken Sandwich|||دايت~Diet~10
188|breakfast|ساندويتش بيض دايت|Diet Egg Sandwich|||دايت~Diet~8
189|breakfast|كلوب دايت|Diet Club|||بيض~Egg~13;دجاج~Chicken~15
190|breakfast|كلوب دايت سلطة|Diet Salad Club|||دايت~Diet~16
191|fresh_juice|عصير اي بي سي|ABC Healthy Juice||تفاح، جزر، شمندر غني بالفيتامينات~Refreshing blend of apple, beetroot and carrot|وسط~M~16;كبير~L~20
192|fresh_juice|علاج هانغكوور|Hangover Cure Juice||أناناس، مانجو، برتقال منعش ومجدد للطاقة~Pineapple, mango and orange — rehydrates and restores|وسط~M~16;كبير~L~20
193|fresh_juice|رافع القوة|Power Booster Juice||جزر، تفاح، برتقال، زنجبيل غني بمضادات الأكسدة~Carrot, apple, orange and ginger — antioxidant boost|وسط~M~16;كبير~L~20
194|fresh_juice|عصير سالواشن|Juice Salvation||أناناس، تفاح، زنجبيل~Pineapple, apple and ginger super boost|وسط~M~16;كبير~L~20
195|fresh_juice|أفوكادو زنجبيل صحي|Avocado Ginger Healthy||أفوكادو وزنجبيل غني بالفيتامينات والأوميغا 3~Avocado and ginger, rich in vitamins and omega-3|وسط~M~16;كبير~L~20
196|fresh_juice|خسارة الوزن|Weight Loss Juice||فراولة، تفاح، برتقال~Strawberry, apple and orange|وسط~M~16;كبير~L~20
197|fresh_juice|علاج الكبد|Liver Cure Juice||شمندر، ليمون، تفاح لتنقية الجسم~Beetroot, lemon and apple detox blend|وسط~M~16;كبير~L~20
198|fresh_juice|فيتامين لود|Vitamin Load Juice||أناناس، موز، برتقال، عنب لتقوية المناعة~Pineapple, banana, orange and grape immunity blend|وسط~M~16;كبير~L~20
199|fresh_juice|شمندر مع برتقال|Beetroot with Orange|||وسط~M~15;كبير~L~20
200|fresh_juice|عبوة برتقال طازج ١.٥ لتر|Orange Fresh Bottle 1.5 Ltr|||عبوة~Bottle~40
201|fresh_juice|عبوة برتقال خلاط ١.٥ لتر|Orange Normal Bottle 1.5 Ltr|||عبوة~Bottle~30
202|fresh_juice|عبوة عصير موز ١.٥ لتر|Banana Bottle 1.5 Ltr|||عبوة~Bottle~30
203|fresh_juice|عبوة ليمون نعناع ١.٥ لتر|Lemon Mint Bottle 1.5 Ltr|||عبوة~Bottle~30
204|fresh_juice|عبوة عصير رمان ١.٥ لتر|Pomegranate Bottle 1.5 Ltr|||عبوة~Bottle~50
205|fresh_juice|عبوة عصير بابايا ١.٥ لتر|Papaya Bottle 1.5 Ltr|||عبوة~Bottle~35
206|fresh_juice|عبوة عصير فراولة ١.٥ لتر|Strawberry Bottle 1.5 Ltr|||عبوة~Bottle~35
207|fresh_juice|عبوة عصير مانجو ١.٥ لتر|Mango Bottle 1.5 Ltr|||عبوة~Bottle~40
208|fresh_juice|عبوة عصير أناناس ١.٥ لتر|Pineapple Bottle 1.5 Ltr|||عبوة~Bottle~40
209|fresh_juice|عبوة تفاح طازج ١.٥ لتر|Apple Fresh Bottle 1.5 Ltr|||عبوة~Bottle~50
210|fresh_juice|عبوة حليب شيك تفاح ١.٥ لتر|Apple Milkshake Bottle 1.5 Ltr|||عبوة~Bottle~40
211|fresh_juice|عبوة عصير بطيخ ١.٥ لتر|Watermelon Bottle 1.5 Ltr|||عبوة~Bottle~35
212|fresh_juice|عبوة عصير أفوكادو ١.٥ لتر|Avocado Bottle 1.5 Ltr|||عبوة~Bottle~40
213|fresh_juice|عبوة عصير كوكتيل ١.٥ لتر|Cocktail Bottle 1.5 Ltr|||عبوة~Bottle~35
214|salads|سلطة سيزر|Caesar Salad|||بيض~Egg~20;دجاج~Chicken~25
215|salads|سلطة عربية|Arabic Salad|||صحن~Plate~18
216|salads|سلطة روكا|Rocca Salad|||صحن~Plate~18
217|salads|سلطة دجاج دايت|Diet Chicken Salad|||دايت~Diet~25
218|salads|سلطة دايت|Diet Salad|||دايت~Diet~25
219|salads|سلطة تونة|Tuna Salad|||صحن~Plate~18
220|salads|فتوش|Fattoush|||صحن~Plate~15
221|salads|سلطة خضراء|Green Salad|||صحن~Plate~15
222|salads|سلطة مالك|Salad Malik|||صحن~Plate~25
223|salads|سلطة تركية|Turkish Salad|||صحن~Plate~18
224|salads|سلطة فهد|Salad Fahad|||صحن~Plate~25
225|salads|سلطة مكسيكية|Mexican Salad|||صحن~Plate~20
226|salads|سلطة فلفل إسباني|Spanish Pepper Salad|||صحن~Plate~18
227|rice_pasta|برياني|Biryani|||دجاج~Chicken~14;لحم بقري~Beef~16;لحم غنم~Mutton~18
228|rice_pasta|برياني دوم كيرالا|Kerala Dum Biryani|||خاص~Special~20
229|rice_pasta|أرز مقلي دجاج|Chicken Fried Rice|||صحن~Plate~17
230|rice_pasta|أرز مقلي روبيان|Prawns Fried Rice|||صحن~Plate~20
231|rice_pasta|أرز مقلي لحم بقري|Beef Fried Rice|||صحن~Plate~18
232|rice_pasta|أرز مقلي بيض|Egg Fried Rice|||صحن~Plate~15
233|rice_pasta|أرز مقلي خضار|Veg. Fried Rice|||صحن~Plate~15
234|rice_pasta|أرز مقلي مكس|Mix Fried Rice|||صحن~Plate~22
235|rice_pasta|أرز شيزوان مقلي|Schezwan Fried Rice|||بيض أو خضار~Egg or veg~16;دجاج~Chicken~20;لحم بقري~Beef~22;روبيان~Prawns~22;مكس~Mix~25
236|rice_pasta|أرز برياني سادة|Biriyani Rice|||صحن~Plate~9
237|rice_pasta|صلصة إضافية|Extra Dip|||علبة~Cup~2
238|rice_pasta|أرز أبيض|White Rice|||صحن~Plate~8
239|rice_pasta|معكرونة دجاج|Chicken Noodles|||صحن~Plate~18
240|rice_pasta|معكرونة مكس|Mix Noodles|||صحن~Plate~22
241|rice_pasta|معكرونة لحم بقري|Beef Noodles|||صحن~Plate~17
242|rice_pasta|معكرونة روبيان|Prawns Noodles|||صحن~Plate~20
243|rice_pasta|معكرونة خضار|Veg. Noodles|||صحن~Plate~15
244|rice_pasta|معكرونة بيض|Egg Noodles|||صحن~Plate~15
245|rice_pasta|نودلز شيزوان دجاج|Schezwan Chicken Noodles|||صحن~Plate~20
246|rice_pasta|نودلز شيزوان روبيان|Schezwan Prawns Noodles|||صحن~Plate~22
247|rice_pasta|نودلز شيزوان لحم بقري|Schezwan Beef Noodles|||صحن~Plate~22
248|rice_pasta|نودلز شيزوان بيض|Schezwan Egg Noodles|||صحن~Plate~16
249|rice_pasta|نودلز شيزوان خضار|Schezwan Veg. Noodles|||صحن~Plate~16
250|rice_pasta|نودلز شيزوان مكس|Schezwan Mix Noodles|||صحن~Plate~25
251|appetizers|شوربة حارة وحامضة|Hot N Sour Soup|||وعاء~Bowl~10
252|appetizers|شوربة خضار|Veg. Soup|||وعاء~Bowl~10
253|appetizers|شوربة دجاج|Chicken Soup|||وعاء~Bowl~10
254|appetizers|شوربة معكرونة|Noodles Soup|||وعاء~Bowl~12
255|appetizers|شوربة روبيان|Prawns Soup|||وعاء~Bowl~15
256|appetizers|شوربة دجاج وذرة|Chicken Corn Soup|||وعاء~Bowl~12
257|appetizers|شوربة فطر|Mushroom Soup|||وعاء~Bowl~12
258|rice_pasta|باستا خضار صوص أبيض|White Sauce Veg. Pasta|||صحن~Plate~20
259|rice_pasta|باستا دجاج صوص أبيض|White Sauce Chicken Pasta|||صحن~Plate~25
260|rice_pasta|باستا مشكل صوص أبيض|White Sauce Mix Pasta|||صحن~Plate~28
261|rice_pasta|باستا نقانق صوص أبيض|White Sauce Hotdog Pasta|||صحن~Plate~24
262|rice_pasta|باستا خضار صوص أحمر|Red Sauce Veg. Pasta|||صحن~Plate~22
263|rice_pasta|باستا دجاج صوص أحمر|Red Sauce Chicken Pasta|||صحن~Plate~28
264|rice_pasta|باستا مشكل صوص أحمر|Red Sauce Mix Pasta|||صحن~Plate~35
265|rice_pasta|باستا نقانق صوص أحمر|Red Sauce Hotdog Pasta|||صحن~Plate~28
`);
