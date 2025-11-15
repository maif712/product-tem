// chart.js
document.addEventListener('DOMContentLoaded', function() {
    // Initialize chart
    const ctx = document.getElementById('revenueChart').getContext('2d');
    
    // Create gradient for chart
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(139, 92, 246, 0.3)');
    gradient.addColorStop(1, 'rgba(139, 92, 246, 0)');
    
    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
            datasets: [{
                label: 'Revenue',
                data: [12000, 19000, 15000, 18000, 22000, 25000, 21000, 24000, 28000, 32000, 35000],
                borderColor: '#8b5cf6',
                backgroundColor: gradient,
                borderWidth: 3,
                pointBackgroundColor: '#8b5cf6',
                pointRadius: 4,
                pointHoverRadius: 6,
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        color: '#cbd5e1'
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        color: '#cbd5e1'
                    }
                }
            }
        }
    });
    
    // Simulate real-time updates for stats
    setInterval(() => {
        const statCards = document.querySelectorAll('.stat-card');
        statCards.forEach(card => {
            const statValue = card.querySelector('h3');
            const currentValue = parseInt(statValue.textContent.replace(/,/g, '').replace('$', ''));
            
            // Only update for revenue stat
            if (statValue.textContent.includes('$')) {
                const increment = Math.floor(Math.random() * 100);
                const newValue = currentValue + increment;
                statValue.textContent = `$${newValue.toLocaleString()}`;
            }
        });
    }, 5000);
});