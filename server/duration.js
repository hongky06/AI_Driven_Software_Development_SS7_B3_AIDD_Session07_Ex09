export const MIN_MINUTES = 15;
export const MAI_MAX_MINUTES = 240;
export const OTHER_MAX_MINUTES = 120;

const toMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

export function checkDuration(startTime, endTime, roomName) {
  const length = toMinutes(endTime) - toMinutes(startTime);
  if (length < MIN_MINUTES) return 'Mỗi lịch cần dài ít nhất 15 phút';
  if (roomName === 'Phòng Mai' && length > MAI_MAX_MINUTES) return 'Phòng Mai: mỗi lịch dài tối đa 4 giờ';
  if (roomName !== 'Phòng Mai' && length > OTHER_MAX_MINUTES) return 'Mỗi lịch dài tối đa 2 giờ';
  return null;
}
