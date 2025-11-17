// Back to homepage 按钮
const backToHomeBtn = document.getElementById('backToHomeBtn');
if (backToHomeBtn) {
    backToHomeBtn.addEventListener('click', () => {
        window.location.href = 'https://www.apple.com';
    });
}

// Reset 按钮
const homeBtn = document.getElementById('homeBtn');
if (homeBtn) {
    homeBtn.addEventListener('click', () => {
        // 重置选择状态
        selectedFlavor = null;
        selectedVol = null;
        
        // 重置按钮文本
        if (flavorBtn) {
            flavorBtn.textContent = 'Flavor';
        }
        if (volBtn) {
            volBtn.textContent = 'Vol.';
        }
        
        // 重置输出框
        if (outputBox) {
            outputBox.innerHTML = '<p class="placeholder">Waiting for your input...</p>';
            outputBox.classList.remove('has-content');
        }
        
        // 重置图片展示区为默认图片
        const displayImage = document.getElementById('displayImage');
        if (displayImage) {
            displayImage.src = './酒图/游戏首页图片.jpg';
            displayImage.alt = 'Default Image';
        }
        
        // 关闭所有下拉菜单
        if (flavorDropdown) {
            flavorDropdown.classList.remove('show');
        }
        if (volDropdown) {
            volDropdown.classList.remove('show');
        }
    });
}

// Flavor 选择按钮
const flavorBtn = document.getElementById('flavorBtn');
const flavorDropdown = document.getElementById('flavorDropdown');
let selectedFlavor = null;

if (flavorBtn && flavorDropdown) {
    flavorBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        // 关闭Vol.下拉菜单
        if (volDropdown) {
            volDropdown.classList.remove('show');
        }
        // 切换Flavor下拉菜单
        flavorDropdown.classList.toggle('show');
    });
    
    // 处理Flavor选项选择
    const flavorItems = flavorDropdown.querySelectorAll('.dropdown-item');
    flavorItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            selectedFlavor = item.getAttribute('data-value');
            flavorBtn.textContent = selectedFlavor;
            flavorDropdown.classList.remove('show');
        });
    });
}

// Vol. 选择按钮
const volBtn = document.getElementById('volBtn');
const volDropdown = document.getElementById('volDropdown');
let selectedVol = null;

if (volBtn && volDropdown) {
    volBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        // 关闭Flavor下拉菜单
        if (flavorDropdown) {
            flavorDropdown.classList.remove('show');
        }
        // 切换Vol.下拉菜单
        volDropdown.classList.toggle('show');
    });
    
    // 处理Vol.选项选择
    const volItems = volDropdown.querySelectorAll('.dropdown-item');
    volItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            selectedVol = item.getAttribute('data-value');
            volBtn.textContent = selectedVol;
            volDropdown.classList.remove('show');
        });
    });
}

// 酒类数据对象
const cocktailData = {
    'Sweet-5%-15%': {
        title: 'Strawberry Daiquiri',
        description: 'The original "Daiquiri" was born in Cuban mines in the late 19th century—miners used rum, lime juice, and sugar to relieve heat. In the 1950s, American bartenders added fresh strawberries and blended it into slush, adapting to summer needs and becoming a representative of "girly sweet wine."',
        baseSpirit: '45ml White Rum (alcohol content approx. 40%)',
        ingredients: '3-4 Fresh Strawberries (about 30g, stemmed and chopped), 10ml Fresh Lime Juice, 15ml Simple Syrup, 100g Crushed Ice',
        utensils: 'Blender, Frozen Daiquiri Glass',
        preparationSteps: [
            'Add strawberry pieces, rum, lime juice, syrup, and crushed ice to the blender, blend until smooth and slushy.',
            'Pour into a frozen glass; garnish with half a strawberry + mint leaves.'
        ],
        flavorCharacteristics: 'Rich strawberry sweetness, balanced by lime juice\'s tartness. Icy slush texture—ideal for summer, a "girly sweet wine."',
        alcoholContent: 'Approx. 12%-14% (significantly diluted by slush)',
        palatabilityLabel: 'Beginner-Friendly (rich sweet aroma, icy texture, weak alcohol taste, like dessert slush, no pressure for beginners)'
    },
    'Sweet-15%-30%': {
        title: 'Alexander',
        description: 'Created in 1915 to commemorate the victory of British King Edward VII\'s racehorse "Alexander." Initially made with gin, brandy later became the mainstream for a more luxurious taste. Popular in Parisian social circles in the 1920s, its creamy sweetness made it a staple post-dinner liqueur or ladies\' cocktail.',
        baseSpirit: '30ml Cognac Brandy (alcohol content approx. 40%)',
        ingredients: '15ml Crème de Cacao (alcohol content approx. 20%), 15ml Fresh Cream, Ice Cubes, Nutmeg (a pinch for garnish)',
        utensils: 'Shaker, Cocktail Glass',
        preparationSteps: [
            'Add brandy, Crème de Cacao, fresh cream, and ice to the shaker; shake vigorously for 15 seconds.',
            'Chill the Cocktail Glass in advance and strain the liquor into it.',
            'Sprinkle a pinch of nutmeg on top for garnish.'
        ],
        flavorCharacteristics: 'Brandy\'s fruit flavor blends with Crème de Cacao\'s chocolate sweetness. Fresh cream adds silkiness—rich, sweet, and creamy, like "alcoholic chocolate milkshake."',
        alcoholContent: 'Approx. 22%-24%',
        palatabilityLabel: 'Enthusiast-Level (medium alcohol content, sweet and silky, mild sharpness, suitable for lovers of sweet and creamy tastes)'
    },
    'Sweet-30%-45%': {
        title: 'Zombie',
        description: 'Invented in 1934 by American bartender Donn Beach for a "lethargic hungover customer." Using three runs for a strong alcohol kick, blended with juice and syrup to mask the sharpness, the customer perked up and joked, "Like a resurrected zombie"—the name stuck. Due to its high alcohol content, early bars limited customers to one drink.',
        baseSpirit: '20ml White Rum + 20ml Gold Rum + 20ml Dark Rum (each approx. 40% alcohol)',
        ingredients: '15ml Fresh Lime Juice, 15ml Fresh Orange Juice, 20ml Simple Syrup, 5ml Grenadine Syrup, 150g Crushed Ice, Mint Leaves (for garnish)',
        utensils: 'Blender, Hurricane Glass',
        preparationSteps: [
            'Add all base spirits, juices, syrups, and crushed ice to the blender; blend for 10 seconds until slushy.',
            'Fill the Hurricane Glass with crushed ice, pour in the liquor; drizzle a circle of grenadine on top. Garnish with mint leaves + a straw.'
        ],
        flavorCharacteristics: 'Sweet with a hint of sourness. Three rums\' sharpness is balanced by juice—mild on the palate but with a strong kick. Named for its "intoxicating effect," suitable for those who enjoy sweet and strong drinks.',
        alcoholContent: 'Approx. 30%-34%',
        palatabilityLabel: 'Connoisseur-Level (mild on the palate but high in alcohol with a strong kick; requires drinking experience)'
    },
    'sour-5%-15%': {
        title: 'Screwdriver',
        description: 'Originating in Middle Eastern oil fields in the 1950s, American workers discovered that "vodka + orange juice" was refreshing and required no complex tools—they stirred it with a portable screwdriver, hence the name. Its ultra-simple operation and "orange soda-like" taste made it popular among blue-collar workers and young people worldwide.',
        baseSpirit: '45ml Vodka (alcohol content approx. 40%)',
        ingredients: '90ml Freshly Squeezed Orange Juice (about 1 medium orange), Ice Cubes, Orange Peel (for garnish)',
        utensils: 'Highball Glass',
        preparationSteps: [
            'Fill the Highball Glass with ice, pour in the vodka.',
            'Slowly add orange juice (avoid frothing and overflow); stir gently 1-2 times with a bar spoon.',
            'Wipe the glass rim with orange peel (to release aroma) and place it in the glass for garnish.'
        ],
        flavorCharacteristics: 'Simple sweet and sour—orange juice\'s freshness completely masks vodka\'s irritation, like "drinkable orange soda," suitable for beginners.',
        alcoholContent: 'Approx. 13%-15%',
        palatabilityLabel: 'Beginner-Friendly (low alcohol content, similar to fruit juice, almost no sharpness, easy for beginners to accept)'
    },
    'sour-15%-30%': {
        title: 'Whiskey Sour',
        description: 'First recorded in the 1862 American Bartender\'s Guide, its predecessor traces back to the 19th-century U.S. Navy—sailors mixed whiskey with lemon juice (to supplement vitamin C and prevent scurvy) and syrup, balancing the liquor\'s sharpness and refreshing the mind. Later, it evolved into a classic cocktail.',
        baseSpirit: '45ml Bourbon Whiskey (alcohol content approx. 40%-45%)',
        ingredients: '15ml Fresh Lemon Juice, 10ml Simple Syrup (or 1 sugar cube), 10ml Egg White (optional), Ice Cubes',
        utensils: 'Shaker, Old Fashioned Glass',
        preparationSteps: [
            'Add whiskey, lemon juice, syrup, and egg white (if used) to the shaker; fill half with ice and shake vigorously (about 15 seconds; shake egg white until frothy).',
            'Fill the Old-Fashioned Glass with crushed ice, strain the shaken liquor into it, and garnish with a lemon slice or orange peel.'
        ],
        flavorCharacteristics: 'The caramel aroma of whiskey perfectly balances the sourness of lemon juice. With egg white, the texture is creamy sour with a hint of sweetness, non-cloying.',
        alcoholContent: 'Approx. 22%-25%',
        palatabilityLabel: 'Beginner-Friendly (medium alcohol content, balanced sweet and sour, no strong irritation, suitable for cocktail newcomers)'
    },
    'sour-30%-45%': {
        title: 'Side Car',
        description: 'Born in Paris during World War I, it is named after British officers who rode "sidecar motorcycles" to bars. The original recipe used Cognac, Cointreau, and lemon juice; its classic ratio was finalized in the 1922 Bartender\'s Guide, becoming a variant of classic brandy sour cocktails.',
        baseSpirit: '45ml Cognac Brandy (alcohol content approx. 40%)',
        ingredients: '15ml Cointreau (alcohol content approx. 40%), 15ml Fresh Lemon Juice, Granulated Sugar (for rim garnish), Ice Cubes',
        utensils: 'Shaker, Cocktail Glass',
        preparationSteps: [
            'Moisten the Cocktail Glass rim with lemon juice; dip in granulated sugar to form a sugar rim.',
            'Add brandy, Cointreau, lemon juice, and ice to the shaker; shake vigorously for 15 seconds.',
            'Strain the liquor into the sugar-rimmed glass and garnish with an orange twist.'
        ],
        flavorCharacteristics: 'Brandy\'s mellow fruit flavor blends with Cointreau\'s orange aroma. Lemon juice adds bright sourness; the sugar rim balances sweet and sour—fresh, clean, and moderately sharp.',
        alcoholContent: 'Approx. 30%-32%',
        palatabilityLabel: 'Connoisseur-Level (medium-high alcohol content, overlapping sharpness of brandy and Cointreau, requiring acceptance, suitable for experienced drinkers)'
    },
    'bitter-5%-15%': {
        title: 'Irish Coffee',
        description: 'Born in 1943 at Shannon Airport, Ireland. Flights were delayed by blizzards, so bartender Joe Sheridan mixed "hot coffee + Irish whiskey" with cream to warm frozen passengers. Later, an American journalist brought it back to New York and promoted it in bars, making it a classic winter hot drink.',
        baseSpirit: '30ml Irish Whiskey (alcohol content approx. 40%)',
        ingredients: '80ml Hot Black Coffee (unsweetened), 10ml Simple Syrup, 20ml Light Cream (chilled, not whipped), Nutmeg (a pinch)',
        utensils: 'Irish Coffee Mug (heat-resistant with handle), Bar Spoon',
        preparationSteps: [
            'Add whiskey and syrup to the mug; pour in hot coffee (fill to 80% full) and stir well.',
            'Place the back of a bar spoon against the glass rim; slowly pour in light cream (let it float on top, do not mix with coffee).',
            'Sprinkle a pinch of nutmeg on top.'
        ],
        flavorCharacteristics: 'Blends black coffee\'s bitterness, whiskey\'s sharpness, cream\'s smoothness, and syrup\'s sweetness. Warm texture—ideal for winter. Mild bitterness, a "gentle bitter drink."',
        alcoholContent: 'Approx. 10%-12%',
        palatabilityLabel: 'Beginner-Friendly (warm, balanced bitter-sweet and smooth, weak alcohol taste, suitable for coffee-loving beginners)'
    },
    'bitter-15%-30%': {
        title: 'Negroni',
        description: 'Originated in Florence, Italy, in 1919. Count Camillo Negroni, tired of the usual "gin + soda," asked the bartender to replace soda with stronger Campari and add red vermouth to balance bitterness. This "bitter-sweet" drink quickly became popular in European aristocratic circles, named after the count.',
        baseSpirit: '30ml Gin (alcohol content approx. 40%)',
        ingredients: '30ml Campari (bitter liqueur, 24% alcohol), 30ml Red Vermouth (sweet vermouth, 18% alcohol), Orange Peel (for garnish), Ice Cubes',
        utensils: 'Mixing Glass, Old Fashioned Glass / Cocktail Glass',
        preparationSteps: [
            'Add gin, Campari, and red vermouth to the mixing glass; add ice and stir for 15 seconds (to chill and dilute).',
            'Add a large ice cube to the glass; strain the liquor into it.',
            'Wipe the glass rim with orange peel and place it in the glass.'
        ],
        flavorCharacteristics: 'Campari\'s herbal bitterness, red vermouth\'s sweetness, and gin\'s juniper aroma—1:1:1 ratio achieves perfect bitter-sweet balance. Bitter first, then sweet, a "classic bitter-sweet cocktail," ideal for herbal flavor lovers.',
        alcoholContent: 'Approx. 28%-30%',
        palatabilityLabel: 'Enthusiast-Level (prominent herbal bitterness; requires adapting to bitterness to appreciate the balance, suitable for those with tasting experience)'
    },
    'bitter-30%-45%': {
        title: 'Martini (Dry)',
        description: 'Its prototype originated in 19th-century California, USA. Initially mixed with "gin + vermouth," it was named after the nearby town of Martinez. In the 20th century, bartenders gradually reduced vermouth (even just "rinsing the glass" with it) to highlight gin\'s sharpness. This "dry" style became a "spirit symbol" thanks to the 007 line: "Shaken, not stirred."',
        baseSpirit: '60ml London Dry Gin (alcohol content approx. 40%)',
        ingredients: '5ml Dry Vermouth (18% alcohol) (or just rinse the glass with vermouth), Lemon Peel / Green Olive (for garnish), Ice Cubes',
        utensils: 'Mixing Glass, Martini Glass',
        preparationSteps: [
            'Add gin and dry vermouth to the mixing glass; add ice and stir for 20 seconds (chill to approx. 5℃).',
            'Invert the Martini Glass to drain (avoid dilution); strain the liquor into it.',
            'Wipe the rim with lemon peel (squeeze a little oil on the surface) or skewer a green olive.'
        ],
        flavorCharacteristics: 'Almost no sweetness—only gin\'s intense juniper aroma and vermouth\'s mild bitterness. Alcohol content over 40%, a "pure strong bitter cocktail," suitable for seasoned drinkers.',
        alcoholContent: 'Approx. 38%-42% (higher for the rinse method)',
        palatabilityLabel: 'Connoisseur-Level (extremely high alcohol content, direct sharpness, almost no dilution, suitable only for senior spirit enthusiasts)'
    },
    'salty-5%-15%': {
        title: 'Salty Dog',
        description: 'Born in New York bars in the 1950s, a variant of the Screwdriver. Bartenders found that adding a pinch of salt to "vodka + grapefruit juice" enhanced grapefruit\'s freshness and reduced the liquor\'s sharpness. Named for the "dog-licked rim" (humorous remark), it later became a popular summer refreshing cocktail.',
        baseSpirit: '45ml Vodka (alcohol content approx. 40%)',
        ingredients: '90ml Fresh Grapefruit Juice, Coarse Sea Salt, Grapefruit Wedge (for rim), Ice Cubes',
        utensils: 'Highball Glass',
        preparationSteps: [
            'Moisten the Highball Glass rim with a grapefruit wedge; dip in coarse sea salt (salted rim).',
            'Fill the glass with ice, pour in vodka, then slowly add grapefruit juice (do not stir to retain freshness).',
            'Garnish with a grapefruit slice.'
        ],
        flavorCharacteristics: 'Fresher than Margarita—grapefruit\'s mild bitterness + salt\'s saltiness + vodka\'s mild sharpness, like "salty grapefruit soda," ultra-simple, ideal for summer.',
        alcoholContent: 'Approx. 13%-15%',
        palatabilityLabel: 'Beginner-Friendly (low alcohol content, refreshing grapefruit flavor, salt enhances taste, similar to beverage, no pressure for beginners)'
    },
    'salty-15%-30%': {
        title: 'Paloma',
        description: 'Mexico\'s "national cocktail," originating from folk culture in the 1960s. "Paloma" means "dove" in Spanish, named for its grapefruit color resembling a dove\'s feathers. Lighter than Margarita, it uses grapefruit soda instead of Cointreau, suitable for daily drinking—some even call it "more popular than cola."',
        baseSpirit: '45ml Silver Tequila (alcohol content approx. 40%)',
        ingredients: '60ml Fresh Grapefruit Juice, 5ml Lime Juice, 5ml Simple Syrup, 30ml Grapefruit Soda, Coarse Sea Salt (salted rim), Ice Cubes',
        utensils: 'Highball Glass',
        preparationSteps: [
            'Prepare a salted rim for the Highball Glass (same as Margarita), fill with ice.',
            'Add tequila, grapefruit juice, lime juice, and syrup; stir once.',
            'Top with grapefruit soda (retain bubbles), garnish with a grapefruit wedge.'
        ],
        flavorCharacteristics: 'Lighter than Margarita—bubbles add crispness, salted rim enhances grapefruit\'s freshness, tequila\'s herbal aroma doesn\'t overpower. A "refreshing salty-fresh sparkling cocktail."',
        alcoholContent: 'Approx. 18%-20%',
        palatabilityLabel: 'Beginner-Friendly (crisp bubbles, low alcohol content, salted rim and grapefruit mask sharpness, suitable for beginners)'
    },
    'salty-30%-45%': {
        title: 'Margarita',
        description: 'The most widely spread version is linked to Mexican bartender Carlos Herrera in 1948. He created an exclusive drink for a lady named Margarita: tequila (Mexico\'s national spirit) mixed with lime juice, with a salted rim (to balance tequila\'s irritation). The lady loved it, and the name stuck. Another story says it commemorates a lost lover, adding a romantic touch.',
        baseSpirit: '45ml Silver Tequila (alcohol content approx. 40%)',
        ingredients: '15ml Fresh Lime Juice, 15ml Cointreau (40% alcohol), Salt (coarse sea salt), Lime Wedge (for rim), Ice Cubes',
        utensils: 'Shaker, Margarita Glass (curved cocktail glass)',
        preparationSteps: [
            'Moisten the Margarita Glass rim with a lime wedge; invert and dip in coarse sea salt to form a salted rim.',
            'Add tequila, lime juice, Cointreau, and ice to the shaker; shake vigorously for 15 seconds.',
            'Add an ice cube to the glass (or not, to taste); strain the liquor into it and garnish with a lime slice.'
        ],
        flavorCharacteristics: 'The salted rim balances lime\'s sourness and tequila\'s sharpness. Cointreau\'s orange aroma adds layers—salty, fresh, sweet, and sour, the "most classic salty cocktail."',
        alcoholContent: 'Approx. 30%-32%',
        palatabilityLabel: 'Enthusiast-Level (balanced salty-fresh-sweet-sour, salted rim neutralizes sharpness, medium alcohol content, easy to drink, suitable for experienced drinkers)'
    },
    'spicy-5%-15%': {
        title: 'Michelada',
        description: 'Originated in Mexico in the 1950s. Two theories about its name: one from Spanish "Mi Chelada" (meaning "my iced drink"), the other to commemorate Mexican bartender Michelada. Initially, locals seasoned beer with tomato juice and hot sauce to enhance taste; it later developed a fixed recipe, becoming Mexico\'s national brunch drink, popular among young people and football fans.',
        baseSpirit: '330ml Mexican Light Beer (e.g., Corona, approx. 4.5% alcohol) + 15ml Silver Tequila (optional, for extra sharpness)',
        ingredients: '60ml Fresh Tomato Juice, 20ml Fresh Lime Juice, 3-5 Drops Tabasco Sauce (adjust to spice), 2 Drops Worcestershire Sauce, Coarse Sea Salt (rim garnish), A Pinch of Black Pepper, Ice Cubes, Lime Slice + Chili Ring (for garnish)',
        utensils: 'Highball Glass, Muddler, Salt Dish',
        preparationSteps: [
            'Moisten the Highball Glass rim with a lime slice; invert and dip in coarse sea salt to form a salted rim.',
            'Fill the glass with ice to 80% full; add tomato juice, lime juice, Tabasco sauce, and Worcestershire sauce in sequence. Stir gently with a muddler.',
            'Slowly pour beer along the glass rim (avoid overflowing bubbles); add tequila (if used) and stir gently.',
            'Sprinkle a pinch of black pepper on top, garnish with a lime slice and chili ring. Insert a straw.'
        ],
        flavorCharacteristics: 'Beer\'s crisp bubbles as the base, blended with tomato\'s sour freshness and lime\'s brightness. Tabasco sauce delivers direct "spiciness," and the salted rim neutralizes stimulation—a "salty, fresh, spicy, and crisp Mexican-style drink." Proceed with caution if you don\'t like spicy food (spiciness persists throughout).',
        alcoholContent: 'Approx. 5%-8% (approx. 8%-10% with tequila)',
        palatabilityLabel: 'Enthusiast-Level (low alcohol content but unique flavor, not suitable for beginners)'
    },
    'spicy-15%-30%': {
        title: 'Bloody Mary',
        description: 'Named after Queen Mary I of England (nicknamed "Bloody Mary"), but the drink originated in a Parisian bar in the U.S. in the 1920s. Bartender Fernand Petito mixed "vodka + tomato juice" with hot sauce and spices. Its blood-red color led customers to joke, "Like Queen Mary\'s style"—the name stuck. Later, it became a classic brunch pairing.',
        baseSpirit: '45ml Vodka (alcohol content approx. 40%)',
        ingredients: '90ml Tomato Juice, 5ml Fresh Lemon Juice, 2-3 Drops Tabasco Sauce (adjust to spice preference), 2 Drops Worcestershire Sauce, A Pinch of Black Pepper, Celery Stick (for garnish), Ice Cubes',
        utensils: 'Highball Glass, Bar Spoon',
        preparationSteps: [
            'Fill the Highball Glass with ice; add vodka, tomato juice, lemon juice, hot sauce, and Worcestershire sauce.',
            'Sprinkle a pinch of black pepper; stir well with a bar spoon.',
            'Skewer a celery stick (dip in salt if desired), garnish with a lemon slice.'
        ],
        flavorCharacteristics: 'Tomato\'s sour freshness + hot sauce\'s spiciness + vodka\'s sharpness—salty and spicy, like "drinkable tomato hot sauce," ideal for breakfast or brunch.',
        alcoholContent: 'Approx. 13%-15%',
        palatabilityLabel: 'Beginner-Friendly (low alcohol content but spicy stimulation, suitable for beginners who can tolerate mild spice and love tomato flavor)'
    },
    'spicy-30%-45%': {
        title: 'Firecracker',
        description: 'Originated in Texas, USA (famous for spicy food) in the early 21st century. Local bartenders created it to match "spicy cuisine," blending tequila with chili liqueur for a direct, intense spicy kick—tasting like "swallowing a small firecracker," hence the name. Initially popular only in Texas, it later became a choice for "bold drinkers."',
        baseSpirit: '30ml Silver Tequila (alcohol content approx. 40%)',
        ingredients: '10ml Chili Liqueur (e.g., Tabasco Liqueur, 35% alcohol), 10ml Fresh Lime Juice, 5ml Simple Syrup, 50g Crushed Ice, Red Chili Ring (for garnish)',
        utensils: 'Shaker, Shot Glass / Small Spirit Glass',
        preparationSteps: [
            'Add tequila, chili liqueur, lime juice, syrup, and crushed ice to the shaker; shake for 10 seconds.',
            'Add a small amount of crushed ice to the glass; strain the liquor into it.',
            'Garnish the rim with a red chili ring.'
        ],
        flavorCharacteristics: 'Tequila\'s sharpness + chili liqueur\'s direct spiciness. Lime juice balances slightly—spiciness spreads from mouth to throat, like "drinking a small firecracker," suitable for those who can tolerate heavy spice.',
        alcoholContent: 'Approx. 38%-40%',
        palatabilityLabel: 'Connoisseur-Level (high alcohol content and intense spiciness, highly stimulating, suitable only for senior spirit enthusiasts who can tolerate heavy spice)'
    },
    'other-5%-15%': {
        title: 'Caesar',
        description: 'Invented in 1969 by Canadian bartender Walter Chell to create a "local cocktail" for Canada\'s "Calgary Stampede." He replaced regular tomato juice with "Clamato Juice (clam-tomato juice)" to add seafood saltiness, blending with vodka and spices. With its "unique, recognizable taste," it became Canada\'s national cocktail (more popular than Bloody Mary).',
        baseSpirit: '45ml Vodka (alcohol content approx. 40%)',
        ingredients: '90ml Clamato Juice, 2 Drops Worcestershire Sauce, 1 Drop Tabasco, Celery Salt (for rim), Lime Wedge (for rim), Ice Cubes, Celery Stick (for garnish)',
        utensils: 'Highball Glass',
        preparationSteps: [
            'Moisten the Highball Glass rim with a lime wedge; dip in celery salt (salted-savory rim).',
            'Fill the glass with ice; pour in vodka and Clamato Juice.',
            'Add Worcestershire sauce and Tabasco; stir once. Skewer a celery stick + lemon slice.'
        ],
        flavorCharacteristics: 'Tomato\'s sour freshness + clam\'s seafood saltiness (like "seafood-flavored tomato juice"). The unique flavor comes from the clam\'s seafood taste—a Canadian national cocktail, suitable for those who love "salty-fresh unique flavors."',
        alcoholContent: 'Approx. 13%-15%',
        palatabilityLabel: 'Beginner-Friendly (low alcohol content but special seafood flavor, suitable for beginners willing to try niche flavors)'
    },
    'other-15%-30%': {
        title: 'Penicillin',
        description: 'Created in 2005 by British bartender Sam Ross, a "modern innovative cocktail." He blended Scottish peated whiskey (with smoky aroma) with ginger syrup and mint, delivering layers of "smoky → spicy → cool"—named for its "medicinal healing texture" and the classic drug "Penicillin." Now a "niche hit" in bars worldwide.',
        baseSpirit: '30ml Scottish Peated Whiskey (e.g., Laphroaig 10 Year, approx. 40% alcohol)',
        ingredients: '15ml Fresh Lime Juice, 10ml Ginger Syrup (homemade: ginger boiled with water + sugar), 5ml Honey, 2 Mint Leaves, Ice Cubes',
        utensils: 'Shaker, Old Fashioned Glass',
        preparationSteps: [
            'Add whiskey, lime juice, ginger syrup, honey, and ice to the shaker; shake vigorously for 15 seconds.',
            'Add a large ice cube to the Old-Fashioned Glass; strain the liquor into it.',
            'Place 2 mint leaves in the glass; tap gently to release aroma.'
        ],
        flavorCharacteristics: 'Peated whiskey\'s "smoky aroma" + ginger\'s "spiciness" + mint\'s "coolness"—complex taste layers (smoky → spicy → cool → sour). Named for its "medicinal healing feeling," a "niche unique-flavor spirit."',
        alcoholContent: 'Approx. 25%-28%',
        palatabilityLabel: 'Enthusiast-Level (special smoky and ginger spicy flavors, complex layers, requires drinking experience to appreciate)'
    },
    'other-30%-45%': {
        title: 'Godfather (Note: Almond flavor, spirit)',
        description: 'Rose to fame in the 1970s thanks to the movie The Godfather; its exact origin is unrecorded. Blending Scottish whiskey with Amaretto (almond liqueur), the almond\'s sweet aroma balances the whiskey\'s sharpness, delivering a mellow taste. Like the "calm, substantial Godfather in the movie," it became a top choice for male drinkers at that time.',
        baseSpirit: '45ml Scottish Whiskey (alcohol content approx. 40%)',
        ingredients: '15ml Amaretto (almond liqueur, 28% alcohol), Ice Cubes (large), Almond Slices (for garnish)',
        utensils: 'Mixing Glass, Old Fashioned Glass',
        preparationSteps: [
            'Add whiskey, Amaretto, and large ice cubes to the mixing glass; stir for 10 seconds (chill without dilution).',
            'Add a large ice cube to the Old-Fashioned Glass; strain the liquor into it.',
            'Sprinkle a few almond slices on top for garnish.'
        ],
        flavorCharacteristics: 'Scottish whiskey\'s sharpness + Amaretto\'s sweet aroma (like "roasted almond flavor")—no sourness or bitterness, a "nutty spirit." The unique flavor comes from the "unconventional pairing of almond and whiskey," mellow on the palate.',
        alcoholContent: 'Approx. 36%-38%',
        palatabilityLabel: 'Connoisseur-Level (high alcohol content, blend of almond flavor and whiskey sharpness, suitable only for senior spirit enthusiasts)'
    }
};

// 根据酒类名称获取图片路径
function getCocktailImagePath(title) {
    // 图片名称映射（处理特殊字符和空格）
    const imageMap = {
        'Strawberry Daiquiri': 'Strawberry Daiquiri.jpg',
        'Alexander': 'Alexander.jpg',
        'Zombie': 'Zombie.jpg',
        'Screwdriver': 'Screwdriver.jpg',
        'Whiskey Sour': 'Whiskey Sour.jpg',
        'Side Car': 'Side Car.jpg',
        'Irish Coffee': 'Irish Coffee.jpg',
        'Negroni': 'Negroni.jpg',
        'Martini (Dry)': 'Martini (Dry) .jpg',  // 注意文件名中有空格
        'Salty Dog': 'Salty Dog.jpg',
        'Paloma': 'Paloma.jpg',
        'Margarita': 'Margarita.jpg',
        'Michelada': 'Michelada.jpg',
        'Bloody Mary': 'Bloody Mary.jpg',
        'Firecracker': 'Firecracker.jpg',
        'Caesar': 'Caesar.jpg',
        'Penicillin': 'Penicillin.jpg',
        'Godfather (Note: Almond flavor, spirit)': 'Godfather.jpg'
    };
    
    const imageName = imageMap[title] || '游戏首页图片.jpg';
    return `./酒图/酒单图/18/${imageName}`;
}

// 更新图片展示区的函数
function updateDisplayImage(cocktail) {
    const displayImage = document.getElementById('displayImage');
    if (displayImage && cocktail) {
        const imagePath = getCocktailImagePath(cocktail.title);
        displayImage.src = imagePath;
        displayImage.alt = cocktail.title;
    }
}

// 生成输出HTML的函数
function generateCocktailHTML(cocktail) {
    const stepsHTML = cocktail.preparationSteps.map(step => `<p>${step}</p>`).join('');
    return `
        <div class="output-content">
            <div class="result-item">
                <strong style="font-size: 1.2em; color: #667eea; display: block; margin-bottom: 15px;">${cocktail.title}</strong>
            </div>
            <div class="result-item">
                <p>${cocktail.description}</p>
            </div>
            <div class="result-item">
                <strong style="color: #667eea; display: block; margin-top: 15px; margin-bottom: 5px;">Base Spirit:</strong>
                <p>${cocktail.baseSpirit}</p>
            </div>
            <div class="result-item">
                <strong style="color: #667eea; display: block; margin-top: 15px; margin-bottom: 5px;">Ingredients:</strong>
                <p>${cocktail.ingredients}</p>
            </div>
            <div class="result-item">
                <strong style="color: #667eea; display: block; margin-top: 15px; margin-bottom: 5px;">Utensils:</strong>
                <p>${cocktail.utensils}</p>
            </div>
            <div class="result-item">
                <strong style="color: #667eea; display: block; margin-top: 15px; margin-bottom: 5px;">Preparation Steps:</strong>
                ${stepsHTML}
            </div>
            <div class="result-item">
                <strong style="color: #667eea; display: block; margin-top: 15px; margin-bottom: 5px;">Flavor Characteristics:</strong>
                <p>${cocktail.flavorCharacteristics}</p>
            </div>
            <div class="result-item">
                <strong style="color: #667eea; display: block; margin-top: 15px; margin-bottom: 5px;">Alcohol Content:</strong>
                <p>${cocktail.alcoholContent}</p>
            </div>
            <div class="result-item">
                <strong style="color: #667eea; display: block; margin-top: 15px; margin-bottom: 5px;">Palatability Label:</strong>
                <p>${cocktail.palatabilityLabel}</p>
            </div>
        </div>
    `;
}

// GO! 按钮
const goBtn = document.getElementById('goBtn');
const outputBox = document.getElementById('outputBox');

if (goBtn && outputBox) {
    goBtn.addEventListener('click', () => {
        // 如果两个都选择了，使用精确匹配
        if (selectedFlavor && selectedVol) {
            const key = `${selectedFlavor}-${selectedVol}`;
            const cocktail = cocktailData[key];
            if (cocktail) {
                outputBox.innerHTML = generateCocktailHTML(cocktail);
                outputBox.classList.add('has-content');
                updateDisplayImage(cocktail);
                return;
            }
        }
        
        // 如果只选择了口味
        if (selectedFlavor && !selectedVol) {
            const matchingCocktails = [];
            for (const key in cocktailData) {
                if (key.startsWith(selectedFlavor + '-')) {
                    matchingCocktails.push(cocktailData[key]);
                }
            }
            if (matchingCocktails.length > 0) {
                const randomCocktail = matchingCocktails[Math.floor(Math.random() * matchingCocktails.length)];
                outputBox.innerHTML = generateCocktailHTML(randomCocktail);
                outputBox.classList.add('has-content');
                updateDisplayImage(randomCocktail);
                return;
            }
        }
        
        // 如果只选择了酒精度
        if (!selectedFlavor && selectedVol) {
            const matchingCocktails = [];
            for (const key in cocktailData) {
                if (key.endsWith('-' + selectedVol)) {
                    matchingCocktails.push(cocktailData[key]);
                }
            }
            if (matchingCocktails.length > 0) {
                const randomCocktail = matchingCocktails[Math.floor(Math.random() * matchingCocktails.length)];
                outputBox.innerHTML = generateCocktailHTML(randomCocktail);
                outputBox.classList.add('has-content');
                updateDisplayImage(randomCocktail);
                return;
            }
        }
        
        // 如果都没选择，显示提示信息
        outputBox.innerHTML = '<p class="placeholder">Please make your selections and click GO!</p>';
        outputBox.classList.remove('has-content');
    });
}

// 点击页面其他地方时关闭下拉菜单
document.addEventListener('click', (e) => {
    if (flavorDropdown && !flavorBtn.contains(e.target) && !flavorDropdown.contains(e.target)) {
        flavorDropdown.classList.remove('show');
    }
    if (volDropdown && !volBtn.contains(e.target) && !volDropdown.contains(e.target)) {
        volDropdown.classList.remove('show');
    }
});
