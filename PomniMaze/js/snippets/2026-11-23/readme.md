[] add the switch hero logic
[] add new helper.js with the helper snippet
    - add the js to the HTML
[]
[] rehydration. call the helper method 
    - check if heros are equipped
    - check if weapons have prototype functions.
      - if no prototypes, we canmake some new ones
        - put weapons in a localStorage array for easy 
          - try get them back with hydrate weapons at a later time
    - add switchHero
[] battle



- rehydration will include rehydrating weapons
- NOTE: if the current snippet code does not work try this

```
function rehydrateWeapon(weaponData) {
    if (!weaponData) return null;

    // If a Weapon class exists, rebuild a Weapon instance and copy saved fields
    if (typeof Weapon === "function") {
        const weapon = new Weapon(
            weaponData.name,
            weaponData.power,
            weaponData.maxDurability ?? weaponData.durability,
            weaponData.element
        );
        Object.assign(weapon, weaponData);
        return weapon;
    }

    // Fallback if Weapon class isn't loaded yet
    return { ...weaponData };
}
```

NOTE: if loadFromLocal host doesnt work well try

```
function loadPartyFromStorage(key = "rpg_party") {
    const raw = localStorage.getItem(key);
    if (!raw) return [];

    const parsedList = JSON.parse(raw);
    return parsedList.forEach((heroData) => Character.fromJSON(heroData));
}
```