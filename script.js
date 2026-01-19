
const form = document.getElementById('eventForm');
const eventList = document.getElementById('eventList');

let events = JSON.parse(localStorage.getItem('events')) || [];

// Simple color list for children
const colors = [
  "#DBEAFE", "#FCE7F3", "#DCFCE7", "#FEF9C3",
  "#FFEDD5", "#F3E8FF"
];

// Check if the event is today
function isToday(dateString) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');

  const todayString = `${yyyy}-${mm}-${dd}`;
  return dateString === todayString;
}



function renderEvents() {
  eventList.innerHTML = ''; // Clear existing events

  if (events.length === 0) {
    eventList.innerHTML = `<p style="text-align:center; color:#666;">No activities scheduled yet.</p>`;
    return;
  }

  // Sort by date and start time
  events.sort((a, b) => {
    return new Date(`${a.date} ${a.startTime}`) - new Date(`${b.date} ${b.startTime}`);
  });

  events.forEach((event, index) => {
    const card = document.createElement('div');
    card.className = 'event-card';
    card.style.backgroundColor = colors[index % colors.length];

    if (isToday(event.date)) {
      card.style.border = '2px solid #4f46e5';
    }

    card.innerHTML = `
      <p><strong>Child:</strong> ${event.child}</p>
      <p><strong>Activity:</strong> ${event.activity}</p>
      <p><strong>Date:</strong> ${event.date}${isToday(event.date) ? ' (Today)' : ''}</p>
      <p><strong>Time:</strong> ${event.startTime} - ${event.endTime}</p>
      <button style="margin-top:8px;" onclick="deleteEvent(${event.id})">Delete</button>
    `;

    eventList.appendChild(card);
  });
}



form.addEventListener('submit', function (e) {
  e.preventDefault(); //Prevent lossing data on submit

  const event = {
    id: Date.now(),
    child: document.getElementById('childName').value,
    activity: document.getElementById('activityName').value,
    date: document.getElementById('eventDate').value,
    startTime: document.getElementById('startTime').value,
    endTime: document.getElementById('endTime').value
  };

  events.push(event);
  localStorage.setItem('events', JSON.stringify(events));

  form.reset();
  renderEvents();
});

function deleteEvent(id) {
  events = events.filter(event => event.id !== id);
  localStorage.setItem('events', JSON.stringify(events));
  renderEvents();
}

renderEvents();