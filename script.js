
// ===============================
// MEDCARE - MAIN JAVASCRIPT
// ===============================

// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
    menuBtn.innerHTML = nav.classList.contains("active")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});

// ===============================
// DEPARTMENTS
// ===============================

const departments = [
    {name:"Terapiya", icon:"fa-stethoscope", desc:"Umumiy salomatlik va kasalliklar diagnostikasi."},
    {name:"Kardiologiya", icon:"fa-heart-pulse", desc:"Yurak va qon tomir kasalliklari."},
    {name:"Nevrologiya", icon:"fa-brain", desc:"Asab tizimi kasalliklari diagnostikasi."},
    {name:"Pediatriya", icon:"fa-child", desc:"Bolalar salomatligi va davolash."},
    {name:"Stomatologiya", icon:"fa-tooth", desc:"Tish va og'iz bo'shlig'i salomatligi."},
    {name:"Dermatologiya", icon:"fa-hand-dots", desc:"Teri kasalliklarini tekshirish."},
    {name:"Urologiya", icon:"fa-user-doctor", desc:"Siydik chiqarish tizimi mutaxassisi."},
    {name:"LOR", icon:"fa-ear-listen", desc:"Quloq, burun va tomoq kasalliklari."},
    {name:"Endokrinologiya", icon:"fa-dna", desc:"Gormonal tizim kasalliklari."},
    {name:"Travmatologiya", icon:"fa-bone", desc:"Suyak va bo'g'im kasalliklari."},
    {name:"Oftalmologiya", icon:"fa-eye", desc:"Ko'z salomatligi va ko'rish diagnostikasi."},
    {name:"Ginekologiya", icon:"fa-person-dress", desc:"Ayollar salomatligi."},
    {name:"Jarrohlik", icon:"fa-kit-medical", desc:"Jarrohlik xizmatlari."},
    {name:"Onkologiya", icon:"fa-ribbon", desc:"O'sma kasalliklari diagnostikasi."}
];

const departmentGrid = document.getElementById("departmentGrid");

departmentGrid.innerHTML = departments.map((department, index) => `
    <div class="department-card">
        <i class="fa-solid ${department.icon}"></i>
        <h3>${department.name}</h3>
        <p>${department.desc}</p>
    </div>
`).join("");

// ===============================
// DOCTORS DATABASE
// ===============================

const doctors = [
    {
        name:"Akmal Karimov",
        specialty:"Terapevt",
        experience:"12 yil tajriba",
        price:"150 000 so'm",
        image:"https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        name:"Dilnoza Rasulova",
        specialty:"Kardiolog",
        experience:"10 yil tajriba",
        price:"180 000 so'm",
        image:"https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        name:"Javohir Tursunov",
        specialty:"Nevrolog",
        experience:"15 yil tajriba",
        price:"200 000 so'm",
        image:"https://randomuser.me/api/portraits/men/46.jpg"
    },
    {
        name:"Malika Abdullayeva",
        specialty:"Pediatr",
        experience:"8 yil tajriba",
        price:"130 000 so'm",
        image:"https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
        name:"Sardor Ismoilov",
        specialty:"Stomatolog",
        experience:"11 yil tajriba",
        price:"160 000 so'm",
        image:"https://randomuser.me/api/portraits/men/75.jpg"
    },
    {
        name:"Madina Usmonova",
        specialty:"Dermatolog",
        experience:"9 yil tajriba",
        price:"170 000 so'm",
        image:"https://randomuser.me/api/portraits/women/65.jpg"
    },
    {
        name:"Azizbek Qodirov",
        specialty:"Urolog",
        experience:"13 yil tajriba",
        price:"190 000 so'm",
        image:"https://randomuser.me/api/portraits/men/52.jpg"
    },
    {
        name:"Shahnoza Aliyeva",
        specialty:"LOR",
        experience:"7 yil tajriba",
        price:"140 000 so'm",
        image:"https://randomuser.me/api/portraits/women/47.jpg"
    },
    {
        name:"Bobur Rahimov",
        specialty:"Endokrinolog",
        experience:"14 yil tajriba",
        price:"180 000 so'm",
        image:"https://randomuser.me/api/portraits/men/68.jpg"
    },
    {
        name:"Nargiza Ergasheva",
        specialty:"Travmatolog",
        experience:"12 yil tajriba",
        price:"190 000 so'm",
        image:"https://randomuser.me/api/portraits/women/32.jpg"
    },
    {
        name:"Diyorbek Sobirov",
        specialty:"Oftalmolog",
        experience:"9 yil tajriba",
        price:"150 000 so'm",
        image:"https://randomuser.me/api/portraits/men/22.jpg"
    },
    {
        name:"Gulbahor Saidova",
        specialty:"Ginekolog",
        experience:"16 yil tajriba",
        price:"200 000 so'm",
        image:"https://randomuser.me/api/portraits/women/50.jpg"
    },
    {
        name:"Otabek Mirzayev",
        specialty:"Jarroh",
        experience:"18 yil tajriba",
        price:"250 000 so'm",
        image:"https://randomuser.me/api/portraits/men/41.jpg"
    },
    {
        name:"Sevara Hamidova",
        specialty:"Onkolog",
        experience:"14 yil tajriba",
        price:"220 000 so'm",
        image:"https://randomuser.me/api/portraits/women/26.jpg"
    }
];

// ===============================
// DISPLAY DOCTORS
// ===============================

const doctorGrid = document.getElementById("doctorGrid");
const doctorSearch = document.getElementById("doctorSearch");
const doctorFilter = document.getElementById("doctorFilter");

function renderDoctors(list) {

    if (list.length === 0) {
        doctorGrid.innerHTML = "<p>Shifokor topilmadi.</p>";
        return;
    }

    doctorGrid.innerHTML = list.map(doctor => `
        <div class="doctor-card">
            <img src="${doctor.image}" alt="${doctor.name}" loading="lazy">
            <div class="doctor-info">
                <h3>${doctor.name}</h3>
                <span class="specialty">${doctor.specialty}</span>
                <p><i class="fa-solid fa-briefcase"></i> ${doctor.experience}</p>
                <p><i class="fa-solid fa-wallet"></i> ${doctor.price}</p>
                <button onclick="bookDoctor('${doctor.name.replace(/'/g, "\\'")}')">
                    Qabulga yozilish
                </button>
            </div>
        </div>
    `).join("");
}

function filterDoctors() {

    const search = doctorSearch.value.toLowerCase().trim();
    const specialty = doctorFilter.value;

    const filtered = doctors.filter(doctor => {

        const matchesSearch = doctor.name.toLowerCase().includes(search);
        const matchesSpecialty = specialty === "all" ||
            doctor.specialty === specialty;

        return matchesSearch && matchesSpecialty;
    });

    renderDoctors(filtered);
}

doctorSearch.addEventListener("input", filterDoctors);
doctorFilter.addEventListener("change", filterDoctors);

renderDoctors(doctors);

// ===============================
// APPOINTMENT DOCTOR SELECT
// ===============================

const appointmentDoctor = document.getElementById("appointmentDoctor");

appointmentDoctor.innerHTML += doctors.map(doctor => `
    <option value="${doctor.name}">
        ${doctor.name} — ${doctor.specialty}
    </option>
`).join("");

// Doctor card button
function bookDoctor(name) {
    appointmentDoctor.value = name;

    document.getElementById("appointment").scrollIntoView({
        behavior:"smooth"
    });

    document.getElementById("patientName").focus();
}

// ===============================
// APPOINTMENT SYSTEM
// ===============================

const appointmentForm = document.getElementById("appointmentForm");
const appointmentDate = document.getElementById("appointmentDate");

// Old dates cannot be selected
const today = new Date();
const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2,"0"),
    String(today.getDate()).padStart(2,"0")
].join("-");

appointmentDate.min = localToday;

appointmentForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("patientName").value.trim();
    const phone = document.getElementById("patientPhone").value.trim();
    const doctor = appointmentDoctor.value;
    const date = appointmentDate.value;
    const time = document.getElementById("appointmentTime").value;
    const message = document.getElementById("patientMessage").value.trim();

    const status = document.getElementById("appointmentStatus");

    const phonePattern = /^\+?[0-9\s()-]{9,18}$/;

    if (!name || !phone || !doctor || !date || !time) {
        status.style.color = "red";
        status.textContent = "Iltimos, barcha majburiy maydonlarni to'ldiring.";
        return;
    }

    if (!phonePattern.test(phone)) {
        status.style.color = "red";
        status.textContent = "Telefon raqamini to'g'ri kiriting.";
        return;
    }

    if (date < localToday) {
        status.style.color = "red";
        status.textContent = "O'tgan sanani tanlash mumkin emas.";
        return;
    }

    let appointments = JSON.parse(
        localStorage.getItem("medcareAppointments") || "[]"
    );

    const duplicate = appointments.some(item =>
        item.doctor === doctor &&
        item.date === date &&
        item.time === time
    );

    if (duplicate) {
        status.style.color = "red";
        status.textContent = "Bu shifokor uchun ushbu vaqt band.";
        return;
    }

    const appointment = {
        id:Date.now(),
        name,
        phone,
        doctor,
        date,
        time,
        message,
        createdAt:new Date().toISOString()
    };

    appointments.push(appointment);

    localStorage.setItem(
        "medcareAppointments",
        JSON.stringify(appointments)
    );

    status.style.color = "#119b67";
    status.textContent = "Arizangiz saqlandi! Administrator siz bilan bog'lanadi.";

    appointmentForm.reset();
    appointmentDate.min = localToday;
});

// ===============================
// PHARMACY
// ===============================

const medicines = [
    {
        name:"Vitamin C",
        description:"Vitamin qo'shimchasi",
        price:"35 000 so'm",
        icon:"fa-capsules"
    },
    {
        name:"Vitamin D3",
        description:"Vitamin qo'shimchasi",
        price:"45 000 so'm",
        icon:"fa-pills"
    },
    {
        name:"Tibbiy niqob",
        description:"Bir martalik niqob",
        price:"2 000 so'm",
        icon:"fa-head-side-mask"
    },
    {
        name:"Antiseptik",
        description:"Gigiyena vositasi",
        price:"25 000 so'm",
        icon:"fa-prescription-bottle-medical"
    }
];

const pharmacyGrid = document.getElementById("pharmacyGrid");

pharmacyGrid.innerHTML = medicines.map((medicine,index) => `
    <div class="pharmacy-card">
        <i class="fa-solid ${medicine.icon}"></i>
        <h3>${medicine.name}</h3>
        <p>${medicine.description}</p>
        <strong>${medicine.price}</strong>
        <button onclick="orderMedicine(${index})">
            Murojaat qilish
        </button>
    </div>
`).join("");

function orderMedicine(index) {
    const medicine = medicines[index];

    alert(
        medicine.name +
        " tanlandi. Buyurtma uchun apteka bilan bog'laning: +998 90 123 45 67"
    );
}

// ===============================
// CONTACT FORM
// ===============================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    const status = document.getElementById("contactStatus");

    if (!name || !phone || !message) {
        status.style.color = "red";
        status.textContent = "Barcha maydonlarni to'ldiring.";
        return;
    }

    const messages = JSON.parse(
        localStorage.getItem("medcareMessages") || "[]"
    );

    messages.push({
        name,
        phone,
        message,
        date:new Date().toISOString()
    });

    localStorage.setItem("medcareMessages", JSON.stringify(messages));

    status.style.color = "#119b67";
    status.textContent = "Xabaringiz muvaffaqiyatli saqlandi!";

    contactForm.reset();
});

console.log("MEDCARE website successfully loaded!");
