import "./App.css";

const notifications = [
  {
    id: 1,
    title: "Microsoft Placement Drive",
    category: "Placement",
    time: "10 mins ago",
    priority: 8,
    unread: true,
  },
  {
    id: 2,
    title: "Amazon Hiring",
    category: "Placement",
    time: "15 mins ago",
    priority: 8,
    unread: true,
  },
  {
    id: 3,
    title: "Google Internship",
    category: "Placement",
    time: "40 mins ago",
    priority: 7,
    unread: true,
  },
  {
    id: 4,
    title: "Project Results Published",
    category: "Result",
    time: "20 mins ago",
    priority: 7,
    unread: true,
  },
  {
    id: 5,
    title: "TCS Recruitment",
    category: "Placement",
    time: "1 hour ago",
    priority: 6,
    unread: true,
  },
  {
    id: 6,
    title: "Hackathon Registration",
    category: "Event",
    time: "25 mins ago",
    priority: 6,
    unread: true,
  },
  {
    id: 7,
    title: "Semester Results",
    category: "Result",
    time: "2 hours ago",
    priority: 5,
    unread: true,
  },
  {
    id: 8,
    title: "Exam Timetable",
    category: "Result",
    time: "8 hours ago",
    priority: 4,
    unread: true,
  },
  {
    id: 9,
    title: "AI Workshop",
    category: "Event",
    time: "5 hours ago",
    priority: 3,
    unread: true,
  },
  {
    id: 10,
    title: "Sports Event",
    category: "Event",
    time: "Yesterday",
    priority: 2,
    unread: true,
  },
];

function App() {
  return (
    <div className="container">
      <h1>Priority Inbox</h1>
      <p className="subtitle">
        Top 10 Important Unread Notifications
      </p>

      <div className="notification-list">
        {notifications.map((item) => (
          <div className="card" key={item.id}>
            <div>
              <h3>{item.title}</h3>
              <p>{item.time}</p>
            </div>

            <div className="right">
              <span className={item.category.toLowerCase()}>
                {item.category}
              </span>

              <p>Priority : {item.priority}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;