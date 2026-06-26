function checkLogin(inputPassword, storedPassword, userRole) {
    const isPasswordCorrect = inputPassword === storedPassword;

    if (!isPasswordCorrect) {
        console.log("Mật khẩu sai!");
        return;
    }

    console.log("Đăng nhập thành công!");

    if (userRole === "admin") {
        console.log("Chào mừng quản trị viên.");
        return;
    }

    if (userRole === "editor") {
        console.log("Chào mừng biên tập viên.");
        return;
    }

    console.log("Chào mừng thành viên.");
}

// Test case lỗi cũ
checkLogin(0, "0", "admin");

// Test case đúng
checkLogin("0", "0", "admin");

// Test case editor
checkLogin("123456", "123456", "editor");

// Test case member
checkLogin("abc", "abc", "member");