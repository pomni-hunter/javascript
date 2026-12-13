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

function rehydrateCharacter(data) {
    if (!data) return null;

    if (typeof Character !== "function") {
        console.warn("⚠️ Character class is not defined yet—character methods won't be restored.");
        return {
            ...data,
            currentWeapon: data.currentWeapon ? rehydrateWeapon(data.currentWeapon) : null
        };
    }

    // 1. Instantiate a new Character to restore Character.prototype methods
    const hero = new Character(data.name, data.job, data.maxHp ?? 100);

    // 2. Restore preserved state (without binding weapon.owner yet)
    hero.maxHp = data.maxHp ?? hero.maxHp;
    hero.currentHp = data.currentHp ?? hero.maxHp;
    hero.level = data.level ?? 1;
    hero.xp = data.xp ?? 0;
    hero.currentItem = data.currentItem ?? null;

    if (Array.isArray(data.inventory)) {
        hero.inventory = [...data.inventory];
    }

    hero.currentWeapon = data.currentWeapon
        ? rehydrateWeapon(data.currentWeapon)
        : null;

    return hero;
}

function loadPartyFromStorage(key = "heros") {
    const raw = localStorage.getItem(key);
    if (!raw) return [];

    const parsedList = JSON.parse(raw);
    const rehydratedParty = [];

    parsedList.forEach((heroData) => {
        const hero = rehydrateCharacter(heroData);
        if (hero) {
            rehydratedParty.push(hero);
        }
    });

    return rehydratedParty;
}