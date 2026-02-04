<template>
  <div class="content-card">
    <h2>Add New Student</h2>
    <p>Fill in the details below to add a new student to the system.</p>

    <form @submit.prevent="addStudent" class="student-form">
      <div class="form-group">
        <label for="name">Student Name</label>
        <input id="name" v-model="name" placeholder="Enter student name" required />
      </div>

      <div class="form-group">
        <label for="course">Course</label>
        <input id="course" v-model="course" placeholder="Enter course name" required />
      </div>

      <div class="form-group">
        <label for="year">Year</label>
        <input id="year" v-model="year" placeholder="Enter year (e.g., 2024)" required />
      </div>

      <div class="form-actions">
        <button type="submit" class="submit-btn">Add Student</button>
        <router-link to="/students" class="cancel-btn">Cancel</router-link>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { students } from "../store/students";
import { useRouter } from "vue-router";

const name = ref("");
const course = ref("");
const year = ref("");
const router = useRouter();

function addStudent() {
  students.list.push({
    name: name.value,
    course: course.value,
    year: year.value,
  });

  name.value = "";
  course.value = "";
  year.value = "";

  router.push("/students");
}
</script>

<style scoped>
.content-card {
  max-width: 600px;
  margin: 0 auto;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.content-card h2 {
  color: #333;
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
  text-align: center;
}

.content-card p {
  color: #666;
  text-align: center;
  margin-bottom: 2rem;
}

.student-form {
  display: flex;
  flex-direction: column;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #333;
  font-size: 1rem;
}

.form-group input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.form-group input:focus {
  outline: none;
  border-color: #007bff;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  justify-content: center;
}

.submit-btn {
  background: #28a745;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  font-size: 1rem;
  transition: background 0.2s;
}

.submit-btn:hover {
  background: #218838;
}

.cancel-btn {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: #f8f9fa;
  color: #333;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 600;
  transition: background 0.2s;
  border: 1px solid #ddd;
}

.cancel-btn:hover {
  background: #e9ecef;
  text-decoration: none;
}

@media (max-width: 768px) {
  .content-card {
    padding: 1rem;
  }

  .form-actions {
    flex-direction: column;
  }

  .submit-btn, .cancel-btn {
    width: 100%;
    text-align: center;
  }
}
</style>
