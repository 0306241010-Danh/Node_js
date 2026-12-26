## Bước C2. Thí nghiệm lỗi JavaScript trong trình duyệt

**Kết quả trên Chrome Console:**

```text
A
Uncaught TypeError: Cannot read properties of null (reading 'x')
C
```

**Nhận xét:**

- Chữ A được in ra trước khi xảy ra lỗi.
- Khi truy cập `sv.x` với `sv = null`, chương trình phát sinh lỗi TypeError.
- Chữ B không được in vì lỗi làm dừng quá trình thực thi của thẻ script thứ nhất.
- Chữ C vẫn được in vì thẻ script thứ hai vẫn tiếp tục thực thi mặc dù thẻ script thứ nhất đã xảy ra lỗi.

**So sánh với loi.js:**

Trong cả hai trường hợp, chương trình đều phát sinh TypeError khi truy cập thuộc tính của giá trị null.

Tuy nhiên, trong trình duyệt Chrome, lỗi ở thẻ script thứ nhất không ngăn cản thẻ script thứ hai thực thi nên vẫn in được chữ C.

Đối với Node.js, lỗi không được xử lý làm chương trình kết thúc nên lệnh setTimeout chưa kịp thực hiện và chữ C không được in.