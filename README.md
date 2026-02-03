# Federal Reserve Economic Data Dashboard

A web-based dashboard for visualizing economic data from the Federal Reserve. This dashboard provides interactive charts and tables displaying key economic indicators including interest rates, employment metrics, inflation data, and GDP statistics.

## Features

- **Overview Dashboard**: Quick snapshot of key economic indicators
- **Interest Rates Section**: Federal Funds Rate history, Treasury yield curve, and rate comparisons
- **Employment Section**: Unemployment rate trends, nonfarm payrolls, and labor force participation
- **Inflation Section**: CPI and PCE trends, core vs headline inflation comparisons
- **GDP Section**: Real GDP growth, GDP components breakdown, and historical levels

## Key Economic Indicators Tracked

| Indicator | Description |
|-----------|-------------|
| Federal Funds Rate | The interest rate at which banks lend reserve balances overnight |
| Unemployment Rate | Percentage of the labor force that is unemployed |
| CPI Inflation | Consumer Price Index year-over-year change |
| PCE Inflation | Personal Consumption Expenditures price index |
| GDP Growth | Real Gross Domestic Product quarterly growth rate |
| Treasury Yields | Government bond yields across various maturities |
| Nonfarm Payrolls | Monthly change in non-agricultural employment |
| Labor Force Participation | Percentage of working-age population in the labor force |

## Project Structure

```
fed-data-dashboard/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Dashboard styling
├── js/
│   ├── app.js          # Application logic and navigation
│   ├── charts.js       # Chart.js configurations
│   └── data.js         # Sample economic data
├── assets/             # Static assets (images, icons)
└── README.md           # Project documentation
```

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser

### Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/fed-data-dashboard.git
   ```

2. Open `index.html` in your web browser:
   ```bash
   # On macOS
   open index.html

   # On Linux
   xdg-open index.html

   # On Windows
   start index.html
   ```

Or simply double-click the `index.html` file.

### Running with a Local Server

For development, you may want to run a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (npx)
npx serve

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)** - Application logic
- **Chart.js** - Data visualization library
- **chartjs-adapter-date-fns** - Date handling for Chart.js

## Data Sources

This dashboard uses sample data that mimics the structure and format of data from:

- **FRED (Federal Reserve Economic Data)**: https://fred.stlouisfed.org
- **Bureau of Labor Statistics**: https://www.bls.gov
- **Bureau of Economic Analysis**: https://www.bea.gov

For production use, integrate with the FRED API to get real-time data:
- API Documentation: https://fred.stlouisfed.org/docs/api/fred/

## Customization

### Adding New Data Series

1. Add your data to `js/data.js` following the existing structure
2. Create a new chart function in `js/charts.js`
3. Add the HTML canvas element to `index.html`
4. Call your chart initialization function in the `initializeCharts()` function

### Connecting to FRED API

To use live data, replace the sample data with API calls:

```javascript
const FRED_API_KEY = 'your_api_key';
const BASE_URL = 'https://api.stlouisfed.org/fred/series/observations';

async function fetchFredData(seriesId) {
    const response = await fetch(
        `${BASE_URL}?series_id=${seriesId}&api_key=${FRED_API_KEY}&file_type=json`
    );
    return response.json();
}
```

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## License

This project is open source and available under the MIT License.

## Disclaimer

This dashboard displays sample data for demonstration purposes. For official economic data and analysis, please refer to the official Federal Reserve and government statistical agency websites.
