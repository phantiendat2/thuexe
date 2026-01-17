// 1. Chức năng ẩn/hiện menu di động
document.addEventListener('DOMContentLoaded', function () {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function () {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // 3. Đảm bảo form chỉ nhận ngày trong tương lai (tùy chọn)
    const pickupDate = document.getElementById('pickupDate');
    const returnDate = document.getElementById('returnDate');

    if (pickupDate && returnDate) {
        const today = new Date().toISOString().split('T')[0];
        pickupDate.setAttribute('min', today);
        returnDate.setAttribute('min', today);

        pickupDate.addEventListener('change', function () {
            returnDate.setAttribute('min', this.value);
        });
    }

    // Gắn sự kiện cho form đặt xe nếu có trên trang này
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBooking);
    }
});


// Hàm hiển thị thông báo
function showMessage(message, classes) {
    const messageBox = document.getElementById('messageBox');
    if (!messageBox) return;

    messageBox.textContent = message;
    messageBox.className = `text-center text-sm py-2 px-4 rounded-md transition duration-300 ${classes}`;
    messageBox.classList.remove('hidden');

    // Ẩn thông báo sau 5 giây
    setTimeout(() => {
        messageBox.classList.add('hidden');
        messageBox.className = 'text-center text-sm py-2 rounded-md hidden';
    }, 5000);
}

// 2. Chức năng xử lý form đặt xe
function handleBooking(event) {
    event.preventDefault(); // Ngăn chặn form submit truyền thống

    const form = event.target;

    // Lấy dữ liệu form
    const formData = {
        name: form.name.value,
        pickupLocation: form.pickupLocation.value,
        pickupDate: form.pickupDate.value,
        returnDate: form.returnDate.value,
        phone: form.phone.value,
    };

    // Validation cơ bản
    if (!/^\d{10,11}$/.test(formData.phone)) {
        showMessage('Vui lòng nhập số điện thoại hợp lệ (10-11 chữ số).', 'bg-red-500 text-white');
        return;
    }

    // Giả lập gửi dữ liệu thành công
    console.log('Dữ liệu đặt xe:', formData);

    // Hiển thị thông báo thành công (thay cho alert())
    showMessage(`Đặt xe thành công! T-Bike sẽ liên hệ với bạn qua SĐT ${formData.phone} trong vòng 5 phút để xác nhận.`, 'bg-green-500 text-white');

    // Xóa form sau khi gửi thành công
    form.reset();
}
// Tự động highlight menu theo trang hiện tại
document.addEventListener('DOMContentLoaded', function () {
    const currentPage = window.location.pathname.split('/').pop(); // tên file hiện tại
    const links = document.querySelectorAll('.main-nav .nav-link');

    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
            link.classList.remove('text-secondary'); // bỏ màu xám mặc định
        }
    });
});
