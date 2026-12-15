# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | "Kiểm bản hiện tại theo đủ ba tiêu chí spec cũ: đặt 09:00-11:00/11:01, đặt 09:00-09:15/09:14, đổi giờ lịch thành 08:00-12:00" | Tiêu chí 1 và 2 đạt; tiêu chí 3 không đạt vì API đổi giờ chưa kiểm thời lượng | Gọi trực tiếp API đặt mới và đổi giờ, ghi HTTP status và dữ liệu lịch |
| 2 | "Sửa spec theo tin nhắn: Phòng Mai tối đa 4 giờ, hai phòng kia tối đa 2 giờ; giữ lịch đã đặt; chốt quy tắc khi đổi giờ lịch đã có" | Cập nhật spec: áp dụng quy tắc mới cho đặt mới và đổi giờ; không sửa/hủy tự động lịch cũ | Đọc lại spec và đối chiếu plan/code |
| 3 | "Lập lại plan và sửa code, thêm việc sửa chỗ không đạt ở bước 1" | Plan có task sửa reschedule, code kiểm duration theo tên phòng ở cả POST và PATCH | Chạy API tự thử hai yêu cầu được nêu |

## 2. Quyết định đã chốt

| Tình huống | Bạn chọn | Lý do |
|---|---|---|
| Lịch đã đặt trước khi đổi spec | Không sửa/hủy tự động | Tin nhắn chị Linh yêu cầu không đụng vào các lịch đã đặt |
| Đổi giờ một lịch đã có | Áp dụng giới hạn mới của phòng | Quy tắc mới dùng cả khi đổi giờ; lịch cũ chỉ giữ nguyên nếu thao tác đổi bị từ chối |
| Ngưỡng thời lượng tối thiểu | Giữ 15 phút cho mọi phòng | Tin nhắn mới chỉ thay đổi tối đa theo phòng, không thay đổi mức tối thiểu |

## 3. Một chỗ agent làm lệch, làm thiếu hoặc tự đoán

- Lệch gì: API `/reschedule` không gọi `checkDuration`, nên đổi lịch 4 giờ ở phòng Sen vẫn được lưu.
- Phát hiện bằng cách nào: Bước kiểm baseline gọi PATCH đổi từ 09:00-10:00 thành 08:00-12:00; server trả HTTP 200 và tạo dòng lịch mới.
- Đã xử lý và kiểm lại ra sao: Thêm `checkDuration(startTime, endTime, existing.room_name)` trước khi kiểm trùng giờ và giao dịch hủy/tạo dòng mới. Sau sửa, chạy lại hai ca bắt buộc và kiểm lịch cũ còn.

## 4. Kết quả kiểm bản cũ trước khi sửa

| Tiêu chí | Kết quả |
|---|---|
| Đặt 09:00-11:00 thành công; 09:00-11:01 bị từ chối | Đạt |
| Đặt 09:00-09:15 thành công; 09:00-09:14 bị từ chối | Đạt |
| Đổi giờ lịch thành 08:00-12:00 bị từ chối, lịch cũ giữ nguyên | Không đạt; API trả 200 và tạo lịch mới 08:00-12:00 |

## 5. Kết quả kiểm theo spec mới

| Phòng | Thao tác | Thời lượng | Phải thấy | Thấy |
|---|---|---|---|---|
| Phòng Mai | đặt mới | 4 giờ | thành công | HTTP 201, `{"ok":true}` |
| Phòng Sen | đổi giờ | 2 giờ 1 phút | từ chối, lịch cũ còn | HTTP 400; thông báo `Mỗi lịch dài tối đa 2 giờ`; GET vẫn thấy lịch cũ 09:00-11:00 |

Các kiểm chứng giao diện:
- `evidence/mai-4-gio.png`: đặt Phòng Mai 4 giờ thành công.
- `evidence/sen-2-gio-1-phut.png`: đặt Phòng Sen 2 giờ 1 phút bị từ chối.
- `evidence/sen-doi-gio-2-gio-1-phut.png`: đổi giờ Phòng Sen thành 2 giờ 1 phút bị từ chối; giao diện vẫn hiển thị lịch cũ.
