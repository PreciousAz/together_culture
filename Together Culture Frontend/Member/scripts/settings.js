


const notificationSwitch = document.getElementById('notificationSwitch');
const darkModeSwitch = document.getElementById('darkModeSwitch');
const messageSwitch = document.getElementById('messageSwitch');

notificationSwitch.addEventListener('change', function () {
  console.log(`Notifications: ${notificationSwitch.checked ? 'Enabled' : 'Disabled'}`);
});

darkModeSwitch.addEventListener('change', function () {
  console.log(`Dark Mode: ${darkModeSwitch.checked ? 'Activated' : 'Deactivated'}`);
});

messageSwitch.addEventListener('change', function () {
  console.log(`Messages: ${messageSwitch.checked ? 'Allowed' : 'Blocked'}`);
});