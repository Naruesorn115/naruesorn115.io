document.querySelectorAll(".profile-img").forEach((image) => {
    const preview = document.createElement("dialog");
    preview.className = "profile-preview";
    preview.dataset.thAriaLabel = "รูปโปรไฟล์ขนาดใหญ่";
    preview.dataset.enAriaLabel = "Expanded profile photo";
    preview.setAttribute("aria-label", preview.dataset.thAriaLabel);

    const closePreview = document.createElement("button");
    closePreview.className = "profile-preview-close";
    closePreview.type = "button";
    closePreview.dataset.th = "ปิด";
    closePreview.dataset.en = "Close";
    closePreview.textContent = document.documentElement.lang === "en" ? "Close" : "ปิด";
    closePreview.dataset.thAriaLabel = "ปิดรูปโปรไฟล์";
    closePreview.dataset.enAriaLabel = "Close profile photo";
    closePreview.setAttribute("aria-label", closePreview.dataset.thAriaLabel);

    const previewImage = document.createElement("img");
    previewImage.dataset.thAlt = "รูปโปรไฟล์ขนาดใหญ่";
    previewImage.dataset.enAlt = "Expanded profile photo";
    previewImage.alt = previewImage.dataset.thAlt;
    preview.append(closePreview, previewImage);

    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.dataset.thAriaLabel = "กดเพื่อดูรูปโปรไฟล์ขนาดใหญ่";
    image.dataset.enAriaLabel = "Click to view profile photo";
    image.setAttribute("aria-label", image.dataset.thAriaLabel);

    const openPreview = () => {
        previewImage.src = image.src;
        preview.showModal();
        closePreview.focus();
    };

    image.addEventListener("click", openPreview);
    image.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openPreview();
        }
    });
    closePreview.addEventListener("click", () => preview.close());
    preview.addEventListener("cancel", () => preview.close());
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && preview.open) preview.close();
    });
    preview.addEventListener("click", (event) => {
        if (event.target === preview) preview.close();
    });
    preview.addEventListener("close", () => image.focus());

    image.insertAdjacentElement("afterend", preview);
});

const currentPage = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".navbar a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
        link.setAttribute("aria-current", "page");
    }
});
