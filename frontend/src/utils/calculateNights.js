const calculateNights = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;

  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);

  if (
    Number.isNaN(checkInDate.getTime()) ||
    Number.isNaN(checkOutDate.getTime())
  ) {
    return 0;
  }

  const diffInMs = checkOutDate - checkInDate;
  const nights = diffInMs / (1000 * 60 * 60 * 24);

  return nights > 0 ? nights : 0;
};

export default calculateNights;