document.addEventListener('DOMContentLoaded', function() {
    // 1. Student Marks Distribution (Bar Chart)
    const marksCtx = document.getElementById('marksChart').getContext('2d');
    new Chart(marksCtx, {
        type: 'bar',
        data: {
            labels: ['Student 1', 'Student 2', 'Student 3', 'Student 4', 'Student 5'],
            datasets: [{
                label: 'Marks',
                data: [95, 92, 89, 85, 82],
                backgroundColor: ['#1976d2', '#4caf50', '#ff9800', '#e91e63', '#00bcd4'],
                borderColor: ['#1565c0', '#45a049', '#f57c00', '#c2185b', '#0097a7'],
                borderWidth: 2,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#333', font: { size: 12 } }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { color: '#666' },
                    grid: { color: 'rgba(0, 0, 0, 0.05)' }
                },
                x: {
                    ticks: { color: '#666' },
                    grid: { display: false }
                }
            }
        }
    });

    // 2. Subject Performance (Radar Chart)
    const subjectCtx = document.getElementById('subjectChart').getContext('2d');
    new Chart(subjectCtx, {
        type: 'radar',
        data: {
            labels: ['Math', 'Science', 'English', 'History', 'PE', 'Art'],
            datasets: [{
                label: 'Class Average',
                data: [85, 80, 78, 82, 88, 75],
                borderColor: '#1976d2',
                backgroundColor: 'rgba(25, 118, 210, 0.2)',
                borderWidth: 2,
                pointRadius: 4,
                pointBackgroundColor: '#1976d2'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#333', font: { size: 12 } }
                }
            },
            scales: {
                r: {
                    ticks: { color: '#666' },
                    grid: { color: 'rgba(0, 0, 0, 0.1)' }
                }
            }
        }
    });

    // 3. Progress Over Time (Line Chart)
    const progressCtx = document.getElementById('progressChart').getContext('2d');
    new Chart(progressCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Average Score',
                data: [70, 72, 76, 78, 80, 82],
                borderColor: '#4caf50',
                backgroundColor: 'rgba(76, 175, 80, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointRadius: 5,
                pointBackgroundColor: '#4caf50'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#333', font: { size: 12 } }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { color: '#666' },
                    grid: { color: 'rgba(0, 0, 0, 0.05)' }
                },
                x: {
                    ticks: { color: '#666' },
                    grid: { display: false }
                }
            }
        }
    });

    // 4. Grade Distribution (Pie Chart)
    const gradeCtx = document.getElementById('gradeChart').getContext('2d');
    new Chart(gradeCtx, {
        type: 'pie',
        data: {
            labels: ['A (90-100)', 'B (80-89)', 'C (70-79)', 'D (60-69)'],
            datasets: [{
                data: [35, 40, 20, 5],
                backgroundColor: ['#4caf50', '#ff9800', '#ff4444', '#999'],
                borderColor: ['#45a049', '#f57c00', '#cc0000', '#666'],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: { color: '#333', font: { size: 12 } }
                }
            }
        }
    });

    // 5. Attendance by Month (Bar Chart)
    const attendanceCtx = document.getElementById('attendanceChart').getContext('2d');
    new Chart(attendanceCtx, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Attendance %',
                data: [85, 87, 89, 88, 90, 92],
                backgroundColor: '#1976d2',
                borderColor: '#1565c0',
                borderWidth: 2,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: { color: '#333', font: { size: 12 } }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: { color: '#666' },
                    grid: { color: 'rgba(0, 0, 0, 0.05)' }
                },
                x: {
                    ticks: { color: '#666' },
                    grid: { display: false }
                }
            }
        }
    });

    // 6. Performance Category (Doughnut Chart)
    const categoryCtx = document.getElementById('categoryChart').getContext('2d');
    new Chart(categoryCtx, {
        type: 'doughnut',
        data: {
            labels: ['Excellent', 'Good', 'Average', 'Below Average'],
            datasets: [{
                data: [30, 45, 20, 5],
                backgroundColor: ['#4caf50', '#ff9800', '#1976d2', '#ff4444'],
                borderColor: ['#45a049', '#f57c00', '#1565c0', '#cc0000'],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: { color: '#333', font: { size: 12 } }
                }
            }
        }
    });
});
