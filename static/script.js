    window.showTab = function (tabId, button) {
        // Hide all tabs
        document.querySelectorAll(".tab").forEach(tab => {
            tab.classList.remove("active");
        });
        // Remove active class from all sidebar buttons
        document.querySelectorAll(".nav-btn").forEach(btn => {
            btn.classList.remove("active-btn");
        });
        // Show selected tab
        const selectedTab = document.getElementById(tabId);
        if (selectedTab) {
            selectedTab.classList.add("active");
        }
        // Highlight selected button
        if (button) {
            button.classList.add("active-btn");
        }
    };
    const defaultTab = document.getElementById("predict");
    if (defaultTab) {
        defaultTab.classList.add("active");
    }
    const defaultButton = document.querySelector(".nav-btn");
    if (defaultButton) {
        defaultButton.classList.add("active-btn");
    }
    const chartCanvas = document.getElementById("chart");
    if (chartCanvas) {
        new Chart(chartCanvas, {
            type: "doughnut",
            data: {
                labels: [
                    "Healthy Apple",
                    "Apple Scab",
                    "Rot Apple",
                    "Blotch Apple"
                ],
                datasets: [{
                    label: "Predictions",
                    data: [
                        45,
                        25,
                        18,
                        12
                    ],
                    backgroundColor: [
                        "#22c55e",
                        "#ef4444",
                        "#f97316",
                        "#3b82f6"
                    ],
                    borderColor: [
                        "#22c55e",
                        "#ef4444",
                        "#f97316",
                        "#3b82f6"
                    ],
                    borderWidth: 2,
                    hoverOffset: 20
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 2000,
                    animateRotate: true,
                    animateScale: true
                },
                plugins: {
                    legend: {
                        position: "bottom",
                        labels: {
                            color: "#ffffff",
                            padding: 20,
                            font: {
                                size: 14
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: "rgba(0,0,0,0.8)",
                        titleColor: "#ffffff",
                        bodyColor: "#ffffff",
                        padding: 12
                    }
                }
            }
        });
    }
    const fileInput = document.querySelector(
        'input[type="file"]'
    );
    if (fileInput) {
        fileInput.addEventListener("change", function () {
            const oldText = document.querySelector(
                ".selected-file"
            );
            if (oldText) {
                oldText.remove();
            }
            if (this.files.length > 0) {
                const fileName =
                    document.createElement("p");
                fileName.className =
                    "selected-file";
                fileName.textContent =
                    "📷 Selected File: " +
                    this.files[0].name;
                fileName.style.marginTop = "15px";
                fileName.style.color = "#cbd5e1";
                fileName.style.fontSize = "14px";
                fileInput.parentNode.appendChild(
                    fileName
                );
            }
        });
    }
    const resultCard = document.querySelector(
        ".result-card"
    );
    if (resultCard) {
        resultCard.animate(
            [
                {
                    opacity: 0,
                    transform: "translateY(30px)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0)"
                }
            ],
            {
                duration: 1000,
                easing: "ease-out",
                fill: "forwards"
            }
        );
    }
    const progressBar = document.querySelector(
        ".progress-bar"
    );
    if (progressBar) {
        const targetWidth =
            progressBar.style.width;
        progressBar.style.width = "0%";
        setTimeout(() => {
            progressBar.style.transition =
                "width 1.5s ease";
            progressBar.style.width =
                targetWidth;
        }, 200);
    }
    document.querySelectorAll(".nav-btn")
        .forEach(button => {
            button.addEventListener(
                "mouseenter",
                () => {
                    button.style.transform =
                        "translateX(8px) scale(1.02)";
                }
            );
            button.addEventListener(
                "mouseleave",
                () => {
                    button.style.transform =
                        "";
                }
            );
        });
