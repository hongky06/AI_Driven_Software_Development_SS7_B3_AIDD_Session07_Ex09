# Spec: Giới hạn thời lượng một lịch

## Vấn đề
Có người giữ phòng cả ngày rồi chỉ dùng một tiếng.

## Phạm vi
- Làm: mỗi lịch dài tối thiểu 15 phút.
- Phòng Mai: lịch tối đa 4 giờ.
- Các phòng khác: lịch tối đa 2 giờ.
- Áp dụng quy tắc trên khi **đặt mới** và khi **đổi giờ**.
- Không làm: hạn mức theo người; sửa các lịch đã đặt trước đây.

## Hành vi
Lịch quá ngắn hoặc quá dài thì không lưu, hiện lời báo nói rõ giới hạn.

## Tiêu chí nghiệm thu
1. Đặt Phòng Mai từ 09:00-13:00 thì thành công; đặt 09:00-13:01 thì bị từ chối.
2. Đặt phòng Sen hoặc Trúc 09:00-11:00 thì thành công; đặt 09:00-11:01 thì bị từ chối.
3. Đặt 09:00-09:15 thì thành công; đặt 09:00-09:14 thì bị từ chối.
4. Đổi giờ Phòng Sen thành 08:00-10:02 thì bị từ chối và lịch cũ giữ nguyên.

## Quyết định bổ sung
- Các lịch đã đặt trước thay đổi spec không được sửa hoặc hủy tự động.
- Khi đổi giờ một lịch đã có, quy tắc theo phòng mới vẫn được áp dụng.
