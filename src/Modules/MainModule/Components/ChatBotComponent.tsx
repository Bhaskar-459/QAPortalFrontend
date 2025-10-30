import React, { useState } from "react";
import styles from '../Styles/ChatBotComponent.module.css';

const AiAnswerComponent = ({ response }: { response: string }) => {
    return (
        <div className={styles.aiAnswer}>
            <h2 className={styles.title}>AI Assistant</h2>
            <div className={styles.responseContainer}>
                <p className={styles.responseText}>{response || "Ask me anything and I'll help you!"}</p>
            </div>
        </div>
    );
};

const ChatBotComponent = () => {
    const [response, setResponse] = useState<string>("");
    const [query, setQuery] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const sendRequest = async () => {
        if (!query.trim()) return;
        
        setIsLoading(true);
        setResponse("");

        try {
            const apiKey = import.meta.env.VITE_GOOGLE_GENAI_API_KEY;
            if (!apiKey) {
                setResponse("Missing API key. Set VITE_GOOGLE_GENAI_API_KEY in your environment.");
                return;
            }

            const res = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "x-goog-api-key": apiKey,
                    },
                    body: JSON.stringify({
                        contents: [
                            {
                                parts: [
                                    {
                                        text: query,
                                    },
                                ],
                            },
                        ],
                    }),
                }
            );

            if (!res.ok) {
               console.error("API request failed with status:", res.status);
                return;
            }

            const data = await res.json();

            let textResult = "";

            textResult = data?.candidates?.[0]?.content?.parts?.[0]?.text;

            if (!textResult) textResult = "No text result found in API response.";

            setResponse(textResult);
        } catch (error) {
            setResponse("Request failed: " + String(error));
        } finally {
            setIsLoading(false);
        }
    };

    const handleSendClick = () => {
        sendRequest();
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") handleSendClick();
    };

    const handleClear = () => {
        setResponse("");
        setQuery("");
    };

    return (
        <div className={styles.chatBotContainer}>
            <AiAnswerComponent response={response} />
            
            <div className={styles.inputContainer}>
                <input
                    value={query}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    type="text"
                    placeholder="Ask me anything..."
                    className={styles.input}
                    disabled={isLoading}
                />
                <button 
                    onClick={handleSendClick} 
                    className={styles.sendButton}
                    disabled={isLoading || !query.trim()}
                >
                    {isLoading ? 'Sending...' : 'Send'}
                </button>
                <button 
                    onClick={handleClear} 
                    className={styles.clearButton}
                    disabled={isLoading}
                >
                    Clear
                </button>
            </div>
            
            {isLoading && (
                <div className={styles.loading}>
                    <div className={styles.spinner}></div>
                    <span>Thinking...</span>
                </div>
            )}
        </div>
    );
};

export default ChatBotComponent;