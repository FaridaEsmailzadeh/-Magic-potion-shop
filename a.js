// ===== Magic Potion Shop =====

// 1. Start the Game
let playerName = prompt("What's your name?");
let playerAge = parseInt(prompt("How old are you?"));
let favElement = prompt("What's your favorite element? (fire, water, earth, air)");

alert(`Welcome ${playerName}! At ${playerAge}, you're ready to master the powers of ${favElement}!`);

// 2. Potion Stock
let potions = ['Healing Potion', 'Mana Elixir', 'Invisibility Draft', 'Fire Resistance'];

let potionStock = {
  'Healing Potion': { quantity: 5, price: 10 },
  'Mana Elixir': { quantity: 3, price: 15 },
  'Invisibility Draft': { quantity: 2, price: 25 },
  'Fire Resistance': { quantity: 4, price: 20 }
};

let gold = 0;
let customersServed = 0;

// Show Menu
function showPotionMenu() {
  let menu = "Available Potions:\n";
  potions.forEach(potion => {
    let stock = potionStock[potion];
    menu += `${potion} - Qty: ${stock.quantity}, Price: ${stock.price} gold\n`;
  });
  alert(menu);
}

// 3. Customer Orders
for (let i = 0; i < 3; i++) {
  let customer = prompt("A customer is here! Take their order? (yes/no)").toLowerCase();
  
  if (customer === "yes") {
    showPotionMenu();
    let choice = prompt("Which potion would you like?").trim();

    if (potionStock[choice]) {
      if (potionStock[choice].quantity > 0) {
        potionStock[choice].quantity--;
        gold += potionStock[choice].price;
        customersServed++;
        alert(`You sold 1 ${choice}!`);
      } else {
        alert(`${choice} is out of stock!`);
      }
    } else {
      alert("We don't have that potion.");
    }
  } else {
    alert("No customer served this time.");
  }
}

// 4. Brewing Potions
function brewPotion(potionName, amount) {
  if (potionStock[potionName]) {
    potionStock[potionName].quantity += amount;
    alert(`You brewed ${amount} ${potionName}(s)!`);
  } else {
    alert("That potion doesn't exist.");
  }
}

for (let i = 0; i < 2; i++) {
  let brewChoice = prompt("Do you want to brew more potions? (yes/no)").toLowerCase();
  if (brewChoice === "yes") {
    let potionName = prompt("Which potion would you like to brew?").trim();
    let amount = parseInt(prompt("How many would you like to brew?"));
    brewPotion(potionName, amount);
  }
}

// 5. End of Day Report
let totalPotions = 0;
for (let potion in potionStock) {
  totalPotions += potionStock[potion].quantity;
}

alert(`Great job, ${playerName}! You brewed potions and helped ${customersServed} customers today.\nGold earned: ${gold}\nPotions left in stock: ${totalPotions}`);
