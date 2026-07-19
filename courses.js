const STORAGE_KEY = 'eduportal_courses';
const defaultCourses = [
  { id: 1, name: 'Advanced Mathematics', code: 'CRS-MATH-101', instructor: 'Prof. Nadia Ahmed', duration: '6 Months', students: 145, status: 'Active', description: 'Advanced mathematics course covering calculus and algebra.' },
  { id: 2, name: 'Web Development', code: 'CRS-CS-201', instructor: 'Hassan Khokhar', duration: '4 Months', students: 98, status: 'Active', description: 'Frontend and backend web development.' },
  { id: 3, name: 'Physics Fundamentals', code: 'CRS-PHY-101', instructor: 'Dr. Muhammad Iqbal', duration: '5 Months', students: 210, status: 'Active', description: 'Classical mechanics and modern physics.' }
];

function getCourses() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultCourses));
    return defaultCourses;
  }
  return JSON.parse(stored);
}

function saveCourses(courses) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
}

function renderCourses() {
  const courses = getCourses();
  const searchValue = document.querySelector('.search-box input')?.value?.trim().toLowerCase() || '';
  const filtered = courses.filter((course) => {
    const haystack = `${course.name} ${course.code} ${course.instructor}`.toLowerCase();
    return haystack.includes(searchValue);
  });

  const tbody = document.querySelector('.data-table tbody');
  if (!tbody) return;
  tbody.innerHTML = filtered.map((course, index) => `
    <tr>
      <td>
        <div class="table-avatar">
          <div class="table-avatar-img" style="background: linear-gradient(135deg, #6366f1, #8b5cf6);">📘</div>
          <div>
            <div class="table-avatar-name">${course.name}</div>
            <div class="table-avatar-email">${course.description}</div>
          </div>
        </div>
      </td>
      <td>${course.code}</td>
      <td>${course.students}</td>
      <td><span class="status-badge ${course.status.toLowerCase()}">${course.status}</span></td>
      <td>
        <div class="table-actions">
          <a href="#edit-course" class="btn btn-sm btn-edit" data-index="${index}">Edit</a>
          <a href="#delete-course" class="btn btn-sm btn-delete" data-index="${index}">Delete</a>
        </div>
      </td>
    </tr>
  `).join('');

  const tableInfo = document.querySelector('.table-info');
  if (tableInfo) {
    tableInfo.textContent = `Showing ${Math.min(filtered.length, courses.length)} of ${courses.length} courses`;
  }
}

function fillEditModal(course, index) {
  const editModal = document.getElementById('edit-course');
  const fields = editModal?.querySelectorAll('input');
  const textarea = editModal?.querySelector('textarea');
  if (!fields || fields.length < 2) return;
  fields[0].value = course.name;
  fields[1].value = course.code;
  textarea.value = course.description;
  editModal.dataset.index = index;
}

document.querySelector('.search-box input')?.addEventListener('input', renderCourses);

const addButton = document.querySelector('#add-course .modal-footer .btn-primary');
addButton?.addEventListener('click', (event) => {
  event.preventDefault();
  const name = document.querySelector('#add-course input[placeholder="Enter course name"]')?.value.trim() || '';
  const code = document.querySelector('#add-course input[placeholder="CRS-XXX-101"]')?.value.trim() || '';
  const description = document.querySelector('#add-course textarea')?.value.trim() || '';
  const courses = getCourses();
  courses.push({ id: Date.now(), name, code, instructor: 'Prof. Nadia Ahmed', duration: '6 Months', students: 0, status: 'Active', description });
  saveCourses(courses);
  renderCourses();
  window.location.hash = '';
});

const updateButton = document.querySelector('#edit-course .modal-footer .btn-primary');
updateButton?.addEventListener('click', (event) => {
  event.preventDefault();
  const courses = getCourses();
  const index = Number(document.getElementById('edit-course')?.dataset.index ?? -1);
  if (index < 0) return;
  const fields = document.querySelectorAll('#edit-course input');
  const textarea = document.querySelector('#edit-course textarea');
  courses[index] = {
    ...courses[index],
    name: fields[0]?.value.trim() || courses[index].name,
    code: fields[1]?.value.trim() || courses[index].code,
    description: textarea?.value.trim() || courses[index].description
  };
  saveCourses(courses);
  renderCourses();
  window.location.hash = '';
});

const deleteButton = document.querySelector('#delete-course .btn-danger');
deleteButton?.addEventListener('click', (event) => {
  event.preventDefault();
  const courses = getCourses();
  const index = Number(window.selectedCourseIndex ?? -1);
  if (index >= 0) {
    courses.splice(index, 1);
    saveCourses(courses);
    renderCourses();
  }
  window.location.hash = '';
});

document.addEventListener('click', (event) => {
  const editLink = event.target.closest('.btn-edit');
  if (editLink) {
    event.preventDefault();
    const index = Number(editLink.dataset.index ?? -1);
    if (index >= 0) {
      const [course] = getCourses().slice(index, index + 1);
      fillEditModal(course, index);
      window.location.hash = '#edit-course';
    }
  }

  const deleteLink = event.target.closest('.btn-delete');
  if (deleteLink) {
    event.preventDefault();
    window.selectedCourseIndex = Number(deleteLink.dataset.index ?? -1);
    window.location.hash = '#delete-course';
  }
});

renderCourses();