document.addEventListener('DOMContentLoaded', function () {

    const selectBtn = document.querySelector(".select");
    if (selectBtn) {
        selectBtn.addEventListener("click", () =>
            selectBtn.classList.toggle("select-clicked"),
        );
    } else {}
});

function copyText() {
    // Lấy phần tử textarea
    var textArea = document.getElementById("embed-code");

    // Chọn văn bản trong textarea
    textArea.select();
    textArea.setSelectionRange(0, 99999); // Dành cho thiết bị di động

    // Copy văn bản đã chọn
    document.execCommand("copy");
    alert("Đã copy đoạn mã");
    
}


// Lắng nghe sự kiện thay đổi màu sắc từ input

document.addEventListener('DOMContentLoaded', function () {

    const colorTheme = document.getElementById('color-picker-theme');
    const codeColorTheme = document.getElementById('code-color-theme');

    if (colorTheme) {
        colorTheme.addEventListener('input', function () {
            // Lấy giá trị màu mới
            const newColorTheme = colorTheme.value;
            // Thay đổi màu sắc của khối
            codeColorTheme.textContent = newColorTheme;

        });
    } else {}
});

document.addEventListener('DOMContentLoaded', function () {
    const colorButton = document.getElementById('color-picker-button');

    const codeColorButton = document.getElementById('code-color-button');
    if (colorButton) {

        colorButton.addEventListener('input', function () {
            // Lấy giá trị màu mới

            const newColorButton = colorButton.value;
            // Thay đổi màu sắc của khối

            codeColorButton.textContent = newColorButton;
        });
    } else {

    }
});