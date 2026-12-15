# Plan: Giới hạn thời lượng

| Task | File sẽ sửa | Kết quả mong đợi | Cách kiểm |
|---|---|---|---|
| 1 | docs/specs/duration-limit.md | chốt giới hạn theo phòng và xử lý lịch đã có | đọc lại spec, có đủ trường hợp đặt mới, đổi giờ và lịch cũ |
| 2 | server/duration.js | hàm kiểm thời lượng hỗ trợ Mai tối đa 4 giờ, các phòng khác tối đa 2 giờ | kiểm 14, 15, 120, 121, 240, 241 phút |
| 3 | server/index.js | đặt mới và đổi giờ đều kiểm theo tên phòng; đổi giờ lỗi không thay đổi lịch cũ | đặt Phòng Mai 4 giờ thành công, đặt Sen 2 giờ 1 phút bị từ chối, đổi Sen 2 giờ 1 phút giữ lịch cũ |
| 4 | docs/plans/duration-limit.md | ghi lại vi phạm baseline ở bước đổi giờ và kế hoạch sửa | đối chiếu 3 tiêu chí cũ |
| 5 | không sửa | build và chạy app sạch | `npm run build`; thử API mới |
