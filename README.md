# pavel-widget

A simple, customizable React widget component that displays "Pavel was here :)" (or custom text).

## Installation

```bash
npm install pavel-widget
```

Or if using locally:

```bash
npm install .
```

Or from the package directory:

```bash
npm install /path/to/pavel-widget
```

## Usage

```tsx
import { PavelWidget } from 'pavel-widget';
import 'pavel-widget/dist/styles.css'; // Import styles

function App() {
  return (
    <div>
      <h1>My App</h1>
      <PavelWidget />
    </div>
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `text` | `string` | `"Pavel was here :)"` | Custom text to display |
| `className` | `string` | `""` | Additional CSS class name |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'bottom-right'` | Widget position on screen |

## Examples

### Custom Text

```tsx
<PavelWidget text="Hello from Pavel!" />
```

### Custom Position

```tsx
<PavelWidget position="top-left" />
```

### Custom Styling

```tsx
<PavelWidget className="my-custom-class" />
```

## Development

```bash
# Install dependencies
npm install

# Build the package
npm run build

# Watch mode for development
npm run dev
```

## License

MIT

