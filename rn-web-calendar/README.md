# React Native Web Calendar

This project is a React Native Web application that features a calendar page. It is designed to be responsive and includes styles for printing the calendar on letter-sized paper.

## Project Structure

```
rn-web-calendar
├── src
│   ├── App.tsx               # Main application component
│   ├── index.web.tsx         # Entry point for the web application
│   ├── pages
│   │   ├── Home.tsx          # Homepage component
│   │   └── Calendar.tsx      # Calendar component
│   ├── components
│   │   ├── CalendarGrid.tsx   # Calendar grid layout component
│   │   └── CalendarHeader.tsx  # Calendar header component
│   ├── styles
│   │   ├── global.css         # Global styles
│   │   └── print.css          # Styles for printing
│   └── types
│       └── index.ts           # TypeScript types and interfaces
├── web
│   └── index.html             # Main HTML file
├── package.json                # npm configuration file
├── tsconfig.json              # TypeScript configuration file
├── babel.config.js            # Babel configuration file
├── vite.config.ts             # Vite configuration file
└── README.md                  # Project documentation
```

## Getting Started

To get started with the project, follow these steps:

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd rn-web-calendar
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the application:**
   ```
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000` to view the application.

## Features

- A responsive calendar interface.
- Print styles for generating a PDF of the calendar on letter-sized paper.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.