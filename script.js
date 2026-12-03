/* ==================================
   PDF LIBRARY DATABASE
   Change the PDF paths to match
   the actual names of your files.
================================== */

const courses = [
    {
        title: "Python Complete Notes",
        description: "Learn Python programming from basics to advanced concepts.",
        category: "Beginner",
        icon: "🐍",
        pdf: "Python_Notes_White_BlackCode.pdf"
    },
     {
        title: "DSA(DATA STRUCTURE AND ALGORITHEMS Complete Notes",
        description: "Learn Python programming from basics to advanced concepts.",
        category: "Beginner",
        icon: "🐍",
        pdf: "Python_Notes_White_BlackCode.pdf"
    },
    {
        title: "C Programming Basics",
        description: "Learn C language, variables, loops, functions and more.",
        category: "Beginner",
        icon: "💻",
        pdf: "pdfs/c-language.pdf"
    },
    {
        title: "HTML Complete Guide",
        description: "Learn HTML and create your own web pages.",
        category: "Web Development",
        icon: "🌐",
        pdf: "pdfs/html.pdf"
    },
    {
        title: "CSS Web Design",
        description: "Style websites using CSS and responsive design.",
        category: "Web Development",
        icon: "🎨",
        pdf: "pdfs/css.pdf"
    },
    {
        title: "JavaScript Guide",
        description: "Learn JavaScript to build interactive websites.",
        category: "Web Development",
        icon: "⚡",
        pdf: "pdfs/javascript.pdf"
    },
    {
        title: "SQL Database Notes",
        description: "Learn SQL queries and database fundamentals.",
        category: "Advanced",
        icon: "🗄️",
        pdf: "pdfs/sql.pdf"
    }
];


/* ==================================
   DISPLAY COURSES
================================== */

const libraryGrid = document.getElementById("libraryGrid");

function displayCourses(list) {

    libraryGrid.innerHTML = "";

    list.forEach((course) => {

        const card = document.createElement("article");
        card.className = "card";

        card.innerHTML = `
            <div class="card-icon">${course.icon}</div>

            <span class="category">${course.category}</span>

            <h2>${course.title}</h2>

            <p>${course.description}</p>

            <div class="card-buttons">

                <button class="btn preview-btn">
                    Preview
                </button>

                <a class="btn download-btn"
                   href="${course.pdf}"
                   download>
                   ⬇ Download
                </a>

            </div>
        `;

        const previewButton = card.querySelector(".preview-btn");

        previewButton.addEventListener("click", () => {
            showPreview(course.title, course.description, course.pdf);
        });

        libraryGrid.appendChild(card);
    });

    document.getElementById("noResults").style.display =
        list.length === 0 ? "block" : "none";
}

displayCourses(courses);


/* ==================================
   PDF PREVIEW
================================== */

function showPreview(title, description, pdfPath) {

    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalDescription").textContent = description;

    document.getElementById("pdfFrame").src = pdfPath;

    const downloadLink = document.getElementById("modalDownload");
    downloadLink.href = pdfPath;
    downloadLink.setAttribute("download", title + ".pdf");

    document.getElementById("previewModal").classList.add("show");

    document.body.style.overflow = "hidden";
}

function closePreview() {

    document.getElementById("previewModal").classList.remove("show");

    document.getElementById("pdfFrame").src = "about:blank";

    document.body.style.overflow = "";
}

function closeOutside(event) {

    if (event.target.id === "previewModal") {
        closePreview();
    }
}


/* ==================================
   SEARCH
================================== */

document.getElementById("searchInput").addEventListener("input", function () {

    const searchText = this.value.toLowerCase().trim();

    const activeFilter =
        document.querySelector(".filter-btn.active").dataset.filter;

    const filtered = courses.filter(course => {

        const matchesSearch =
            course.title.toLowerCase().includes(searchText) ||
            course.description.toLowerCase().includes(searchText) ||
            course.category.toLowerCase().includes(searchText);

        const matchesCategory =
            activeFilter === "All" || course.category === activeFilter;

        return matchesSearch && matchesCategory;
    });

    displayCourses(filtered);
});


/* ==================================
   CATEGORY FILTER
================================== */

document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", function () {

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const category = this.dataset.filter;
        const searchText =
            document.getElementById("searchInput").value.toLowerCase().trim();

        const filtered = courses.filter(course => {

            const matchesSearch =
                course.title.toLowerCase().includes(searchText) ||
                course.description.toLowerCase().includes(searchText) ||
                course.category.toLowerCase().includes(searchText);

            const matchesCategory =
                category === "All" || course.category === category;

            return matchesSearch && matchesCategory;
        });

        displayCourses(filtered);
    });
});


/* ==================================
   ESC KEY CLOSE
================================== */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closePreview();
    }
});


/* ==================================
   MENU BUTTON
================================== */

function toggleMenu() {
    const filters = document.getElementById("filters");

    filters.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}
