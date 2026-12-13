
const usersContainer = document.getElementById("usersContainer");

const searchInput = document.getElementById("searchInput");
const genderFilter = document.getElementById("genderFilter");
const ageFilter = document.getElementById("ageFilter");
const departmentFilter = document.getElementById("departmentFilter");
const sortSelect = document.getElementById("sortSelect");

const loadingMessage = document.getElementById("loadingMessage");
const errorMessage = document.getElementById("errorMessage");
const noResults = document.getElementById("noResults");

const totalUsers = document.getElementById("totalUsers");
const maleCount = document.getElementById("maleCount");
const femaleCount = document.getElementById("femaleCount");
const departmentCount = document.getElementById("departmentCount");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const currentPage = document.getElementById("currentPage");

const refreshBtn = document.getElementById("refreshBtn");

const detailsModal = document.getElementById("detailsModal");
const modalContent = document.getElementById("modalContent");
const closeModal = document.getElementById("closeModal");

let users = [];
let filteredUsers = [];

let currentPageNumber = 1;
const usersPerPage = 10;

// Fetch users from DummyJSON API
async function fetchUsers() {

    try {

        loadingMessage.hidden = false;
        loadingMessage.textContent = "Loading users...";

        errorMessage.textContent = "";
        usersContainer.innerHTML = "";

        const response = await fetch(
            "https://dummyjson.com/users?limit=0"
        );

        // Check HTTP response
        if (!response.ok) {
            throw new Error("Unable to fetch users!");
        }

        // Convert response into JSON
        const data = await response.json();

        // Retrieve users array
        users = data.users;

        if (!Array.isArray(users)) {
            throw new Error("Invalid user data received!");
        }

        loadingMessage.hidden = true;

        updateStatistics();
        loadDepartments();
        applyFilters();

    } catch (error) {

        loadingMessage.hidden = true;

        errorMessage.textContent =
            "Error loading users: " + error.message;

        console.error(error);
    }
}

// Display statistics
function updateStatistics() {

    totalUsers.textContent = users.length;

    maleCount.textContent = users.filter(
        user => user.gender === "male"
    ).length;

    femaleCount.textContent = users.filter(
        user => user.gender === "female"
    ).length;

    const departments = [
        ...new Set(users.map(user => user.company.department))
    ];

    departmentCount.textContent = departments.length;
}

// Load company departments
function loadDepartments() {

    const departments = [
        ...new Set(users.map(user => user.company.department))
    ];

    departmentFilter.innerHTML =
        '<option value="all">All Departments</option>';

    departments.forEach(department => {

        const option = document.createElement("option");

        option.value = department;
        option.textContent = department;

        departmentFilter.appendChild(option);
    });
}

// Apply search, filters and sorting
function applyFilters() {

    const searchValue = searchInput.value
        .trim()
        .toLowerCase();

    const genderValue = genderFilter.value;
    const ageValue = ageFilter.value;
    const departmentValue = departmentFilter.value;

    filteredUsers = users.filter(user => {

        const fullName =
            (user.firstName + " " + user.lastName).toLowerCase();

        const matchesSearch =
            user.firstName.toLowerCase().includes(searchValue) ||
            user.lastName.toLowerCase().includes(searchValue) ||
            fullName.includes(searchValue);

        const matchesGender =
            genderValue === "all" ||
            user.gender === genderValue;

        const matchesAge =
            ageValue === "all" ||
            (ageValue === "above" && user.age > 30) ||
            (ageValue === "below" && user.age < 30);

        const matchesDepartment =
            departmentValue === "all" ||
            user.company.department === departmentValue;

        return (
            matchesSearch &&
            matchesGender &&
            matchesAge &&
            matchesDepartment
        );
    });

    // Sorting
    switch (sortSelect.value) {

        case "firstAsc":
            filteredUsers.sort((a, b) =>
                a.firstName.localeCompare(b.firstName)
            );
            break;

        case "firstDesc":
            filteredUsers.sort((a, b) =>
                b.firstName.localeCompare(a.firstName)
            );
            break;

        case "ageAsc":
            filteredUsers.sort((a, b) => a.age - b.age);
            break;

        case "ageDesc":
            filteredUsers.sort((a, b) => b.age - a.age);
            break;
    }

    currentPageNumber = 1;

    displayUsers();
}

// Display user cards
function displayUsers() {

    usersContainer.innerHTML = "";

    noResults.hidden = filteredUsers.length !== 0;

    if (filteredUsers.length === 0) {

        currentPage.textContent = "Page 0";
        prevBtn.disabled = true;
        nextBtn.disabled = true;

        return;
    }

    const totalPages = Math.ceil(
        filteredUsers.length / usersPerPage
    );

    const startIndex =
        (currentPageNumber - 1) * usersPerPage;

    const endIndex = startIndex + usersPerPage;

    const pageUsers = filteredUsers.slice(
        startIndex,
        endIndex
    );

    pageUsers.forEach(user => {

        const card = document.createElement("div");

        card.className = "user-card";

        const image = document.createElement("img");
        image.src = user.image;
        image.alt = user.firstName;

        const name = document.createElement("h3");
        name.textContent =
            user.firstName + " " + user.lastName;

        const email = document.createElement("p");
        email.textContent = "Email: " + user.email;

        const age = document.createElement("p");
        age.textContent = "Age: " + user.age;

        const gender = document.createElement("p");
        gender.textContent = "Gender: " + user.gender;

        const company = document.createElement("p");
        company.textContent =
            "Company: " + user.company.name;

        const viewButton = document.createElement("button");

        viewButton.className = "view-btn";
        viewButton.textContent = "View Details";

        viewButton.addEventListener("click", function () {
            showUserDetails(user);
        });

        card.append(
            image,
            name,
            email,
            age,
            gender,
            company,
            viewButton
        );

        usersContainer.appendChild(card);
    });

    currentPage.textContent =
        "Page " + currentPageNumber + " of " + totalPages;

    prevBtn.disabled = currentPageNumber === 1;
    nextBtn.disabled = currentPageNumber === totalPages;
}

// View complete user details
function showUserDetails(user) {

    modalContent.innerHTML = "";

    const image = document.createElement("img");
    image.src = user.image;
    image.alt = user.firstName;

    modalContent.appendChild(image);

    const details = [
        ["ID", user.id],
        ["First Name", user.firstName],
        ["Last Name", user.lastName],
        ["Age", user.age],
        ["Gender", user.gender],
        ["Email", user.email],
        ["Phone", user.phone],
        ["Address", user.address.address + ", " +
            user.address.city],
        ["Company", user.company.name],
        ["Department", user.company.department],
        ["Job Title", user.company.title]
    ];

    details.forEach(item => {

        const paragraph = document.createElement("p");

        paragraph.textContent = item[0] + ": " + item[1];

        modalContent.appendChild(paragraph);
    });

    detailsModal.hidden = false;
}

// Search event
searchInput.addEventListener("input", applyFilters);

// Filter events
genderFilter.addEventListener("change", applyFilters);
ageFilter.addEventListener("change", applyFilters);
departmentFilter.addEventListener("change", applyFilters);

// Sorting event
sortSelect.addEventListener("change", applyFilters);

// Previous page
prevBtn.addEventListener("click", function () {

    if (currentPageNumber > 1) {

        currentPageNumber--;
        displayUsers();
    }
});

// Next page
nextBtn.addEventListener("click", function () {

    const totalPages = Math.ceil(
        filteredUsers.length / usersPerPage
    );

    if (currentPageNumber < totalPages) {

        currentPageNumber++;
        displayUsers();
    }
});

// Refresh users
refreshBtn.addEventListener("click", fetchUsers);

// Close modal
closeModal.addEventListener("click", function () {

    detailsModal.hidden = true;
});

// Close modal when clicking outside
detailsModal.addEventListener("click", function (event) {

    if (event.target === detailsModal) {
        detailsModal.hidden = true;
    }
});

// Initial API call
fetchUsers();
