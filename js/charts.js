/**
 * Chart.js configurations and chart creation utilities
 * for Federal Reserve Economic Data Dashboard
 */

// Color palette for charts
const ChartColors = {
    primary: '#003366',
    secondary: '#0066cc',
    accent: '#00a3e0',
    success: '#28a745',
    danger: '#dc3545',
    warning: '#ffc107',
    purple: '#6f42c1',
    orange: '#fd7e14',
    teal: '#20c997',
    pink: '#e83e8c',
    gridLines: 'rgba(0, 0, 0, 0.05)',
    gridLinesDark: 'rgba(0, 0, 0, 0.1)'
};

// Default chart options
const defaultOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
        legend: {
            position: 'top',
            labels: {
                usePointStyle: true,
                padding: 15,
                font: {
                    size: 12
                }
            }
        },
        tooltip: {
            mode: 'index',
            intersect: false,
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            titleColor: '#1a1a2e',
            bodyColor: '#666666',
            borderColor: '#e0e4e8',
            borderWidth: 1,
            padding: 12,
            cornerRadius: 8,
            titleFont: {
                size: 13,
                weight: 'bold'
            },
            bodyFont: {
                size: 12
            }
        }
    },
    scales: {
        x: {
            grid: {
                color: ChartColors.gridLines,
                drawBorder: false
            },
            ticks: {
                font: {
                    size: 11
                }
            }
        },
        y: {
            grid: {
                color: ChartColors.gridLines,
                drawBorder: false
            },
            ticks: {
                font: {
                    size: 11
                }
            }
        }
    },
    interaction: {
        mode: 'nearest',
        axis: 'x',
        intersect: false
    }
};

// Chart factory functions
const ChartFactory = {
    /**
     * Create a line chart
     */
    createLineChart(ctx, labels, datasets, options = {}) {
        return new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: datasets.map((ds, index) => ({
                    label: ds.label,
                    data: ds.data,
                    borderColor: ds.color || Object.values(ChartColors)[index],
                    backgroundColor: ds.backgroundColor || `${ds.color || Object.values(ChartColors)[index]}20`,
                    borderWidth: 2,
                    fill: ds.fill !== undefined ? ds.fill : false,
                    tension: 0.3,
                    pointRadius: ds.pointRadius !== undefined ? ds.pointRadius : 2,
                    pointHoverRadius: 5,
                    ...ds.options
                }))
            },
            options: this.mergeOptions(defaultOptions, options)
        });
    },

    /**
     * Create a bar chart
     */
    createBarChart(ctx, labels, datasets, options = {}) {
        return new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: datasets.map((ds, index) => ({
                    label: ds.label,
                    data: ds.data,
                    backgroundColor: ds.colors || ds.color || Object.values(ChartColors)[index],
                    borderColor: ds.borderColor || 'transparent',
                    borderWidth: 1,
                    borderRadius: 4,
                    ...ds.options
                }))
            },
            options: this.mergeOptions(defaultOptions, options)
        });
    },

    /**
     * Create a doughnut chart
     */
    createDoughnutChart(ctx, labels, data, colors, options = {}) {
        return new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    backgroundColor: colors,
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            usePointStyle: true,
                            padding: 15
                        }
                    },
                    tooltip: defaultOptions.plugins.tooltip
                },
                ...options
            }
        });
    },

    /**
     * Deep merge options
     */
    mergeOptions(defaults, custom) {
        const merged = JSON.parse(JSON.stringify(defaults));

        function deepMerge(target, source) {
            for (const key in source) {
                if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
                    if (!target[key]) target[key] = {};
                    deepMerge(target[key], source[key]);
                } else {
                    target[key] = source[key];
                }
            }
            return target;
        }

        return deepMerge(merged, custom);
    }
};

// Chart instances storage
const Charts = {};

/**
 * Initialize all dashboard charts
 */
function initializeCharts() {
    // Overview charts
    createFedFundsChart();
    createUnemploymentOverviewChart();
    createInflationOverviewChart();
    createGDPOverviewChart();

    // Interest rates charts
    createFedFundsHistoricalChart();
    createYieldCurveChart();
    createTreasuryRatesChart();

    // Employment charts
    createUnemploymentHistoricalChart();
    createNonfarmPayrollsChart();
    createLaborParticipationChart();

    // Inflation charts
    createCPIHistoricalChart();
    createPCEChart();
    createCoreHeadlineChart();

    // GDP charts
    createGDPHistoricalChart();
    createGDPComponentsChart();
    createGDPLevelChart();
}

// ==================== OVERVIEW CHARTS ====================

function createFedFundsChart() {
    const ctx = document.getElementById('fed-funds-chart');
    if (!ctx) return;

    const data = FedData.federalFundsRate.data.slice(-24);

    Charts.fedFunds = ChartFactory.createLineChart(
        ctx,
        data.map(d => d.date),
        [{
            label: 'Federal Funds Rate (%)',
            data: data.map(d => d.value),
            color: ChartColors.primary,
            fill: true
        }],
        {
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Rate (%)'
                    }
                }
            }
        }
    );
}

function createUnemploymentOverviewChart() {
    const ctx = document.getElementById('unemployment-overview-chart');
    if (!ctx) return;

    const data = FedData.unemploymentRate.data.slice(-24);

    Charts.unemploymentOverview = ChartFactory.createLineChart(
        ctx,
        data.map(d => d.date),
        [{
            label: 'Unemployment Rate (%)',
            data: data.map(d => d.value),
            color: ChartColors.danger,
            fill: true
        }],
        {
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Rate (%)'
                    }
                }
            }
        }
    );
}

function createInflationOverviewChart() {
    const ctx = document.getElementById('inflation-overview-chart');
    if (!ctx) return;

    const cpiData = FedData.cpiInflation.data.slice(-24);
    const pceData = FedData.pceInflation.data.slice(-24);

    Charts.inflationOverview = ChartFactory.createLineChart(
        ctx,
        cpiData.map(d => d.date),
        [
            {
                label: 'CPI (%)',
                data: cpiData.map(d => d.value),
                color: ChartColors.warning
            },
            {
                label: 'PCE (%)',
                data: pceData.map(d => d.value),
                color: ChartColors.purple
            }
        ],
        {
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Year-over-Year Change (%)'
                    }
                }
            },
            plugins: {
                annotation: {
                    annotations: {
                        targetLine: {
                            type: 'line',
                            yMin: 2,
                            yMax: 2,
                            borderColor: ChartColors.success,
                            borderWidth: 2,
                            borderDash: [5, 5],
                            label: {
                                content: 'Fed Target 2%',
                                enabled: true
                            }
                        }
                    }
                }
            }
        }
    );
}

function createGDPOverviewChart() {
    const ctx = document.getElementById('gdp-overview-chart');
    if (!ctx) return;

    const data = FedData.gdpGrowth.data;
    const colors = data.map(d => d.value >= 0 ? ChartColors.success : ChartColors.danger);

    Charts.gdpOverview = ChartFactory.createBarChart(
        ctx,
        data.map(d => d.date),
        [{
            label: 'GDP Growth (%)',
            data: data.map(d => d.value),
            colors: colors
        }],
        {
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Quarterly Growth (Annualized %)'
                    }
                }
            }
        }
    );
}

// ==================== INTEREST RATES CHARTS ====================

function createFedFundsHistoricalChart() {
    const ctx = document.getElementById('fed-funds-historical-chart');
    if (!ctx) return;

    const data = FedData.federalFundsRate.data;

    Charts.fedFundsHistorical = ChartFactory.createLineChart(
        ctx,
        data.map(d => d.date),
        [{
            label: 'Federal Funds Rate (%)',
            data: data.map(d => d.value),
            color: ChartColors.primary,
            fill: true,
            pointRadius: 0
        }],
        {
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Rate (%)'
                    }
                }
            }
        }
    );
}

function createYieldCurveChart() {
    const ctx = document.getElementById('yield-curve-chart');
    if (!ctx) return;

    const yields = FedData.treasuryYields.current;
    const maturities = ['1M', '3M', '6M', '1Y', '2Y', '3Y', '5Y', '7Y', '10Y', '20Y', '30Y'];
    const values = maturities.map(m => yields[m]);

    Charts.yieldCurve = ChartFactory.createLineChart(
        ctx,
        maturities,
        [{
            label: 'Treasury Yield (%)',
            data: values,
            color: ChartColors.secondary,
            fill: true,
            pointRadius: 4
        }],
        {
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Maturity'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Yield (%)'
                    }
                }
            }
        }
    );
}

function createTreasuryRatesChart() {
    const ctx = document.getElementById('treasury-rates-chart');
    if (!ctx) return;

    const data = FedData.treasuryYields.historical['10Y'];

    Charts.treasuryRates = ChartFactory.createLineChart(
        ctx,
        data.map(d => d.date),
        [{
            label: '10-Year Treasury Yield (%)',
            data: data.map(d => d.value),
            color: ChartColors.accent
        }],
        {
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Yield (%)'
                    }
                }
            }
        }
    );
}

// ==================== EMPLOYMENT CHARTS ====================

function createUnemploymentHistoricalChart() {
    const ctx = document.getElementById('unemployment-historical-chart');
    if (!ctx) return;

    const data = FedData.unemploymentRate.data;

    Charts.unemploymentHistorical = ChartFactory.createLineChart(
        ctx,
        data.map(d => d.date),
        [{
            label: 'Unemployment Rate (%)',
            data: data.map(d => d.value),
            color: ChartColors.danger,
            fill: true,
            pointRadius: 0
        }],
        {
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Rate (%)'
                    }
                }
            }
        }
    );
}

function createNonfarmPayrollsChart() {
    const ctx = document.getElementById('nonfarm-payrolls-chart');
    if (!ctx) return;

    const data = FedData.nonfarmPayrolls.data;
    const colors = data.map(d => d.value >= 0 ? ChartColors.success : ChartColors.danger);

    Charts.nonfarmPayrolls = ChartFactory.createBarChart(
        ctx,
        data.map(d => d.date),
        [{
            label: 'Nonfarm Payrolls (Thousands)',
            data: data.map(d => d.value),
            colors: colors
        }],
        {
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Monthly Change (Thousands)'
                    }
                }
            }
        }
    );
}

function createLaborParticipationChart() {
    const ctx = document.getElementById('labor-participation-chart');
    if (!ctx) return;

    const data = FedData.laborParticipation.data.slice(-24);

    Charts.laborParticipation = ChartFactory.createLineChart(
        ctx,
        data.map(d => d.date),
        [{
            label: 'Labor Force Participation Rate (%)',
            data: data.map(d => d.value),
            color: ChartColors.teal
        }],
        {
            scales: {
                y: {
                    min: 59,
                    max: 64,
                    title: {
                        display: true,
                        text: 'Rate (%)'
                    }
                }
            }
        }
    );
}

// ==================== INFLATION CHARTS ====================

function createCPIHistoricalChart() {
    const ctx = document.getElementById('cpi-historical-chart');
    if (!ctx) return;

    const data = FedData.cpiInflation.data;

    Charts.cpiHistorical = ChartFactory.createLineChart(
        ctx,
        data.map(d => d.date),
        [{
            label: 'CPI Year-over-Year Change (%)',
            data: data.map(d => d.value),
            color: ChartColors.warning,
            fill: true,
            pointRadius: 0
        }],
        {
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Year-over-Year Change (%)'
                    }
                }
            }
        }
    );
}

function createPCEChart() {
    const ctx = document.getElementById('pce-chart');
    if (!ctx) return;

    const data = FedData.pceInflation.data.slice(-24);

    Charts.pce = ChartFactory.createLineChart(
        ctx,
        data.map(d => d.date),
        [{
            label: 'PCE Price Index (%)',
            data: data.map(d => d.value),
            color: ChartColors.purple
        }],
        {
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Year-over-Year Change (%)'
                    }
                }
            }
        }
    );
}

function createCoreHeadlineChart() {
    const ctx = document.getElementById('core-headline-chart');
    if (!ctx) return;

    const coreData = FedData.coreCPI.data;
    const headlineData = FedData.cpiInflation.data.slice(-coreData.length);

    Charts.coreHeadline = ChartFactory.createLineChart(
        ctx,
        coreData.map(d => d.date),
        [
            {
                label: 'Core CPI (%)',
                data: coreData.map(d => d.value),
                color: ChartColors.orange
            },
            {
                label: 'Headline CPI (%)',
                data: headlineData.map(d => d.value),
                color: ChartColors.warning
            }
        ],
        {
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Year-over-Year Change (%)'
                    }
                }
            }
        }
    );
}

// ==================== GDP CHARTS ====================

function createGDPHistoricalChart() {
    const ctx = document.getElementById('gdp-historical-chart');
    if (!ctx) return;

    const data = FedData.gdpGrowth.data;
    const colors = data.map(d => d.value >= 0 ? ChartColors.success : ChartColors.danger);

    Charts.gdpHistorical = ChartFactory.createBarChart(
        ctx,
        data.map(d => d.date),
        [{
            label: 'Real GDP Growth (%)',
            data: data.map(d => d.value),
            colors: colors
        }],
        {
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Quarterly Growth (Annualized %)'
                    }
                }
            }
        }
    );
}

function createGDPComponentsChart() {
    const ctx = document.getElementById('gdp-components-chart');
    if (!ctx) return;

    const components = FedData.gdpComponents.latest;
    const labels = ['Personal Consumption', 'Gross Private Investment', 'Net Exports', 'Government Spending'];
    const values = [
        components.personalConsumption,
        components.grossPrivateInvestment,
        components.netExports,
        components.governmentSpending
    ];
    const colors = [ChartColors.primary, ChartColors.secondary, ChartColors.accent, ChartColors.purple];

    Charts.gdpComponents = ChartFactory.createDoughnutChart(
        ctx,
        labels,
        values,
        colors,
        {
            plugins: {
                title: {
                    display: true,
                    text: `Contribution to GDP Growth (${components.quarter})`
                }
            }
        }
    );
}

function createGDPLevelChart() {
    const ctx = document.getElementById('gdp-level-chart');
    if (!ctx) return;

    const data = FedData.gdpLevel.data;

    Charts.gdpLevel = ChartFactory.createLineChart(
        ctx,
        data.map(d => d.date),
        [{
            label: 'Real GDP (Billions $)',
            data: data.map(d => d.value),
            color: ChartColors.success,
            fill: true
        }],
        {
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Billions of Chained 2017 Dollars'
                    }
                }
            }
        }
    );
}

/**
 * Destroy all charts (useful for cleanup)
 */
function destroyAllCharts() {
    Object.values(Charts).forEach(chart => {
        if (chart) chart.destroy();
    });
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ChartFactory, Charts, initializeCharts, destroyAllCharts };
}
