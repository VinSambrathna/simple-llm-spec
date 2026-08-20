# Technical Implementation Plan: Clear Chat History

**Branch**: `001-clear-chat-history` | **Date**: 2026-08-20 | **Spec**: [specs/001-clear-chat-history/spec.md](file:///d:/LabAI/simple-llm-chat/specs/001-clear-chat-history/spec.md)

## Summary
Add a button in the chat interface header to allow users to reset the chat session. This deletes all messages from the DOM, re-displays the empty welcome interface, disables the button, and sends a request to a new Express endpoint `/api/clear` to reset the server-side LLM conversation context history.

## Technical Context
- **Language/Version**: Node.js (v18+), HTML5, CSS3, ES6+ Javascript
- **Primary Dependencies**: Express.js
- **Storage**: Server-side in-memory array (`conversation` variable)
- **Testing**: Manual browser tests, logging verification on the console
- **Target Platform**: Node.js runtime / modern web browsers
- **Project Type**: Simple Web Application (Express backend + Single Page HTML frontend)
- **Performance Goals**: API request-response completed in < 150ms. Client UI refresh in < 100ms.
- **Constraints**: No frameworks allowed; client logic must remain in `public/index.html`.

## Constitution Check
We checked the proposed design against the [Project Constitution](file:///d:/LabAI/simple-llm-chat/.specify/memory/constitution.md) and confirmed compliance:
1. **Readable and Maintainable Code**: The new endpoint and event listeners will use detailed comments and clean separation.
2. **Separation of Concerns & Simplicity**: Decoupled clear logic. Backend handles context array reset, frontend handles UI element cleanup.
3. **Automated Testing & Validation**: Backend validation checks that context array reset is correct. Client validates response before clearing DOM.
4. **Security**: The `/api/clear` endpoint does not require user validation in this single-user local environment, but is structured as a POST endpoint to prevent pre-fetching.
5. **Consistent UX & Verification**: Translucent styling with disabled states matches the existing Brathna Moon aesthetic.

## Project Structure

### Documentation (this feature)
```text
specs/001-clear-chat-history/
├── spec.md              # Functional requirements and user scenarios
└── plan.md              # Technical design and architecture (this file)
```

### Source Code
```text
server.js                 # Add Express POST route /api/clear
public/index.html         # Add UI button, styles, and Javascript event handlers
```

## Architectural Changes

### 1. Backend Endpoint (`server.js`)
Expose a new `POST` endpoint `/api/clear` that resets the `conversation` array to its initial system prompt context:
```javascript
app.post('/api/clear', (req, res) => {
  conversation = [
    {
      role: 'system',
      content: 'You are a helpful, concise assistant.'
    }
  ];
  res.json({ success: true, message: 'Conversation cleared' });
});
```

### 2. Frontend Changes (`public/index.html`)

#### A. HTML Structure
Add a reset button in the header navigation bar inside `.header-right`:
```html
<button id="clear-btn" class="header-btn tooltip-container" disabled>
  <i data-lucide="trash-2" class="w-4 h-4 text-zinc-400"></i>
  <span class="tooltip">Clear Chat</span>
</button>
```

#### B. CSS Styles
Provide styling matching the existing glassmorphic, translucent layout:
```css
.header-btn {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 8px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}
.header-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.2);
}
.header-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
```

#### C. JavaScript Logic
Implement:
- Click listener on `clear-btn`.
- Trigger `confirm('Are you sure you want to clear the conversation?')`.
- If confirmed, send `POST /api/clear`.
- If successful, remove all elements inside `#messages` and call `showEmptyState()`, disable the clear button.
- Dynamic disable state:
  - If chat has messages, enable `clear-btn`.
  - If chat is empty, disable `clear-btn`.
