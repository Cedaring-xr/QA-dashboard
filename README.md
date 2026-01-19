# QA Test Dashboard

A single-page application for tracking QA test results with visual statistics and graphs. The dashboard fetches test data from an AWS S3 bucket and displays comprehensive metrics and visualizations.

## Features

- Multi-project support with dropdown selector
- Test category tracking with 10 categories (unit, component, integration, api, regression, e2e, accessibility, load, performance, data-integrity)
- Visual test pyramid showing the distribution of core test categories
- Real-time test statistics display
- Interactive charts and graphs using Recharts
- S3 integration for data fetching
- Mock data mode for development
- Light and dark theme toggle
- Responsive design
- TypeScript support

## Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.tsx    # Main dashboard container
│   ├── DashboardHeader.tsx
│   ├── ProjectSelector.tsx  # Project dropdown selector
│   ├── ThemeToggle.tsx      # Light/dark mode toggle
│   ├── StatsCard.tsx    # Reusable stats card component
│   ├── TestSummary.tsx  # Test category statistics
│   ├── TestPyramid.tsx  # Test pyramid visualization
│   └── TestChart.tsx    # Charts and visualizations
├── contexts/            # React contexts
│   └── ThemeContext.tsx # Theme management
├── services/            # Service layer
│   └── s3Service.ts     # S3 data fetching service
├── types/               # TypeScript type definitions
│   └── testData.ts      # Test data interfaces
├── App.tsx              # Root component
└── main.tsx             # Application entry point
```

## Setup

### Prerequisites

- Node.js 18+
- npm or yarn
- AWS account (for S3 integration)

### Installation

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

Edit `.env` with your AWS credentials:

```env
VITE_AWS_REGION=us-east-1
VITE_S3_BUCKET_NAME=your-bucket-name
VITE_AWS_ACCESS_KEY_ID=your-access-key-id
VITE_AWS_SECRET_ACCESS_KEY=your-secret-access-key
```

### Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Data Format

The application expects test data in the following JSON format:

```json
{
  "runs": [
    {
      "id": "1",
      "name": "Sprint 24 - Regression Test",
      "startDate": "2026-01-15T08:00:00Z",
      "endDate": "2026-01-15T12:30:00Z",
      "environment": "Staging",
      "buildVersion": "v2.5.0",
      "suites": [
        {
          "id": "s1",
          "name": "Authentication Tests",
          "description": "Tests for login, logout, and session management",
          "totalTests": 25,
          "passedTests": 22,
          "failedTests": 2,
          "skippedTests": 1,
          "blockedTests": 0,
          "tests": []
        }
      ]
    }
  ],
  "summary": {
    "totalTests": 285,
    "passed": 265,
    "failed": 12,
    "skipped": 6,
    "blocked": 2,
    "passRate": 93.0,
    "byCategory": [
      { "category": "unit", "count": 85 },
      { "category": "api", "count": 52 },
      { "category": "integration", "count": 38 },
      { "category": "e2e", "count": 28 },
      { "category": "component", "count": 34 },
      { "category": "accessibility", "count": 18 },
      { "category": "regression", "count": 15 },
      { "category": "performance", "count": 8 },
      { "category": "load", "count": 4 },
      { "category": "data-integrity", "count": 3 }
    ]
  },
  "lastUpdated": "2026-01-18T10:30:00Z"
}
```

## AWS Amplify Deployment

### Prepare for Deployment

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)

2. In AWS Amplify Console:
   - Connect your repository
   - Select the branch to deploy
   - Configure build settings (Amplify will auto-detect Vite)

3. Add environment variables in Amplify Console:
   - Go to App Settings > Environment variables
   - Add all `VITE_*` variables from your `.env` file

### Security Best Practices

For production deployment, consider using:
- AWS IAM roles instead of hardcoded credentials
- AWS Cognito for authentication
- S3 bucket policies with proper access controls
- CORS configuration on your S3 bucket

### S3 CORS Configuration

Add this CORS policy to your S3 bucket:

```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET"],
    "AllowedOrigins": ["https://your-amplify-domain.amplifyapp.com"],
    "ExposeHeaders": []
  }
]
```

## Managing Projects

The dashboard supports multiple projects via a dropdown selector at the top of the page. Each project corresponds to a different JSON file in S3.

### Adding a New Project

To add a new project, edit `src/services/s3Service.ts`:

```typescript
export const AVAILABLE_PROJECTS: Project[] = [
  {
    id: 'web-app',
    name: 'Web Application',
    s3Key: 'test-data.json',
  },
  {
    id: 'mobile-app',
    name: 'Mobile Application',
    s3Key: 'test-data-mobile.json',
  },
  // Add your new project here
  {
    id: 'your-project-id',
    name: 'Your Project Name',
    s3Key: 'your-data-file.json',
  },
];
```

Upload the corresponding JSON file to your S3 bucket with the same key specified in `s3Key`.

### Sample Data Files

Two sample data files are included:
- `sample-data.json` - Web Application test data
- `sample-data-mobile.json` - Mobile Application test data

These can be uploaded to your S3 bucket or used as templates for your own data.

## Test Categories

The dashboard tracks tests across 10 different categories:

### Pyramid Categories

These categories are displayed in the test pyramid visualization, ordered from bottom to top:

1. **Unit** - Unit tests for individual components/functions
2. **Component** - Component-level tests
3. **Integration** - Integration tests between modules
4. **API** - API endpoint tests
5. **Regression** - Regression tests to prevent bugs
6. **E2E** - End-to-end tests

The width of each pyramid layer corresponds to the number of tests in that category, with Unit tests typically forming the widest base.

### Additional Categories

These categories are displayed in a separate bar chart:

- **Accessibility** - Tests for accessibility compliance
- **Load** - Load testing for performance under high traffic
- **Performance** - Performance benchmarking tests
- **Data Integrity** - Tests ensuring data consistency and validation

### Category Data Format

Each category should be included in the `byCategory` array in the summary section of your JSON data:

```json
"byCategory": [
  { "category": "unit", "count": 85 },
  { "category": "component", "count": 34 },
  { "category": "integration", "count": 38 },
  { "category": "api", "count": 52 },
  { "category": "regression", "count": 15 },
  { "category": "e2e", "count": 28 },
  { "category": "accessibility", "count": 18 },
  { "category": "load", "count": 4 },
  { "category": "performance", "count": 8 },
  { "category": "data-integrity", "count": 3 }
]
```

## Development Mode

The dashboard includes a toggle to switch between S3 data and mock data. This is useful for:
- Development without AWS credentials
- Testing UI changes
- Demonstrating the application

The mock data is automatically selected based on the chosen project in the dropdown.

## Technologies Used

- React 19
- TypeScript
- Vite (with Rolldown)
- Recharts (for data visualization)
- AWS SDK for JavaScript v3
- AWS Amplify (for hosting)

## License

MIT
