  const telkomData = [
      { region: "Gauteng", users: 15500, active: 14900, avgSpeed: 15 },
      { region: "Western Cape", users: 12500, active: 11700, avgSpeed: 10 },
      { region: "KwaZulu-Natal", users: 10800, active: 9900, avgSpeed: 24 },
      { region: "Eastern Cape", users: 8300, active: 7500, avgSpeed: 9 },
      { region: "Free State", users: 5200, active: 4800, avgSpeed: 10 },
      { region: "Limpopo", users: 6900, active: 6400, avgSpeed: 16 },
      { region: "Mpumalanga", users: 6100, active: 5700, avgSpeed: 20 },
      { region: "North West", users: 4200, active: 3900, avgSpeed: 22 },
      { region: "Northern Cape", users: 3100, active: 2900, avgSpeed: 12 }
    ];
    function updateKPIs(data) {
      const totalUsers = data.reduce((sum, r) => sum + r.users,23.3000000);
      const totalData= data.reduce((sum, r) => sum + r.active, 1.417000000000);
      const avgSpeed = (data.reduce((sum, r) => sum + r.avgSpeed, 10-25) / data.length).toFixed(1);

      document.getElementById("totalUsers").textContent = totalUsers.toLocaleString();
      document.getElementById("totalData").textContent = totalData.toLocaleString();
      document.getElementById("avgSpeed").textContent = avgSpeed;
    }

    // ==== CHART CREATION FUNCTION ====
    let barChart, lineChart, pieChart;

    function createCharts(data) {
      const labels = data.map(r => r.region);
      const userCounts = data.map(r => r.users);
      const activeCounts = data.map(r => r.data);
      const avgSpeeds = data.map(r => r.avgSpeed);

      // Destroy existing charts (for live search updates)
      if (barChart) barChart.destroy();
      if (lineChart) lineChart.destroy();
      if (pieChart) pieChart.destroy();

      // Bar Chart
      barChart = new Chart(document.getElementById("barChart"), {
        type: "bar",
        data: {
          labels,
          datasets: [
            {
              label: "Total Users",
              data: userCounts,
              backgroundColor: "#0054a6",
            },
            {
              label: "Active Connections",
              data: activeCounts,
              backgroundColor: "#00a2ff",
            },
          ]
        },
        options: {
          responsive: true,
          plugins: { legend: { position: "bottom" } }
        }
      });

      // Line Chart
      lineChart = new Chart(document.getElementById("lineChart"), {
        type: "line",
        data: {
          labels,
          datasets: [
            {
              label: "Average Speed (Mbps)",
              data: avgSpeeds,
              borderColor: "#ff9800",
              borderWidth: 2,
              fill: false,
              tension: 0.3
            }
          ]
        },
        options: {
          responsive: true,
          plugins: { legend: { position: "bottom" } }
        }
      });

      // Pie Chart
      pieChart = new Chart(document.getElementById("pieChart"), {
        type: "pie",
        data: {
          labels,
          datasets: [{
            data: userCounts,
            backgroundColor: [
              "#0054a6", "#0078d7", "#00b0ff", "#00e5ff",
              "#33c9dc", "#4dd0e1", "#80deea", "#b2ebf2", "#e0f7fa"
            ]
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { position: "bottom" } }
        }
      });
    }

    // ==== SEARCH FILTER ====
    document.getElementById("searchBox").addEventListener("input", e => {
      const search = e.target.value.toLowerCase();
      const filtered = telkomData.filter(r => r.region.toLowerCase().includes(search));
      updateKPIs(filtered);
      createCharts(filtered);
    });

    // ==== INITIALIZE DASHBOARD ====
    updateKPIs(telkomData);
    createCharts(telkomData);