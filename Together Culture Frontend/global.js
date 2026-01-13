// Define your global variables
const globalVariables = {
  apiUrl: "http://localhost:5000/api/",
  appName: "Together Culture",
};

const stringStore = {
  accepted: 'accepted',
  userkey: 'user',
  loginuserkey: 'logged-user',
  requestkey: 'member-request',
  keyaccess: 'Key Access Member',
  Community: 'Community Member',
  Creative: 'Creative Workspace Member',
  nullType: '',
  Keyaccesskey: 'Keyaccess',
  Communitykey: 'Community',
  Creativekey: 'Creative',
  isLoggedInkey: 'isLoggedIn',
  logout: 'Are you sure you want to logout?',
  signupsuccessfulkey: 'Signup Successful!',
  loginsuccessfullkey: 'Login successful!',
  adminkey: 'admin',
  memberkey: 'member',
  incorrectkey: 'Incorrect login details, please check and try again',
  notfoundkey: 'User not found',
  memberpathkey: '/member/index.html',
  userpathkey: '/user/index.html',
  adminpathkey: '/admin/index.html',
  loginpathkey: '/Login/login.html',
  adminemailkey: 'admin@admin.culture',
  adminpasswordkey: 'Admin@98culture',
  token: 'token',
  useremailkey: 'useremailkey',
}

const user = {
  name: 'Anna',
  userRole: 'admin',//[change to]: member => to access member dashboard; admin => to access admin dashboad; user => to access user dashboard;
}

let allMemberRequest = [];

let barData = [40, 70, 90, 20, 30, 28];

let membersData = [
  { id: 1, name: 'John Doe', membershipType: 'Community Membership', interest: 'Caring' },
  { id: 2, name: 'Jane Smith', membershipType: 'Key Access Membership', interest: 'Shaing' },
  { id: 3, name: 'Emily Johnson', membershipType: 'Creative Workspace Membership', interest: 'Working' },
  { id: 4, name: 'Azeez Buba', membershipType: 'Community Membership', interest: 'Caring' },
  { id: 5, name: 'Folake Ossai', membershipType: 'Key Access Membership', interest: 'Working' },
  { id: 6, name: 'Benson Carson', membershipType: 'Creative Workspace Membership', interest: 'Experiencing' },
  { id: 7, name: 'Deom Chris', membershipType: 'Key Access Membership', interest: 'Craing' },
  { id: 8, name: 'Charity Eveh', membershipType: 'Creative Workspace Membership', interest: 'Experiencing' },
  { id: 9, name: 'Tunde Uche', membershipType: 'Community Membership', interest: 'Sharing' },
  { id: 10, name: 'Adedayo Lifty', membershipType: 'Creative Workspace Membership', interest: 'Experiencing' },
  { id: 11, name: 'Uzo Unza', membershipType: 'Creative Workspace Membership', interest: 'Experiencing' },
  { id: 12, name: 'Success Avial', membershipType: 'Creative Workspace Membership', interest: 'Working' }
];

let eventsData = [
  { id: 1, name: 'Garden Day', eventbanner: '/assets/events/event.jpg', doe: 'May 8, 2025', toe: '5pm', interest: 'Caring', organizer: 'Alex Canva', Description: 'Connect with like minded professionals and explore collaboration opportunities' },
  { id: 2, name: 'Design Thinking', eventbanner: '/assets/events/event1.png', doe: 'March 5, 2025', toe: '5pm', interest: 'Caring', organizer: 'Alex Canva', Description: 'Hands on sessions to solve community challenges through design' },
  { id: 3, name: 'Networking Day', eventbanner: '/assets/events/event2.jpg', doe: 'May 5, 2025', toe: '5pm', interest: 'Experiencing', organizer: 'Miss Jennifer', Description: 'Connect with like minded professionals and explore collaboration opportunities' },
  { id: 4, name: 'Global Cuisine Night', eventbanner: '/assets/events/event3.jpeg', doe: 'May 8, 2024', toe: '5pm', interest: 'Caring', organizer: 'Alex Canva', Description: 'Sharing and enjoying dishes from different cultures' },
  { id: 5, name: 'Community Garden Day', eventbanner: '/assets/events/event4.jpg', doe: 'March 11, 2025', toe: '5pm', interest: 'Caring', organizer: 'Alex Canva', Description: 'Connect with like minded professionals and explore collaboration opportunities' },
];

let contentModules = [
  { id: 1, module: 1, nameofmodule: 'Introduction To Graphic Design', banner: '/assets/events/event.jpg', created: '01/09/2023', interest: 'Creating' },
  { id: 2, module: 2, nameofmodule: 'Creative Writing', banner: '/assets/events/event1.png', created: '03/09/2023', interest: 'Creating' },
  { id: 3, module: 3, nameofmodule: 'Digital Marketing', banner: '/assets/events/event2.jpg', created: '01/09/2025', interest: 'Creating' },
  { id: 4, module: 4, nameofmodule: 'Gardening', banner: '/assets/events/event3.jpeg', created: '03/09/2023', interest: 'Caring' },
  { id: 5, module: 5, nameofmodule: 'Content Marketing 101', banner: '/assets/events/event4.jpg', created: '02/25/2025', interest: 'Creating' },
];

let demoUsers = [
  { name: "John Doe", occupation: "Student", image: "/Assets/user.png" },
  { name: "Jane Smith", occupation: "Graphic Designer", image: "/Assets/user.png" },
  { name: "Michael Johnson", occupation: "Student", image: "/Assets/user.png" },
  { name: "Emily Davis", occupation: "UX Designer", image: "/Assets/user.png" }
];
let videoContents = [
  { name: 'Learn Principles' },
  { name: 'Colour  Theory' },
  { name: 'Typography' },
  { name: 'Practical Exercises' },
];
let docContents = [
  { name: 'Learn Principles.pdf' },
  { name: 'Colour  Theory.pdf' },
  { name: 'Typography.pdf' },
  { name: 'Practical Exercises.pdf' },
]

let communityBenefits = [
  { name: 'Resource Library –', sub: 'Digital access to templates, guides, and tools for creative entrepreneurs (gift applications, business planning models, sustainable systems)' },
  { name: 'Mentorship –', sub: 'Connect with experienced professionals for leadership meetings 1:1' },
  { name: 'Discount Programs -', sub: 'Contracts with local businesses and creative service providers' },
  { name: 'Impact Measurement Tools –', sub: 'Introduction to mechanisms that measure the social, political, and environmental impact of creative activities' }
]

let keyaccessBenefits = [
  { name: 'Access to Creative Workshops & Masterclasses –', sub: 'Capacity building sessions led by established artists and entrepreneurs' },
  { name: 'Community Market -', sub: ' Opportunity to sell and promote work to other members with reduced fees' },
  { name: 'Collaborative Projects oppourtunities -', sub: 'First access to paid collaborative projects sourced by Together Culture' },
]

let creativeBenefits = [
  { name: 'Coworking space credits -', sub: 'A Monthly allocation of hours to use Together cultures physical workspace' },
  { name: 'Tools Lending Library –', sub: 'Access to personal inventory tools and resourses that can be expensive to buy individually' },
  { name: 'Professional Development Fund –', sub: 'Apply for microgrants for conferences, courses, or materials.' },
]

let memberBenefits = [
  { key: 'community', name: 'Community Member (Basic Tier)', memebership: 'Community Member', benefits: communityBenefits },
  { key: 'keyaccess', name: 'Key Access Member (Mid Tier)', memebership: 'Key Access Member', benefits: keyaccessBenefits },
  { key: 'creative', name: 'Creative Workspace Member (Premium Tier)', memebership: 'Creative Workspace Member', benefits: creativeBenefits }
]

function showDialog(message, btnOkText = '', btnCanText = '') {
  return new Promise((resolve) => {
    const dialog = document.getElementById("popupDialog");
    const dialogText = document.getElementById("dialogText");
    const closeButton = document.getElementById("closeButton");
    const okButton = document.getElementById("okButton");

    dialogText.textContent = message;
    dialog.showModal();

    // Remove previous event listeners to avoid duplication
    closeButton.replaceWith(closeButton.cloneNode(true));
    okButton.replaceWith(okButton.cloneNode(true));

    // Get new buttons after cloning
    const newCloseButton = document.getElementById("closeButton");
    const newOkButton = document.getElementById("okButton");

    // Show OK button only if condition is true
    if (btnOkText) {
      newOkButton.textContent = btnOkText;
      newOkButton.style.display = "inline-block";
      newOkButton.addEventListener("click", () => {
        closeDialog();
        resolve(true); // ✅ User clicked OK
      });
    } else {
      newOkButton.style.display = "none";
    }

    if (btnCanText) {
      newCloseButton.textContent = btnCanText;
      newCloseButton.style.display = "inline-block";
      // Cancel button event
      newCloseButton.addEventListener("click", () => {
        closeDialog();
        resolve(false); // ❌ User clicked Cancel
      });
    } else {
      newCloseButton.style.display = "none";
    }


    // Fade-in effect
    setTimeout(() => {
      dialog.style.opacity = "1";
    }, 10);

    if (!btnOkText) {
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
          closeDialog();
          resolve(false);
        }
      });
    }
  });
}

function closeDialog() {
  const dialog = document.getElementById("popupDialog");

  // Fade-out effect
  dialog.style.opacity = "0";

  setTimeout(() => {
    dialog.close();
  }, 300);
}

function navigateToPath(path) {
  const dialog = document.getElementById("popupDialog");

  // Fade-out effect
  dialog.style.opacity = "0";

  setTimeout(() => {
    dialog.close();
    window.location.assign(path);
  }, 300);
}

// Make them accessible globally
window.globalVariables = globalVariables;
window.barData = barData;
window.membersData = membersData;
window.eventsData = eventsData;
window.contentModules = contentModules;
window.user = user;
window.demoUsers = demoUsers;
window.stringStore = stringStore;
window.memberBenefits = memberBenefits;
window.showDialog = showDialog;