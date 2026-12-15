/** Định dạng số tiền theo locale vi-VN, mặc định VND (vd: 150000 → "150.000 ₫"). */
export function formatCurrency(amount: number, currency?: string): string {
  const code = currency ?? 'VND';
  try {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: code,
      maximumFractionDigits: code === 'VND' ? 0 : 2,
    }).format(amount);
  } catch {
    // Mã tiền tệ không hợp lệ → hiển thị dạng thô thay vì làm vỡ giao diện
    return `${amount.toLocaleString('vi-VN')} ${code}`;
  }
}

/** Cắt chuỗi dài hơn maxLength và thêm "..." ở cuối. */
export function truncateText(text: string, maxLength: number): string {
  if (maxLength < 0 || text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
}

/** Kiểm tra email cơ bản: có phần local, @, tên miền và đuôi tối thiểu 2 ký tự. */
export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

/** Trì hoãn gọi fn cho đến khi không còn lần gọi nào trong `delay` ms. */
// Chữ ký bắt buộc của đề dùng any[] nên phải tắt rule riêng cho đúng dòng này.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function debounce<T extends (...args: any[]) => void>(fn: T, delay: number): T {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const debounced = (...args: Parameters<T>): void => {
    if (timer !== undefined) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = undefined;
      fn(...args);
    }, delay);
  };
  return debounced as T;
}
