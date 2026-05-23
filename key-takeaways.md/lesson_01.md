## Bài 1
### 1. Playwright
- Là 1 framework, tiền thân là puppeteer
- Ra đời 31/01/2020
- Ưu điểm:
   - Cross brower: hỗ trợ nhiều trình duyệt
   - Cross platform: code 1 lần chạy trên nhiều hệ điều hành phổ biến
   - Tính năng sịn sò: auto waiting, auto-retry assertion giúp giảm flaky tests(lúc pass, lúc fail)
   - Report đầy đủ thông tin: pass/fail theo từng loại trình duyệt, chi tiết từng thời điểm,trace hiển thị chi tiết
   - Code gen: thao tác để sinh ra code

- Vì sao chọn học playwright typescript?
   - Dễ cài đặt
   - Cú pháp đơn giản, dễ học
   - Framework phổ biến
### 2. Git
**Cấu hình mặc đinh**
- Config username (tên người dùng):
```
git config --global user.name"vandt"
```
- Config email (địa chỉ email):
```
git config --global user.email"vandt185@gmail.com"
```
- Config branch default (nhánh mặc đinh):
```
git config --global init.defaultBranch main
```
### Các bước tạo folder và khởi tạo playwright
B1: Tạo folder
B2: Mở thư mục bằng VS code
B3: Vào thư mục > Mở terminal lên, chạy lệnh:
```
npm init playwright@latest
```
Liên tục gõ enter cho tới khi hiển thị "happy hacking!"
## Các bước đưa code lên github
- Mở terminal trên code ở VS code
- Khởi tạo repo local: git init
- Tạo repo github và liên kết với repo local: git remote add origin url
- Thêm file vào staging: git add .
- Commit gile: git commit -m"message"
- Push code: git push origin main
