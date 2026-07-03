# LuxeDecor - Premium Furniture Store (Full-Stack)

Dự án full-stack thương mại điện tử chuyên cung cấp đồ nội thất cao cấp làm từ gỗ tự nhiên, xây dựng trên nền tảng **Node.js + Express** (Backend), **MySQL + Sequelize ORM** (Database) và **React + Vite + Tailwind CSS** (Frontend).

## 📁 Cấu trúc thư mục (Project Structure)

```text
furniture_store/
│
├── backend/
│   ├── src/
│   │   ├── config/          # Cấu hình Sequelize DB
│   │   ├── controllers/     # Xử lý Logic Request & Response (MVC)
│   │   ├── middleware/      # JWT Authentication & Admin Guards
│   │   ├── models/          # Sequelize Models & Associations
│   │   ├── routes/          # Express Route Mappings
│   │   ├── services/        # Business Logic & DB Transactions
│   │   ├── uploads/         # Thư mục chứa tệp tin ảnh tải lên
│   │   ├── seed/            # Seeder nạp dữ liệu mẫu
│   │   └── app.js           # Khởi tạo Express
│   ├── server.js            # Entry Point Server
│   ├── package.json
│   ├── .env
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── api/             # Axios Client & Interceptors
│   │   ├── components/      # UI Components dùng chung (Navbar, Footer, ProductCard)
│   │   ├── pages/           # Các Trang hiển thị
│   │   ├── store/           # Redux Toolkit (Auth & Cart state)
│   │   ├── styles/          # index.css & Tailwind config
│   │   ├── App.jsx          # Cấu hình React Router & Guards
│   │   └── main.jsx         # Khởi chạy React App với Redux Provider
│   ├── package.json
│   ├── .env
│   └── tailwind.config.js
│
└── README.md
```

---

## 🛠️ Hướng dẫn cài đặt & Chạy dự án (Getting Started)

### 1. Cấu hình Cơ sở dữ liệu (Database Setup)
* Đảm bảo dịch vụ **MySQL** đã khởi chạy trên hệ thống của bạn (Ví dụ: XAMPP, Laragon, MySQL Installer).
* Tạo một cơ sở dữ liệu trống có tên: `furniture_store`.

### 2. Thiết lập Backend
Di chuyển vào thư mục backend và khởi tạo:
```bash
cd backend
# Cài đặt thư viện phụ thuộc
npm install

# (Tùy chọn) Chạy Seeder để tạo bảng và nạp dữ liệu mẫu
node src/seed/seeder.js

# Khởi chạy chế độ phát triển (nodemon)
npm run dev
```

### 3. Thiết lập Frontend
Mở cửa sổ terminal mới, di chuyển vào thư mục frontend:
```bash
cd frontend
# Cài đặt thư viện phụ thuộc
npm install --legacy-peer-deps

# Khởi chạy Vite Dev Server
npm run dev
```

---

## 🔑 Tài khoản thử nghiệm (Sample Accounts)
Nếu bạn đã chạy seeder (`node src/seed/seeder.js`), các tài khoản sau đã sẵn sàng để sử dụng:

* **Tài khoản quản trị (Admin):**
  * Email: `admin@furniture.com`
  * Mật khẩu: `admin123`
  * Quyền: Quản lý đơn hàng, thêm sản phẩm, thêm danh mục.

* **Tài khoản khách hàng (User):**
  * Email: `john@gmail.com`
  * Mật khẩu: `user123`
  * Quyền: Đặt hàng, quản lý giỏ hàng, viết đánh giá sản phẩm.

* **Mã giảm giá mẫu (Voucher):**
  * `WELCOME10` (Giảm 10% cho đơn hàng từ $100)
  * `BIGDISCOUNT` (Giảm $100 cố định cho đơn hàng từ $500)

---

## 🇻🇳 Giải thích & Đánh giá Kiến trúc (Architecture Review)

### 1. Kiến trúc Backend (MVC & Service Layer)
* **Models Layer:** Sử dụng Sequelize định nghĩa quan hệ khoá ngoại chặt chẽ.
  * Quan hệ 1-N giữa `Category` và `Product` đảm bảo phân loại sản phẩm.
  * Quan hệ 1-N giữa `User` và `Order` hỗ trợ truy xuất lịch sử mua hàng.
  * Quan hệ 1-N giữa `Order` và `OrderItem` lưu trữ chi tiết lịch sử mua sắm với giá cố định tại thời điểm mua (Tránh lỗi thay đổi giá sản phẩm sau này).
  * Quan hệ `User` - `Product` thông qua bảng liên kết `Review` và `Cart`.
* **Services Layer:** Đóng vai trò là nơi xử lý Logic chính (Business Logic) và các giao dịch cơ sở dữ liệu phức tạp. Ví dụ, trong `orderService.js`, quá trình đặt hàng sử dụng **Sequelize Transaction** để đảm bảo tính toàn vẹn dữ liệu: Nếu một sản phẩm hết hàng hoặc voucher lỗi, toàn bộ quá trình tạo đơn hàng sẽ bị hủy bỏ (rollback), tránh việc trừ hàng lỗi.
* **Controllers & Routes:** Đảm nhận nhiệm vụ bóc tách dữ liệu từ request, điều hướng sang dịch vụ tương ứng và trả về mã lỗi HTTP chuẩn RESTful API (200, 201, 400, 401, 403, 404, 500).

### 2. Kiến trúc Frontend (State Management & Security)
* **Redux Toolkit:** Quản trị trạng thái đăng nhập toàn cục (`authSlice`) và giỏ hàng (`cartSlice`). Giúp đồng bộ số lượng sản phẩm trên góc giỏ hàng tức thì khi người dùng nhấp chọn mua sắm.
* **Axios Interceptors:** Tự động đính kèm mã JWT Token từ localStorage vào Header `Authorization` dưới dạng Bearer cho mỗi request bảo mật. Tích hợp xử lý tự động giải nén dữ liệu (`response.data`) giúp tinh giản mã nguồn.
* **React Router Guard (`ProtectedRoute`):** Bảo vệ các trang nhạy cảm như Giỏ hàng, Thanh toán, Hồ sơ cá nhân và bảng điều khiển Admin, ngăn chặn người dùng chưa xác thực truy cập trái phép.

### 3. Đánh giá tính Premium & Trực quan (Premium Design)
* **Giao diện hiện đại:** Tích hợp bộ mã màu đặc sắc gồm tông xanh ngọc/xám slate lịch lãm kết hợp cùng màu vàng đồng (gold) sang trọng làm điểm nhấn.
* **Thư viện tối ưu:** Sử dụng `Framer Motion` cho hoạt ảnh chuyển động mượt mà, `React Icons` hiển thị sắc nét, và `SweetAlert2` thay thế các hộp thoại báo lỗi/thành công đơn điệu của trình duyệt.
