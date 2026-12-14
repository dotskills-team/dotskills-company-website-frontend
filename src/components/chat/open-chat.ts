export const OPEN_CHAT_EVENT = "dotskills:open-chat";

/** Opens the chat window from anywhere on the page. */
export const openChat = () => window.dispatchEvent(new Event(OPEN_CHAT_EVENT));
