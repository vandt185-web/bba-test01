# Bài 4: Javascript Nâng cao
### 1. Phạm vi của biến
Xác định nơi mà biến có thể truy cập. Javascript có 3 loại phạm vi
- Block scope: khối -> biến được khai báo trong cặp ngoặc nhọn
   - var: không bị giới hạn bởi {}
   - let / const: bị giới hạn bởi cặp {}, ra ngoài bị undefined
- Function scope: hàm -> biến được khai báo trong 1 hàm
   - Cả let/var/const ra ngoài hàm đều bị undefined
- Toàn cục: global -> khai báo ở 1 dòng code tự do không nằm trong khối hoặc hàm.

### 2. break và continue
- break: thoát khỏi vòng lặp
```
for(let i = 0; i < 5; i++){
   if(i==3){
      break;// thoát khỏi vòng lặp
   }
   console.log(i) // kq: 0,1,2
}
```
- continue: bỏ qua phần logic phía dưới continue
```
const scores = [34, 66, 35, 75, 74, 12,93]
console.log('diem >= 40:');
for (let i = 1; i < score.length; i++){
   const score = scores[i];
   if(score < 40){
      continue; // bỏ qua không in các giá trị < 40>
   }
   console.log(score);
}
```
### 3. Câu điều kiện nâng cao
- if ... else
- if...else if
```
let score = 85;
if(score >= 90){
console.log(“xuất sắc”);
} else if (score >= 80){
consoloe.log(“giỏi”);
} else if (score >= 70){
console.log(“khá”);
};

```
- ternary operator (toán tử điều kiện) => Các viết ngắn gọn cho if..else
```
let age = 20;
let status = (age >= 18)? “nguoilon”:”treem”;
console.log(status);
```
Loại lồng nhau:
```
let score = 75;
let grade = score >= 90? “A”;
		score >=80? “B”;
		score >= 70? “C”:”D”
```
### 4. Vòng lặp nâng cao
**for ...in loop**: dùng để duyệt qua các thuộc tính của 1 object
```
const person = {
   name: "van",
   age: 32,
   city: "hanoi"
};
for(let i in person){
   console.log(key +"."+ person[i]); // i là số thứ tự phần tử của mảng
}
```
**forEach**: dùng để thực thi 1 function cho mỗi phần tử. Không thể dùng break hoặc continue
```
const numbers = [1,4,6,7,8]
number.forEach(function(value){
   console.log(value);
})
```
### 5. Utils function
#### 5.1 String utils
- **Bỏ khoảng trắng**
   - trim(): bỏ khoảng trắng 2 đầu
   - trimStart(): bỏ khoảng trắng bên trái
   - trimEnd() - bỏ khoảng trắng bên phải
- **Chuyển đổi chữ Hoa thành chữ thường**
   - thường -> hoa: to UpperCase()
   - hoa -> thường: toLowerCase()
   ```
   let str = "DoThiVan";
   console.log(str.toUpperCase()); // DOTHIVAN
   console.log(str.toLowerCase()); //dothivan
   ```
- **Kiểm tra chuỗi có bao gồm chuỗi con không** -> dùng hàm includes (kiểm tra đúng chữ hoa thường)
```
let text = "Hello World";
console.log(text.includes("World"));//true
```
- **Cắt chuỗi -> hàm split**
```
let text = "Hello world Javascript";
console.log(text.split(" "));
// ["Hello", "world", "Javascript"]
```
```
let text = "username@gmail.com";
console.log(text.split("@"));
// ["username", "gmail.com"]
```
Note: có thể dùng split tách ngày tháng năm
- **Thay thế chuỗi con bằng 1 chuỗi khác** -> hàm **replace** (thay thế cụm này bằng cụm khác)
```
let text = "nay thứ 7";
console.log(text.replace("thứ 7", "thứ năm"));
//KQ:  "nay thứ năm"
```
#### 5.2 Array utils
- **Thêm phần tử vào cuối mảng -> push**
```
let arr = [1,4,6];
arr.push(8);
console.log(arr);
// [1,4,6,8]
```
- **Thêm phần từ vào đầu mảng -> unshift**
```
let arr = [1,4,6];
arr.unshift(0);
console.log(arr);
// [0, 1,4, 6]
```
- **Thêm phần tử vào giữa mảng - > splice (vị trí, 0, phần tử)**
```
let arr = [1,3,4];
arr.splice (1,0,9);
console.log(arr);
// [1, 9, 3, 4]
```
- **Xoá phần tử khỏi mảng**
   - Xoá ở đầu mảng: shift()
   - Xoá ở cuối mảng: pop()
   - Xoá ở giữa: splice(vị trí, số phần tử cần xoá)
- **Tìm kiếm phần tử đầu tiên hợp lệ ->find()**
```
const numbers = [1,3,5,7,8];
let first = numbers.find(num => num > 5);
console.log(first);
```
- **Tìm kiếm tất cả các phần tử hợp lệ -> filter()**
```
const numbers = [1, 5, 8, 9];
let all = number.filter(num => num > 10);
console.log(all);
```
- **Biến đổi mảng => map** : tạo ra bảng mới bằng cách áp dụng 1 hàm với từng phần tử của mảng. Trả về mảng có cùng độ dài
``` 
const number = [1,5, 7,8];
let nhanhai = number.map(num => num*2);
console.log(nhanhai);
//[2,10,14,16]
```
- **Sắp xếp mảng**
   - Sắp xếp tăng dần: sort((a,b) => a - b)
   - Sắp xếp giảm dần: sort((a,b)=> b - a)