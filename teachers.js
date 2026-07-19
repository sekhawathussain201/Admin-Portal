const STORAGE_KEY = 'eduportal_teachers';
const defaultTeachers = [
  { id: 1, firstName: 'Muhammad', lastName: 'Iqbal', email: 'iqbal@teacher.edu', employeeId: 'TCH-001', phone: '+92 300 1112233', department: 'Science', subject: 'Physics', status: 'Active' },
  { id: 2, firstName: 'Nadia', lastName: 'Ahmed', email: 'nadia@teacher.edu', employeeId: 'TCH-002', phone: '+92 301 2223344', department: 'Mathematics', subject: 'Calculus', status: 'Active' },
  { id: 3, firstName: 'Hassan', lastName: 'Khokhar', email: 'hassan@teacher.edu', employeeId: 'TCH-003', phone: '+92 302 3334455', department: 'Computer Science', subject: 'Programming', status: 'Active' }
];

function getTeachers() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultTeachers));
    return defaultTeachers;
  }
  return JSON.parse(stored);
}

function saveTeachers(teachers) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(teachers));
}

function renderTeachers() {
  const teachers = getTeachers();
  const searchValue = document.querySelector('.search-box input')?.value?.trim().toLowerCase() || '';
  const filtered = teachers.filter((teacher) => {
    const haystack = `${teacher.firstName} ${teacher.lastName} ${teacher.email} ${teacher.employeeId}`.toLowerCase();
    return haystack.includes(searchValue);
  });

  const tbody = document.querySelector('.data-table tbody');
  if (!tbody) return;
  tbody.innerHTML = filtered.map((teacher, index) => `
    <tr>
      <td>
        <div class="table-avatar">
          <div class="table-avatar-img" style="background: linear-gradient(135deg, #6366f1, #8b5cf6);">${(teacher.firstName[0] || 'T')}${(teacher.lastName[0] || 'R') }</div>
          <div>
            <div class="table-avatar-name">${teacher.firstName} ${teacher.lastName}</div>
            <div class="table-avatar-email">${teacher.email}</div>
          </div>
        </div>
      </td>
      <td>${teacher.employeeId}</td>
      
      <td>${teacher.subject}</td>
      <td><span class="status-badge ${teacher.status.toLowerCase()}">${teacher.status}</span></td>
      <td>
        <div class="table-actions">
          <a href="#edit-teacher" class="btn btn-sm btn-edit" data-index="${index}">Edit</a>
          <a href="#delete-teacher" class="btn btn-sm btn-delete" data-index="${index}">Delete</a>
        </div>
      </td>
    </tr>
  `).join('');

  const tableInfo = document.querySelector('.table-info');
  if (tableInfo) {
    tableInfo.textContent = `Showing ${Math.min(filtered.length, teachers.length)} of ${teachers.length} teachers`;
  }
}

function fillEditModal(teacher, index) {
  const editModal = document.getElementById('edit-teacher');
  const fields = editModal?.querySelectorAll('input');
  if (!fields || fields.length < 5) return;
  fields[0].value = teacher.firstName;
  fields[1].value = teacher.lastName;
  fields[2].value = teacher.email;
  fields[3].value = teacher.employeeId;
  fields[4].value = teacher.phone;
  editModal.dataset.index = index;
}

document.querySelector('.search-box input')?.addEventListener('input', renderTeachers);

const addButton = document.querySelector('#add-teacher .modal-footer .btn-primary');
addButton?.addEventListener('click', (event) => {
  event.preventDefault();
  const firstName = document.querySelector('#add-teacher input[placeholder="Enter first name"]')?.value.trim() || '';
  const lastName = document.querySelector('#add-teacher input[placeholder="Enter last name"]')?.value.trim() || '';
  const email = document.querySelector('#add-teacher input[type="email"]')?.value.trim() || '';
  const employeeId = document.querySelector('#add-teacher input[placeholder="TCH-006"]')?.value.trim() || '';
  const phone = document.querySelector('#add-teacher input[placeholder="+92 300 0000000"]')?.value.trim() || '';
  const subject = document.querySelector('#add-teacher input[placeholder="e.g. Physics"]')?.value.trim() || '';
  const teachers = getTeachers();
  teachers.push({ id: Date.now(), firstName, lastName, email, employeeId, phone, department: 'Science', subject, status: 'Active' });
  saveTeachers(teachers);
  renderTeachers();
  window.location.hash = '';
});

const updateButton = document.querySelector('#edit-teacher .modal-footer .btn-primary');
updateButton?.addEventListener('click', (event) => {
  event.preventDefault();
  const teachers = getTeachers();
  const index = Number(document.getElementById('edit-teacher')?.dataset.index ?? -1);
  if (index < 0) return;
  const fields = document.querySelectorAll('#edit-teacher input');
  teachers[index] = {
    ...teachers[index],
    firstName: fields[0]?.value.trim() || teachers[index].firstName,
    lastName: fields[1]?.value.trim() || teachers[index].lastName,
    email: fields[2]?.value.trim() || teachers[index].email,
    employeeId: fields[3]?.value.trim() || teachers[index].employeeId,
    phone: fields[4]?.value.trim() || teachers[index].phone,
    subject: fields[5]?.value.trim() || teachers[index].subject
  };
  saveTeachers(teachers);
  renderTeachers();
  window.location.hash = '';
});

const deleteButton = document.querySelector('#delete-teacher .btn-danger');
deleteButton?.addEventListener('click', (event) => {
  event.preventDefault();
  const teachers = getTeachers();
  const index = Number(window.selectedTeacherIndex ?? -1);
  if (index >= 0) {
    teachers.splice(index, 1);
    saveTeachers(teachers);
    renderTeachers();
  }
  window.location.hash = '';
});

document.addEventListener('click', (event) => {
  const editLink = event.target.closest('.btn-edit');
  if (editLink) {
    event.preventDefault();
    const index = Number(editLink.dataset.index ?? -1);
    if (index >= 0) {
      const [teacher] = getTeachers().slice(index, index + 1);
      fillEditModal(teacher, index);
      window.location.hash = '#edit-teacher';
    }
  }

  const deleteLink = event.target.closest('.btn-delete');
  if (deleteLink) {
    event.preventDefault();
    window.selectedTeacherIndex = Number(deleteLink.dataset.index ?? -1);
    window.location.hash = '#delete-teacher';
  }
});

renderTeachers();