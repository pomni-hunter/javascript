function loadPartyFromStorage(key = "heros") {
    const raw = localStorage.getItem(key);
    if (!raw) return [];

    // const parsedList = JSON.parse(raw);
    // const rehydratedParty = [];

    // parsedList.forEach((heroData) => {
    //     const hero = rehydrateCharacter() // or your rehydration logic
    //     // const hero 
    //     rehydratedParty.push(heroData);
    // });

    return raw;
}

function switchHero(index) {
    const nextHero = party[index];
    if (!nextHero) return console.log("❌ Empty slot!");

    if (nextHero.currentHp <= 0) {
        return console.log(`💀 ${nextHero.name} has 0 HP and can't fight!`);
    }

    window.activeHero = nextHero;
    if (window.activeEnemy) {
        window.activeEnemy.target = nextHero; // Enemy immediately pivots!
    }
    console.log(`🔄 TAG TEAM! ${nextHero.name} jumps into the fight!`);
}

function rehydrateWeapon(weaponData) {
    if (!weaponData) return null;

    if (typeof Weapon !== "function") {
        console.warn("⚠️ Weapon class is not defined yet—weapon methods won't be restored.");
        return { ...weaponData };
    }

    // Adjust constructor arguments to match your Weapon class signature!
    const weapon = new Weapon(
        weaponData.name,
        weaponData.power,
        weaponData.maxDurability ?? weaponData.durability,
        weaponData.element
    );

    Object.assign(weapon, weaponData);
    return weapon;
}

function rehydrateCharacter(rawData) {
    // 1. Fetch raw JSON string from localStorage
    // const rawData = localStorage.getItem(storageKey);

    // if (!rawData) {
    //     console.warn(`No data found in localStorage for key: "${storageKey}"`);
    //     return null;
    // }

    // 2. Parse into flat data object
    const data = JSON.parse(rawData);

    // 3. REHYDRATE: Instantiate a new Character to restore prototype methods
    const character = new Character(data.name, data.job, data.maxHp ?? 100);

    // 4. Restore preserved state (without binding weapon.owner yet)
    character.currentHp = data.currentHp ?? character.maxHp;
    character.level = data.level ?? 1;
    character.xp = data.xp ?? 0;
    character.currentItem = data.currentItem ?? null;

    if (Array.isArray(data.inventory)) {
        character.inventory = [...data.inventory];
    }

    character.currentWeapon = data.currentWeapon
        ? rehydrateWeapon(data.currentWeapon)
        : null;

    return character;
}