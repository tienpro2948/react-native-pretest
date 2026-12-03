 TRA_LOI

 Phần 1
**1.1.** Đầu vào: chữ gõ vào ô nhập, nhấn Lưu, nhấn Xóa. Hiển thị: tiêu đề, ô nhập, 2 nút, dòng kết quả.

1.2.** `text`: chữ đang gõ. `result`: nội dung đã lưu (rỗng thì hiện "Chưa lưu nội dung")

1.3.**
- Nhập: `setText` cập nhật `text`.
- Lưu: `trim()` chữ; nếu rỗng thì dừng, nếu không thì lưu vào `result`.
- Xóa: đặt `text` và `result` về rỗng.

1.4.** Chuỗi rỗng hoặc toàn khoảng trắng: không lưu, giữ kết quả cũ.

 Phần 2
Mã nguồn: App.js
Link Snack: https://snack.expo.dev/@tienprosieucap/react-native-pretest

 Phần 3
3.1.** `onPress={increase()}`

3.2.** Có `()` nên hàm chạy ngay lúc render, gọi `setCount` làm render lại liên tục (lặp vô hạn), nút không hoạt động đúng.

3.3.** `onPress={increase}` (truyền tên hàm, không gọi).

 Phần 4
T1 Hợp lệ:** Ban đầu: rỗng. Hành động: nhập "  Học bài  ", Lưu. Mong đợi: "Nội dung đã lưu: Học bài". Quan sát: Chưa kiểm chứng. Kết luận: ...

T2 Rỗng:** Ban đầu: đã lưu "Học bài". Hành động: để trống, Lưu. Mong đợi: kết quả không đổi. Quan sát: Chưa kiểm chứng. Kết luận: ...

**T3 Khoảng trắng:** Ban đầu: đã lưu "Học bài". Hành động: nhập "   ", Lưu. Mong đợi: kết quả không đổi. Quan sát: Chưa kiểm chứng. Kết luận: ...

**T4 Xóa:** Ban đầu: đã lưu "Học bài". Hành động: bấm Xóa. Mong đợi: ô nhập rỗng, hiện "Chưa lưu nội dung". Quan sát: Chưa kiểm chứng. Kết luận: ...
