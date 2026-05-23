let playerName = "Mario";
let currentLives = 3;
const level ={
   level1: 25,
   level2: 30,
   level3: 45
};
//tính tổng coin của 3 level, sau đó tính giá trị trung bình
let sum = 0;
for (let i in level){
   sum = sum + level[i];
};
console.log(sum);
console.log(sum/3);
// In ra số coint dư khi chia tổng số coin cho 3
console.log(`So dư khi tổng coin chia 3 là: ${sum%3}`);

//Bài 2
let powerUp = "mushroom";
let effect = "";
if(powerUp == "mushroom"){
   effect = "Mario becomes Super!";
} else if(powerUp == "flower"){
   effect = "Mario can shoot fireballs!";
} else if(powerUp == "star"){
   effect = "Mario is invincible!";
} else if(powerUp == "none"){
   effect = "Mario is nomal";
} else if(powerUp = "Khác"){
   effect = "Unknown power-up";
}
console.log(effect);