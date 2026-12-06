// تفاعل صفحة منصات التعلم الإلكتروني
const welcomeButton = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");
const themeButton = document.getElementById("themeBtn");

welcomeButton.addEventListener("click", function () {
    welcomeMessage.textContent = "أهلًا بكِ في صفحة البحث عن منصات التعلم الإلكتروني، نتمنى لكِ قراءة ممتعة ومفيدة!";
});

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "العودة إلى اللون الأصلي";
    } else {
        themeButton.textContent = "تغيير لون الخلفية";
    }
});
