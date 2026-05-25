
function findPairsDivisibleby17() {
   let count = 0
   for (let i = 1; i < 100; i++) {
      for (let n = 1; n < 100; n++) {
         if ((i + n) % 17 == 0) {
            if (n >= i) {
               count=count+1;
               console.log(i, n);

            }
         }

      }
   }
   console.log(`Tong so cap là: ${count}`);

}
findPairsDivisibleby17();