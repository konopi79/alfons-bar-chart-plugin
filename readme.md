# Alpaca Team Entry Challenge

Fishape test task - Alfons Bar Chart Plugin developed by Pavel Knapek

## Installation

Using bun:

```bash
bun install @konopi79/alfons-bar-chart-plugin
```

## Usage

```typescript jsx
import BarChartPlugin from "@konopi79/alfons-bar-chart-plugin";
```

### Main props

```typescript
{
  data: Array<{
    value: number;
    label: string;
  }>;
  width: number; // default 300
  height: number; // default 300
  rulesType?: "solid" | "dashed" | "dotted";
  rulesColor?: string; // default "#333333"
  frontColor?: string; // default "#000000"
  barWidth?: number; // default 30
}
```

Basically you can use any properties of [react-native-gifted-chart](https://www.npmjs.com/package/react-native-gifted-charts), see its [docs](https://github.com/Abhinandan-Kushwaha/react-native-gifted-charts/blob/HEAD/docs/BarChart/BarChartProps.md), the plugin is a wrapper over BarChart from this library.
