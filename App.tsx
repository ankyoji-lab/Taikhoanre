
import React, { useState, useEffect } from 'react';
import { Product, AppStep, ViewMode, BankConfig, CustomerInfo } from './types';
import { PRODUCTS as INITIAL_PRODUCTS, BANK_INFO as INITIAL_BANK_INFO, ADMIN_CREDENTIALS } from './constants';
import ProductCard from './components/ProductCard';
import ChatWidget from './components/ChatWidget';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.SHOPPING);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  
  // Dynamic Data State
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [bankInfo, setBankInfo] = useState<BankConfig>(INITIAL_BANK_INFO);
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    fullName: '',
    zaloPhone: '',
    email: ''
  });

  // Admin state
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [adminError, setAdminError] = useState('');
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Product Form State
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    price: 0,
    description: '',
    duration: '',
    category: '',
    icon: 'fa-box',
    features: []
  });

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setStep(AppStep.DETAILS);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(AppStep.PAYMENT);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTransferred = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setStep(AppStep.SUCCESS);
    }, 3000);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const typedUser = adminUser.trim();
    const typedPass = adminPass.trim();

    if (typedUser === ADMIN_CREDENTIALS.username && typedPass === ADMIN_CREDENTIALS.password) {
      setStep(AppStep.ADMIN_DASHBOARD);
      setAdminError('');
    } else {
      setAdminError('Tên đăng nhập hoặc mật khẩu không đúng. Vui lòng kiểm tra lại!');
    }
  };

  const generateVietQR = (product: Product) => {
    const memo = `AUTOLICENSE_${product.id}_${customerInfo.zaloPhone || Math.floor(Math.random() * 1000)}`;
    return `https://img.vietqr.io/image/${bankInfo.bankCode}-${bankInfo.accountNumber}-compact2.png?amount=${product.price}&addInfo=${encodeURIComponent(memo)}&accountName=${encodeURIComponent(bankInfo.accountName)}`;
  };

  // Admin Actions
  const openAddProduct = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      price: 0,
      description: '',
      duration: '',
      category: '',
      icon: 'fa-box',
      features: []
    });
    setIsProductModalOpen(true);
  };

  const openEditProduct = (product: Product) => {
    setEditingProduct(product);
    setFormData({ ...product });
    setIsProductModalOpen(true);
  };

  const deleteProduct = (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const saveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      setProducts(products.map(p => p.id === editingProduct.id ? { ...p, ...formData } as Product : p));
    } else {
      const newProduct: Product = {
        ...formData,
        id: `prod-${Date.now()}`,
        features: formData.features || []
      } as Product;
      setProducts([...products, newProduct]);
    }
    setIsProductModalOpen(false);
  };

  const handleBankChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setBankInfo(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setStep(AppStep.SHOPPING)}
          >
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <i className="fas fa-bolt"></i>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              AutoLicense
            </span>
          </div>
          
          <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-500">
            <button onClick={() => setStep(AppStep.SHOPPING)} className={step === AppStep.SHOPPING ? "text-blue-600" : "hover:text-blue-600 transition-colors"}>Cửa hàng</button>
            <a href="#" className="hover:text-blue-600 transition-colors">Bảng giá</a>
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => window.open(bankInfo.zaloLink, '_blank')}
              className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-blue-700 transition-all shadow-md active:scale-95"
            >
              <i className="fab fa-whatsapp"></i>
              Zalo hỗ trợ
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-6xl w-full mx-auto px-4 py-8">
        {step === AppStep.SHOPPING && (
          <div className="animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-gray-100 pb-6">
              <div>
                <h1 className="text-3xl font-black text-gray-900 mb-2">Sản phẩm nổi bật</h1>
                <p className="text-gray-500 font-medium">Hệ thống tự động, nhận tài khoản ngay sau 3s</p>
              </div>
              
              <div className="flex items-center bg-gray-200 p-1 rounded-xl shadow-inner">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'}`}
                >
                  <i className="fas fa-th-large mr-2"></i>Lưới
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'}`}
                >
                  <i className="fas fa-list mr-2"></i>Danh sách
                </button>
              </div>
            </div>

            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map(product => (
                  <ProductCard key={product.id} product={product} onSelect={handleSelectProduct} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {products.map(product => (
                  <div key={product.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-center gap-6 hover:shadow-md hover:border-blue-100 transition-all group">
                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all transform group-hover:rotate-6">
                      <i className={`fas ${product.icon} text-2xl`}></i>
                    </div>
                    <div className="flex-grow text-center md:text-left">
                      <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg text-gray-800">{product.name}</h3>
                        <span className="inline-block px-2 py-0.5 bg-gray-100 text-gray-500 text-[10px] font-bold uppercase rounded-md w-fit mx-auto md:mx-0">
                          {product.category}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 line-clamp-1">{product.description}</p>
                    </div>
                    <div className="flex flex-col items-center md:items-end shrink-0 min-w-[120px]">
                      <span className="text-xl font-extrabold text-blue-600">{product.price.toLocaleString('vi-VN')}đ</span>
                      <span className="text-xs text-gray-400 font-bold tracking-tight">Hạn dùng: {product.duration}</span>
                    </div>
                    <button 
                      onClick={() => handleSelectProduct(product)}
                      className="w-full md:w-auto px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-95"
                    >
                      Mua ngay
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {step === AppStep.DETAILS && selectedProduct && (
          <div className="max-w-xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-gray-50">
            <div className="p-8">
              <button onClick={() => setStep(AppStep.SHOPPING)} className="text-gray-400 hover:text-gray-600 mb-6 flex items-center gap-2 text-sm font-bold">
                <i className="fas fa-arrow-left"></i> Quay lại cửa hàng
              </button>
              
              <div className="text-center mb-8">
                <h2 className="text-2xl font-black text-gray-900 mb-2">Thông tin kích hoạt</h2>
                <p className="text-sm text-gray-500 font-medium italic">Chúng tôi sẽ gửi thông tin tài khoản qua Zalo và Email của bạn.</p>
              </div>

              <div className="bg-blue-50/50 p-4 rounded-2xl flex items-center gap-4 mb-8 border border-blue-100">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm">
                  <i className={`fas ${selectedProduct.icon} text-xl`}></i>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Đang chọn sản phẩm:</p>
                  <p className="font-bold text-gray-800">{selectedProduct.name} - {selectedProduct.price.toLocaleString('vi-VN')}đ</p>
                </div>
              </div>

              <form onSubmit={handleDetailsSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Họ và tên</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"><i className="fas fa-user"></i></span>
                    <input 
                      required
                      value={customerInfo.fullName}
                      onChange={e => setCustomerInfo({...customerInfo, fullName: e.target.value})}
                      className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-bold"
                      placeholder="Nguyễn Văn A"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Số điện thoại Zalo</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"><i className="fab fa-whatsapp"></i></span>
                    <input 
                      required
                      type="tel"
                      value={customerInfo.zaloPhone}
                      onChange={e => setCustomerInfo({...customerInfo, zaloPhone: e.target.value})}
                      className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-bold"
                      placeholder="09xx xxx xxx"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Địa chỉ Gmail</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"><i className="fas fa-envelope"></i></span>
                    <input 
                      required
                      type="email"
                      value={customerInfo.email}
                      onChange={e => setCustomerInfo({...customerInfo, email: e.target.value})}
                      className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-bold"
                      placeholder="example@gmail.com"
                    />
                  </div>
                </div>
                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black shadow-xl hover:bg-blue-700 transition-all active:scale-[0.98]"
                  >
                    Xác nhận & Thanh toán <i className="fas fa-arrow-right ml-2"></i>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {step === AppStep.PAYMENT && selectedProduct && (
          <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-gray-50">
            <div className="p-8">
              <button onClick={() => setStep(AppStep.DETAILS)} className="text-gray-400 hover:text-gray-600 mb-6 flex items-center gap-2 text-sm font-bold">
                <i className="fas fa-arrow-left"></i> Quay lại thông tin
              </button>
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                  <h2 className="text-2xl font-black text-gray-900 mb-6">Thanh toán</h2>
                  <div className="bg-gray-50 rounded-3xl p-6 mb-8 border border-gray-100 shadow-inner">
                    <div className="flex justify-between mb-4 border-b border-gray-200 pb-2">
                      <span className="text-gray-500 font-medium">Khách hàng:</span>
                      <span className="font-bold text-gray-900">{customerInfo.fullName}</span>
                    </div>
                    <div className="flex justify-between mb-4 border-b border-gray-200 pb-2">
                      <span className="text-gray-500 font-medium">Sản phẩm:</span>
                      <span className="font-bold text-gray-900">{selectedProduct.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-black">Cần thanh toán:</span>
                      <span className="font-black text-blue-600 text-2xl">{selectedProduct.price.toLocaleString('vi-VN')}đ</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <button 
                      onClick={handleTransferred}
                      disabled={isVerifying}
                      className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black shadow-xl hover:bg-blue-700 disabled:bg-gray-400 transition-all active:scale-[0.98]"
                    >
                      {isVerifying ? <><i className="fas fa-spinner fa-spin mr-2"></i> Đang xác thực...</> : 'Tôi đã chuyển khoản'}
                    </button>
                    <p className="text-[11px] text-gray-400 text-center font-medium leading-relaxed px-4">
                      Vui lòng quét mã QR và chuyển khoản chính xác số tiền. Tài khoản sẽ được gửi tới <strong>{customerInfo.email}</strong> ngay sau khi hệ thống nhận được tiền.
                    </p>
                  </div>
                </div>
                <div className="w-full md:w-64 flex flex-col items-center">
                  <div className="bg-white p-5 rounded-[2rem] border-2 border-blue-50 shadow-inner mb-4">
                    <img src={generateVietQR(selectedProduct)} alt="QR" className="w-full h-auto rounded-xl" />
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-black text-gray-600 uppercase tracking-tighter">{bankInfo.bankName}</p>
                    <p className="text-[11px] text-gray-400 font-bold">STK: {bankInfo.accountNumber}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === AppStep.SUCCESS && selectedProduct && (
          <div className="max-w-lg mx-auto text-center py-10 animate-in bounce-in duration-700">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-500 text-4xl mx-auto mb-8 shadow-inner ring-8 ring-green-50">
              <i className="fas fa-check"></i>
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-4">Hoàn tất giao dịch!</h2>
            <p className="text-gray-500 mb-10 leading-relaxed font-medium">
              Chào <strong>{customerInfo.fullName}</strong>,<br/>
              Thanh toán cho <strong>{selectedProduct.name}</strong> đã được xác nhận.<br/>
              Vui lòng nhấn nút bên dưới để nhận thông tin kích hoạt gửi qua Zalo <strong>{customerInfo.zaloPhone}</strong>.
            </p>
            <div className="space-y-4">
              <button 
                onClick={() => window.open(bankInfo.zaloLink, '_blank')} 
                className="w-full py-5 bg-[#0068ff] text-white rounded-2xl font-black shadow-xl hover:bg-[#0052cc] transition-all flex items-center justify-center gap-3 text-lg active:scale-95"
              >
                 <i className="fab fa-whatsapp text-2xl"></i> Nhận tài khoản qua Zalo
              </button>
              <button onClick={() => setStep(AppStep.SHOPPING)} className="text-gray-400 hover:text-gray-600 text-sm font-bold underline">
                Quay lại trang chủ
              </button>
            </div>
          </div>
        )}

        {step === AppStep.ADMIN_LOGIN && (
          <div className="max-w-md mx-auto bg-white p-10 rounded-3xl shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl shadow-lg ring-4 ring-gray-50">
                <i className="fas fa-user-shield"></i>
              </div>
              <h2 className="text-2xl font-black text-gray-900">Quản trị hệ thống</h2>
              <p className="text-sm text-gray-500 font-medium">Nhập thông tin đăng nhập cố định</p>
            </div>
            <form onSubmit={handleAdminLogin} className="space-y-5">
              <div>
                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Tên đăng nhập</label>
                <input 
                  type="text" 
                  value={adminUser}
                  onChange={(e) => setAdminUser(e.target.value)}
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-bold" 
                  placeholder="admin"
                  required 
                />
              </div>
              <div>
                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Mật khẩu</label>
                <input 
                  type="password" 
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-bold" 
                  placeholder="123456"
                  required 
                />
              </div>
              {adminError && (
                <div className="p-4 bg-red-50 text-red-600 text-xs font-bold rounded-xl flex items-center gap-3 border border-red-100 animate-in slide-in-from-top-2">
                  <i className="fas fa-exclamation-triangle"></i> {adminError}
                </div>
              )}
              <button type="submit" className="w-full py-4 bg-gray-900 text-white rounded-xl font-black hover:bg-black transition-all shadow-xl active:scale-95 mt-2">
                Đăng nhập
              </button>
              <button 
                type="button" 
                onClick={() => setStep(AppStep.SHOPPING)}
                className="w-full text-gray-400 text-xs font-bold py-2 hover:text-gray-600 transition-colors"
              >
                Hủy bỏ và quay lại
              </button>
            </form>
          </div>
        )}

        {step === AppStep.ADMIN_DASHBOARD && (
          <div className="animate-in fade-in duration-500 space-y-12">
            <div className="flex justify-between items-center pb-6 border-b border-gray-100">
              <div>
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">Tổng quan quản trị</h2>
                <p className="text-gray-500 font-medium">Chào mừng, Admin! Bạn có toàn quyền quản lý hệ thống.</p>
              </div>
              <button 
                onClick={() => setStep(AppStep.SHOPPING)} 
                className="px-6 py-2.5 bg-red-50 text-red-600 rounded-xl text-sm font-black hover:bg-red-100 transition-all border border-red-100"
              >
                <i className="fas fa-sign-out-alt mr-2"></i> Đăng xuất
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-lg transition-all">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-all group-hover:scale-125 text-blue-600">
                  <i className="fas fa-coins text-7xl"></i>
                </div>
                <span className="text-gray-400 text-xs font-black uppercase tracking-widest">Doanh thu hôm nay</span>
                <p className="text-3xl font-black text-gray-900 mt-2">3,450,000đ</p>
                <div className="mt-4 flex items-center text-green-500 text-xs font-black">
                  <i className="fas fa-arrow-up mr-1"></i> +12.5% so với hôm qua
                </div>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-lg transition-all">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-all group-hover:scale-125 text-green-600">
                  <i className="fas fa-shopping-cart text-7xl"></i>
                </div>
                <span className="text-gray-400 text-xs font-black uppercase tracking-widest">Đơn hàng mới</span>
                <p className="text-3xl font-black text-gray-900 mt-2">12</p>
                <div className="mt-4 flex items-center text-blue-500 text-xs font-black">
                  Tất cả đơn hàng đã xử lý
                </div>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-lg transition-all">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-all group-hover:scale-125 text-orange-600">
                  <i className="fas fa-box text-7xl"></i>
                </div>
                <span className="text-gray-400 text-xs font-black uppercase tracking-widest">Sản phẩm</span>
                <p className="text-3xl font-black text-gray-900 mt-2">{products.length}</p>
                <div className="mt-4 flex items-center text-orange-500 text-xs font-black">
                  Cập nhật kho hàng AI
                </div>
              </div>
            </div>

            {/* Bank Settings Section */}
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-8">
              <h3 className="font-black text-xl text-gray-800 tracking-tight mb-6">Cấu hình Ngân hàng & Zalo</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Tên ngân hàng</label>
                  <input 
                    name="bankName"
                    value={bankInfo.bankName}
                    onChange={handleBankChange}
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Mã ngân hàng (VietQR)</label>
                  <input 
                    name="bankCode"
                    value={bankInfo.bankCode}
                    onChange={handleBankChange}
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Số tài khoản</label>
                  <input 
                    name="accountNumber"
                    value={bankInfo.accountNumber}
                    onChange={handleBankChange}
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Tên chủ tài khoản</label>
                  <input 
                    name="accountName"
                    value={bankInfo.accountName}
                    onChange={handleBankChange}
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold" 
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Link Zalo hỗ trợ</label>
                  <input 
                    name="zaloLink"
                    value={bankInfo.zaloLink}
                    onChange={handleBankChange}
                    className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-blue-600 underline" 
                  />
                </div>
              </div>
              <div className="mt-6 p-4 bg-blue-50 text-blue-600 text-xs font-bold rounded-xl flex items-center gap-3">
                <i className="fas fa-info-circle"></i>
                Thông tin này sẽ được cập nhật ngay lập tức cho trang thanh toán và chatbot.
              </div>
            </div>

            {/* Product Management Section */}
            <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm">
              <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-gray-50/30">
                <h3 className="font-black text-xl text-gray-800 tracking-tight">Quản lý Sản phẩm</h3>
                <button 
                  onClick={openAddProduct}
                  className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-black hover:shadow-lg hover:shadow-blue-200 transition-all flex items-center gap-2"
                >
                  <i className="fas fa-plus"></i> Thêm sản phẩm mới
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 text-gray-400">
                    <tr>
                      <th className="px-8 py-6 font-black uppercase tracking-widest text-[10px]">Tên Sản phẩm</th>
                      <th className="px-8 py-6 font-black uppercase tracking-widest text-[10px]">Đơn giá</th>
                      <th className="px-8 py-6 font-black uppercase tracking-widest text-[10px]">Thời hạn</th>
                      <th className="px-8 py-6 font-black uppercase tracking-widest text-[10px]">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-blue-50/20 transition-colors group">
                        <td className="px-8 py-6 font-bold text-gray-800 flex items-center gap-4">
                           <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                             <i className={`fas ${p.icon}`}></i>
                           </div>
                           {p.name}
                        </td>
                        <td className="px-8 py-6 font-black text-gray-600">{p.price.toLocaleString('vi-VN')}đ</td>
                        <td className="px-8 py-6">
                          <span className="px-2.5 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black uppercase">
                            {p.duration}
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <button 
                            onClick={() => openEditProduct(p)}
                            className="text-blue-600 hover:text-blue-800 mr-6 font-black text-xs transition-colors"
                          >
                            Sửa
                          </button>
                          <button 
                            onClick={() => deleteProduct(p.id)}
                            className="text-red-500 hover:text-red-700 font-black text-xs transition-colors"
                          >
                            Xóa
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Product Modal */}
        {isProductModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white w-full max-w-2xl rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
              <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-gray-50/30">
                <h3 className="font-black text-xl text-gray-900">
                  {editingProduct ? 'Cập nhật Sản phẩm' : 'Thêm Sản phẩm mới'}
                </h3>
                <button onClick={() => setIsProductModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <i className="fas fa-times text-xl"></i>
                </button>
              </div>
              <form onSubmit={saveProduct} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Tên sản phẩm</label>
                    <input 
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold"
                      placeholder="VD: Netflix Premium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Giá tiền (VNĐ)</label>
                    <input 
                      required
                      type="number"
                      value={formData.price}
                      onChange={e => setFormData({ ...formData, price: Number(e.target.value) })}
                      className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Thời hạn</label>
                    <input 
                      required
                      value={formData.duration}
                      onChange={e => setFormData({ ...formData, duration: e.target.value })}
                      className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold"
                      placeholder="VD: 1 Tháng / 1 Năm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Danh mục</label>
                    <input 
                      required
                      value={formData.category}
                      onChange={e => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold"
                      placeholder="VD: Phim Ảnh"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Icon (FontAwesome)</label>
                    <input 
                      required
                      value={formData.icon}
                      onChange={e => setFormData({ ...formData, icon: e.target.value })}
                      className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold"
                      placeholder="VD: fa-play"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Mô tả ngắn</label>
                    <textarea 
                      required
                      value={formData.description}
                      onChange={e => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-5 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold h-24"
                      placeholder="Mô tả quyền lợi tài khoản..."
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setIsProductModalOpen(false)}
                    className="px-8 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-all"
                  >
                    Hủy
                  </button>
                  <button 
                    type="submit"
                    className="px-12 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all"
                  >
                    Lưu sản phẩm
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      <ChatWidget />

      <footer className="mt-auto py-12 text-center border-t border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
              <i className="fas fa-bolt text-sm"></i>
            </div>
            <span className="font-black text-gray-900 tracking-tighter">AutoLicense Store</span>
          </div>
          <p className="text-[11px] text-gray-400 mb-6 uppercase tracking-widest font-black">Chuyên cung cấp tài khoản bản quyền giá rẻ - Uy tín hàng đầu</p>
          <div className="flex justify-center gap-6 text-gray-400 mb-8">
            <i className="fab fa-facebook text-xl hover:text-blue-600 cursor-pointer transition-colors"></i>
            <i className="fab fa-telegram text-xl hover:text-blue-400 cursor-pointer transition-colors"></i>
            <i className="fas fa-shield-alt text-xl hover:text-green-500 cursor-pointer transition-colors"></i>
          </div>
          <button 
            onClick={() => {
              setAdminUser('');
              setAdminPass('');
              setAdminError('');
              setStep(AppStep.ADMIN_LOGIN);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-[10px] font-black text-gray-300 hover:text-gray-900 px-6 py-2 border border-gray-100 rounded-full transition-all hover:bg-gray-50 uppercase tracking-widest"
          >
            Quản trị viên
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
