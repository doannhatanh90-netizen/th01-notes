# TH01 • Ghi chú của tôi

Quản lý ghi chú trên ba màn hình bằng useState. Dữ liệu chỉ tồn tại trong phiên chạy.

## Chức năng đã viết

Tìm theo tiêu đề và nội dung, hiển thị FlatList, tạo, xem theo id, sửa, xác nhận xóa, kiểm tra hai ô trống. NoteCard hiển thị từng ghi chú.

## Chạy trên điện thoại

Dùng React Native, JavaScript, Expo SDK 58, Node.js 24 LTS mới nhất và Expo Go tương thích. Mở Terminal tại thư mục chứa package.json.

```sh
npm install
npx expo start
```

Kết nối cùng Wi-Fi. Quét QR bằng Camera trên iPhone hoặc Expo Go trên Android. Nhấn Ctrl+C trong Terminal để dừng.

## Kiểm tra mã nguồn

Đã cài thư viện và xuất thành công gói JavaScript cho iOS và Android bằng Expo CLI trên Linux, Node.js 24. Mô phỏng state và hộp thoại trong Node.js. Tạo hai ghi chú trùng tiêu đề, mở theo id, sửa và xóa một mục. Mục còn lại giữ đúng nội dung.

Bản tham khảo có hỗ trợ AI. Không cần tệp cấu hình cá nhân để chạy từ GitHub.

## Kiểm thử thủ công trên điện thoại

Thiết bị và phiên bản hệ điều hành — Chưa ghi nhận. Cập nhật từng dòng sau khi tự chạy.

| Thao tác và kết quả mong đợi | Kết quả thực tế |
|---|---|
| Mở lần đầu → có thông báo chưa có ghi chú | Chưa thử |
| Lưu khi thiếu nội dung hoặc chỉ nhập dấu cách → cảnh báo | Chưa thử |
| Tạo hai ghi chú, mở từng thẻ → đúng tiêu đề và nội dung | Chưa thử |
| Sửa một ghi chú → ghi chú kia giữ nguyên | Chưa thử |
| Hủy xóa rồi xóa cả hai → danh sách trống | Chưa thử |
| Nhập đoạn dài, cuộn màn hình nhỏ → vẫn bấm được Lưu | Chưa thử |

## Câu hỏi gợi ý cho PLAI

- PC1 — Vì sao ghi chú cần id khi hai tiêu đề giống nhau?
- PC2 — Nên đặt notes ở đâu để ba màn hình dùng chung?
- PC3 — Hãy gợi ý cách dùng map để sửa đúng một ghi chú trong hàm save.
- PC4 — Hãy giúp em lần theo id từ NoteCard đến màn hình chi tiết để kiểm tra dữ liệu.
- PC5 — Em nên thử những tình huống nào khi tạo, sửa và quay về danh sách?

## Nhật ký tự thực hành

- Vấn đề đã hỏi PLAI — Chưa ghi.
- Phần em tự chỉnh sửa và lý do — Chưa ghi.
- Kết quả sau khi chạy lại và phần còn vướng — Chưa ghi.
