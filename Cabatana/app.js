// const promise = new Promise((resolve, reject)=>{
//     let driver = true;

//     if (driver){
//         resolve("Driver has arrived")
//     }
//     else{
//         reject("Driver Declined")
//     }

// });

//     promise 
//     .then((result) => {console.log(message)});
//     .catch((error) => {console.log(error)});

// Use async/await for cleaner code (modern)
async function loadCoffeeMenu() {
    try {
        const response = await fetch('coffee.json');
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();

        const tbody = document.querySelector('#menu tbody');
        tbody.innerHTML = ''; // clear any existing rows

        data.coffeeMenu.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.name}</td>
                <td>${item.Size}</td>
                <td>${item['Price Hot']}</td>
                <td>${item['Price Cold']}</td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        console.error('Failed to load coffee menu:', error);
        // Show a friendly message on the page
        const tbody = document.querySelector('#menu tbody');
        tbody.innerHTML = `<tr><td colspan="4" style="color:#b55; padding:1.5rem;">☕ Oops! Could not load menu. Please try again later.</td></tr>`;
    }
}

// Run when the DOM is ready
document.addEventListener('DOMContentLoaded', loadCoffeeMenu);