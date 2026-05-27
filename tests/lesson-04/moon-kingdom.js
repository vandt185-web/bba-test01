// Bài 1
function createCharacters() {
   const characters = [
      {
         name: "Van",
         level: 288,
         health: 3000
      },
      {
         name: "Thu",
         level: 34,
         health: 325
      },
      {
         name: "Linh",
         level: 777,
         health: 1400
      }];

   const charactersPowerUp = characters.map(char => ({
      name: char.name.toUpperCase(),
      level: char.level * 2,
      health: char.health * 3
   })
   );
   console.log(charactersPowerUp);
   let possibleWinners = charactersPowerUp.filter(char =>
      char.health > 1000);
   console.log(possibleWinners);
};
createCharacters();

//Bài 2:
function printLeaderboard(
   players = [
      {
         name: "Mario",
         score: 1000
      },
      {
         name: "Luigi",
         score: 900
      },
      {
         name: "Peach",
         score: 850
      },
      {
         name: "Yoshi",
         score: 800
      },
      {
         name: "Phong",
         score: 500
      }
   ]
) {
   players.sort((a, b) => b.score - a.score);// sắp xếp giảm dần theo score
   //In ra bảng xếp hạng
   players.forEach(function (item, index) {
      if (index === 0) {
         console.log(`🥇 ${index + 1}.${item.name} - ${item.score} pts`);
      }
      else if (index === 1) {
         console.log(`🥈 ${index + 1}.${item.name} - ${item.score} pts`);
      }
      else if (index === 2) {
         console.log(`🥉 ${index + 1}.${item.name} - ${item.score} pts`);
      }
      else {
         console.log(`  ${index + 1}.${item.name} - ${item.score} pts`);
      }
   })
}
printLeaderboard();

