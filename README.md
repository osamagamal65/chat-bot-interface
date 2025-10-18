# Pidima AI Chat Interface

A clean, responsive, and interactive chat interface built with vanilla HTML, CSS, and JavaScript. This chat widget is designed to integrate with Pidima's AI-powered documentation tools.

## Features

- **Floating Chat Widget**: Non-intrusive chat button that expands into a chat window
- **Responsive Design**: Works on both desktop and mobile devices
- **Dark/Light Theme**: Toggle between light and dark themes
- **Message History**: View previous messages with timestamps
- **Typing Indicators**: Visual feedback when the bot is "typing"
- **Smooth Animations**: Subtle animations for a polished user experience
- **Local Storage**: Theme preference is saved between sessions

## Technical Details

- **No Dependencies**: Built with vanilla JavaScript, no frameworks or libraries
- **Modular Code**: Organized into logical functions for maintainability
- **Accessible**: Follows web accessibility best practices
- **Performance**: Optimized animations and efficient DOM updates

## Assumptions

1. This is a frontend-only implementation. In a production environment, you would need to connect it to a backend service for actual message processing.
2. The bot responses are currently randomized from a predefined set of messages. In a real implementation, this would connect to Pidima's AI documentation service.
3. The chat is designed to be embedded in existing documentation pages.

## How to Use

1. Simply open `index.html` in a modern web browser
2. Click the chat icon in the bottom-right corner to open the chat
3. Type your message and press Enter or click the send button
4. Toggle between light and dark themes using the theme button

## Future Enhancements

1. **Real API Integration**: Connect to Pidima's actual API for real responses
2. **Message Persistence**: Save chat history using localStorage or a backend service
3. **File Attachments**: Allow users to upload and share files
4. **Emoji Picker**: Add emoji support for richer messages
5. **User Authentication**: Support for user identification and personalized responses

## Browser Support

Tested and working in:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).
