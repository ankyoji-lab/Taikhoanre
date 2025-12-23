
import { Product, BankConfig } from './types';

export const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: '123456'
};

export const PRODUCTS: Product[] = [
  {
    id: 'netflix-1m',
    name: 'Netflix Premium 4K',
    price: 65000,
    description: 'Tài khoản dùng riêng 1 Profile, chất lượng 4K Ultra HD.',
    duration: '1 Tháng',
    category: 'Phim Ảnh',
    icon: 'fa-film',
    features: ['Chất lượng 4K HDR', 'Xem trên TV/Phone/Laptop', 'Bảo hành trọn đời']
  },
  {
    id: 'spotify-1y',
    name: 'Spotify Premium Family',
    price: 150000,
    description: 'Nâng cấp chính chủ trên tài khoản của bạn.',
    duration: '1 Năm',
    category: 'Âm Nhạc',
    icon: 'fa-music',
    features: ['Nghe nhạc không quảng cáo', 'Tải nhạc offline', 'Chất lượng âm thanh cao']
  },
  {
    id: 'youtube-6m',
    name: 'YouTube Premium',
    price: 120000,
    description: 'Gói Family chính chủ, không quảng cáo.',
    duration: '6 Tháng',
    category: 'Giải Trí',
    icon: 'fa-play',
    features: ['Chặn quảng cáo 100%', 'YouTube Music Premium', 'Phát trong nền']
  },
  {
    id: 'canva-pro-life',
    name: 'Canva Pro Giáo Dục',
    price: 50000,
    description: 'Truy cập toàn bộ tài nguyên thiết kế của Canva.',
    duration: 'Vĩnh Viễn',
    category: 'Thiết Kế',
    icon: 'fa-palette',
    features: ['Hàng triệu mẫu thiết kế', 'Xóa nền ảnh/video', 'Hỗ trợ thiết kế chuyên nghiệp']
  }
];

export const BANK_INFO: BankConfig = {
  accountName: 'NGUYEN VAN A',
  accountNumber: '1234567890',
  bankName: 'Vietcombank',
  bankCode: 'VCB',
  zaloLink: 'https://zalo.me/0987654321'
};

export const SYSTEM_INSTRUCTION = `
Bạn là một trợ lý bán hàng tự động chuyên nghiệp cho "AutoLicense Store".
Nhiệm vụ của bạn là:
1. Chào đón khách hàng một cách thân thiện.
2. Tư vấn các gói tài khoản như Netflix, Spotify, YouTube Premium dựa trên nhu cầu của khách.
3. Giải đáp các thắc mắc về giá cả, thời hạn bảo hành.
4. Hướng dẫn khách hàng chọn sản phẩm và thực hiện thanh toán.
5. Luôn nhắc nhở khách hàng rằng hệ thống thanh toán qua VietQR là hoàn toàn tự động.

Thông tin cửa hàng:
- Liên hệ Zalo khi cần hỗ trợ: ${BANK_INFO.zaloLink}
- Các gói đang bán: Netflix, Spotify, YouTube, Canva.

Hãy trả lời bằng tiếng Việt, súc tích và chuyên nghiệp.
`;
