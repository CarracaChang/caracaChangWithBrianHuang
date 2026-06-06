
// 1. 定義切換主題的邏輯
function setupThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // 初始化：檢查 localStorage 是否有儲存紀錄，沒紀錄則預設一個值 但是我比較喜歡黑色的 所以我要改成dark
    const savedTheme = localStorage.getItem('theme') || 'light';
    htmlElement.setAttribute('data-bs-theme', savedTheme);

    // 如果按鈕存在，則監聽點擊事件
    if (toggleBtn) {
        toggleBtn.addEventListener('click', function () {
            const currentTheme = htmlElement.getAttribute('data-bs-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            htmlElement.setAttribute('data-bs-theme', newTheme);
            localStorage.setItem('theme', newTheme); // 存入記憶，下次換頁才不會跑掉
        });
    }
}

// 2. 載入導覽列
fetch('components/navbar.html')
    .then(response => response.text())
    .then(data => {
        const navPlaceholder = document.getElementById('navbar-placeholder');
        if (navPlaceholder) {
            navPlaceholder.outerHTML = data;
            // 重點：導覽列載入完成後，才去設定按鈕功能
            setupThemeToggle();
        }
    })
    .catch(err => console.error('無法載入 Navbar:', err));

// 3. 載入頁尾 (假設檔案名為 footer.html)
fetch('components/footer.html')
    .then(response => response.text())
    .then(data => {
        const footerPlaceholder = document.getElementById('footer-placeholder');
        if (footerPlaceholder) {
            footerPlaceholder.outerHTML = data;
        }
    })
    .catch(err => console.error('無法載入 Footer:', err));


// 宣告一個變數來儲存閃爍的計時器
let flashTimer = null;

function triggerTrollFeature() {
    // 第一層警告
    if (flashTimer === null) {
        if (confirm("你真的要按嗎")) {

            // 第二層警告
            if (confirm("你真的真的要按嗎")) {

                startCrazyFlashing();

            } else {
                alert("請不要按我，謝謝。");
            }
        } else {
            alert("請不要按我，謝謝。");
        }
    } else {
        alert("就跟你說不要按了齁");
        clearInterval(flashTimer);

        flashTimer = null;

        const htmlElement = document.documentElement;
        htmlElement.setAttribute('data-bs-theme', 'dark');
    }
}

function startCrazyFlashing() {
    if (flashTimer) return;

    const htmlElement = document.documentElement;

    // 設定每 200 ms 切換一次主題 
    flashTimer = setInterval(() => {
        const currentTheme = htmlElement.getAttribute('data-bs-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-bs-theme', nextTheme);
    }, 200);


}