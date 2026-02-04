<template>
  <div class="student-list-container">
    <div class="content-card">
      <div class="list-header">
        <h2>Student Directory</h2>
        <p>Manage and view all student records</p>
      </div>

      <div class="action-buttons">
        <router-link to="/add" class="add-student-btn">+ Add New Student</router-link>
        <button @click="toggleView" class="view-toggle-btn">
          {{ viewMode === 'grid' ? '📋 List View' : '🔲 Grid View' }}
        </button>
      </div>

      <div v-if="loading" class="loading">
        <div class="loading-spinner">⟳</div>
        Loading student data...
      </div>
      <div v-else-if="error" class="error">
        <strong>Error:</strong> {{ error }}
        <button @click="retryFetch" class="retry-btn">Retry</button>
      </div>
      <div v-else :class="['students-container', viewMode]">
        <div v-if="allStudents.length === 0" class="empty-state">
          <div class="empty-icon">📚</div>
          <h3>No students found</h3>
          <p>Start by adding your first student record</p>
          <router-link to="/add" class="add-student-btn">Add Student</router-link>
        </div>
        <StudentComponent
          v-for="(student, index) in allStudents"
          :key="index"
          :name="student.name"
          :course="student.course"
          :year="student.year"
          :view-mode="viewMode"
          @delete="deleteStudent(index)"
          @view-details="viewStudentDetails(student)"
        />
      </div>
    </div>

    <!-- Student Details Modal -->
    <div v-if="showModal" class="modal-overlay" @click="closeModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>Student Details</h3>
          <button @click="closeModal" class="close-btn">&times;</button>
        </div>
        <div class="modal-body" v-if="selectedStudent">
          <div class="student-detail-avatar">
            {{ selectedStudent.name.charAt(0).toUpperCase() }}
          </div>
          <div class="student-detail-info">
            <div class="detail-row">
              <strong>Name:</strong> {{ selectedStudent.name }}
            </div>
            <div class="detail-row">
              <strong>Course:</strong> {{ selectedStudent.course }}
            </div>
            <div class="detail-row">
              <strong>Year:</strong> {{ selectedStudent.year }}
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button @click="closeModal" class="close-modal-btn">Close</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { students } from "../store/students";
import StudentComponent from "../components/StudentComponent.vue";

const loading = ref(false);
const error = ref(null);
const fetchedStudents = ref([]);
const showModal = ref(false);
const selectedStudent = ref(null);
const viewMode = ref('grid');

const allStudents = computed(() => [
  ...fetchedStudents.value,
  ...students.list
]);

onMounted(async () => {
  loading.value = true;
  error.value = null;
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) throw new Error('Failed to fetch data');
    const data = await response.json();
    fetchedStudents.value = data.map(user => ({
      name: user.name,
      course: user.company.name,
      year: '2024' // Default year for fetched data
    }));
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});

function deleteStudent(index) {
  if (index < fetchedStudents.value.length) {
    fetchedStudents.value.splice(index, 1);
  } else {
    students.list.splice(index - fetchedStudents.value.length, 1);
  }
}

function toggleView() {
  viewMode.value = viewMode.value === 'grid' ? 'list' : 'grid';
}

function viewStudentDetails(student) {
  selectedStudent.value = student;
  showModal.value = true;
}

function closeModal() {
  showModal.value = false;
  selectedStudent.value = null;
}
</script>

<style scoped>
.student-list-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
}

.content-card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 1rem;
}

.list-header {
  text-align: center;
  margin-bottom: 1.5rem;
}

.list-header h2 {
  color: #333;
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.list-header p {
  color: #666;
  font-size: 1rem;
}

.action-buttons {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  gap: 1rem;
}

.add-student-btn {
  background: #28a745;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  text-decoration: none;
  display: inline-block;
}

.add-student-btn:hover {
  background: #218838;
}

.view-toggle-btn {
  background: #f8f9fa;
  color: #333;
  border: 1px solid #ddd;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.view-toggle-btn:hover {
  background: #e9ecef;
}

.students-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
}

.students-container.list {
  grid-template-columns: 1fr;
}

.loading {
  text-align: center;
  padding: 2rem;
  color: #666;
}

.loading-spinner {
  font-size: 1.5rem;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.error {
  background: #f8d7da;
  border: 1px solid #f5c6cb;
  border-radius: 6px;
  padding: 1rem;
  margin-bottom: 1rem;
  color: #721c24;
}

.retry-btn {
  background: #dc3545;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 0.5rem;
}

.empty-state {
  text-align: center;
  padding: 3rem 1rem;
  color: #666;
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.empty-state h3 {
  margin-bottom: 1rem;
  color: #333;
}

.empty-state p {
  margin-bottom: 1.5rem;
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 8px;
  padding: 0;
  max-width: 500px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid #ddd;
}

.modal-header h3 {
  margin: 0;
  color: #333;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #666;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background 0.2s;
}

.close-btn:hover {
  background: #f8f9fa;
}

.modal-body {
  padding: 1rem;
}

.student-detail-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #007bff;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 auto 1rem;
}

.student-detail-info {
  text-align: center;
}

.detail-row {
  margin-bottom: 0.75rem;
  font-size: 1rem;
}

.detail-row strong {
  color: #007bff;
}

.modal-footer {
  padding: 1rem;
  border-top: 1px solid #ddd;
  text-align: center;
}

.close-modal-btn {
  background: #007bff;
  color: white;
  border: none;
  padding: 0.5rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.2s;
}

.close-modal-btn:hover {
  background: #0056b3;
}

@media (max-width: 768px) {
  .student-list-container {
    padding: 0.5rem;
  }

  .content-card {
    padding: 1rem;
  }

  .list-header h2 {
    font-size: 1.5rem;
  }

  .action-buttons {
    flex-direction: column;
    align-items: stretch;
  }

  .students-container {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }

  .modal-content {
    width: 95%;
    margin: 1rem;
  }
}
</style>
