# En2o Cloud Gaming Platform

A cloud gaming platform that embeds the Hollow Knight game directly in the browser using WebGL technology.

## Features

- Direct browser-based gaming with no streaming latency
- Virtual controller support for touch devices
- Responsive design that works on desktop and mobile
- Modern UI with smooth animations and transitions

## Technologies Used

- React with TypeScript
- Vite for fast development and building
- CSS3 with modern animations
- WebGL-based game embedding

## Deployment to Netlify

### Prerequisites

- A Netlify account
- This repository

### Deployment Steps

1. Push your code to a GitHub repository
2. Log in to your Netlify account
3. Click "New site from Git"
4. Select your repository
5. Configure the build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Netlify Configuration

This project includes a `netlify.toml` file with the necessary configuration:

```toml
[build]
  command = "npm run build"
  publish = "dist"
  base = "/"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

This configuration ensures:
- Proper build command and publish directory
- Client-side routing support through redirect rules
- Security headers for enhanced protection

## Development

To run the project locally:

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm run dev
   ```

3. Build for production:
   ```
   npm run build
   ```

## Project Structure

- `src/` - React application source code
- `public/` - Static assets
- `hollow-knight-main/` - The WebGL-based Hollow Knight game
- `dist/` - Production build output
- `vite.config.ts` - Vite configuration
- `netlify.toml` - Netlify deployment configuration

## Customization

You can customize the platform by modifying:

- `src/App.tsx` - Main application component
- `src/App.css` - Styling
- `public/index.html` - Base HTML template

## License

This project is licensed under the MIT License.