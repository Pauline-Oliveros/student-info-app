<template>
  <div class="home-container">
    <div class="content-card">
      <div class="hero-section">
        <h1>🎓 Student Information Management System</h1>
        <p class="hero-description">
          A modern, efficient platform for managing student records with ease. 
          Add, view, and organize student information in a clean, user-friendly interface.
        </p>
        <div class="hero-features">
          <div class="feature-card">
            <div class="feature-icon">📝</div>
            <h3>Add Students</h3>
            <p>Quickly add new student records with detailed information</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">👥</div>
            <h3>View Students</h3>
            <p>Browse and manage your complete student database</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📊</div>
            <h3>Organize Data</h3>
            <p>Keep student information organized and accessible</p>
          </div>
        </div>
        <router-link to="/students" class="cta-button">Get Started</router-link>
      </div>
    </div>

    <div class="content-card">
      <div class="student-overview">
        <h2>📋 Student Overview</h2>
        <p>Quick view of recent student records</p>

        <div v-if="recentStudents.length === 0" class="no-students">
          <div class="empty-icon">👥</div>
          <p>No students added yet. <router-link to="/add" class="inline-link">Add your first student</router-link></p>
        </div>

        <div v-else class="students-preview">
          <div class="student-stats">
            <div class="stat-card">
              <div class="stat-number">{{ totalStudents }}</div>
              <div class="stat-label">Total Students</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">{{ uniqueCourses }}</div>
              <div class="stat-label">Courses</div>
            </div>
          </div>

          <div class="recent-students">
            <h3>Recent Students</h3>
            <div class="student-list-preview">
              <div v-for="(student, index) in recentStudents" :key="index" class="student-preview-item">
                <div class="student-avatar">{{ student.name.charAt(0).toUpperCase() }}</div>
                <div class="student-info">
                  <div class="student-name">{{ student.name }}</div>
                  <div class="student-details">{{ student.course }} • {{ student.year }}</div>
                </div>
              </div>
            </div>
            <router-link to="/students" class="view-all-btn">View All Students</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { students } from '../store/students'

const totalStudents = computed(() => students.list.length)
const uniqueCourses = computed(() => {
  const courses = new Set(students.list.map(student => student.course))
  return courses.size
})
const recentStudents = computed(() => students.list.slice(-3)) // Show last 3 students
</script>

<style scoped>
.home-container {
  text-align: center;
  padding: 1rem 0;
}

.hero-section {
  max-width: 1000px;
  margin: 0 auto;
}

.hero-description {
  font-size: 1.2rem;
  margin: 2rem 0 3rem 0;
  color: #666;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
}

.hero-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin: 3rem 0;
}

.feature-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  border: 1px solid #ddd;
  transition: box-shadow 0.2s ease;
}

.feature-card:hover {
  box-shadow: 0 4px 8px rgba(0,0,0,0.15);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-card h3 {
  color: #333;
  margin-bottom: 0.5rem;
  font-size: 1.3rem;
}

.feature-card p {
  color: #666;
  margin: 0;
}

.cta-button {
  display: inline-block;
  background: #007bff;
  color: white;
  text-decoration: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: background 0.2s;
}

.cta-button:hover {
  background: #0056b3;
  text-decoration: none;
  color: white;
}

/* Student Overview Section */
.student-overview {
  text-align: left;
  max-width: 1000px;
  margin: 0 auto;
}

.student-overview h2 {
  color: #333;
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
  border-bottom: 3px solid #007bff;
  padding-bottom: 10px;
}

.student-overview > p {
  color: #666;
  margin-bottom: 2rem;
  font-size: 1rem;
}

.no-students {
  text-align: center;
  padding: 3rem 1rem;
  color: #666;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.inline-link {
  color: #007bff;
  text-decoration: none;
  font-weight: 600;
}

.inline-link:hover {
  text-decoration: underline;
}

.students-preview {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 2rem;
  align-items: start;
}

.student-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.stat-card {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
  border: 1px solid #ddd;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 0.5rem;
}

.stat-label {
  color: #666;
  font-weight: 600;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.recent-students h3 {
  color: #333;
  font-size: 1.3rem;
  margin-bottom: 1rem;
  font-weight: 600;
}

.student-list-preview {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.student-preview-item {
  display: flex;
  align-items: center;
  padding: 1rem;
  background: white;
  border-radius: 8px;
  border: 1px solid #ddd;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
  transition: box-shadow 0.2s ease;
}

.student-preview-item:hover {
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.student-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #007bff;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.1rem;
  margin-right: 1rem;
  flex-shrink: 0;
}

.student-info {
  flex: 1;
}

.student-name {
  font-weight: 600;
  color: #333;
  margin-bottom: 0.25rem;
  font-size: 1rem;
}

.student-details {
  color: #666;
  font-size: 0.85rem;
}

.view-all-btn {
  display: inline-block;
  background: #007bff;
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.95rem;
  transition: background 0.2s;
  margin-top: 1rem;
}

.view-all-btn:hover {
  background: #0056b3;
  text-decoration: none;
  color: white;
}

@media (max-width: 768px) {
  .hero-features {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .feature-card {
    padding: 1rem;
  }

  .hero-description {
    font-size: 1.1rem;
    padding: 0 1rem;
  }

  .students-preview {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .student-stats {
    grid-template-columns: 1fr;
  }

  .stat-card {
    padding: 1.25rem;
  }

  .stat-number {
    font-size: 2rem;
  }
}
</style>
