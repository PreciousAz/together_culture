
document.querySelector('.search-button').addEventListener('click', () => {
    const query = document.querySelector('.search-input').value;
    alert(`You searched for: ${query}`);
  });
  
  
  // Function to Render Table
  async function renderTable() {
    const tableBody = document.getElementById('bookingTableBody');
    tableBody.innerHTML = ''; // Clear existing rows
    try {
      const response = await fetch(`${globalVariables.apiUrl}bookings`, {
        method: "GET",
      });
      const result = await response.json();
      if (result.success) {
        const bookings = result.data;
        console.log('booking',bookings);
        if (bookings.length) {
            bookings.forEach(book => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${book.name}</td>
                <td>${book.event_name}</td>
                <td>${book.organizer_name}</td>
                <td>${getFormatDate(book.event_date)}</td>
              `;
            tableBody.appendChild(row);
          });
        } else {
          const row = document.createElement('tr');
          row.innerHTML = `
                <td></td>
                <td>No active bookings at this time.</td>
                <td></td>
                <td></td>
              `;
          tableBody.appendChild(row);
        }
      }
    } catch (error) {
  
    }
  
  }
  
  function getFormatDate(date){
    return new Date(date).toDateString();
}

 

  


  
  // Initial Table Render
  renderTable();
  
  