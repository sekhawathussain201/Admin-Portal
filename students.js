const STORAGE_KEY = 'eduportal_students';
const defaultStudents = [
  { id: 1, firstName: 'Ahmed', lastName: 'Hassan', email: 'ahmed@student.edu', rollNumber: 'STU-001', class: '10th Grade', phone: '+92 300 1234567', status: 'Active' },
  { id: 2, firstName: 'Fatima', lastName: 'Khan', email: 'fatima@student.edu', rollNumber: 'STU-002', class: '11th Grade', phone: '+92 301 9876543', status: 'Active' },
  { id: 3, firstName: 'Usman', lastName: 'Ali', email: 'usman@student.edu', rollNumber: 'STU-003', class: '9th Grade', phone: '+92 302 5551234', status: 'Pending' },
  { id: 4, firstName: 'Sara', lastName: 'Malik', email: 'sara@student.edu', rollNumber: 'STU-004', class: '12th Grade', phone: '+92 303 7778899', status: 'Active' },
  { id: 5, firstName: 'Bilal', lastName: 'Raza', email: 'bilal@student.edu', rollNumber: 'STU-005', class: '10th Grade', phone: '+92 304 4445566', status: 'Inactive' }
];

function getStudents() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultStudents));
    return defaultStudents;
  }
  return JSON.parse(stored);
}

function saveStudents(students) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function renderStudents() {
  const students = getStudents();
  const searchValue = document.querySelector('.search-box input')?.value?.trim().toLowerCase() || '';
  const filtered = students.filter((student) => {
    const haystack = `${student.firstName} ${student.lastName} ${student.email} ${student.rollNumber}`.toLowerCase();
    return haystack.includes(searchValue);
  });

  const tbody = document.querySelector('.data-table tbody');
  if (!tbody) return;
  tbody.innerHTML = filtered.map((student, index) => `
    <tr>
      <td>
        <div class="table-avatar">
          <div class="table-avatar-img" style="background: linear-gradient(135deg, #6366f1, #8b5cf6);">${(student.firstName[0] || 'S')}${(student.lastName[0] || 'T') }</div>
          <div>
            <div class="table-avatar-name">${student.firstName} ${student.lastName}</div>
            <div class="table-avatar-email">${student.email}</div>
          </div>
        </div>
      </td>
      <td>${student.rollNumber}</td>
      <td>${student.phone}</td>
      <td><span class="status-badge ${student.status.toLowerCase()}">${student.status}</span></td>
      <td>
        <div class="table-actions">
          <a href="#edit-student" class="btn btn-sm btn-edit" data-index="${index}">Edit</a>
          <a href="#delete-student" class="btn btn-sm btn-delete" data-index="${index}">Delete</a>
        </div>
      </td>
    </tr>
  `).join('');

  const tableInfo = document.querySelector('.table-info');
  if (tableInfo) {
    const total = students.length;
    tableInfo.textContent = `Showing ${Math.min(filtered.length, total)} of ${total} students`;
  }
}

function openModal(hash) {
  window.location.hash = hash;
}

function fillEditModal(student, index) {
  const editModal = document.getElementById('edit-student');
  const fields = editModal?.querySelectorAll('input');
  if (!fields || fields.length < 4) return;
  fields[0].value = student.firstName;
  fields[1].value = student.lastName;
  fields[2].value = student.email;
  fields[3].value = student.rollNumber;
  fields[4].value = student.phone;
  editModal.dataset.index = index;
}

document.querySelector('.search-box input')?.addEventListener('input', renderStudents);

const addButton = document.querySelector('#add-student .modal-footer .btn-primary');
addButton?.addEventListener('click', (event) => {
  event.preventDefault();
  const firstName = document.querySelector('#add-student input[placeholder="Enter first name"]')?.value.trim() || '';
  const lastName = document.querySelector('#add-student input[placeholder="Enter last name"]')?.value.trim() || '';
  const email = document.querySelector('#add-student input[type="email"]')?.value.trim() || '';
  const rollNumber = document.querySelector('#add-student input[placeholder="STU-006"]')?.value.trim() || '';
  const phone = document.querySelector('#add-student input[placeholder="+92 300 0000000"]')?.value.trim() || '';
  const students = getStudents();
  students.push({ id: Date.now(), firstName, lastName, email, rollNumber, class: '10th Grade', phone, status: 'Active' });
  saveStudents(students);
  renderStudents();
  window.location.hash = '';
});

const updateButton = document.querySelector('#edit-student .modal-footer .btn-primary');
updateButton?.addEventListener('click', (event) => {
  event.preventDefault();
  const students = getStudents();
  const index = Number(document.getElementById('edit-student')?.dataset.index ?? -1);
  if (index < 0) return;
  const fields = document.querySelectorAll('#edit-student input');
  students[index] = {
    ...students[index],
    firstName: fields[0]?.value.trim() || students[index].firstName,
    lastName: fields[1]?.value.trim() || students[index].lastName,
    email: fields[2]?.value.trim() || students[index].email,
    rollNumber: fields[3]?.value.trim() || students[index].rollNumber,
    phone: fields[4]?.value.trim() || students[index].phone
  };
  saveStudents(students);
  renderStudents();
  window.location.hash = '';
});

const deleteButton = document.querySelector('#delete-student .btn-danger');
deleteButton?.addEventListener('click', (event) => {
  event.preventDefault();
  const students = getStudents();
  const index = Number(window.selectedStudentIndex ?? -1);
  if (index >= 0) {
    students.splice(index, 1);
    saveStudents(students);
    renderStudents();
  }
  window.location.hash = '';
});

document.addEventListener('click', (event) => {
  const editLink = event.target.closest('.btn-edit');
  if (editLink) {
    event.preventDefault();
    const index = Number(editLink.dataset.index ?? -1);
    if (index >= 0) {
      const [student] = getStudents().slice(index, index + 1);
      fillEditModal(student, index);
      openModal('#edit-student');
    }
  }

  const deleteLink = event.target.closest('.btn-delete');
  if (deleteLink) {
    event.preventDefault();
    window.selectedStudentIndex = Number(deleteLink.dataset.index ?? -1);
    openModal('#delete-student');
  }
});

renderStudents();