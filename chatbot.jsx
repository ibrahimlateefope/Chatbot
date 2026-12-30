const container = document.querySelector(".js-container");
const root = ReactDOM.createRoot(container);
function ChatInput() {
  return (
    <div class="chat-input">
      <input placeholder="Send a message to Chatbot" size="30" />
      <button>Send</button>
    </div>
  );
}
function ChatMessage({ message, sender }) {
  return (
    <div class="chat-message">
      {sender === "robot" && <img src="robot.png" width="50" />}
      <p>{message}</p>
      {sender === "user" && <img src="user.png" width="50" />}
    </div>
  );
}
function App() {
  const ChatMessage = [
    {
      message: "Hi",
      sender: "user",
    },
    {
      message: "Hello, how's your day?",
      sender: "robot",
    },
  ];
  const messages = ChatMessage.map(({ message, sender }) => {
    return <ChatMessage message sender />;
  });
  return (
    <>
      <ChatInput />

      {messages}
    </>
  );
}

root.render(<App />);
