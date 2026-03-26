// ========== متغیرهای سراسری ==========
let currentDashboardCurrency = "AFN";
let favoriteProjects = JSON.parse(
  localStorage.getItem("favoriteProjects") || "[]",
);
let recentProjects = JSON.parse(localStorage.getItem("recentProjects") || "[]");
let currentCategory = "all";
let searchTerm = "";

// ========== داده‌های پروژه‌ها ==========
const projectsData = [
  // ===== محاسبات کانکریتی =====

  {
    id: "slab",
    name: "slabCalculator",
    description: "desc_slab",
    icon: "fas fa-border-all",
    category: "concrete",
    color: "#3498db",
    file: "slab-index.html",
    tags: ["concrete", "slab", "کانکریت", "سلب"],
  },
  {
    id: "beam",
    name: "beamCalculator",
    description: "desc_beam",
    icon: "fas fa-grip-lines",
    category: "concrete",
    color: "#2ecc71",
    file: "beam-index.html",
    tags: ["concrete", "beam", "کانکریت", "بیم"],
  },
  {
    id: "squareColumn",
    name: "squareColumn",
    description: "desc_squareColumn",
    icon: "fas fa-arrow-up",
    category: "concrete",
    color: "#e74c3c",
    file: "column-index.html",
    tags: ["concrete", "column", "square", "کانکریت", "ستون"],
  },
  {
    id: "roundColumn",
    name: "roundColumn",
    description: "desc_roundColumn",
    icon: "fas fa-circle",
    category: "concrete",
    color: "#f39c12",
    file: "roundcolumn-index.html",
    tags: ["concrete", "column", "round", "کانکریت", "ستون"],
  },
  {
    id: "foundation",
    name: "foundation",
    description: "desc_foundation",
    icon: "fas fa-layer-group",
    category: "concrete",
    color: "#1abc9c",
    file: "foundation-index.html",
    tags: ["concrete", "foundation", "کانکریت", "تهداب"],
  },
  {
    id: "circleFoundation",
    name: "circleFoundation",
    description: "desc_circleFoundation",
    icon: "fas fa-circle",
    category: "concrete",
    color: "#9b59b6",
    file: "circlefoundation-index.html",
    tags: ["concrete", "foundation", "circle", "کانکریت", "تهداب"],
  },
  {
    id: "stripFoundation",
    name: "stripFoundation",
    description: "desc_stripFoundation",
    icon: "fas fa-grip-lines-vertical",
    category: "concrete",
    color: "#34495e",
    file: "stripfoundation-index.html",
    tags: ["concrete", "foundation", "strip", "کانکریت", "تهداب"],
  },
  {
    id: "rcc4bar",
    name: "rcc4bar",
    description: "desc_rcc4bar",
    icon: "fas fa-border-all",
    category: "concrete",
    color: "#d35400",
    file: "rcc4bar-index.html",
    tags: ["concrete", "column", "4bar", "rcc", "کانکریت", "ستون"],
  },
  {
    id: "rcc6bar",
    name: "rcc6bar",
    description: "desc_rcc6bar",
    icon: "fas fa-border-all",
    category: "concrete",
    color: "#c0392b",
    file: "rcc6bar-index.html",
    tags: ["concrete", "column", "6bar", "rcc", "کانکریت", "ستون"],
  },
  {
    id: "rcc6bar-d2",
    name: "rcc6barD2",
    description: "desc_rcc6barD2",
    icon: "fas fa-border-all",
    category: "concrete",
    color: "#8e44ad",
    file: "rcc6bar-d2-index.html",
    tags: [
      "concrete",
      "column",
      "6bar",
      "double",
      "rcc",
      "کانکریت",
      "ستون",
      "دوطبقه",
    ],
  },
  {
    id: "rcc8bar",
    name: "rcc8bar",
    description: "desc_rcc8bar",
    icon: "fas fa-border-all",
    category: "concrete",
    color: "#755a00",
    file: "rcc8bar-index.html",
    tags: ["concrete", "column", "8bar", "rcc", "کانکریت", "ستون", "8 سیخ"],
  },
  {
    id: "rcc8bar-d2",
    name: "rcc8barD2",
    description: "desc_rcc8barD2",
    icon: "fas fa-border-all",
    category: "concrete",
    color: "#6e0000",
    file: "rcc8bar-d2-index.html",
    tags: [
      "concrete",
      "column",
      "8bar",
      "double",
      "rcc",
      "کانکریت",
      "ستون",
      "دوطبقه",
      "8 سیخ",
    ],
  },
  {
    id: "rcc8barbeam",
    name: "rcc8barBeam",
    description: "desc_rcc8barBeam",
    icon: "fas fa-grip-lines",
    category: "concrete",
    color: "#210055",
    file: "rcc8barbeam-index.html",
    tags: ["concrete", "beam", "8bar", "rcc", "کانکریت", "بیم", "8 سیخ"],
  },
  {
    id: "rcc8barbeam-d2",
    name: "rcc8barBeamD2",
    description: "desc_rcc8barBeamD2",
    icon: "fas fa-grip-lines",
    category: "concrete",
    color: "#004d0a",
    file: "rcc8barbeam-d2-index.html",
    tags: [
      "concrete",
      "beam",
      "8bar",
      "double",
      "rcc",
      "کانکریت",
      "بیم",
      "دوطبقه",
      "8 سیخ",
    ],
  },
  {
    id: "rcc10bar",
    name: "rcc10bar",
    description: "desc_rcc10bar",
    icon: "fas fa-border-all",
    category: "concrete",
    color: "#4b0069",
    file: "rcc10bar-index.html",
    tags: ["concrete", "column", "10bar", "rcc", "کانکریت", "ستون", "10 سیخ"],
  },
  {
    id: "rcc10bar-d2",
    name: "rcc10barD2",
    description: "desc_rcc10barD2",
    icon: "fas fa-border-all",
    category: "concrete",
    color: "#630063",
    file: "rcc10bar-d2-index.html",
    tags: [
      "concrete",
      "column",
      "10bar",
      "double",
      "rcc",
      "کانکریت",
      "ستون",
      "دوطبقه",
      "10 سیخ",
    ],
  },
  {
    id: "rcc10barbeam",
    name: "rcc10barBeam",
    description: "desc_rcc10barBeam",
    icon: "fas fa-grip-lines",
    category: "concrete",
    color: "#003618",
    file: "rcc10barbeam-index.html",
    tags: ["concrete", "beam", "10bar", "rcc", "کانکریت", "بیم", "10 سیخ"],
  },
  {
    id: "rcc10barbeam-d2",
    name: "rcc10barBeamD2",
    description: "desc_rcc10barBeamD2",
    icon: "fas fa-grip-lines",
    category: "concrete",
    color: "#2d0075",
    file: "rcc10barbeam-d2-index.html",
    tags: [
      "concrete",
      "beam",
      "10bar",
      "double",
      "rcc",
      "کانکریت",
      "بیم",
      "دوطبقه",
      "10 سیخ",
    ],
  },
  {
    id: "rcc12barbeam",
    name: "rcc12barBeam",
    description: "desc_rcc12barBeam",
    icon: "fas fa-grip-lines",
    category: "concrete",
    color: "#280038",
    file: "rcc12barbeam-index.html",
    tags: ["concrete", "beam", "12bar", "rcc", "کانکریت", "بیم", "12 سیخ"],
  },
  {
    id: "rcc12barbeam-d2",
    name: "rcc12barBeamD2",
    description: "desc_rcc12barBeamD2",
    icon: "fas fa-grip-lines",
    category: "concrete",
    color: "#450063",
    file: "rcc12barbeam-d2-index.html",
    tags: [
      "concrete",
      "beam",
      "12bar",
      "double",
      "rcc",
      "کانکریت",
      "بیم",
      "دوطبقه",
      "12 سیخ",
    ],
  },
  {
    id: "boxCalvert",
    name: "boxCalvert",
    description: "desc_boxCalvert",
    icon: "fas fa-cube",
    category: "concrete",
    color: "#3498db",
    file: "boxcalvert-index.html",
    tags: ["concrete", "box", "culvert", "calvert", "باکس", "کالورت"],
  },
  {
    id: "depth",
    name: "depth",
    description: "desc_depth",
    icon: "fas fa-arrows-alt-v",
    category: "earthwork",
    color: "#8B4513",
    file: "depth-index.html",
    tags: ["earthwork", "depth", "foundation", "عمق", "تهداب"],
  },
  {
    id: "pipeCalvert",
    name: "pipeCalvert",
    description: "desc_pipeCalvert",
    icon: "fas fa-circle",
    category: "concrete",
    color: "#2ecc71",
    file: "pipecalvert-index.html",
    tags: ["concrete", "pipe", "culvert", "calvert", "پایپ", "کالورت"],
  },
  {
    id: "plum",
    name: "plum",
    description: "desc_plum",
    icon: "fas fa-mountain",
    category: "concrete",
    color: "#7f8c8d",
    file: "plum-index.html",
    tags: ["concrete", "plum", "stone", "پلم", "سنگ"],
  },
  {
    id: "stair",
    name: "stair",
    description: "desc_stair",
    icon: "fas fa-stairs",
    category: "concrete",
    color: "#e67e22",
    file: "stair-index.html",
    tags: ["concrete", "stair", "stairs", "steps", "زینه", "پله"],
  },

  // ===== محاسبات بنایی =====
  {
    id: "brick",
    name: "brickCalculator",
    description: "desc_brick",
    icon: "fas fa-cube",
    category: "masonry",
    color: "#e67e22",
    file: "brick-index.html",
    tags: ["masonry", "brick", "خشت", "آجر"],
  },
  {
    id: "block",
    name: "blockCalculator",
    description: "desc_block",
    icon: "fas fa-cubes",
    category: "masonry",
    color: "#d35400",
    file: "blocks-index.html",
    tags: ["masonry", "block", "بلاک"],
  },
  {
    id: "floorBricks",
    name: "floorBricks",
    description: "desc_floorBricks",
    icon: "fas fa-th",
    category: "masonry",
    color: "#f39c12",
    file: "floorbricks-index.html",
    tags: ["masonry", "floor", "bricks", "خشت", "کف"],
  },
  {
    id: "plaster",
    name: "plasterCalculator",
    description: "desc_plaster",
    icon: "fas fa-paint-roller",
    category: "finishing",
    color: "#16a085",
    file: "plaster-index.html",
    tags: ["finishing", "plaster", "پلاستر"],
  },
  {
    id: "tile",
    name: "tileCalculator",
    description: "desc_tile",
    icon: "fas fa-th-large",
    category: "finishing",
    color: "#27ae60",
    file: "tile-index.html",
    tags: ["finishing", "tile", "تایل", "سرامیک"],
  },
  {
    id: "chips",
    name: "chipsCalculator",
    description: "desc_chips",
    icon: "fas fa-gem",
    category: "finishing",
    color: "#8e44ad",
    file: "chips-index.html",
    tags: ["finishing", "chips", "چیپس"],
  },

  // ===== محاسبات تکمیلی =====
  {
    id: "paint",
    name: "paintCalculator",
    description: "desc_paint",
    icon: "fas fa-paint-brush",
    category: "finishing",
    color: "#e74c3c",
    file: "paint-index.html",
    tags: ["finishing", "paint", "رنگ"],
  },
  {
    id: "paint2",
    name: "paintCalculator2",
    description: "desc_paint2",
    icon: "fas fa-paint-brush",
    category: "finishing",
    color: "#c0392b",
    file: "paint2-index.html",
    tags: ["finishing", "paint", "رنگ", "ساده"],
  },
  {
    id: "antiTermite",
    name: "antiTermite",
    description: "desc_antiTermite",
    icon: "fas fa-bug",
    category: "finishing",
    color: "#7f8c8d",
    file: "antiter-mite-index.html",
    tags: ["finishing", "termite", "ترمایت"],
  },

  // ===== خاکبرداری و خاکریزی =====
  {
    id: "excavation",
    name: "excavation",
    description: "desc_excavation",
    icon: "fas fa-truck",
    category: "earthwork",
    color: "#8B4513",
    file: "excavation-index.html",
    tags: ["earthwork", "excavation", "خاکبرداری"],
  },
  {
    id: "bedFilling",
    name: "bedFilling",
    description: "desc_bedFilling",
    icon: "fas fa-layer-group",
    category: "earthwork",
    color: "#A0522D",
    file: "bedfilling-index.html",
    tags: ["earthwork", "filling", "خاکریزی"],
  },
  {
    id: "slopeFilling",
    name: "slopeFilling",
    description: "desc_slopeFilling",
    icon: "fas fa-chart-line",
    category: "earthwork",
    color: "#CD853F",
    file: "slopefilling-index.html",
    tags: ["earthwork", "slope", "شیبدار"],
  },
  {
    id: "asphalt",
    name: "asphaltCalculator",
    description: "desc_asphalt",
    icon: "fas fa-road",
    category: "earthwork",
    color: "#2c3e50",
    file: "asphalt-index.html",
    tags: ["earthwork", "asphalt", "اسفالت"],
  },

  // ===== محاسبات فولادی =====
  {
    id: "helixBar",
    name: "helixBar",
    description: "desc_helixBar",
    icon: "fas fa-redo-alt",
    category: "steel",
    color: "#b87333",
    file: "helixbar-index.html",
    tags: ["steel", "helix", "سیخ"],
  },
  {
    id: "formwork",
    name: "formwork",
    description: "desc_formwork",
    icon: "fas fa-border-all",
    category: "steel",
    color: "#6c757d",
    file: "formwork-index.html",
    tags: ["steel", "formwork", "قالب‌بندی"],
  },
  {
    id: "safeLoad",
    name: "safeLoad",
    description: "desc_safeLoad",
    icon: "fas fa-weight-hanging",
    category: "steel",
    color: "#2c3e50",
    file: "safeload-index.html",
    tags: ["steel", "load", "بار"],
  },

  // ===== آزمایشگاه =====
  {
    id: "cubeTest",
    name: "cubeTest",
    description: "desc_cubeTest",
    icon: "fas fa-cube",
    category: "testing",
    color: "#3498db",
    file: "cubetest-index.html",
    tags: ["testing", "cube", "مکعب", "آزمایش"],
  },
  {
    id: "cylinderTest",
    name: "cylinderTest",
    description: "desc_cylinderTest",
    icon: "fas fa-circle",
    category: "testing",
    color: "#9b59b6",
    file: "cylindertest-index.html",
    tags: ["testing", "cylinder", "استوانه", "آزمایش"],
  },

  // ===== تأسیسات مکانیکی =====
  {
    id: "acSize",
    name: "acSize",
    description: "desc_acSize",
    icon: "fas fa-wind",
    category: "mechanical",
    color: "#00a8cc",
    file: "acsize-index.html",
    tags: ["mechanical", "ac", "کولر"],
  },
  {
    id: "fuel",
    name: "fuelConsumption",
    description: "desc_fuel",
    icon: "fas fa-gas-pump",
    category: "mechanical",
    color: "#e67e22",
    file: "fuel-index.html",
    tags: ["mechanical", "fuel", "سوخت"],
  },
  {
    id: "discharge",
    name: "discharge",
    description: "desc_discharge",
    icon: "fas fa-water",
    category: "mechanical",
    color: "#3498db",
    file: "discharge-index.html",
    tags: ["mechanical", "discharge", "دبی"],
  },
  {
    id: "superElevation",
    name: "superElevation",
    description: "desc_superElevation",
    icon: "fas fa-road",
    category: "mechanical",
    color: "#fd7e14",
    file: "superelevation-index.html",
    tags: ["mechanical", "superelevation", "شیب"],
  },
  {
    id: "waterTank",
    name: "waterTank",
    description: "desc_waterTank",
    icon: "fas fa-water",
    category: "mechanical",
    color: "#00b4d8",
    file: "watertank-index.html",
    tags: ["mechanical", "water", "آب"],
  },

  // ===== سایر =====
  {
    id: "gabion",
    name: "gabion",
    description: "desc_gabion",
    icon: "fas fa-layer-group",
    category: "earthwork",
    color: "#6c757d",
    file: "gabion-index.html",
    tags: ["earthwork", "gabion", "گابیون"],
  },
];

// ========== توابع کمکی ==========

// نمایش زمان فعلی
function updateDashboardTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 || 12;
  const timeString = `${hour12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
  const timeElement = document.getElementById("currentTime");
  if (timeElement) timeElement.textContent = timeString;
}

// بارگذاری پروژه‌ها
function loadProjects() {
  const projectsGrid = document.getElementById("projectsGrid");
  const noResults = document.getElementById("noResults");
  const trans = dashboardLanguages[currentDashboardLanguage];

  if (!projectsGrid) return;

  // فیلتر کردن پروژه‌ها بر اساس دسته و جستجو
  let filteredProjects = projectsData;

  if (currentCategory === "favorites") {
    filteredProjects = projectsData.filter((p) =>
      favoriteProjects.includes(p.id),
    );
  } else if (currentCategory === "recent") {
    filteredProjects = projectsData.filter((p) =>
      recentProjects.includes(p.id),
    );
  } else if (currentCategory !== "all") {
    filteredProjects = projectsData.filter(
      (p) => p.category === currentCategory,
    );
  }

  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    filteredProjects = filteredProjects.filter(
      (p) =>
        p.tags.some((tag) => tag.toLowerCase().includes(term)) ||
        trans[p.name]?.toLowerCase().includes(term) ||
        trans[p.description]?.toLowerCase().includes(term),
    );
  }

  // به‌روزرسانی آمار
  document.getElementById("favoriteCount").textContent =
    favoriteProjects.length;
  document.getElementById("recentCount").textContent = recentProjects.length;

  if (filteredProjects.length === 0) {
    projectsGrid.innerHTML = "";
    noResults.style.display = "block";
    return;
  }

  noResults.style.display = "none";

  // ساخت کارت‌های پروژه
  let html = "";
  filteredProjects.forEach((project) => {
    const isFavorite = favoriteProjects.includes(project.id);
    const lastOpened = getLastOpened(project.id);
    const useCount = getUseCount(project.id);

    html += `
            <div class="project-card ${isFavorite ? "favorite" : ""}" data-id="${project.id}">
                <div class="project-header" style="background: ${project.color};">
                    <div class="project-icon">
                        <i class="${project.icon}"></i>
                    </div>
                    <div class="project-title">${trans[project.name]}</div>
                    <div class="project-category">${trans["category" + project.category.charAt(0).toUpperCase() + project.category.slice(1)] || project.category}</div>
                    <button class="favorite-btn ${isFavorite ? "active" : ""}" onclick="toggleFavorite('${project.id}')">
                        <i class="fas fa-star"></i>
                    </button>
                </div>
                <div class="project-body">
                    <div class="project-description">${trans[project.description]}</div>
                    <div class="project-meta">
                        <span><i class="fas fa-clock"></i> ${lastOpened}</span>
                        <span><i class="fas fa-chart-bar"></i> ${useCount} بار</span>
                    </div>
                    <button class="open-btn" onclick="openProject('${project.file}')">
                        <i class="fas fa-folder-open"></i>
                        <span>${trans.open}</span>
                    </button>
                </div>
            </div>
        `;
  });

  projectsGrid.innerHTML = html;
}

// گرفتن آخرین بازدید
function getLastOpened(projectId) {
  const usage = JSON.parse(
    localStorage.getItem(`project_${projectId}_usage`) || "[]",
  );
  if (usage.length === 0) return "هرگز";

  const last = new Date(usage[usage.length - 1]);
  const now = new Date();
  const diffDays = Math.floor((now - last) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "امروز";
  if (diffDays === 1) return "دیروز";
  if (diffDays < 7) return `${diffDays} روز پیش`;
  return last.toLocaleDateString("fa-IR");
}

// گرفتن تعداد استفاده
function getUseCount(projectId) {
  const usage = JSON.parse(
    localStorage.getItem(`project_${projectId}_usage`) || "[]",
  );
  return usage.length;
}

// ثبت بازدید از پروژه
function trackProjectUsage(projectId) {
  const usage = JSON.parse(
    localStorage.getItem(`project_${projectId}_usage`) || "[]",
  );
  usage.push(new Date().toISOString());

  // نگه داشتن فقط 10 مورد آخر
  if (usage.length > 10) {
    usage.shift();
  }

  localStorage.setItem(`project_${projectId}_usage`, JSON.stringify(usage));

  // به‌روزرسانی لیست پروژه‌های اخیر
  if (!recentProjects.includes(projectId)) {
    recentProjects.push(projectId);
    if (recentProjects.length > 10) {
      recentProjects.shift();
    }
    localStorage.setItem("recentProjects", JSON.stringify(recentProjects));
  }
}

// باز کردن پروژه
function openProject(file) {
  const projectId = file.split("-")[0];
  trackProjectUsage(projectId);
  window.location.href = file;
}

// تغییر وضعیت علاقه‌مندی
function toggleFavorite(projectId) {
  const index = favoriteProjects.indexOf(projectId);
  if (index === -1) {
    favoriteProjects.push(projectId);
    showDashboardAlert("به علاقه‌مندی‌ها اضافه شد", "success");
  } else {
    favoriteProjects.splice(index, 1);
    showDashboardAlert("از علاقه‌مندی‌ها حذف شد", "info");
  }

  localStorage.setItem("favoriteProjects", JSON.stringify(favoriteProjects));
  loadProjects(); // بازبارگذاری برای به‌روزرسانی نمایش
}

// تغییر دسته‌بندی
function changeCategory(category) {
  currentCategory = category;

  // به‌روزرسانی کلاس active در منوی ناوبری
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.remove("active");
  });
  document
    .getElementById(
      `nav${category.charAt(0).toUpperCase() + category.slice(1)}`,
    )
    ?.classList.add("active");

  filterByCategory(category);
}

// فیلتر بر اساس دسته‌بندی
function filterByCategory(category) {
  currentCategory = category;

  // به‌روزرسانی کلاس active در چیپ‌های دسته‌بندی
  document.querySelectorAll(".category-chip").forEach((chip) => {
    chip.classList.remove("active");
  });
  document
    .getElementById(
      `category${category.charAt(0).toUpperCase() + category.slice(1)}`,
    )
    ?.classList.add("active");

  loadProjects();
}

// جستجوی پروژه‌ها
function searchProjects() {
  const input = document.getElementById("searchInput");
  searchTerm = input.value.trim();
  loadProjects();
}

// پاک کردن جستجو
function clearSearch() {
  document.getElementById("searchInput").value = "";
  searchTerm = "";
  loadProjects();
}

// ========== توابع پنل کناری ==========

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
}

// ========== توابع تنظیمات ==========

function openSettings() {
  const modal = new bootstrap.Modal(document.getElementById("settingsModal"));
  modal.show();
}

function saveSettings() {
  // ذخیره تم
  const theme = document.querySelector('input[name="theme"]:checked')?.value;
  if (theme === "dark") {
    document.body.classList.add("dark-mode");
    document.getElementById("darkModeToggle").innerHTML =
      '<i class="fas fa-sun"></i>';
  } else {
    document.body.classList.remove("dark-mode");
    document.getElementById("darkModeToggle").innerHTML =
      '<i class="fas fa-moon"></i>';
  }

  // ذخیره زبان
  const lang = document.getElementById("settingsLanguageSelect").value;
  changeDashboardLanguage(lang);
  document.getElementById("dashboardLanguageSelect").value = lang;

  // ذخیره واحد پول
  const currency = document.getElementById("settingsCurrencySelect").value;
  changeDashboardCurrency(currency);
  document.getElementById("dashboardCurrencySelect").value = currency;

  bootstrap.Modal.getInstance(document.getElementById("settingsModal")).hide();
  showDashboardAlert("تنظیمات ذخیره شد", "success");
}

function changeDashboardCurrency(currency) {
  currentDashboardCurrency = currency;
  localStorage.setItem("preferredDashboardCurrency", currency);
}

function openAbout() {
  const modal = new bootstrap.Modal(document.getElementById("aboutModal"));
  modal.show();
}

function openNewCalculation() {
  // باز کردن صفحه انتخاب پروژه (فعلاً به خانه برمی‌گردد)
  changeCategory("all");
  toggleSidebar();
}

function exportData() {
  const data = {
    favorites: favoriteProjects,
    recent: recentProjects,
    settings: {
      language: currentDashboardLanguage,
      currency: currentDashboardCurrency,
      theme: document.body.classList.contains("dark-mode") ? "dark" : "light",
    },
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "dashboard_backup.json";
  a.click();

  showDashboardAlert("داده‌ها با موفقیت خروجی گرفته شد", "success");
}

function importData() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".json";

  input.onchange = function (e) {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = function (e) {
      try {
        const data = JSON.parse(e.target.result);

        if (data.favorites) {
          favoriteProjects = data.favorites;
          localStorage.setItem(
            "favoriteProjects",
            JSON.stringify(favoriteProjects),
          );
        }

        if (data.recent) {
          recentProjects = data.recent;
          localStorage.setItem(
            "recentProjects",
            JSON.stringify(recentProjects),
          );
        }

        if (data.settings) {
          if (data.settings.language) {
            changeDashboardLanguage(data.settings.language);
            document.getElementById("dashboardLanguageSelect").value =
              data.settings.language;
          }

          if (data.settings.currency) {
            changeDashboardCurrency(data.settings.currency);
            document.getElementById("dashboardCurrencySelect").value =
              data.settings.currency;
          }

          if (data.settings.theme === "dark") {
            document.body.classList.add("dark-mode");
            document.getElementById("darkModeToggle").innerHTML =
              '<i class="fas fa-sun"></i>';
          }
        }

        loadProjects();
        showDashboardAlert("داده‌ها با موفقیت وارد شد", "success");
      } catch (err) {
        showDashboardAlert("خطا در خواندن فایل", "error");
      }
    };

    reader.readAsText(file);
  };

  input.click();
}

function clearHistory() {
  recentProjects = [];
  localStorage.setItem("recentProjects", JSON.stringify(recentProjects));

  // پاک کردن تاریخچه استفاده
  projectsData.forEach((p) => {
    localStorage.removeItem(`project_${p.id}_usage`);
  });

  loadProjects();
  showDashboardAlert("تاریخچه پاک شد", "info");
  toggleSidebar();
}

function showHelp() {
  showDashboardAlert(
    "راهنما: برای اطلاعات بیشتر به مستندات مراجعه کنید",
    "info",
  );
  toggleSidebar();
}

// ========== توابع حالت تاریک ==========

function toggleDashboardDarkMode() {
  document.body.classList.toggle("dark-mode");
  const icon = document.querySelector("#darkModeToggle i");
  if (icon) {
    if (document.body.classList.contains("dark-mode")) {
      icon.className = "fas fa-sun";
    } else {
      icon.className = "fas fa-moon";
    }
  }
}

// ========== مقداردهی اولیه ==========

document.addEventListener("DOMContentLoaded", function () {
  console.log("صفحه اصلی داشبورد کاملاً بارگذاری شد");

  // شروع تایمر
  updateDashboardTime();
  setInterval(updateDashboardTime, 1000);

  // بارگذاری زبان ذخیره شده
  const savedLang = localStorage.getItem("preferredDashboardLanguage");
  if (savedLang && dashboardLanguages[savedLang]) {
    document.getElementById("dashboardLanguageSelect").value = savedLang;
    changeDashboardLanguage(savedLang);
    document.getElementById("settingsLanguageSelect").value = savedLang;
  }

  // بارگذاری واحد پول ذخیره شده
  const savedCurrency = localStorage.getItem("preferredDashboardCurrency");
  if (savedCurrency) {
    document.getElementById("dashboardCurrencySelect").value = savedCurrency;
    document.getElementById("settingsCurrencySelect").value = savedCurrency;
    changeDashboardCurrency(savedCurrency);
  }

  // بارگذاری تم ذخیره شده
  const savedTheme = localStorage.getItem("preferredTheme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    document.getElementById("darkModeToggle").innerHTML =
      '<i class="fas fa-sun"></i>';
    document.getElementById("themeDark").checked = true;
  } else {
    document.getElementById("themeLight").checked = true;
  }

  // بارگذاری پروژه‌ها
  loadProjects();
});

// ذخیره تم هنگام تغییر
window.addEventListener("beforeunload", function () {
  const theme = document.body.classList.contains("dark-mode")
    ? "dark"
    : "light";
  localStorage.setItem("preferredTheme", theme);
});

// ========== توابع سراسری برای فراخوانی از HTML ==========
window.toggleDashboardDarkMode = toggleDashboardDarkMode;
window.changeDashboardLanguage = changeDashboardLanguage;
window.changeDashboardCurrency = changeDashboardCurrency;
window.searchProjects = searchProjects;
window.clearSearch = clearSearch;
window.filterByCategory = filterByCategory;
window.changeCategory = changeCategory;
window.openProject = openProject;
window.toggleFavorite = toggleFavorite;
window.toggleSidebar = toggleSidebar;
window.openSettings = openSettings;
window.saveSettings = saveSettings;
window.openAbout = openAbout;
window.openNewCalculation = openNewCalculation;
window.exportData = exportData;
window.importData = importData;
window.clearHistory = clearHistory;
window.showHelp = showHelp;
window.showDashboardAlert = showDashboardAlert;
