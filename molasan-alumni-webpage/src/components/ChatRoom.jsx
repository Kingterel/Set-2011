import React, { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

const ChatRoom = () => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hello! Welcome to the chat room!", sender: "system" },
    ]);
    const [input, setInput] = useState("");

    const sendMessage = () => {
        if (input.trim() !== "") {
            setMessages([...messages, { id: messages.length + 1, text: input, sender: "user" }]);
            setInput("");
        }
    };

    return (
        <div className="flex flex-col w-full max-w-2xl mx-auto h-[600px] bg-gray-100 border border-gray-300 rounded-xl shadow-lg overflow-hidden">
            {/* Chat Header */}
            <div className="bg-green-700 text-white text-xl font-bold p-4 flex items-center justify-between">
                <span>Chat Room</span>
                <span className="text-sm font-medium">Online</span>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                        <div
                            className={`max-w-[75%] p-3 rounded-lg text-white shadow-md ${message.sender === "user"
                                ? "bg-green-500 rounded-br-none"
                                : "bg-gray-400 rounded-bl-none"
                                }`}
                        >
                            {message.text}
                        </div>
                    </div>
                ))}
            </div>

            {/* Chat Input */}
            <div className="bg-gray-200 p-4 flex items-center">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    placeholder="Type a message..."
                    className="flex-1 p-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <button
                    onClick={sendMessage}
                    className="ml-4 p-3 bg-green-700 text-white rounded-full shadow-lg hover:bg-green-600 transition-transform transform hover:scale-105"
                >
                    <FaPaperPlane />
                </button>
            </div>
        </div>
    );
};

export default ChatRoom;
