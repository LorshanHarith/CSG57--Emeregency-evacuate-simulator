// =====================================
// CONTACT FORM FUNCTIONALITY
// =====================================

const contactForm = document.querySelector("form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Please fill in all fields.");
            return;
        }

        alert("Thank you for your message! This is a prototype form and your message has not been sent.");

        contactForm.reset();

    });

}


// =====================================
// SMOOTH SCROLLING
// =====================================

document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});

// =====================================
// VISITOR COUNT ANALYTICS
// =====================================

const visitorCountKeys = {
    visits: "evacsim_csg57_site_visits_v1",
    views: "evacsim_csg57_page_views_v1"
};

function formatVisitorCount(value) {
    return new Intl.NumberFormat("en-US").format(value);
}

async function readVisitorCounter(key, shouldIncrement) {
    const action = shouldIncrement ? "hit" : "get";
    const response = await fetch(
        "https://countapi.mileshilliard.com/api/v1/" + action + "/" + key
    );

    if (!response.ok && !shouldIncrement) {
        return readVisitorCounter(key, true);
    }

    if (!response.ok) {
        throw new Error("Visitor counter unavailable");
    }

    const data = await response.json();
    return Number(data.value);
}

async function loadVisitorAnalytics() {
    const siteVisitCount = document.getElementById("siteVisitCount");
    const pageViewCount = document.getElementById("pageViewCount");
    const localVisitCount = document.getElementById("localVisitCount");
    const visitorNote = document.getElementById("visitorAnalyticsNote");

    if (!siteVisitCount || !pageViewCount || !localVisitCount) {
        return;
    }

    const localStorageKey = "evacsimLocalVisits";
    let localVisits = Number(localStorage.getItem(localStorageKey) || "0");

    if (!sessionStorage.getItem("evacsimLocalVisitCounted")) {
        localVisits += 1;
        localStorage.setItem(localStorageKey, String(localVisits));
        sessionStorage.setItem("evacsimLocalVisitCounted", "1");
    }

    localVisitCount.textContent = formatVisitorCount(localVisits);

    const countThisSession = !sessionStorage.getItem("evacsimVisitCounted");

    try {
        const visits = await readVisitorCounter(visitorCountKeys.visits, countThisSession);
        const views = await readVisitorCounter(visitorCountKeys.views, true);

        if (countThisSession) {
            sessionStorage.setItem("evacsimVisitCounted", "1");
        }

        siteVisitCount.textContent = formatVisitorCount(visits);
        pageViewCount.textContent = formatVisitorCount(views);
    } catch (error) {
        siteVisitCount.textContent = "—";
        pageViewCount.textContent = "—";

        if (visitorNote) {
            visitorNote.textContent = "Live totals are unavailable right now. Your visits are still saved in this browser.";
        }
    }
}

loadVisitorAnalytics();

// Back to Top Button
const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {
    // Show button when scrolling down
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            backToTopButton.style.display = "flex";
        } else {
            backToTopButton.style.display = "none";
        }
    });

 // Scroll smoothly to the top when clicked
    backToTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}