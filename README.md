# QA Test Dashboard

A single-page application for tracking QA test results with visual statistics and graphs. The dashboard fetches test data from an AWS S3 bucket and displays comprehensive metrics and visualizations.

## Features

- Real-time test statistics display
- Interactive charts and graphs using Recharts
- S3 integration for data fetching
- Mock data mode for development
- Responsive design
- TypeScript support

## Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.tsx    # Main dashboard container
│   ├── DashboardHeader.tsx
│   ├── StatsCard.tsx    # Reusable stats card component
│   ├── TestSummary.tsx  # Test summary statistics
│   └── TestChart.tsx    # Charts and visualizations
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
VITE_S3_FILE_KEY=test-data.json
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
    "totalTests": 65,
    "passed": 60,
    "failed": 3,
    "skipped": 2,
    "blocked": 0,
    "passRate": 92.3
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

## Development Mode

The dashboard includes a toggle to switch between S3 data and mock data. This is useful for:
- Development without AWS credentials
- Testing UI changes
- Demonstrating the application

## Technologies Used

- React 19
- TypeScript
- Vite (with Rolldown)
- Recharts (for data visualization)
- AWS SDK for JavaScript v3
- AWS Amplify (for hosting)

## License

MIT
