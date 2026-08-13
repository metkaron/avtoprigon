// ==========================================
// AVENTRA — AUTO IMPORT
// ==========================================


// ==========================================
// DATA
// ==========================================

const cars = [

    {
        id: 1,
        brand: "BMW",
        model: "X5",
        year: 2023,
        engine: "2.0 бензин",
        transmission: "Автомат",
        mileage: "24 000 км",
        price: 58000,
        country: "Корея",
        body: "SUV",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=90"
    },

    {
        id: 2,
        brand: "Mercedes-Benz",
        model: "GLE",
        year: 2024,
        engine: "2.0 бензин",
        transmission: "Автомат",
        mileage: "12 500 км",
        price: 67000,
        country: "ОАЭ",
        body: "SUV",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=90"
    },

    {
        id: 3,
        brand: "Porsche",
        model: "911 Carrera",
        year: 2023,
        engine: "3.0 бензин",
        transmission: "PDK",
        mileage: "8 900 км",
        price: 112000,
        country: "Германия",
        body: "Coupe",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=90"
    },

    {
        id: 4,
        brand: "Toyota",
        model: "Land Cruiser 300",
        year: 2024,
        engine: "3.5 бензин",
        transmission: "Автомат",
        mileage: "16 000 км",
        price: 79000,
        country: "ОАЭ",
        body: "SUV",
        image: "https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=1200&q=90"
    },

    {
        id: 5,
        brand: "BMW",
        model: "M4",
        year: 2024,
        engine: "3.0 бензин",
        transmission: "Автомат",
        mileage: "6 700 км",
        price: 82000,
        country: "Корея",
        body: "Coupe",
        image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=90"
    },

    {
        id: 6,
        brand: "Mercedes-Benz",
        model: "E-Class",
        year: 2023,
        engine: "2.0 бензин",
        transmission: "Автомат",
        mileage: "18 300 км",
        price: 51000,
        country: "Корея",
        body: "Sedan",
        image: "https://images.unsplash.com/photo-1618843479615-8d0f9e2b6f0e?auto=format&fit=crop&w=1200&q=90"
    }

];


// ==========================================
// ELEMENTS
// ==========================================

const header = document.getElementById("header");

const menuToggle =
    document.getElementById("menuToggle");

const mobileMenu =
    document.getElementById("mobileMenu");

const carsGrid =
    document.getElementById("carsGrid");

const emptyCars =
    document.getElementById("emptyCars");

const modal =
    document.getElementById("carModal");

const modalImage =
    document.getElementById("modalImage");

const modalTitle =
    document.getElementById("modalTitle");

const modalCountry =
    document.getElementById("modalCountry");

const modalSpecs =
    document.getElementById("modalSpecs");

const modalPrice =
    document.getElementById("modalPrice");

const modalClose =
    document.getElementById("modalClose");

const formModal =
    document.getElementById("formModal");

const formClose =
    document.getElementById("formClose");

const requestForm =
    document.getElementById("requestForm");

const formSuccess =
    document.getElementById("formSuccess");


// ==========================================
// HEADER SCROLL
// ==========================================

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


// ==========================================
// MOBILE MENU
// ==========================================

menuToggle.addEventListener("click", () => {

    mobileMenu.classList.toggle("active");

    const icon =
        menuToggle.querySelector("i");

    if (mobileMenu.classList.contains("active")) {

        icon.className =
            "fa-solid fa-xmark";

    } else {

        icon.className =
            "fa-solid fa-bars";

    }

});


// Close mobile menu after click

mobileMenu
    .querySelectorAll("a")
    .forEach(link => {

        link.addEventListener("click", () => {

            mobileMenu.classList.remove("active");

            menuToggle.querySelector("i").className =
                "fa-solid fa-bars";

        });

    });


// ==========================================
// RENDER CARS
// ==========================================

function renderCars(list) {

    carsGrid.innerHTML = "";

    if (list.length === 0) {

        emptyCars.classList.add("show");

        return;

    }

    emptyCars.classList.remove("show");


    list.forEach(car => {

        const card =
            document.createElement("article");

        card.className =
            "car-card reveal";


        card.innerHTML = `

            <div class="car-image">

                <img
                    src="${car.image}"
                    alt="${car.brand} ${car.model}"
                    loading="lazy"
                >

                <span class="car-country">
                    ${car.country}
                </span>

            </div>


            <div class="car-info">

                <div class="car-top">

                    <div>

                        <h3>
                            ${car.brand} ${car.model}
                        </h3>

                        <span class="car-year">
                            ${car.year}
                        </span>

                    </div>

                </div>


                <div class="car-specs">

                    <span>${car.engine}</span>

                    <span>${car.transmission}</span>

                    <span>${car.mileage}</span>

                </div>


                <div class="car-bottom">

                    <div class="car-price">

                        <small>
                            Цена под ключ
                        </small>

                        <strong>
                            $${car.price.toLocaleString()}
                        </strong>

                    </div>


                    <button
                        class="car-details"
                        data-id="${car.id}"
                    >
                        Подробнее
                    </button>

                </div>

            </div>

        `;


        carsGrid.appendChild(card);

    });


    observeReveal();

}


// ==========================================
// FILTERS
// ==========================================

document
    .querySelectorAll(".filter")
    .forEach(button => {

        button.addEventListener("click", () => {

            document
                .querySelectorAll(".filter")
                .forEach(btn =>
                    btn.classList.remove("active")
                );

            button.classList.add("active");


            const filter =
                button.dataset.filter;


            if (filter === "all") {

                renderCars(cars);

                return;

            }


            const filtered =
                cars.filter(car =>

                    car.brand === filter ||
                    car.body === filter

                );


            renderCars(filtered);

        });

    });


// ==========================================
// CAR SEARCH
// ==========================================

const searchForm =
    document.getElementById("searchForm");


searchForm.addEventListener("submit", event => {

    event.preventDefault();


    const brand =
        document.getElementById("brandSearch").value;

    const model =
        document
            .getElementById("modelSearch")
            .value
            .trim()
            .toLowerCase();

    const year =
        document.getElementById("yearSearch").value;

    const budget =
        Number(
            document.getElementById("budgetSearch").value
        );

    const country =
        document.getElementById("countrySearch").value;

    const body =
        document.getElementById("bodySearch").value;


    const filtered =
        cars.filter(car => {

            const brandMatch =
                !brand ||
                car.brand === brand;

            const modelMatch =
                !model ||
                car.model.toLowerCase().includes(model);

            const yearMatch =
                !year ||
                car.year == year;

            const budgetMatch =
                !budget ||
                car.price <= budget;

            const countryMatch =
                !country ||
                car.country === country;

            const bodyMatch =
                !body ||
                car.body === body;


            return (
                brandMatch &&
                modelMatch &&
                yearMatch &&
                budgetMatch &&
                countryMatch &&
                bodyMatch
            );

        });


    renderCars(filtered);


    document
        .getElementById("catalog")
        .scrollIntoView({
            behavior: "smooth"
        });

});


// ==========================================
// CAR MODAL
// ==========================================

document.addEventListener("click", event => {

    const button =
        event.target.closest(".car-details");


    if (!button) return;


    const id =
        Number(button.dataset.id);


    const car =
        cars.find(item => item.id === id);


    if (!car) return;


    modalImage.src = car.image;

    modalImage.alt =
        `${car.brand} ${car.model}`;

    modalTitle.textContent =
        `${car.brand} ${car.model}`;

    modalCountry.textContent =
        `${car.country} / ${car.year}`;

    modalSpecs.textContent =
        `${car.engine} • ${car.transmission} • ${car.mileage}`;

    modalPrice.textContent =
        `$${car.price.toLocaleString()}`;


    modal.classList.add("active");

    document.body.classList.add("lock");

});


// ==========================================
// CLOSE CAR MODAL
// ==========================================

function closeCarModal() {

    modal.classList.remove("active");

    document.body.classList.remove("lock");

}


modalClose.addEventListener(
    "click",
    closeCarModal
);


document
    .querySelector(".modal-backdrop")
    .addEventListener(
        "click",
        closeCarModal
    );


// ==========================================
// REQUEST FORM OPEN
// ==========================================

document.addEventListener("click", event => {

    const button =
        event.target.closest("[data-open-form]");


    if (!button) return;


    closeCarModal();

    formModal.classList.add("active");

    document.body.classList.add("lock");

});


// ==========================================
// CLOSE REQUEST FORM
// ==========================================

function closeFormModal() {

    formModal.classList.remove("active");

    document.body.classList.remove("lock");

}


formClose.addEventListener(
    "click",
    closeFormModal
);


document
    .querySelector(".form-backdrop")
    .addEventListener(
        "click",
        closeFormModal
    );


// ==========================================
// REQUEST FORM
// ==========================================

requestForm.addEventListener("submit", event => {

    event.preventDefault();


    requestForm.style.display = "none";

    formSuccess.classList.add("show");

});


// ==========================================
// CALCULATOR
// ==========================================

const carPrice =
    document.getElementById("carPrice");

const calcCountry =
    document.getElementById("calcCountry");

const delivery =
    document.getElementById("delivery");

const extra =
    document.getElementById("extra");

const calcResult =
    document.getElementById("calcResult");


function calculateTotal() {

    const price =
        Number(carPrice.value) || 0;

    const countryCoefficient =
        Number(calcCountry.value) || 1;

    const deliveryPrice =
        Number(delivery.value) || 0;

    const extraPrice =
        Number(extra.value) || 0;


    /*
        Небольшой коэффициент используется
        только как демонстрационный пример.
    */

    const result =
        Math.round(
            price * countryCoefficient +
            deliveryPrice +
            extraPrice
        );


    calcResult.textContent =
        "$" + result.toLocaleString();

}


[
    carPrice,
    calcCountry,
    delivery,
    extra
].forEach(element => {

    element.addEventListener(
        "input",
        calculateTotal
    );

    element.addEventListener(
        "change",
        calculateTotal
    );

});


calculateTotal();


// ==========================================
// FAQ
// ==========================================

document
    .querySelectorAll(".faq-question")
    .forEach(question => {

        question.addEventListener("click", () => {

            const item =
                question.closest(".faq-item");


            document
                .querySelectorAll(".faq-item")
                .forEach(other => {

                    if (other !== item) {

                        other.classList.remove("active");

                    }

                });


            item.classList.toggle("active");

        });

    });


// ==========================================
// SCROLL REVEAL
// ==========================================

let revealObserver;


function observeReveal() {

    if (!revealObserver) {

        revealObserver =
            new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "visible"
                            );

                            revealObserver.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: .12
                }
            );

    }


    document
        .querySelectorAll(".reveal")
        .forEach(element => {

            revealObserver.observe(element);

        });

}


observeReveal();


// ==========================================
// ESCAPE
// ==========================================

document.addEventListener(
    "keydown",
    event => {

        if (event.key !== "Escape") return;

        closeCarModal();

        closeFormModal();

        mobileMenu.classList.remove("active");

        menuToggle.querySelector("i").className =
            "fa-solid fa-bars";

    }
);


// ==========================================
// INITIAL
// ==========================================

renderCars(cars);