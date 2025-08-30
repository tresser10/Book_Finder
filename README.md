# 📚 Book Finder

A modern React application that allows users to search for books using the Open Library API. Built with React hooks, context API, and modern CSS styling.

## ✨ Features

- **Multi-search Options**: Search books by title, author, ISBN, or subject
- **Real-time Search**: Instant results from the Open Library database
- **Book Covers**: Display book cover images when available
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Loading States**: Smooth loading indicators during API calls
- **Error Handling**: User-friendly error messages
- **Modern UI**: Clean and intuitive interface with CSS animations

## 🚀 Live Demo

[Add your deployed link here once you deploy the application]

## 🛠️ Technology Stack

- **Frontend**: React 19.1.1
- **Styling**: CSS with css-doodle for animated backgrounds
- **State Management**: React Context API with useReducer
- **API**: Open Library API
- **Build Tool**: Create React App
- **Testing**: React Testing Library

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/book-finder.git
   cd book-finder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

## 🎯 Usage

1. **Select Search Type**: Choose from Title, Author, ISBN, or Subject
2. **Enter Search Query**: Type your search term in the input field
3. **Click Search**: Press the search button or hit Enter
4. **Browse Results**: View book details including cover, title, author, and publication year

## 📁 Project Structure

```
src/
├── components/
│   ├── BookItem.js      # Individual book display component
│   ├── BookList.js      # List of books component
│   ├── SearchBar.js     # Search functionality component
│   └── SearchBar.css    # Search bar styling
├── context/
│   ├── BookContext.js   # React context for state management
│   └── bookReducer.js   # Reducer for state updates
├── App.js              # Main application component
├── App.css             # Main application styling
└── index.js            # Application entry point
```

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## 🌐 API Integration

This application uses the [Open Library API](https://openlibrary.org/developers/api) to fetch book data. The API provides:

- Book metadata (title, author, publication year)
- Cover images
- Multiple search parameters
- Free and open access

## 🎨 Features in Detail

### Search Functionality
- **Title Search**: Find books by their title
- **Author Search**: Discover books by specific authors
- **ISBN Search**: Search using International Standard Book Numbers
- **Subject Search**: Find books by topic or genre

### User Experience
- **Responsive Design**: Adapts to different screen sizes
- **Loading Indicators**: Visual feedback during API calls
- **Error Handling**: Graceful error messages for failed requests
- **Empty State**: Helpful messages when no results are found

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Open Library](https://openlibrary.org/) for providing the free book API
- [React](https://reactjs.org/) for the amazing framework
- [Create React App](https://create-react-app.dev/) for the development setup

## 📞 Contact

- **GitHub**: [@yourusername](https://github.com/yourusername)
- **Email**: your.email@example.com

---

⭐ If you found this project helpful, please give it a star!
