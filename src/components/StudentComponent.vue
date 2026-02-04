<template>
  <div :class="['student-card', viewMode]">
    <div class="student-avatar">
      {{ name.charAt(0).toUpperCase() }}
    </div>
    <div class="student-content">
      <h3>{{ name }}</h3>
      <p><strong>Course:</strong> {{ course }}</p>
      <p><strong>Year:</strong> {{ year }}</p>
    </div>
    <div class="student-actions">
      <button @click="handleViewDetails" class="view-btn">👁 View Details</button>
      <button @click="handleDelete" class="delete-btn">🗑 Delete</button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  name: String,
  course: String,
  year: String,
  viewMode: {
    type: String,
    default: 'grid'
  }
})

const emit = defineEmits(['delete', 'view-details'])

function handleDelete() {
  emit('delete')
}

function handleViewDetails() {
  emit('view-details')
}
</script>

<style scoped>
.student-card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 1rem;
  position: relative;
  overflow: hidden;
}

.student-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: #007bff;
}

.student-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(0,0,0,0.15);
}

.student-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #007bff;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.5rem;
  flex-shrink: 0;
}

.student-content {
  flex: 1;
}

.student-content h3 {
  color: #1b5e20;
  margin-bottom: 0.5rem;
  font-size: 1.3rem;
  font-weight: 600;
}

.student-content p {
  margin: 0.3rem 0;
  color: #424242;
  font-size: 0.95rem;
}

.student-content p strong {
  color: #2e7d32;
  font-weight: 600;
}

.student-actions {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: flex-end;
}

.view-btn, .delete-btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.85rem;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.view-btn {
  background: linear-gradient(45deg, #2196f3, #1976d2);
  color: white;
  box-shadow: 0 2px 8px rgba(33, 150, 243, 0.3);
}

.view-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(33, 150, 243, 0.4);
}

.delete-btn {
  background: linear-gradient(45deg, #f44336, #d32f2f);
  color: white;
  box-shadow: 0 2px 8px rgba(244, 67, 54, 0.3);
}

.delete-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(244, 67, 54, 0.4);
}

@media (max-width: 768px) {
  .student-card {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }

  .student-actions {
    flex-direction: row;
    justify-content: center;
    width: 100%;
  }

  .view-btn, .delete-btn {
    flex: 1;
    justify-content: center;
  }
}

.student-card.list {
  padding: 1rem;
  gap: 0.75rem;
  align-items: center;
}

.student-card.list .student-avatar {
  width: 50px;
  height: 50px;
  font-size: 1.2rem;
}

.student-card.list .student-content h3 {
  font-size: 1.1rem;
  margin-bottom: 0.25rem;
}

.student-card.list .student-content p {
  font-size: 0.9rem;
  margin: 0.2rem 0;
}

.student-card.list .student-actions {
  flex-direction: row;
  gap: 0.5rem;
  align-items: center;
}

.student-card.list .view-btn, .student-card.list .delete-btn {
  padding: 0.4rem 0.8rem;
  font-size: 0.8rem;
}

@media (max-width: 768px) {
  .student-card {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }

  .student-actions {
    flex-direction: row;
    justify-content: center;
    width: 100%;
  }

  .view-btn, .delete-btn {
    flex: 1;
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .student-card {
    padding: 1rem;
  }

  .student-avatar {
    width: 50px;
    height: 50px;
    font-size: 1.2rem;
  }

  .student-content h3 {
    font-size: 1.1rem;
  }

  .view-btn, .delete-btn {
    padding: 0.4rem 0.8rem;
    font-size: 0.8rem;
  }
}
</style>
