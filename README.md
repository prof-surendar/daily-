# ProductiveMe - AI-Powered Productivity Management Application

A modern, fully functional productivity management application built with React, Next.js, TypeScript, and Tailwind CSS, enhanced with local AI capabilities using Ollama.

## 🚀 Features

### Dashboard
- Personalized greeting with time-based messages
- Today's tasks preview with completion status
- Today's events from calendar
- Habit progress tracking with streaks
- Quick-add buttons for tasks, events, and notes
- **AI Productivity Insights** - Get AI-powered analysis of your productivity patterns
- **AI Smart Daily Planner** - Generate optimized daily schedules

### Task Management
- Create, edit, and delete tasks
- Task filtering (All, Today, Upcoming, Completed)
- Priority levels (Low, Medium, High)
- Category organization
- Due dates and times
- Task completion tracking
- **AI Task Assistant** - Convert natural language to structured tasks

### Calendar
- Full calendar view with month, week, and day views
- Drag & drop event management
- Color-coded events by category
- Click to add events on any date
- Event categories (Work, Personal, Health, Learning)
- **AI Smart Scheduling** - Get optimal time slot suggestions

### Notes
- Sticky note style grid layout
- Rich text editing capabilities
- Create, edit, and delete notes
- Color-coded note cards
- **AI Note Assistant** - Summarize, rewrite, and extract tasks from notes

### Habits
- Daily and weekly habit tracking
- Streak counting and progress visualization
- Habit completion toggles
- Progress bars and milestones
- Color-coded habit cards
- **AI Habit Coach** - Get personalized coaching and insights

### Settings
- Light/Dark theme toggle
- Font size preferences
- Notification settings
- Profile management
- Privacy and security options

## 🤖 AI Features (Local & Free)

All AI features run locally using Ollama with free open-source models:

### AI Task Assistant
- Convert natural language into structured task JSON
- Automatically extract title, priority, category, date, and time
- Example: "Call dentist tomorrow at 2pm high priority" → Structured task

### AI Smart Daily Planner
- Generate optimized daily schedules based on tasks and events
- Consider priorities, time constraints, and energy levels
- Suggest breaks and buffer times

### AI Note Assistant
- **Summarize**: Get concise summaries of long notes
- **Rewrite**: Improve clarity and organization
- **Extract Tasks**: Automatically find actionable items in notes

### AI Habit Coach
- Analyze habit patterns and streaks
- Provide personalized coaching advice
- Identify strengths and improvement areas
- Motivational guidance

### AI Productivity Insights
- Analyze tasks, habits, and events
- Generate productivity scores and patterns
- Provide actionable recommendations
- Celebrate achievements

### AI Smart Scheduling
- Suggest optimal time slots for new events
- Consider existing schedule conflicts
- Recommend best times based on productivity patterns

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Calendar**: FullCalendar.js
- **Icons**: Heroicons
- **AI**: Ollama (Local LLMs)
- **Models**: llama3.1, mistral, gemma2, phi3
- **UI Components**: Custom reusable components

## 📦 Installation

### Prerequisites
1. **Install Ollama**: Download from [ollama.ai](https://ollama.ai)
2. **Pull AI Models**:
```bash
ollama pull llama3.1
ollama pull mistral
ollama pull gemma2
ollama pull phi3
```

### Setup Application
1. Clone the repository:
```bash
git clone <repository-url>
cd productivity-app
```

2. Install dependencies:
```bash
npm install
```

3. Start Ollama service:
```bash
ollama serve
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🤖 AI Setup

### Ollama Configuration
The app connects to Ollama running on `localhost:11434`. Make sure:

1. **Ollama is running**: `ollama serve`
2. **Models are available**: `ollama list`
3. **Test connection**: `curl http://localhost:11434/api/generate`

### Supported Models
- **llama3.1** (Default) - Best overall performance
- **mistral** - Fast and efficient
- **gemma2** - Good for analysis tasks
- **phi3** - Lightweight option

### API Endpoints
- `POST /api/ai/task-assistant` - Natural language to task conversion
- `POST /api/ai/daily-plan` - Smart daily planning
- `POST /api/ai/notes` - Note summarization and task extraction
- `POST /api/ai/habits` - Habit coaching and analysis
- `POST /api/ai/insights` - Productivity insights
- `POST /api/ai/smart-schedule` - Optimal scheduling suggestions

## 🏗️ Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/ai/            # AI API routes
│   │   ├── task-assistant/ # Natural language task creation
│   │   ├── daily-plan/    # Smart daily planning
│   │   ├── notes/         # Note AI features
│   │   ├── habits/        # Habit coaching
│   │   ├── insights/      # Productivity analysis
│   │   └── smart-schedule/ # Scheduling optimization
│   ├── calendar/          # Calendar page
│   ├── habits/            # Habits page
│   ├── notes/             # Notes page
│   ├── settings/          # Settings page
│   ├── tasks/             # Tasks page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Dashboard page
├── components/            # Reusable components
│   ├── layout/           # Layout components
│   │   ├── Navbar.tsx    # Top navigation
│   │   └── Sidebar.tsx   # Side navigation
│   └── ui/               # UI components
│       ├── AIButton.tsx  # AI-specific button
│       ├── Button.tsx    # Button component
│       ├── Card.tsx      # Card component
│       ├── Input.tsx     # Input component
│       ├── Modal.tsx     # Modal component
│       └── Tabs.tsx      # Tabs component
├── lib/                  # Utility functions
│   ├── context.tsx       # Global state management
│   ├── ollama.ts         # Ollama API client
│   ├── theme.tsx         # Theme management
│   └── utils.ts          # Helper functions
├── types/                # TypeScript type definitions
│   └── index.ts          # Type definitions
└── README.md
```

## 🎨 Design Features

- **Modern UI**: Clean, minimalist design with soft colors
- **Responsive**: Works on desktop, tablet, and mobile devices
- **Dark Mode**: Full dark mode support with smooth transitions
- **Animations**: Smooth animations using Framer Motion
- **Glassmorphism**: Modern glass-like effects on components
- **AI Integration**: Purple gradient AI buttons and indicators
- **Accessibility**: Keyboard navigation and screen reader support

## 🤖 AI Usage Examples

### Task Assistant
Input: "Schedule dentist appointment next Friday at 3pm, high priority"
Output: Structured task with proper date, time, and priority

### Daily Planner
Input: Your tasks and events for the day
Output: Optimized schedule with time blocks and breaks

### Note Assistant
Input: Long meeting notes
Output: Summary, improved version, or extracted action items

### Habit Coach
Input: Your habit data and streaks
Output: Personalized coaching with strengths and recommendations

## 🔧 Customization

### Adding New AI Features
1. Create new API route in `app/api/ai/`
2. Use the `callOllama` utility function
3. Add UI components with `AIButton`
4. Integrate with existing pages

### Changing AI Models
Update the model parameter in `lib/ollama.ts`:
```typescript
await callOllama(prompt, 'mistral'); // Use different model
```

### Styling AI Components
AI features use purple gradient styling:
```css
bg-gradient-to-r from-purple-600 to-blue-600
```

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎯 Key Features Implementation

### State Management
- Global context for shared state across pages
- Real-time synchronization between components
- Persistent theme preferences

### AI Integration
- Local Ollama API calls
- No external dependencies or costs
- Privacy-focused (all data stays local)

### Performance
- Optimized with Next.js App Router
- Lazy loading and code splitting
- Efficient AI model usage

## 🚀 Future Enhancements

- Voice input for AI features
- More AI models support
- Advanced habit analytics
- Team collaboration features
- Mobile app version
- Offline AI capabilities

## 💡 AI Tips

1. **Keep Ollama running** for AI features to work
2. **Use specific language** for better task extraction
3. **Provide context** in notes for better AI analysis
4. **Regular habit data** improves coaching quality

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, please open an issue in the GitHub repository.

## 🔒 Privacy

All AI processing happens locally on your machine. No data is sent to external services.