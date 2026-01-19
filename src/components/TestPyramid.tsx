import type { CategoryCount } from '../types/testData';

interface TestPyramidProps {
  categories: CategoryCount[];
}

const PYRAMID_ORDER = ['unit', 'component', 'integration', 'api', 'regression', 'e2e'];

const CATEGORY_COLORS: Record<string, string> = {
  unit: '#1b5e20',
  component: '#27632a',
  integration: '#2e7d32',
  api: '#388e3c',
  regression: '#4caf50',
  'e2e': '#66bb6a',
};

const CATEGORY_DISPLAY_NAMES: Record<string, string> = {
  unit: 'Unit',
  component: 'Component',
  integration: 'Integration',
  api: 'API',
  regression: 'Regression',
  'e2e': 'E2E',
};

export function TestPyramid({ categories }: TestPyramidProps) {
  const pyramidCategories = PYRAMID_ORDER.map((cat) => {
    const found = categories.find((c) => c.category === cat);
    return {
      category: cat,
      count: found?.count || 0,
    };
  });

  const maxCount = Math.max(...pyramidCategories.map((c) => c.count));

  const svgWidth = 600;
  const svgHeight = 500;
  const pyramidWidth = 500;
  const pyramidHeight = 450;
  const centerX = svgWidth / 2;
  const pyramidY = 20;
  const layerHeight = pyramidHeight / pyramidCategories.length;

  // Calculate widths for each layer based on test count
  const layerWidths = pyramidCategories.map((cat) => {
    const widthRatio = maxCount > 0 ? cat.count / maxCount : 0;
    return pyramidWidth * widthRatio;
  });

  return (
    <div className="test-pyramid-container">
      <h2>Test Pyramid</h2>
      <svg
        width="100%"
        height={svgHeight}
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {pyramidCategories.map((cat) => (
            <linearGradient
              key={`gradient-${cat.category}`}
              id={`gradient-${cat.category}`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor={CATEGORY_COLORS[cat.category]} stopOpacity="1" />
              <stop offset="100%" stopColor={CATEGORY_COLORS[cat.category]} stopOpacity="0.8" />
            </linearGradient>
          ))}
        </defs>
        {pyramidCategories.map((cat, index) => {
          const reverseIndex = pyramidCategories.length - 1 - index;
          const currentWidth = layerWidths[index];
          // For the top layer (last in array), make it come to a point
          const nextWidth = index < pyramidCategories.length - 1 ? layerWidths[index + 1] : 0;

          const y = pyramidY + reverseIndex * layerHeight;
          const yBottom = y + layerHeight;

          // Calculate trapezoid points (bottom-left, bottom-right, top-right, top-left)
          const bottomLeft = centerX - currentWidth / 2;
          const bottomRight = centerX + currentWidth / 2;

          // For the top point, both top corners converge to the center
          const topLeft = centerX - nextWidth / 2;
          const topRight = centerX + nextWidth / 2;

          const points = `${bottomLeft},${yBottom} ${bottomRight},${yBottom} ${topRight},${y} ${topLeft},${y}`;

          return (
            <g key={cat.category}>
              <polygon
                points={points}
                fill={`url(#gradient-${cat.category})`}
                stroke="rgba(255, 255, 255, 0.4)"
                strokeWidth="2"
                strokeLinejoin="miter"
              />
              <text
                x={centerX}
                y={y + layerHeight / 2 - 2}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#fff"
                fontWeight="700"
                fontSize="18"
                style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}
              >
                {CATEGORY_DISPLAY_NAMES[cat.category]}
              </text>
              <text
                x={centerX}
                y={y + layerHeight / 2 + 18}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#fff"
                fontWeight="600"
                fontSize="16"
                style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}
              >
                {cat.count} tests
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
