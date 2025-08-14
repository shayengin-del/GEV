let allData = []; // Global variable to store the original data

// Fetch the data from the JSON file
fetch('data.json')
    .then(response => response.json())
    .then(data => {
        allData = data; // Store the original data
    })
    .catch(error => console.error('Error fetching data:', error));

// Get references to the HTML elements
const filterButton = document.getElementById('filter-button');
const dateInput = document.getElementById('filter-תאריך');
const driverSelect = document.getElementById('filter-נהג');

// Add an event listener to the filter button
filterButton.addEventListener('click', filterData);

// **UPDATED DATE CONVERSION FUNCTION**
// This function converts a date from YYYY-MM-DD to DD/M/YY (or DD/MM/YY if needed)
function convertDateFormat(dateString) {
    if (!dateString) return "";
    const [year, month, day] = dateString.split('-');
    
    // Remove leading zeros for month and day if they exist
    const formattedDay = parseInt(day, 10).toString();
    const formattedMonth = parseInt(month, 10).toString();
    
    // The JSON year is only two digits, so we get the last two characters of the year
    const formattedYear = year.slice(-2);
    
    return `${formattedDay}/${formattedMonth}/${formattedYear}`;
}

// Main filtering function
function filterData() {
    const selectedDate = dateInput.value;
    const selectedDriver = driverSelect.value;
    
    // Convert the date from the calendar to the data format
    const formattedDate = convertDateFormat(selectedDate);
    
    let filteredData = allData;

    // Filter by date
    if (formattedDate) {
        filteredData = filteredData.filter(item => item["תאריך"] === formattedDate);
    }
    
    // Filter by driver name (the field is "שם הנהג in the JSON)
    if (selectedDriver) {
        filteredData = filteredData.filter(item => item["שם הנהג"] === selectedDriver);
    }

    renderTable(filteredData);
}

// Function to render the data in the table
function renderTable(dataToRender) {
    const tableBody = document.getElementById('table-body');
    tableBody.innerHTML = ''; // Clear the table

    if (dataToRender.length === 0) {
        const noResultsRow = document.createElement('tr');
        noResultsRow.innerHTML = `<td colspan="10" style="text-align: center;">לא נמצאו נתונים התואמים לסינון.</td>`;
        tableBody.appendChild(noResultsRow);
        return;
    }

    dataToRender.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item["מס'"]}</td>
            <td>${item["תאריך"]}</td>
            <td>${item["שם הנהג"]}</td>
            <td>${item["רכב"]}</td>
            <td>${item["לקוח"]}</td>
            <td>${item["ישוב"]}</td>
            <td>${item["מס' תעודה"]}</td>
            <td>${item["הערה"]}</td>
            <td>${item["שיוך לקוח"]}</td>
            <td>${item["מס' נגלה"]}</td>
        `;
        tableBody.appendChild(row);
    });
}