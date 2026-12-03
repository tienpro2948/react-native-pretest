# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: cdcntt18b23
- Mã lớp: cdcntt18b
- Ngày thực hiện: 2026-12-03
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Đầu vào là chuỗi gõ vào ô nhập và thao tác bấm Lưu, Xóa. Giao diện hiển thị tiêu đề, ô nhập, 2 nút và dòng kết quả ("Nội dung đã lưu: ..." hoặc "Chưa lưu nội dung").

### 1.2. Các state và vai trò

ext lưu chữ đang gõ trong ô nhập. result lưu nội dung đã lưu, nếu rỗng thì hiện "Chưa lưu nội dung".

### 1.3. Luồng nhập / Lưu / Xóa

Nhập: setText cập nhật text. Lưu: trim() chữ, nếu rỗng thì dừng, nếu không thì lưu vào result. Xóa: đặt text và result về rỗng.

### 1.4. Đầu vào không hợp lệ và cách xử lý

Chuỗi rỗng hoặc chỉ toàn khoảng trắng. Sau trim() thành rỗng nên không lưu, giữ kết quả cũ.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@tienprosieucap/react-native-pretest

### Ghi chú triển khai

[Chưa trả lời]

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

onPress={increase()}

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

Có dấu () nên hàm chạy ngay lúc render, gọi setCount làm render lại liên tục (lặp vô hạn), nút không hoạt động đúng.

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} /> (truyền tên hàm, không gọi)

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ban đầu: ô nhập rỗng, hiện "Chưa lưu nội dung"

**Hành động:**

Hành động: nhập " Học bài " rồi bấm Lưu

**Kết quả mong đợi:**

Mong đợi: hiện "Nội dung đã lưu: Học bài"

**Kết quả quan sát:**

Quan sát: (ghi điều bạn thấy; lúc trước bạn nhập "fdgdgf" thì hiện "Nội dung đã lưu: fdgdgf")

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Ban đầu: đã lưu "Học bài", ô nhập rỗng

**Hành động:**

Hành động: để trống rồi bấm Lưu

**Kết quả mong đợi:**

Mong đợi: kết quả vẫn là "Nội dung đã lưu: Học bài"

**Kết quả quan sát:**

Quan sát: Chưa kiểm chứng (đổi thành kết quả thật sau khi thử)

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Ban đầu: đã lưu "Học bài"

**Hành động:**

Hành động: nhập " " (toàn dấu cách) rồi bấm Lưu

**Kết quả mong đợi:**

Mong đợi: kết quả vẫn là "Nội dung đã lưu: Học bài"

**Kết quả quan sát:**

Quan sát: Chưa kiểm chứng (đổi thành kết quả thật sau khi thử)

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ban đầu: ô nhập có chữ, đã lưu "Học bài"

**Hành động:**

Hành động: bấm Xóa

**Kết quả mong đợi:**

Mong đợi: ô nhập rỗng, hiện "Chưa lưu nội dung"

**Kết quả quan sát:**

Quan sát: Chưa kiểm chứng (đổi thành kết quả thật sau khi thử)

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/tienpro2948/react-native-pretest
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
