attack(target = this.target || window.activeHero) {
    if (!target) {
        console.log(`❌ ${this.name} has no target!`);
        return;
    }

    if (target.currentHp <= 0) {
        console.log(`💤 ${target.name} is already at 0 HP!`);
        return;
    }

    const damage = this.power || 10;
    target.currentHp = Math.max(0, target.currentHp - damage);
    console.log(`🔥 ${this.name} hits ${target.name} for ${damage} damage! (${target.name} HP: ${target.currentHp}/${target.maxHp})`);
}