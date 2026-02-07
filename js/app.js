/**
 * Federal Reserve Economic Data Dashboard
 * Main Application Logic
 */

(function () {
    'use strict';

    // DOM Elements
    const navButtons = document.querySelectorAll('.nav-btn');
    const dashboardSections = document.querySelectorAll('.dashboard-section');
    const lastUpdatedEl = document.getElementById('last-updated');

    /**
     * Initialize the application
     */
    function init() {
        // Set last updated date
        updateLastUpdatedDate();

        // Initialize navigation
        initNavigation();

        // Initialize charts
        initializeCharts();

        // Populate data tables
        populateTables();

        // Update key metrics
        updateKeyMetrics();
    }

    /**
     * Update the last updated timestamp
     */
    function updateLastUpdatedDate() {
        if (lastUpdatedEl) {
            const now = new Date();
            lastUpdatedEl.textContent = now.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        }
    }

    /**
     * Initialize navigation functionality
     */
    function initNavigation() {
        navButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetSection = button.dataset.section;
                switchSection(targetSection);
                updateActiveNavButton(button);
            });
        });
    }

    /**
     * Switch to a different dashboard section
     */
    function switchSection(sectionId) {
        dashboardSections.forEach(section => {
            section.classList.remove('active');
            if (section.id === sectionId) {
                section.classList.add('active');
            }
        });
    }

    /**
     * Update the active state of navigation buttons
     */
    function updateActiveNavButton(activeButton) {
        navButtons.forEach(btn => btn.classList.remove('active'));
        activeButton.classList.add('active');
    }

    /**
     * Update key metrics in the header bar
     */
    function updateKeyMetrics() {
        // Get latest values from data
        const fedFundsData = FedData.federalFundsRate.data;
        const unemploymentData = FedData.unemploymentRate.data;
        const cpiData = FedData.cpiInflation.data;
        const gdpData = FedData.gdpGrowth.data;

        // Update metric values
        const fedFundsEl = document.getElementById('fed-funds-rate');
        const unemploymentEl = document.getElementById('unemployment-rate');
        const cpiEl = document.getElementById('cpi-rate');
        const gdpEl = document.getElementById('gdp-growth');

        if (fedFundsEl && fedFundsData.length > 0) {
            fedFundsEl.textContent = `${fedFundsData[fedFundsData.length - 1].value.toFixed(2)}%`;
        }
        if (unemploymentEl && unemploymentData.length > 0) {
            unemploymentEl.textContent = `${unemploymentData[unemploymentData.length - 1].value.toFixed(1)}%`;
        }
        if (cpiEl && cpiData.length > 0) {
            cpiEl.textContent = `${cpiData[cpiData.length - 1].value.toFixed(1)}%`;
        }
        if (gdpEl && gdpData.length > 0) {
            gdpEl.textContent = `${gdpData[gdpData.length - 1].value.toFixed(1)}%`;
        }
    }

    /**
     * Populate all data tables
     */
    function populateTables() {
        populateInterestRatesTable();
        populateEmploymentTable();
        populateInflationTable();
        populateGDPTable();
    }

    /**
     * Populate interest rates table
     */
    function populateInterestRatesTable() {
        const tableBody = document.getElementById('interest-rates-table');
        if (!tableBody) return;

        const rows = FedData.interestRatesTable.map(row => {
            const change = (row.current - row.oneYearAgo).toFixed(2);
            const changeClass = parseFloat(change) >= 0 ? 'positive' : 'negative';
            const changePrefix = parseFloat(change) >= 0 ? '+' : '';

            return `
                <tr>
                    <td>${row.name}</td>
                    <td><strong>${row.current.toFixed(2)}%</strong></td>
                    <td>${row.oneMonthAgo.toFixed(2)}%</td>
                    <td>${row.oneYearAgo.toFixed(2)}%</td>
                    <td class="${changeClass}">${changePrefix}${change}%</td>
                </tr>
            `;
        }).join('');

        tableBody.innerHTML = rows;
    }

    /**
     * Populate employment table
     */
    function populateEmploymentTable() {
        const tableBody = document.getElementById('employment-table');
        if (!tableBody) return;

        const rows = FedData.employmentTable.map(row => {
            const change = calculateChange(row.current, row.oneYearAgo);

            return `
                <tr>
                    <td>${row.name}</td>
                    <td><strong>${row.current}</strong></td>
                    <td>${row.previous}</td>
                    <td>${row.oneYearAgo}</td>
                    <td class="${change.class}">${change.text}</td>
                </tr>
            `;
        }).join('');

        tableBody.innerHTML = rows;
    }

    /**
     * Populate inflation table
     */
    function populateInflationTable() {
        const tableBody = document.getElementById('inflation-table');
        if (!tableBody) return;

        const rows = FedData.inflationTable.map(row => {
            return `
                <tr>
                    <td>${row.name}</td>
                    <td><strong>${row.current}</strong></td>
                    <td>${row.previous}</td>
                    <td>${row.oneYearAgo}</td>
                    <td>${row.target}</td>
                </tr>
            `;
        }).join('');

        tableBody.innerHTML = rows;
    }

    /**
     * Populate GDP table
     */
    function populateGDPTable() {
        const tableBody = document.getElementById('gdp-table');
        if (!tableBody) return;

        const rows = FedData.gdpTable.map(row => {
            return `
                <tr>
                    <td><strong>${row.quarter}</strong></td>
                    <td>${row.gdp}</td>
                    <td>${row.consumption}</td>
                    <td>${row.investment}</td>
                    <td>${row.govSpending}</td>
                </tr>
            `;
        }).join('');

        tableBody.innerHTML = rows;
    }

    /**
     * Calculate change between two percentage values
     */
    function calculateChange(current, previous) {
        // Extract numeric values from strings like "3.7%" or "+353"
        const currentNum = parseFloat(current.replace(/[^-\d.]/g, ''));
        const previousNum = parseFloat(previous.replace(/[^-\d.]/g, ''));

        if (isNaN(currentNum) || isNaN(previousNum)) {
            return { text: '-', class: '' };
        }

        const diff = currentNum - previousNum;
        const isPercentage = current.includes('%');

        if (diff > 0) {
            return {
                text: `+${diff.toFixed(1)}${isPercentage ? ' pp' : ''}`,
                class: 'positive'
            };
        } else if (diff < 0) {
            return {
                text: `${diff.toFixed(1)}${isPercentage ? ' pp' : ''}`,
                class: 'negative'
            };
        } else {
            return { text: '0.0', class: '' };
        }
    }

    /**
     * Format large numbers with commas
     */
    function formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    /**
     * Handle window resize for responsive charts
     */
    function handleResize() {
        Object.values(Charts).forEach(chart => {
            if (chart) chart.resize();
        });
    }

    // Add resize listener with debounce
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(handleResize, 250);
    });

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Expose functions globally if needed
    window.FedDashboard = {
        switchSection,
        updateKeyMetrics,
        populateTables
    };

})();
