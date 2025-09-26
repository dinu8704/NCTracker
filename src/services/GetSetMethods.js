//Main Roles List 
const writeAccessAdmin = 'write';
export function getMainAdminRole() {
  return writeAccessAdmin;
}

// only for Write Role
export function getMatchConditionAdmin() {
  return (writeAccessAdmin === currentRole);
}

// only for Read Role
export function getMatchConditionUser() {
  return true; // Assuming all users have read access, modify as needed write access
}

// 1. Set and Get Role based session management
let currentRole = sessionStorage.getItem('role') || 'user';
export function setCurrentRole(role) {
  currentRole = role?.toLowerCase();
  sessionStorage.setItem('role', currentRole);
}
export function getCurrentRole() {
  return currentRole;
}

// 2. Set and Get UserName based session management
let currentUserName = sessionStorage.getItem('userName') || '';
export function setCurrentUserName(userName) {
  currentUserName = userName;
  sessionStorage.setItem('userName', userName);
}  
export function getCurrentUserName() {
  return currentUserName;
}

// 3. Set and Get FullName based session management
let currentFullName = sessionStorage.getItem('adminFullName') || '';
export function setCurrentFullName(fullName) {
  currentFullName = fullName;
  sessionStorage.setItem('adminFullName', fullName);
}
export function getCurrentFullName() {
  return currentFullName;
}

// 4. Set and Get EmailID based session management
let currentEmailID = sessionStorage.getItem('adminEmailID') || '';
export function setCurrentEmailID(emailID) {
  currentEmailID = emailID;
  sessionStorage.setItem('adminEmailID', emailID);
}
export function getCurrentEmailID() {
  return currentEmailID;
}

